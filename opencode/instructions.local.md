# Local OpenCode overrides (loaded after AGENTS.md files)

This file is loaded through OpenCode's `instructions` array after all discovered `AGENTS.md`
files (including `/Users/balasekar/AGENTS.md` and `~/.codex/AGENTS.md`).

## Corrections to `/Users/balasekar/AGENTS.md`

`/Users/balasekar/AGENTS.md` is an older generic template. Apply its conventional-commit
guidance (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`) and its advice to keep PRs
focused on one concern, but ignore the following stale sections:

- **Fake `@...` custom agents**: `@backend-developer`, `@frontend-developer`,
  `@microservices-architect`, and the other `@agent-name` entries listed there do not exist
  on this machine. Do not mention them as available or attempt to delegate to them.
  OpenCode does not invoke subagents with `@name` syntax; use the `subagent` tool with these
  agent IDs: built-in `general` and `explore`, plus `planner`, `worker`, `tester`, `reviewer`,
  `developer`, and `explorer` (defined in `~/.config/opencode/agents/`).
- **Boilerplate language commands**: the Java/JUnit 5 (`mvn test`), C#/.NET (`dotnet test`),
  and generic build/lint command tables are template placeholders, not facts detected from
  the current repository. Always derive build, test, and lint commands from the active
  repository's own files (repo `AGENTS.md`, `package.json`, `pyproject.toml`, `Makefile`, etc.).
- **Incomplete skill list**: the claim that only five skills are installed is outdated.
  OpenCode automatically discovers skills from `~/.claude/skills` and `~/.agents/skills`.
  Use the `skill` tool to load any matching skill.

## OpenCode multi-harness reminders

- Canonical shared rules live in `~/.codex/AGENTS.md` (loaded via `instructions`, including
  the Portable AI Configuration grant and GitHub identity rules). Do not duplicate or edit
  them here.
- Project-level `AGENTS.md` files inside repositories remain authoritative for repo-specific
  build, test, architecture, and financial-safety rules.
