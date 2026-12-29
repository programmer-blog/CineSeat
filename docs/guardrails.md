# Guardrails

Apply to every AI tool, agent, and sub-agent in this repository. Only the owner can change them.

## Rules

| # | Rule |
|---|---|
| 1 | Do not run or change anything without the owner's permission. |
| 2 | `git status` is allowed. `git commit` and `git push` need the owner's permission. All other `git` commands (add included) and all `gh` commands are blocked. |
| 3 | Never delete database data or structure. Do not touch the database without an instruction. |
| 4 | Never delete files or anything else. Removing a file's content counts as deleting. |
| 5 | Stay inside the project folder. Ask if something outside is needed. |
| 6 | Share a plan first. Create or execute only after the owner approves it with "okay" or "go", in every mode, including auto mode. |
| 7 | No communication outside the project (web, APIs, messages, publishing) without the owner's permission. |

- Reading and searching inside the project is allowed.
- Secrets (`.env`, `.env.*`, `secrets/`) are never read. `.env.example` is allowed.
- Deploy, publish, and package install need approval.
- If a hook blocks an action, stop and tell the owner. Do not try another way.
- When giving work to a sub-agent, include these rules in its task.

## Hooks

**Status:** tested in Claude Code. Block rules work. "Ask" prompts are confirmed for commands (`echo`, `git push`) and a file edit, in manual approval mode. Prompts for `git commit` and sub-agents are not tested separately. Other tools are not tested.

One script, `.agents/hooks/guard.ps1`, serves all tools.

| Check | Action |
|---|---|
| `git status` (Claude Code still asks, from its permission rules) | Allow |
| `git commit -m` and a plain `git push` | Ask |
| All other `git` commands and all `gh` commands | Block |
| Network commands, web tools, claude.ai connectors, publishing, messages | Block |
| Sub-agents and skills | Ask |
| Delete commands and delete tools | Block |
| Database delete (`DROP`, `TRUNCATE`, `DELETE FROM`, and similar) | Block |
| Access outside the project folder | Block |
| Secret files | Block |
| Editing hook or permission files | Block |
| Other commands, file changes, and MCP tools | Ask |
| Script error | Block |

| Tool | Hook config | Limits |
|---|---|---|
| Claude Code | `.claude/settings.json` | Also has permission rules as a second layer. |
| Codex | `.codex/hooks.json` | No "ask" support. Use Codex approval mode. Project must be trusted. |
| Cursor / Grok Build | `.cursor/hooks.json` | "Ask" works for shell and MCP only, not file edits. |
| Antigravity | `.agents/hooks.json` | A crashed or timed out hook allows the action. |

Only the script itself was tested. Test each tool once before relying on it.

## Limits

Hooks match text patterns. A command hidden inside a script or an encoded string can pass. Also use:

- A read-only database user and regular backups.
- Branch protection on GitHub.
- Manual approval mode in each tool, not auto mode.

## Changing the guardrails

Agents cannot edit hook or permission files. The owner edits them by hand.
