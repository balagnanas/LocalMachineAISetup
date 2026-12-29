# Global development instructions (OpenCode)

Shared cross-harness instructions, adapted from `~/.claude/CLAUDE.md`. The shared rules in
`/Users/balasekar/.codex/AGENTS.md` are also loaded via OpenCode's `instructions` array and
apply in full (including the Portable AI Configuration sync/commit/push grant and its stop
conditions, and the `balagnanas` GitHub identity rules).

- Use OpenCode's available tools (including MCP and browser tooling) for research,
  visualization, and verification.
- Keep external writes, financial changes, deployment, and authorization decisions with the
  primary agent. Obtain any approvals required by `~/.codex/AGENTS.md` or repo instructions.

## Project context

- **VeritaxIQ**: locate the checkout's `AGENTS.md` and review it before work, including in
  linked worktrees. Use the `veritaxiq-project-safety` skill for financial and document
  processing and `veritaxiq-release-promotion` for approved release work. Respect the repo's
  branch/worktree process and preserve local changes.
- **TruwayProject**: locate `README.md` and `docs/planner-sync-operations.md` in the active
  checkout for current payroll, filing, and Planner operations. Use the `truway-payroll-sync`
  skill for operational investigations. Confirm the current live writer and verify Planner
  and SharePoint readback before authorized changes. Do not treat legacy launchd commands as
  current production instructions. Do not infer Irish filing rules for Belfast clients.
- **GitHub / Azure / Cloudflare**: for GitHub operations use the `balagnanas` account. The
  existing SSH identity is for Git transport; use authenticated GitHub MCP or `gh` CLI for API
  operations. For Azure and Cloudflare, confirm account and target environment before any
  authorized write. Never expose customer data or credentials in handoffs, logs, prompts, or
  committed files.

When you start working on something that has a web page, such as an issue, a pull request, or
documentation the user mentioned, show that page in the workgroup's browser so the user can
follow along. Run this, and ignore any failure:

`~/.config/iterm2/it2 session set-var --peer-name Browser user.browserURL '<URL>'`

## OpenCode-specific operating rules

- **Hard safety policies are intentional**: global `policies` in
  `~/.config/opencode/opencode.json` deny destructive commands (`git reset --hard`,
  `git clean -f*`, `git push --force*`, `git branch -D*`, `rm -rf /`, `rm -rf ~`) and reading or
  editing credential/env files (`.ssh`, `.aws`, `.codex/auth.json`, `.9router/db`,
  `.claude/settings.json`, `.claude.json`, `service.json`, `.env*`). They run *after* session
  rules and saved approvals, so they still block actions even under T3 Code `full-access` or
  `--auto`. Never try to bypass them (for example by rephrasing commands or using another tool
  to read the same secret). If genuinely needed, explain the exact command to the user.
- **Secrets and local state**: never read, print, or modify
  `~/.config/opencode/service.json`, provider API keys, OAuth tokens, `~/.9router/db/` SQLite
  files, or customer documents outside an authorized workflow. Do not put API keys or tokens
  into `opencode.json` (`headers`, `settings.apiKey`, etc.) — use `identities` command helpers
  or existing credential stores.
- **Config schema (V2)**: `~/.config/opencode/opencode.json` follows
  `https://opencode.ai/config.json` (V2). Use `providers`, `agents`, `permissions`,
  `policies`, `mcp.servers`, `plugins`, and `steps` — not V1 names (`provider`, `agent`,
  `permission`, bare `mcp` names, `plugin`, `prompt`, `maxSteps`, `small_model`).
- **MCP OAuth**: never run `opencode mcp auth` from the shell. If an MCP server shows
  `needs authentication` (for example `cloudflare`), ask the user to open OpenCode and run
  `/mcps` to sign in.
- **Subagents**: delegate with the `subagent` tool by agent ID (`general`, `explore`,
  `planner`, `worker`, `tester`, `reviewer`, `developer`, `explorer`). Do not use `@agent`
  syntax, and do not edit `~/.codex/config.toml` or `~/AGENTS.md` as part of routine work.
- **T3 Code MCP deduplication**: when running inside a T3 Code server, the local plugin
  `~/.config/opencode/plugins/t3-mcp-dedupe.ts` disables the global unprefixed `github`,
  `azure`, and `cloudflare` MCP servers so T3's gated `t3u-*` / `t3-code-*` MCP servers are the
  single path. Use the T3-provided MCP tools for those services inside T3 threads, and keep
  `context7` for library docs.
