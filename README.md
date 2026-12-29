# CineSeat

## Status

Backend boilerplate with read APIs for cities, cinemas, and shows. Tests pass against local MongoDB. Stack: Node.js, Fastify, TypeScript 7, MongoDB, pnpm.

## Structure

```
cineseat-api/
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
│   ├── ai-rules-for-new-projects.md  # Rules to reuse in other projects
│   ├── ai-tools.md      # How AI tools share this repo
│   ├── guardrails.md    # Safety rules for all agents
│   ├── project-report.md    # What was built (also as .pdf)
│   ├── new-project-prompt.md  # Reference only, for future projects
│   ├── plan.md          # Saved backend plan
│   └── project-starter.md  # Reusable setup for new projects
├── docker/              # mongodb, nginx, prometheus, grafana
├── scripts/             # load-test.mjs, make-pdf.mjs
├── src/
│   ├── bootstrap/       # One file per startup concern
│   ├── modules/         # cities, cinemas, shows
│   ├── database/        # Indexes and seed data
│   └── shared/          # Common errors and constants
├── tests/               # API tests, load/ has the k6 script
├── compose.yaml         # Includes the service compose files
├── ecosystem.config.cjs # PM2, four processes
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

Optional Nginx with Gzip, for local testing: `pnpm nginx:local`, then use http://127.0.0.1:8080. Stop it with `docker compose --profile proxy stop nginx`.

Load test dashboard (needs k6 installed): `pnpm monitoring:local`, then `pnpm load:test --vus 50 --duration 30s`, and open http://127.0.0.1:3001/d/k6-load-test. Stop with `docker compose --profile monitoring stop prometheus grafana`.

Four processes with PM2: `pnpm build`, then `pnpm exec pm2 start ecosystem.config.cjs`. Stop with `pnpm exec pm2 kill`. Set `$env:PM2_HOME = "$PWD\.pm2"` first, so PM2 data stays in the project.

API docs: http://127.0.0.1:3000/docs. Tests: `pnpm test` (needs MongoDB running).
