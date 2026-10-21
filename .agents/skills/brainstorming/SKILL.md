---
name: brainstorming
description: Explore a requested design or resolve material product and architecture uncertainty before implementation. Skip a new interview when an implementation task is already sufficiently specified.
---

# Brainstorming Ideas Into Designs

Develop a clear, implementable design grounded in the current project. Match the discussion and documentation to the decisions that actually remain.

## Establish the request

- Read relevant files, existing patterns, and available context before proposing changes.
- Determine whether the user wants exploration, a proposal to approve, or an implemented result.
- Reuse requirements and choices already supplied. Do not ask the user for facts that can be obtained from the codebase.
- Ask only when missing information materially affects correctness, scope, or a consequential choice that cannot be safely defaulted. Keep questions concise; related decisions can be grouped when that reduces effort.
- Continue independent authorized work while a required answer is pending.

## Choose and communicate a design

1. State the target behavior, constraints, and acceptance criteria.
2. Give a recommended approach. Add alternatives only when they expose a meaningful tradeoff or the user requested comparison.
3. Explain the relevant architecture, boundaries, data flow, failure handling, and verification.
4. Prefer small units with clear responsibilities and stable interfaces. Follow existing patterns and avoid unrelated refactoring.
5. For a large request, organize the work into coherent stages while preserving the full requested outcome.

A simple configuration change or a well-defined fix does not require a separate design interview. Do not demand approval after every section.

## Approval and implementation

- When the user explicitly requested a proposal or human design review, present the concrete design and wait before dependent implementation.
- When implementation is already requested and the design is sufficiently determined, explain the choice briefly and continue into implementation and relevant verification in the same turn.
- When the user explicitly delegates a choice, make it within the stated constraints and record it as an agent decision, not human approval.
- New destructive effects, production changes, paid calls, credential operations, or scope expansion retain their own authorization requirements.
- Use `writing-plans` when the task needs a durable implementation plan; it is not a mandatory terminal state for every design discussion.

## Documentation and review

Save a design document when the task or project needs one. Use the project's established location and task records; respect no-write requests and preserve other work. Creating a spec does not itself authorize a Git commit or an external publication.

If independent review would materially improve a complex design and delegation is authorized, request a bounded review with the necessary artifacts. Address findings within scope and use a bounded review loop; do not treat a review count as a reason to stop unrelated useful work.

An explicitly requested user review remains a checkpoint. Otherwise deliver the design or continue the authorized implementation without inventing another spec-approval step.

## Optional visual companion

Use visuals when they clarify a layout, interaction, or architectural comparison. A visual topic does not automatically require a new browser workflow.

Respect the user's browser choice and the current authorization for previews. If the companion introduces an unapproved environment, substantial extra cost, or a separate action, ask only for that decision and continue text-based work while waiting. A separate consent-only message is not required.

When using the companion, read [visual-companion.md](visual-companion.md) for the relevant mechanics. Its examples do not add an unconditional interview or approval gate to this workflow.

## Completion

Exploration-only work is complete when the requested design and remaining decisions are clearly delivered. An implementation request continues through the selected implementation and necessary verification; producing a spec is not the whole task.
