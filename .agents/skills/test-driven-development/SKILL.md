---
name: test-driven-development
description: Use a test-first loop for nontrivial behavior changes or when the user requests TDD. Preserve existing implementation and apply proportionate verification.
---

# Test-Driven Development (TDD)

## Overview

Use test-first development to make intended behavior and regression coverage explicit. For nontrivial logic, prefer a failing behavioral test before the fix when practical.

Preserve valid existing work, including user and collaborator changes. If implementation already exists, add meaningful characterization or regression tests and verify their sensitivity using an isolated fixture or comparison when appropriate. Never delete or rewrite working code solely because the test was written later.

Use proportionate checks for low-impact text, generated files, or configuration changes; do not create tests that merely mirror the implementation. Respect an explicit user-requested test-first contract, and explain any actual limitation instead of concealing it.

## Red-Green-Refactor

```dot
digraph tdd_cycle {
    rankdir=LR;
    red [label="RED\nWrite failing test", shape=box, style=filled, fillcolor="#ffcccc"];
    verify_red [label="Verify fails\ncorrectly", shape=diamond];
    green [label="GREEN\nMinimal code", shape=box, style=filled, fillcolor="#ccffcc"];
    verify_green [label="Verify passes\nAll green", shape=diamond];
    refactor [label="REFACTOR\nClean up", shape=box, style=filled, fillcolor="#ccccff"];
    next [label="Next", shape=ellipse];

    red -> verify_red;
    verify_red -> green [label="yes"];
    verify_red -> red [label="wrong\nfailure"];
    green -> verify_green;
    verify_green -> refactor [label="yes"];
    verify_green -> green [label="no"];
    refactor -> verify_green [label="stay\ngreen"];
    verify_green -> next;
    next -> red;
}
```

### RED - Write Failing Test

Write one minimal test showing what should happen.

<Good>
```typescript
test('retries failed operations 3 times', async () => {
  let attempts = 0;
  const operation = () => {
    attempts++;
    if (attempts < 3) throw new Error('fail');
    return 'success';
  };

  const result = await retryOperation(operation);

  expect(result).toBe('success');
  expect(attempts).toBe(3);
});
```
Clear name, tests real behavior, one thing
</Good>

<Bad>
```typescript
test('retry works', async () => {
  const mock = jest.fn()
    .mockRejectedValueOnce(new Error())
    .mockRejectedValueOnce(new Error())
    .mockResolvedValueOnce('success');
  await retryOperation(mock);
  expect(mock).toHaveBeenCalledTimes(3);
});
```
Vague name, tests mock not code
</Bad>

**Requirements:**
- One behavior
- Clear name
- Real code (no mocks unless unavoidable)

### Verify RED - Watch It Fail

For a test-first cycle, observe the expected behavioral failure before implementing the fix.

```bash
npm test path/to/test.test.ts
```

Confirm:
- Test fails (not errors)
- Failure message is expected
- Fails because feature missing (not typos)

**Test passes?** Determine whether it is a characterization test for existing behavior or whether the regression condition is missing. Improve the assertion or fixture; do not delete implementation to manufacture a failure.

**Test errors?** Fix error, re-run until it fails correctly.

### GREEN - Minimal Code

Write simplest code to pass the test.

<Good>
```typescript
async function retryOperation<T>(fn: () => Promise<T>): Promise<T> {
  for (let i = 0; i < 3; i++) {
    try {
      return await fn();
    } catch (e) {
      if (i === 2) throw e;
    }
  }
  throw new Error('unreachable');
}
```
Just enough to pass
</Good>

<Bad>
```typescript
async function retryOperation<T>(
  fn: () => Promise<T>,
  options?: {
    maxRetries?: number;
    backoff?: 'linear' | 'exponential';
    onRetry?: (attempt: number) => void;
  }
): Promise<T> {
  // YAGNI
}
```
Over-engineered
</Bad>

Don't add features, refactor other code, or "improve" beyond the test.

### Verify GREEN - Watch It Pass

**MANDATORY.**

```bash
npm test path/to/test.test.ts
```

Confirm:
- Test passes
- Other tests still pass
- Output pristine (no errors, warnings)

**Test fails?** Fix code, not test.

**Other tests fail?** Diagnose whether the change caused them. Repair introduced regressions and report unrelated baseline failures without silently expanding scope.

### REFACTOR - Clean Up

After green only:
- Remove duplication
- Improve names
- Extract helpers

Keep tests green. Don't add behavior.

### Repeat

Next failing test for next feature.

## Good Tests

| Quality | Good | Bad |
|---------|------|-----|
| **Minimal** | One thing. "and" in name? Split it. | `test('validates email and domain and whitespace')` |
| **Clear** | Name describes behavior | `test('test1')` |
| **Shows intent** | Demonstrates desired API | Obscures what code should do |

## Verify behavior without discarding work

Tests written before a fix make the missing behavior explicit. Tests added to existing code can still verify behavior when their assertions come from the requirement rather than copied implementation details.

For a regression, demonstrate sensitivity using the original bug input, an isolated baseline, or a meaningful counterexample when feasible. Preserve the current workspace and avoid destructive resets. Record whether the test was observed failing and what the passing run actually establishes.

Manual scenario checks can complement automation for visual and interaction behavior. Report their scope honestly; neither a passing unit test nor a screenshot alone proves every user workflow.

If the test setup is difficult, inspect existing test patterns and dependencies, simplify the fixture, or use an appropriate integration check. Ask the user only for a material unresolved behavior or authorization decision.

## Example: Bug Fix

**Bug:** Empty email accepted

**RED**
```typescript
test('rejects empty email', async () => {
  const result = await submitForm({ email: '' });
  expect(result.error).toBe('Email required');
});
```

**Verify RED**
```bash
$ npm test
FAIL: expected 'Email required', got undefined
```

**GREEN**
```typescript
function submitForm(data: FormData) {
  if (!data.email?.trim()) {
    return { error: 'Email required' };
  }
  // ...
}
```

**Verify GREEN**
```bash
$ npm test
PASS
```

**REFACTOR**
Extract validation for multiple fields if needed.

## Verification Checklist

Before marking work complete:

- Verify the requested behavior and relevant edge cases with appropriate tests or scenario checks.
- For a test-first regression, record the expected failure and the subsequent passing result; for existing implementation, state how test sensitivity was assessed.
- Run the relevant checks and repair regressions introduced by the change.
- Preserve existing work and disclose baseline failures, unavailable checks, and actual coverage.
- Avoid tests that merely assert mock calls or duplicate implementation wording without proving behavior.

## Debugging Integration

For a behavioral bug, prefer a reproducible regression test, then apply the smallest sufficient fix and verify it. If automation is not suitable for the change, perform the appropriate check and explain its limits. A missing test-first sequence does not authorize deleting code or abandoning the requested repair.

## Testing Anti-Patterns

When adding mocks or test utilities, read @testing-anti-patterns.md to avoid common pitfalls:
- Testing mock behavior instead of real behavior
- Adding test-only methods to production classes
- Mocking without understanding dependencies

## Final Rule

Preserve the user's work, verify the requested behavior with evidence, and use test-first development where it improves confidence or is explicitly required. Test order is not permission for destructive cleanup.
