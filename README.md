# bookmyshow

## Status

Initial setup. Scope and tech stack are not decided yet.

## Structure

```
bookmyshow/
├── .agents/
│   ├── hooks/guard.ps1  # Shared guard hook
│   └── hooks.json       # Antigravity hooks
├── .claude/
│   └── settings.json    # Claude Code permissions and hooks
├── .codex/
│   └── hooks.json       # Codex hooks
├── .cursor/
│   └── hooks.json       # Cursor / Grok Build hooks
├── docs/
│   ├── ai-tools.md      # How AI tools share this repo
│   └── guardrails.md    # Safety rules for all agents
├── .editorconfig
├── .gitignore
├── AGENTS.md            # Shared rules for all AI tools
├── CLAUDE.md            # Imports AGENTS.md
└── README.md
```

## Getting started

Open this folder in any AI coding tool. Shared rules are in [AGENTS.md](AGENTS.md).

See [docs/ai-tools.md](docs/ai-tools.md) for tool-specific notes.

Setup and run steps will be added once the stack is chosen.
