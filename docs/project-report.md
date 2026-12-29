# CineSeat: project report

Movie ticket booking backend. Report date: 29 December 2026.

## 1. Goal

A clean, production-style backend structure for learning, with a few read APIs, plus safety rules for AI coding agents.

## 2. Stack

| Area | Tools |
|---|---|
| Runtime | Node.js 24, pnpm |
| Framework | Fastify 5, TypeBox |
| Language | TypeScript 7 |
| Database | MongoDB 8 |
| Testing | Vitest, k6 |
| Infra | Docker Compose, Nginx, PM2 |
| Monitoring | Prometheus, Grafana |

## 3. AI guardrails

- One rules file (AGENTS.md) shared by all AI tools.
- A hook script that blocks or asks before risky actions.
- Blocked: deletes, database drops, most git commands, internet access, secrets, files outside the project.
- git status is allowed. Commit and push need permission.
- Tested in Claude Code. Other tools were not tested.

## 4. Backend structure

- src/bootstrap: one file per startup concern.
- src/modules: cities, cinemas, shows (routes, schema, types, service, repository).
- src/database: indexes and seed data.
- src/shared: common errors and constants.
- docker: one compose file per service.

## 5. APIs

- GET /health
- GET /api/v1/cities
- GET /api/v1/cities/{cityId}/cinemas
- GET /api/v1/cinemas/{cinemaId}/shows?date=YYYY-MM-DD
- API docs at /docs

## 6. Checks

- Type check passes.
- 6 of 6 API tests pass.

## 7. Infrastructure

- MongoDB in Docker with a named volume.
- Nginx reverse proxy on port 8080 with Gzip settings. The API works through it. Compressed headers were not checked.
- k6 results go to Prometheus and show in Grafana on port 3001. Data reached Prometheus. The dashboard graphs were not checked.

## 8. Load test results

One process and four processes (PM2) on one 4 core laptop, 30 seconds each. The load tool and database ran on the same machine.

| Users | 1 process, req/s | 4 processes, req/s | p95, 1 to 4 |
|---|---|---|---|
| 50 | 1052 | 1418 | 152 ms to 89 ms |
| 200 | 991 | 2256 | 605 ms to 237 ms |

At 500 and 2000 users many requests could not connect, with one and with four processes. The cause is not confirmed.

## 9. Lessons

- One Node process mostly uses one CPU core.
- Four processes did not give four times the speed.
- Read requests per second together with the error rate.
- Wait for the server to start before testing.
- Users without pauses are far heavier than real users.
- Plan first and approve each step when working with AI agents.

## 10. Next steps

- Find the cause of connection errors (larger listen backlog, realistic test with pauses).
- Booking flow with seat hold (Redis) and no double booking.
- Search with Elasticsearch.
- Login and roles.
- Database password, replica set, CI pipeline.
- Extend the hooks for MongoDB and Docker commands that destroy data.
