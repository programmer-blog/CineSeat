# Plan: backend boilerplate with three read APIs

Status: saved plan. No code written yet. Each step starts only after the owner says "okay" or "go".

## Context

The goal is a clean backend structure for a movie ticket booking app, with small files and a few sample APIs, not the whole product. It is for learning, at production level.

## Stack

| Part | Choice |
|---|---|
| Runtime | Node.js (LTS) |
| Framework | Fastify |
| Language | TypeScript 7 |
| Database | MongoDB |
| Later | Redis, Elasticsearch, Docker |
| Open | npm or pnpm (choose before installing) |

Suggested, not yet confirmed: TypeBox for validation, Vitest for tests.

## APIs

| API | Returns |
|---|---|
| `GET /api/v1/cities` | List of cities |
| `GET /api/v1/cities/:cityId/cinemas` | Cinemas in a city |
| `GET /api/v1/cinemas/:cinemaId/shows?date=` | Shows in a cinema |

## Code rules

- One file, one job. Flow: route, service, repository.
- Each module has its own `.types.ts`. Types come from the schemas.
- Everything that runs at startup has its own file in `bootstrap/`.
- Telemetry is off by default and loads before Fastify and MongoDB.
- Modules never call a third-party provider directly. They use `integrations/`, with a fake provider by default.
- No business logic in `shared/utils`.
- No MongoDB deletes. Mark records as inactive.
- Redis expiry and delete are allowed for cache and seat hold only (may change later).
- Seeds only insert or update, and refuse to run in production.
- Logs go to the console.
- Secrets live in environment variables. List their names in `.env.example`.

## Steps

1. Choose npm or pnpm. Create `package.json`, `tsconfig.json`, `.env.example`.
2. Install packages (needs internet and approval). Check that the tools work with TypeScript 7.
3. `server.ts`, `app.ts`, `bootstrap/`.
4. Cities module, then cinemas, then shows.
5. MongoDB indexes and seed data.
6. Tests. Update `README.md` and `AGENTS.md`.

## Owner tasks

- Provide a local MongoDB (install or Docker).
- Paste a hook fix, to be drafted as a text file in `docs/`: block `findOneAndDelete`, `findByIdAndDelete`, `_delete_by_query`, `docker compose down -v`, `docker volume prune`, `docker system prune`.
- Run git commands (`git status` is allowed for AI, `commit` and `push` need permission).

## Verification

- Type check and tests pass.
- The server starts and connects to MongoDB.
- After seeding, all three APIs return data. A bad id gives a clear error.
- Running the seed twice creates no duplicates.

## Docker (later)

One folder and one compose file per service. A root `compose.yaml` only includes them.

```text
compose.yaml              main file, include only
compose.dev.yaml          development overrides (ports, hot reload)
compose.prod.yaml         production overrides (limits, restart)
.dockerignore
docker/
  app/                    compose.yaml, Dockerfile
  mongodb/                compose.yaml, init/ (first-run setup, read-only user)
  redis/                  compose.yaml, redis.conf
  elasticsearch/          compose.yaml, elasticsearch.yml
  nginx/                  compose.yaml, nginx.conf
```

- A new service is a new folder plus one `include` line.
- `include` needs Docker Compose 2.20 or newer.
- App, MongoDB and Redis start by default. Elasticsearch uses the `search` profile, Nginx the `proxy` profile.
- Pin image versions. Do not use `latest`.
- Keep data in named volumes. Give every service a healthcheck.
- Passwords live in `.env`, not in compose files.
- Do not expose database ports in production.
- Never run `down -v` or volume prune. Both destroy data.
- Order: MongoDB, app Dockerfile, Redis, Elasticsearch, Nginx.

## Tree structure

`(later)` means it is added only when needed.

```text
cineseat-api/
├── src/
│   ├── server.ts
│   ├── app.ts
│   ├── bootstrap/
│   │   ├── index.ts
│   │   ├── env.ts
│   │   ├── logger.ts
│   │   ├── telemetry.ts
│   │   ├── helmet.ts
│   │   ├── cors.ts
│   │   ├── swagger.ts
│   │   ├── error-handler.ts
│   │   ├── mongodb.ts
│   │   ├── redis.ts              (later)
│   │   ├── elasticsearch.ts      (later)
│   │   └── routes.ts
│   ├── modules/
│   │   ├── cities/
│   │   │   ├── cities.routes.ts
│   │   │   ├── cities.schema.ts
│   │   │   ├── cities.types.ts
│   │   │   ├── cities.service.ts
│   │   │   └── cities.repository.ts
│   │   ├── cinemas/              (same files; .cache.ts and .search.ts later)
│   │   ├── shows/                (same files)
│   │   └── auth/                 (later)
│   ├── integrations/             (later: email, whatsapp, sms, payment)
│   ├── middlewares/              (later: authenticate, authorize)
│   ├── database/
│   │   ├── indexes/
│   │   └── seeds/
│   │       ├── data/
│   │       └── seed.ts
│   └── shared/
│       ├── errors/
│       ├── utils/
│       ├── constants/
│       └── types/
├── scripts/
├── tests/
├── docker/                       (later)
├── logs/                         (later, local only, not in git)
├── docs/
├── .agents/  .claude/  .codex/  .cursor/
├── compose.yaml                  (later)
├── compose.dev.yaml              (later)
├── compose.prod.yaml             (later)
├── .dockerignore                 (later)
├── .env.example
├── package.json
├── tsconfig.json
├── AGENTS.md
├── CLAUDE.md
└── README.md
```
