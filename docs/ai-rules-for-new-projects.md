# AI rules for new projects (Claude, Cursor, and other agents)

Copy this into the new project as `AGENTS.md`. Claude Code also needs a `CLAUDE.md` that contains only `@AGENTS.md`.

These are written rules. To enforce them, set up the hooks in [project-starter.md](project-starter.md).

## Guardrails

These override everything else.

1. Do not run or change anything without the owner's permission.
2. Share a plan first. Act only after the owner says "okay" or "go", in every mode, including auto mode.
3. Git: `git status` is allowed. `git commit` and `git push` need permission. All other `git` and all `gh` commands are blocked.
4. Never delete database data or structure. Do not touch the database without an instruction.
5. Never delete files, file content, or anything else.
6. Stay inside the project folder. Ask if something outside is needed.
7. No communication outside the project (web, APIs, messages, publishing, telemetry) without permission.
8. Package installs and image downloads need permission.
9. Never read or commit secrets (`.env`, `.env.*`, `secrets/`). List variable names in `.env.example`.
10. If a hook blocks an action, stop and tell the owner. Do not try another way.
11. Give sub-agents these same rules.
12. Report honestly: say what was not run or not checked.

## Communication

| Rule | Meaning |
|---|---|
| Short | Say only what is needed. |
| Simple words | No heavy jargon. |
| Language | English mixed with Roman Urdu. |
| Structure | Bullets or tables, with space between lines. |
| Punctuation | No em-dashes. |

Write all files in English.

## Code

- One file, one job. Flow: route, service, repository.
- Each startup concern has its own file in `bootstrap/`.
- Each module keeps its own types.
- Third-party services go in `integrations/`, with a fake provider by default.
- No database deletes. Mark records inactive.
- Seeds only insert or update, and never run in production.

## Good habits

- Use manual approval mode, not auto mode.
- Run `git status` on its own. Joined with other commands, the hook blocks it.
- Keep the database on a read-only user where possible, and take backups.
- Test the guardrails once in every new project and every tool.
- `docker compose down -v` and volume prune destroy data. Never run them.
