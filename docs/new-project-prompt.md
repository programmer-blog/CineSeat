# New project prompt (reference only)

Not part of this project. Keep it for starting future Node.js and MongoDB backends.

## How to use

1. Copy this file and `project-starter.md` into the new project's `docs/` folder.
2. Open a new AI chat in manual approval mode.
3. Fill in the four blanks and paste the prompt.

The setup has not been tried in a fresh project yet.

## Prompt

```text
Set up a new backend project.

Project name: <name>
What it does: <one or two lines>
First modules (read APIs only): <for example: cities, cinemas, shows>
Package manager: <pnpm or npm>

Step 1, rules and guardrails:
Read docs/project-starter.md and follow its setup section. Do this first.
I will restart the editor and test the guardrails before step 2.

Step 2, plan only:
Propose a plan and folder tree, and save it to docs/plan.md after I approve.

Stack: Node.js LTS, Fastify, TypeScript 7, MongoDB.
Later, only when I ask: Redis, Elasticsearch, Docker, Nginx.

Structure:
- src/server.ts (start and stop only), src/app.ts
- src/bootstrap/: one file per startup concern (env, logger, telemetry, helmet,
  cors, swagger, error handler, database, routes) and an index.ts that calls them in order
- src/modules/<name>/: routes, schema, types, service, repository
- src/integrations/<service>/: types, real client, fake client, index
- src/middlewares/, src/database/ (indexes, seeds), src/shared/ (errors, utils, constants, types)
- scripts/, tests/
- Docker: one folder and one compose file per service under docker/,
  and a root compose.yaml that includes them

Code rules:
- One file, one job. Flow: route, service, repository.
- Types come from the schemas.
- Modules never call a third-party provider directly. The fake provider is the default.
- No database deletes. Mark records inactive.
- Seeds only insert or update, and never run in production.
- Telemetry is off by default. Logs go to the console.
- Secrets only in environment variables, names listed in .env.example.

Work one step at a time. Wait for "okay" or "go" before each step.
Keep replies short.
```
