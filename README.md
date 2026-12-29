# bookmyshow

## Status

Backend boilerplate with read APIs for cities, cinemas, and shows. Tests pass against local MongoDB. Stack: Node.js, Fastify, TypeScript 7, MongoDB, pnpm.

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
│   ├── guardrails.md    # Safety rules for all agents
│   ├── new-project-prompt.md  # Reference only, for future projects
│   ├── plan.md          # Saved backend plan
│   └── project-starter.md  # Reusable setup for new projects
├── docker/mongodb/      # MongoDB compose file
├── src/
│   ├── bootstrap/       # One file per startup concern
│   ├── modules/         # cities, cinemas, shows
│   ├── database/        # Indexes and seed data
│   └── shared/          # Common errors and constants
├── tests/
├── compose.yaml         # Includes the service compose files
├── package.json
├── tsconfig.json
├── .env.example
├── .editorconfig
├── .gitignore
├── AGENTS.md            # Shared rules for all AI tools
├── CLAUDE.md            # Imports AGENTS.md
└── README.md
```

## Getting started

Open this folder in any AI coding tool. Shared rules are in [AGENTS.md](AGENTS.md).

See [docs/ai-tools.md](docs/ai-tools.md) for tool-specific notes.

## Run

Needs Node.js 24+, pnpm, and Docker.

```powershell
pnpm install
docker compose up -d --wait
pnpm seed
pnpm dev
```

API docs: http://127.0.0.1:3000/docs. Tests: `pnpm test` (needs MongoDB running).
