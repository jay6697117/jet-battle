---
name: skill-creator-legacy
description: Compatibility entry point for the older skill-creator directory. Prefer the canonical Codex system skill-creator when creating or updating Codex skills.
license: Complete terms in LICENSE.txt
---

# Legacy Skill Creator Entry Point

Retain this directory and its support files for existing references. For Codex skill work, resolve `$CODEX_HOME/skills/.system/skill-creator/SKILL.md` (default `~/.codex/skills/.system/skill-creator/SKILL.md`), read it, and use its instructions and helpers as the single canonical workflow.

If the canonical entry point is unavailable, adapt the existing local templates and scripts to the current host:

- Preserve the user's requested scope and existing skill resources.
- Keep a concise `SKILL.md` with a precise name, description, workflow, and relevant references.
- Ask only for material missing information; continue already authorized edits and validation.
- Match constraints to concrete correctness, safety, and permission risks. Do not add universal interviews or approval gates to ordinary local work.
- Validate metadata, resource links, and any changed helper behavior. Report actual verification and limitations.
- Preserve the skill's existing invocation policy unless the user requests a change.

Do not treat host-specific Claude examples as Codex runtime requirements, and do not load this compatibility route as a second competing policy.
