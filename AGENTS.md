# AGENTS.md

Shared instructions for every AI coding tool in this repository. This is the single source of truth.

## Project

- **Name:** bookmyshow
- **Status:** Initial setup. No application code yet.
- **Scope:** To be defined.
- **Tech stack:** To be decided.

## Commands

None yet. Add build, run, test, and lint commands once the stack is chosen.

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
