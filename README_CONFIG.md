# Local Machine AI Setup — Configs & Skills

Canonical copy of all configuration files and AI agent skills.

## Directory Structure

```
LocalMachineAISetup/
  ├── configs/          — Live config files (opencode, codex)
  └── skills/           — Matt Pocock engineering + productivity skills
      ├── engineering/  — code-review, diagnosing-bugs, prototype, etc.
      └── productivity/ — handoff, teach, wayfinder, wizard, etc.
```

## How to Deploy

### Step 1 – Install Skills (run once per machine)

```bash
# Clone this repo to the desired location
mkdir -p ~/src && cd ~/src
git clone git@github.com:balagnanas/LocalMachineAISetup.git LocalMachineAISetup

# Optional: if you want skills symlinked into ~/.codex or opencode:
ln -s $(pwd)/skills/engineering $HOME/.codex/skills/engineering 2>/dev/null || true
ln -s $(pwd)/skills/productivity $HOME/.codex/skills/productivity 2>/dev/null || true
```

### Step 2 – Copy Configs

```bash
# opencode.json
cp configs/opencode.json ~/.config/opencode/opencode.json
restart opencode   # config only loads at startup!

# codex config.toml
cp configs/codex-config.toml ~/.codex/config.toml
```

### Step 3 – Sync New Skills to Any Tool

After pulling latest:

```bash
cd $(pwd)/skills/engineering
for skill in */; do cp -r "../copied/$(basename $skill)" "./"; done
# repeat for productivity
```

## Verifying Installation

Check all skills landed on the target machine:

```bash
ls ~/.codex/skills/engineering/       # 17 engineering skills
ls ~/.codex/skills/productivity/      # 7 productivity skills
ls ~/.config/opencode/skill/           # should also match when deployed
```

## Notes

- Run `/setup-matt-pocock-skills` in your coding agent to wire up issue trackers, triage labels etc.
- No skill file ever needs editing — all repo config lives in plain markdown under `skills/*/SKILL.md`.
- Skills are read-only at run time; only `docs/agents/` is written during setup.
