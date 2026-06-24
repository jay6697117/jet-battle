const KEY_TO_ACTION = new Map([
  ['ArrowLeft', 'left'],
  ['KeyA', 'left'],
  ['ArrowRight', 'right'],
  ['KeyD', 'right'],
  ['ArrowUp', 'up'],
  ['KeyW', 'up'],
  ['ArrowDown', 'down'],
  ['KeyS', 'down'],
  ['Space', 'fire'],
  ['ShiftLeft', 'boost'],
  ['ShiftRight', 'boost'],
  ['KeyE', 'special'],
  ['Escape', 'pause'],
  ['KeyP', 'pause'],
]);

const GAME_KEYS = new Set(KEY_TO_ACTION.keys());

/**
 * Normalizes keyboard, pointer, and touch controls into a small action map.
 * Simulation code only reads intents from this class; it never touches DOM events.
 */
export class InputController {
  constructor({ surface, joystick, joystickKnob, actionButtons = [] }) {
    this.surface = surface;
    this.joystick = joystick;
    this.joystickKnob = joystickKnob;
    this.actionButtons = actionButtons;

    this.isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false;
    this.actions = new Map();
    this.justPressed = new Set();
    this.axis = { x: 0, y: 0 };
    this._joystickAxis = { x: 0, y: 0 };
    this._activeJoystickPointer = null;
    this._buttonPointers = new Map();
    this._listeners = [];

    this._bindKeyboard();
    this._bindSurfacePointer();
    this._bindJoystick();
    this._bindActionButtons();
    this._bindSafetyResets();
  }

  _listen(target, type, handler, options) {
    target?.addEventListener(type, handler, options);
    this._listeners.push(() => target?.removeEventListener(type, handler, options));
  }

  _setAction(action, down) {
    const wasDown = this.actions.get(action) === true;
    this.actions.set(action, down);
    if (down && !wasDown) this.justPressed.add(action);
  }

  _bindKeyboard() {
    this._listen(window, 'keydown', (event) => {
      const action = KEY_TO_ACTION.get(event.code);
      if (!action) return;
      if (GAME_KEYS.has(event.code)) event.preventDefault();
      this._setAction(action, true);
    });

    this._listen(window, 'keyup', (event) => {
      const action = KEY_TO_ACTION.get(event.code);
      if (!action) return;
      if (GAME_KEYS.has(event.code)) event.preventDefault();
      this._setAction(action, false);
    });
  }

  _bindSurfacePointer() {
    if (!this.surface) return;

    this._listen(this.surface, 'pointerdown', (event) => {
      if (event.pointerType === 'mouse' && event.button === 0) {
        this._setAction('fire', true);
      }
    });

    this._listen(window, 'pointerup', (event) => {
      if (event.pointerType === 'mouse' && event.button === 0) {
        this._setAction('fire', false);
      }
    });

    this._listen(this.surface, 'contextmenu', (event) => event.preventDefault());
  }

  _bindJoystick() {
    if (!this.joystick) return;

    const update = (event) => {
      const rect = this.joystick.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const maxRadius = Math.max(30, rect.width * 0.31);
      let dx = event.clientX - cx;
      let dy = event.clientY - cy;
      const distance = Math.hypot(dx, dy);
      if (distance > maxRadius) {
        dx = (dx / distance) * maxRadius;
        dy = (dy / distance) * maxRadius;
      }
      this._joystickAxis.x = dx / maxRadius;
      this._joystickAxis.y = -dy / maxRadius;
      this._renderJoystick(dx, dy);
    };

    this._listen(this.joystick, 'pointerdown', (event) => {
      event.preventDefault();
      this._activeJoystickPointer = event.pointerId;
      this.joystick.setPointerCapture?.(event.pointerId);
      update(event);
    });

    this._listen(this.joystick, 'pointermove', (event) => {
      if (event.pointerId !== this._activeJoystickPointer) return;
      event.preventDefault();
      update(event);
    });

    const release = (event) => {
      if (event.pointerId !== this._activeJoystickPointer) return;
      this._activeJoystickPointer = null;
      this._joystickAxis.x = 0;
      this._joystickAxis.y = 0;
      this._renderJoystick(0, 0);
    };

    this._listen(this.joystick, 'pointerup', release);
    this._listen(this.joystick, 'pointercancel', release);
    this._listen(this.joystick, 'lostpointercapture', release);
  }

  _renderJoystick(dx, dy) {
    if (!this.joystickKnob) return;
    this.joystickKnob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
  }

  _bindActionButtons() {
    for (const button of this.actionButtons) {
      const action = button.dataset.action;
      if (!action) continue;

      this._listen(button, 'pointerdown', (event) => {
        event.preventDefault();
        button.setPointerCapture?.(event.pointerId);
        this._buttonPointers.set(event.pointerId, { button, action });
        button.classList.add('is-down');
        this._setAction(action, true);
      });

      const release = (event) => {
        const tracked = this._buttonPointers.get(event.pointerId);
        if (!tracked || tracked.button !== button) return;
        this._buttonPointers.delete(event.pointerId);
        button.classList.remove('is-down');
        this._setAction(action, false);
      };

      this._listen(button, 'pointerup', release);
      this._listen(button, 'pointercancel', release);
      this._listen(button, 'lostpointercapture', release);
    }
  }

  _bindSafetyResets() {
    this._listen(window, 'blur', () => this.clear());
    this._listen(document, 'visibilitychange', () => {
      if (document.hidden) this.clear();
    });
  }

  update() {
    const keyboardX = (this.isDown('right') ? 1 : 0) - (this.isDown('left') ? 1 : 0);
    const keyboardY = (this.isDown('up') ? 1 : 0) - (this.isDown('down') ? 1 : 0);
    this.axis.x = Math.max(-1, Math.min(1, keyboardX + this._joystickAxis.x));
    this.axis.y = Math.max(-1, Math.min(1, keyboardY + this._joystickAxis.y));
  }

  isDown(action) {
    return this.actions.get(action) === true;
  }

  consume(action) {
    if (!this.justPressed.has(action)) return false;
    this.justPressed.delete(action);
    return true;
  }

  endFrame() {
    this.justPressed.clear();
  }

  clear() {
    this.actions.clear();
    this.justPressed.clear();
    this.axis.x = 0;
    this.axis.y = 0;
    this._joystickAxis.x = 0;
    this._joystickAxis.y = 0;
    this._activeJoystickPointer = null;
    this._buttonPointers.clear();
    this._renderJoystick(0, 0);
    for (const button of this.actionButtons) button.classList.remove('is-down');
  }

  snapshot() {
    return {
      axis: { ...this.axis },
      actions: Object.fromEntries(this.actions),
      coarsePointer: this.isCoarsePointer,
    };
  }

  dispose() {
    this.clear();
    for (const remove of this._listeners.splice(0)) remove();
  }
}
