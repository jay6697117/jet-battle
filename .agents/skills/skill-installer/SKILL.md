---
name: skill-installer-legacy
description: Compatibility entry point for the older local skill-installer path. Prefer the canonical Codex system skill-installer for installation and discovery.
metadata:
  short-description: Compatibility route to the canonical skill installer
---

# Legacy Skill Installer Entry Point

This directory and its helper scripts are retained for existing references. It is a compatibility route, not a second installation policy.

For Codex, resolve `$CODEX_HOME/skills/.system/skill-installer/SKILL.md` (default `~/.codex/skills/.system/skill-installer/SKILL.md`). Read that existing file and follow its workflow. Use helpers relative to the selected canonical skill so script names and behavior stay aligned.

If the canonical file is unavailable, use this directory's existing `scripts/list-curated-skills.py` or `scripts/install-skill-from-github.py` for the requested discovery or installation:

- Preserve the requested source, version, and destination.
- Inspect an existing destination before running the installer. Repeated requests should verify an existing matching installation; do not overwrite local changes.
- Use current runtime permissions. A network request does not automatically require escalation; request it only for an established restriction when supported and authorized.
- Install only the requested skills. Preserve unrelated files and credentials.
- Report the installed path and observed availability. Use the host's supported refresh behavior; do not require a restart without evidence.

Do not load the legacy and canonical instructions as competing workflows or require extra confirmation because this compatibility route was used.
