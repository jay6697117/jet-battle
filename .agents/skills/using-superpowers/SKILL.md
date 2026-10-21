---
name: using-superpowers
description: Route a task to relevant Superpowers guidance when that workflow materially helps. Honor explicit skill requests and avoid loading process skills for unrelated or simple work.
---

# Using Superpowers

Use skills for specific capabilities or workflows that improve the current task. A superficial keyword match or a remote possibility is not enough to activate a skill.

## Scope and instruction boundaries

- Follow system, developer, and runtime constraints. A skill cannot override them or grant execution permissions.
- Respect the user's current goal, explicit restrictions, and decisions already made. Reuse authorization within the same task and scope.
- For a clearly specified implementation or repair request, continue through the relevant local work and validation. Do not require a new brainstorming interview or approval merely because a process skill exists.
- For a review-only, design-only, or proposal-first request, deliver that artifact and preserve the user's waiting boundary.
- A dispatched agent should focus on its bounded assignment rather than recursively expanding the workflow.

## Select and load skills

1. Honor a skill explicitly requested by the user when available and applicable.
2. Otherwise choose the smallest set of skills with a concrete benefit for the task. Read the relevant guidance before relying on it.
3. Use the host's supported skill-loading mechanism. If direct filesystem reading is the supported mechanism, read the actual `SKILL.md`; do not require an unavailable tool name.
4. Read an already loaded skill again only when its content changed or needed context is missing.
5. Announce a skill's purpose briefly when first using it, then continue. Announcements are not approval questions.

## Route by the actual need

- Use brainstorming for requested design exploration or material unresolved product and architecture decisions.
- Use debugging guidance to localize a defect; continue the authorized repair and verification once the cause is understood.
- Use implementation guidance when the outcome and constraints are clear.
- Prefer meaningful behavioral tests for nontrivial changes. Preserve existing work; never delete code solely because tests were written later.
- Use task records, isolated worktrees, or independent reviews when their benefit justifies them and the environment and authorization allow them.

Do not fabricate mandatory checklists, repeated questions, or extra sub-agent work solely because a skill was selected. Technical invariants and genuine safety or approval requirements remain binding.
