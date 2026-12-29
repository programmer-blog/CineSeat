# AGENTS.md

Shared instructions for every AI coding tool in this repository. This is the single source of truth.

## Project

- **Name:** bookmyshow
- **Status:** Boilerplate, three read APIs, and seed files are written. Type check and tests pass against local MongoDB.
- **Scope:** Movie ticket booking backend. First: read APIs for cities, cinemas, and shows. Plan: [docs/plan.md](docs/plan.md).
- **Tech stack:** Node.js (LTS), Fastify, TypeScript 7, MongoDB, pnpm. Later: Redis, Elasticsearch, Docker, Nginx.

## Commands

These work once the code and packages are in place.

| Command | Does |
|---|---|
| `pnpm dev` | Run the server with reload |
| `pnpm build` | Compile to `dist/` |
| `pnpm start` | Run the compiled server |
| `pnpm typecheck` | Check types |
| `pnpm test` | Run tests |
| `pnpm seed` | Load sample data (ask the owner first) |
| `pnpm nginx:local` | Start Nginx on port 8080 with Gzip, for local testing |
| `pnpm monitoring:local` | Start Prometheus (9090) and Grafana (3001) |
| `pnpm load:test` | Run k6 and send results to Prometheus (needs k6 installed) |

## Code rules

- One file, one job. Flow: route, service, repository.
- Each module has its own `.types.ts`. Types come from the schemas.
- Everything that runs at startup has its own file in `src/bootstrap/`.
- Modules never call a third-party provider directly. Use `src/integrations/`, with a fake provider by default.
- No business logic in `src/shared/utils`.
- No MongoDB deletes. Mark records as inactive.
- Redis expiry and delete are allowed for cache and seat hold only.
- Seeds only insert or update, and never run in production.
- Telemetry is off by default. Logs go to the console.

## Communication rules

Apply to every response: code, explanation, and discussion.

| Rule | Meaning |
|---|---|
| No over-explaining | Get to the point. Skip extra background. |
| Simple words | Use easy words. Avoid heavy jargon. |
| Chat language | Reply in English mixed with Roman Urdu. |
| Short pieces | No long paragraphs. |
| Structure | Use bullets or tables. |
| Spacing | Leave space between lines. |
| Crisp | Say only what is needed. |
| Punctuation | No em-dashes. Use a comma or a period. |

## Guardrails

These override everything else. Full text and hooks: [docs/guardrails.md](docs/guardrails.md).

1. Do not run or change anything without the owner's permission.
2. Git: `git status` is allowed. `git commit` and `git push` need the owner's permission. All other `git` and all `gh` commands are blocked.
3. Never delete database data or structure. Do not touch the database without an instruction.
4. Never delete files, file content, or anything else.
5. Stay inside the project folder. Ask if something outside is needed.
6. Share a plan first. Create or execute only after the owner approves it with "okay" or "go", in every mode, including auto mode.
7. No communication outside the project (web, APIs, messages, publishing) without the owner's permission.

- Reading and searching inside the project is allowed.
- If a hook blocks an action, stop and tell the owner. Do not try another way.
- When giving work to a sub-agent, include these rules in its task.

## Repository rules

- Write every file in English.
- Do not read or commit secrets (`.env`, `.env.*`, `secrets/`). List variable names in `.env.example`.
- Agree on guidelines before writing application code.

## Shared setup

- Put shared rules in this file, not in tool-specific files.
- Put longer documentation in `docs/` and link it here.
- Before adding a rule, skill, or MCP server, read [docs/ai-tools.md](docs/ai-tools.md).
- Update `README.md` and this file when the structure or commands change.
