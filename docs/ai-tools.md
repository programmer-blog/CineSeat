# AI tool setup

How this repository is shared across AI coding tools. Last checked: 2026-12-28.

## What goes where

| Item | Location |
|---|---|
| Rules and project facts | `AGENTS.md` |
| Longer documentation | `docs/` |
| Skills | `.agents/skills/<name>/SKILL.md` |
| Editor formatting | `.editorconfig` |

## Tool support

| Tool | Instructions | Notes |
|---|---|---|
| Claude Code | `CLAUDE.md`, which imports `AGENTS.md` | Does not list `.agents/skills/`. Copy skills to `.claude/skills/`. |
| Codex | `AGENTS.md` | Reads `.agents/skills/`. |
| Cursor / Grok Build | `AGENTS.md` | Reports differ on Grok. Test before relying on it. |
| Antigravity | `AGENTS.md` | Reads `.agents/skills/`. |

Test any other tool by asking it to list the project rules.

## Not shared

These have no common format, so each tool needs its own file.

- **Permissions and hooks:** each tool has its own config, all calling one guard script. See [guardrails.md](guardrails.md).
- **MCP servers:** none yet. When added, keep the same server list in each file:

| Tool | MCP config |
|---|---|
| Claude Code | `.mcp.json` |
| Codex | `.codex/config.toml` |
| Cursor | `.cursor/mcp.json` |

Check the current docs of any other tool before adding its MCP config.
