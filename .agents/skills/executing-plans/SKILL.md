---
name: executing-plans
description: Use when you have a written implementation plan to execute in a separate session with review checkpoints
---

# Executing Plans

## Overview

Load plan, review critically, execute all tasks, report when complete.

**Announce at start:** "I'm using the executing-plans skill to implement this plan."

**Note:** Tell your human partner that Superpowers works much better with access to subagents. The quality of its work will be significantly higher if run on a platform with subagent support (such as Claude Code or Codex). If subagents are available, use superpowers:subagent-driven-development instead of this skill.

## The Process

### Step 1: Load and Review Plan
1. Read plan file
2. Review critically - identify any questions or concerns about the plan
3. Resolve concerns from available evidence. Ask only for a material missing decision or authorization, and continue independent authorized work.
4. Track the task using the host-supported mechanism and proceed; an unavailable checklist tool is not a blocker.

### Step 2: Execute Tasks

For each task:
1. Mark as in_progress
2. Follow the plan while adapting routine details to verified project state; explain material changes and preserve scope.
3. Run verifications as specified
4. Mark as completed

### Step 3: Complete Development

After all tasks complete and verified:
- Announce: "I'm using the finishing-a-development-branch skill to complete this work."
- Use superpowers:finishing-a-development-branch when branch integration is actually requested.
- Complete relevant validation and report results. Merging, pushing, publishing, or discarding work requires authorization for that action; a local implementation task does not automatically require a branch-choice dialog.

## When to Stop and Ask for Help

**Pause dependent work when:**
- A material user decision, credential, external-state change, or required authorization is missing.
- A critical plan gap cannot be resolved from available evidence.

Diagnose missing dependencies and failing checks, repair in-scope problems, and re-verify. Stop an ineffective repeated attempt when no new evidence is available, but continue independent useful work or a justified safe alternative. Ask a focused question only for the actual unresolved dependency.

## When to Revisit Earlier Steps

**Return to Review (Step 1) when:**
- Partner updates the plan based on your feedback
- Fundamental approach needs rethinking

**Respect real blockers** - do not bypass safety, permissions, or missing product decisions; continue work that does not depend on them.

## Remember
- Review plan critically first
- Preserve the plan's outcome and constraints while adapting routine implementation details to evidence
- Don't skip verifications
- Reference skills when plan says to
- Pause only blocked dependencies and resolve what can be determined locally
- Follow the repository's branch and worktree requirements. Use isolation when needed and permitted; preserve existing changes and obtain authorization before destructive branch operations.

## Integration

**Required workflow skills:**
- **superpowers:using-git-worktrees** - Use when workspace isolation is needed and allowed; do not impose an extra setup gate on every local edit
- **superpowers:writing-plans** - Creates the plan this skill executes
- **superpowers:finishing-a-development-branch** - Use for requested branch integration after local work and verification
