---
name: planning-with-files
version: "2.10.0"
description: Keep a recoverable plan, findings, and progress for multi-stage or long-running tasks. Reuse matching task records; use an inline plan for simple or read-only work when files add no value.
user-invocable: true
allowed-tools:
  - Read
  - Write
  - Edit
  - Bash
  - Glob
  - Grep
  - WebFetch
  - WebSearch
---

# Planning with Files

Use durable notes when they help complete the user's task across stages or context changes. Planning supports execution; it does not create an approval gate or replace delivery.

## Choose the recording scope

- Use project files for substantial implementation, investigation, migration, or work likely to span sessions.
- Use a brief inline plan for simple tasks, low-impact edits, or read-only reviews when files add no value.
- Respect an explicit no-write request. Do not create planning files merely to satisfy this skill.
- Resolve the actual project root before writing. Keep task records in that project, not in the skill installation directory.
- Identify the current task and requested outcome before reusing existing notes. An existing filename does not establish that it belongs to this task.
- Preserve unrelated records and concurrent edits. Separate active and historical tasks explicitly, using a task identifier or an agreed task-specific directory.

## Task records

| File | Content |
|------|---------|
| `task_plan.md` | Current task identity, requested outcome, stages, decisions, boundaries, and remaining work |
| `findings.md` | Facts and evidence that affect decisions or implementation |
| `progress.md` | Meaningful actions, actual validation results, blockers, and next steps |

Read matching records when starting or resuming a task. Re-read them when context is missing or a significant decision depends on information no longer in view; do not repeatedly read unchanged notes before every tool call.

Update the relevant records after a stage, a consequential discovery, a blocker, or before a context transition. Batch related actions into one update. Do not require a write after a fixed number of searches, views, or tool calls. Updating a planning file does not itself require another progress entry.

If the user requested implementation and the necessary authorization is present, continue from planning into implementation and relevant validation in the same turn. For a review-only or proposal-first request, deliver the requested report and respect the user's waiting boundary.

## Recover safely

1. Confirm the project root, task identity, requested outcome, and current workspace state.
2. Read records belonging to that task; preserve other tasks as history rather than resuming them blindly.
3. Use transcript recovery only when the current host, session identity, and script format match. A transcript from the same project may still belong to another task.
4. Resolve helper paths from the actual directory of the loaded `SKILL.md`. Do not assume `CLAUDE_PLUGIN_ROOT` is set or reconstruct a script path from an unrelated plugin root.
5. `scripts/session-catchup.py` defaults to file-based recovery guidance. Its `--host codex` mode also uses planning files without reading Claude transcripts. Claude transcript recovery requires `--host claude --session SESSION_ID` and a session already matched to the current task.
6. Missing optional helpers or unsupported transcript formats do not block recovery from matching planning files.
7. Inspect Git state only when the project is a Git repository.

Automatic per-tool and stop hooks are not required. Use the helpers deliberately when the host supports them.

## Handle errors and blockers

- Record errors that change the plan or explain a blocker, including the attempted remedy and result.
- Repair in-scope implementation and verification failures, then re-run the affected checks.
- Do not repeat an unchanged failure without new evidence. A bounded retry may use backoff for a transient fault without inventing unrelated parameter changes.
- After three unsuccessful attempts on the same operation and blocking condition, stop that ineffective retry path and reassess. Continue independent work or a safe alternative that can produce new evidence.
- Ask for input when progress depends on missing user information, authorization, credentials, or an external change. Explain the specific dependency rather than stopping merely because a failure count was reached.
- For external mutations or paid calls, resolve ambiguous outcomes before resubmitting and stay within the authorized operation and budget.

## Complete the task

Mark a stage complete only when its requested work and relevant validation are done. Distinguish implementation completed, validation passed, validation not run, and work blocked.

Planning status is bookkeeping, not proof of successful tests or business acceptance. `scripts/check-complete.sh` and its PowerShell counterpart report phase markers; they do not enforce approvals or verify the delivered behavior. Use an active-task plan when checking markers so archived tasks do not distort the result.

## Optional resources

Use only the resource needed for the current task:

- [templates/task_plan.md](templates/task_plan.md)
- [templates/findings.md](templates/findings.md)
- [templates/progress.md](templates/progress.md)
- `scripts/init-session.sh` / `scripts/init-session.ps1`: initialize project records after checking for existing files.
- `scripts/check-complete.sh` / `scripts/check-complete.ps1`: summarize phase markers.
- `scripts/session-catchup.py`: file-based guidance or explicitly selected Claude transcript recovery.
- [reference.md](reference.md) and [examples.md](examples.md): background examples, not extra mandatory gates.

The task's current user instructions and the operating boundaries above take precedence over generic examples in these resources.
