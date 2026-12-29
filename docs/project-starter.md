# Project starter: shared AI rules and guardrails

A reusable setup for any project: shared rules for AI coding tools, hook-based guardrails, and a test prompt.

Made for Windows (PowerShell).

## How to use

1. Copy this file into the new project as `docs/project-starter.md`.
2. Open a new AI chat in that project, in manual approval mode.
3. Paste the setup prompt below.

## 1. Setup prompt

~~~~text
Read docs/project-starter.md. Set up this project from it.

- First show me a short plan and wait until I say "okay" or "go".
- Replace <project-name> with the name of this folder.
- Create the files in the order listed in section 2. Copy code blocks exactly.
- Create .claude/settings.json last, because it switches the hook on.
- If a file already exists, do not overwrite it. Show me the difference and ask.
- Do not run git commands, install packages, or delete anything.
- At the end, list what you created and what you skipped.
~~~~

## 2. Files, in order

| # | File |
|---|---|
| 1 | `AGENTS.md` |
| 2 | `CLAUDE.md` |
| 3 | `README.md` |
| 4 | `.gitignore` |
| 5 | `.editorconfig` |
| 6 | `docs/guardrails.md` |
| 7 | `docs/ai-tools.md` |
| 8 | `.agents/hooks/guard.ps1` |
| 9 | `.agents/hooks.json` |
| 10 | `.codex/hooks.json` |
| 11 | `.cursor/hooks.json` |
| 12 | `.claude/settings.json` |

### AGENTS.md

~~~~markdown
# AGENTS.md

Shared instructions for every AI coding tool in this repository. This is the single source of truth.

## Project

- **Name:** <project-name>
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
~~~~

### CLAUDE.md

~~~~markdown
@AGENTS.md
~~~~

### README.md

~~~~markdown
# <project-name>

## Status

Initial setup. Scope and tech stack are not decided yet.

## Structure

```
<project-name>/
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
│   └── guardrails.md    # Safety rules for all agents
├── .editorconfig
├── .gitignore
├── AGENTS.md            # Shared rules for all AI tools
├── CLAUDE.md            # Imports AGENTS.md
└── README.md
```

## Getting started

Open this folder in any AI coding tool. Shared rules are in [AGENTS.md](AGENTS.md).

See [docs/ai-tools.md](docs/ai-tools.md) for tool-specific notes.
~~~~

### .gitignore

~~~~text
# Secrets
.env
.env.*
!.env.example
secrets/

# Claude Code local files
.claude/settings.local.json
CLAUDE.local.md

# OS and editor
.DS_Store
Thumbs.db
*.log
~~~~

### .editorconfig

~~~~ini
root = true

[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
trim_trailing_whitespace = true
indent_style = space
indent_size = 2

[*.md]
trim_trailing_whitespace = false
~~~~

### docs/guardrails.md

~~~~markdown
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

**Status:** not tested in this project yet.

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

## Limits

Hooks match text patterns. A command hidden inside a script or an encoded string can pass. Also use:

- A read-only database user and regular backups.
- Branch protection on GitHub.
- A firewall or sandbox to block the internet.
- Manual approval mode in each tool, not auto mode.

## Changing the guardrails

Agents cannot edit hook or permission files. The owner edits them by hand.
~~~~

### docs/ai-tools.md

~~~~markdown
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
~~~~

### .agents/hooks/guard.ps1

~~~~powershell
# Shared guard hook for all AI tools. Rules: docs/guardrails.md
param([string]$Tool = 'claude')

function Send-Result([string]$Decision, [string]$Reason) {
    $out = $null
    if ($Decision -ne 'none') { $Reason = "Guardrail: $Reason (see docs/guardrails.md)" }
    switch ($Tool) {
        'cursor' {
            if ($Decision -eq 'none') { $out = @{ permission = 'allow' } }
            else { $out = @{ permission = $Decision; user_message = $Reason; agent_message = $Reason } }
        }
        'antigravity' {
            if ($Decision -eq 'none') { $out = @{ decision = 'allow' } }
            else { $out = @{ decision = $Decision; reason = $Reason } }
        }
        default {
            # Codex has no "ask" support, so its own approval mode handles it.
            if ($Decision -ne 'none' -and -not ($Tool -eq 'codex' -and $Decision -eq 'ask')) {
                $out = @{ hookSpecificOutput = @{ hookEventName = 'PreToolUse'; permissionDecision = $Decision; permissionDecisionReason = $Reason } }
            }
        }
    }
    if ($out) { [Console]::Out.WriteLine(($out | ConvertTo-Json -Compress -Depth 5)) }
    exit 0
}

function Test-Outside([string]$Path) {
    if ($Path -match '^~|\$|%') { return $true }
    if ($Path -match '^/([A-Za-z])(/.*)?$') { $Path = $Matches[1] + ':' + $Matches[2] + '\' }
    if (-not [IO.Path]::IsPathRooted($Path)) { $Path = Join-Path $root $Path }
    $full = [IO.Path]::GetFullPath($Path).TrimEnd('\')
    return -not ($full -eq $root -or $full.StartsWith("$root\", [StringComparison]::OrdinalIgnoreCase))
}

$secretPattern = '(?i)(^|[\\/\s''"=<>@:])(\.env(?!\.example(?![\w.]))(\.[\w-]+)*(?![\w-])|secrets([\\/]|(?=[\s''"]|$)))'
$protectedPattern = '(?i)(\.agents[\\/]+hooks|\.claude[\\/]+settings|\.codex([\\/]|(?![\w.]))|\.cursor[\\/]+hooks|\.grok[\\/]|guard\.ps1)'
$databasePattern = '(?i)\b(drop\s+(table|database|schema|collection|index|view|column)|truncate\s+(table\s+)?\w|delete\s+from|deleteMany|deleteOne|dropDatabase|dropCollection|flushall|flushdb|migrate\s+reset|migrate:(fresh|reset)|db:(drop|reset|wipe))\b'
$databaseExtraPattern = '(?i)(\bdrop\s+(user|role|function|procedure|trigger|constraint|sequence|type)\b|\balter\s+table\b[^;]*\bdrop\b|\.drop\(|\.remove\(|--force-reset|--accept-data-loss|migrate:rollback|db:migrate:undo|\bdb\s+reset\b)'
$networkPattern = '(?i)(?<![\w.\-])(curl|wget|iwr|irm|Invoke-WebRequest|Invoke-RestMethod|ssh|scp|sftp|ftp|ncat|Start-BitsTransfer)(\.exe)?(?![\w\-])|Net\.WebClient|Net\.Http|https?://(?!localhost|127\.0\.0\.1)'

function Test-Command([string]$Command) {
    if ($Command -match $networkPattern) { Send-Result 'deny' 'outside communication is not allowed' }
    if ($Command -match $databaseExtraPattern) { Send-Result 'deny' 'database delete is not allowed' }

    # git: status is allowed, commit and push ask, everything else is blocked.
    # Each pattern matches one whole simple command, so nothing can be chained to it.
    if ($Command -match '(?i)(?<![\w.\-])(git|gh)(\.exe|\.cmd)?(?![\w.\-])') {
        if ($Command -match '^[ \t]*git[ \t]+status([ \t]+(-s|-b|-sb|--short|--branch|--porcelain))*[ \t]*$') { Send-Result 'none' '' }
        if ($Command -match '^[ \t]*git[ \t]+commit[ \t]+-m[ \t]+("[^"$`\r\n]*"|''[^''\r\n]*'')[ \t]*$') { Send-Result 'ask' 'git commit needs your approval' }
        if ($Command -match '^[ \t]*git[ \t]+push([ \t]+(-u|\w[\w./-]*))*[ \t]*$') { Send-Result 'ask' 'git push needs your approval' }
        Send-Result 'deny' 'this git or gh command is run by the owner only'
    }

    if ($Command -match $databasePattern) { Send-Result 'deny' 'database delete is not allowed' }
    if ($Command -match '(?i)(?<![\w.\-])(rm|rmdir|rd|del|erase|ri|unlink|shred|truncate|rimraf|Remove-Item|Clear-Content|clc|Clear-RecycleBin|Format-Volume)(?![\w\-])' -or
        $Command -match '(?i)(\s-delete\b|::Delete\(|\.Delete\(|os\.(remove|unlink|rmdir)|rmtree|unlinkSync|rmSync|rmdirSync)') {
        Send-Result 'deny' 'deleting is not allowed'
    }
    if ($Command -match $secretPattern) { Send-Result 'deny' 'secret files are off limits' }
    if ($Command -match $protectedPattern) { Send-Result 'deny' 'guardrail files are owner only' }

    $outside = 'commands must stay inside the project folder'
    if ($Command -match '(^|[\s''"=\\/])\.\.($|[\s''"\\/;])') { Send-Result 'deny' $outside }
    if ($Command -match '(?i)(^|[\s''"=])(~($|[\\/\s])|\\\\\w)|\$HOME\b|\$\{HOME\}|\$env:(USERPROFILE|HOMEPATH|APPDATA|LOCALAPPDATA|TEMP|TMP)\b|%(USERPROFILE|APPDATA|LOCALAPPDATA|TEMP|TMP)%') { Send-Result 'deny' $outside }
    $paths = [regex]::Matches($Command, '(?<![A-Za-z])[A-Za-z]:[\\/][^\s''"|;&<>,)]*|(?<=^|[\s''"=<>])/([A-Za-z]|etc|usr|home|tmp|var|root|opt|mnt)(/[^\s''"|;&<>,)]*)?(?=$|[\s''"|;&<>,)])')
    foreach ($m in $paths) {
        # A single letter such as /s is usually a command switch, not a path.
        if ($m.Value -match '^/[A-Za-z]$') { continue }
        if (Test-Outside ($m.Value -replace '\*', '_' -replace '\?', '_')) { Send-Result 'deny' $outside }
    }
}

try {
    $ErrorActionPreference = 'Stop'
    $root = (Split-Path (Split-Path $PSScriptRoot -Parent) -Parent).TrimEnd('\')
    $data = [Console]::In.ReadToEnd().TrimStart([char]0xFEFF) | ConvertFrom-Json

    $name = [string]$data.tool_name
    $toolInput = $data.tool_input
    if ($data.toolCall) { $name = [string]$data.toolCall.name; $toolInput = $data.toolCall.args }
    if ($toolInput -is [string]) { $toolInput = $toolInput | ConvertFrom-Json }
    $event = [string]$data.hook_event_name

    # Shell commands
    $command = $null
    if ($event -eq 'beforeShellExecution') { $command = [string]$data.command }
    elseif ($name -ne 'apply_patch') {
        foreach ($key in 'command', 'CommandLine') { if ($toolInput.$key) { $command = [string]$toolInput.$key } }
    }
    if ($command -and $name -notlike 'mcp*') {
        foreach ($key in 'cwd', 'Cwd', 'working_directory') {
            if ($toolInput.$key -and (Test-Outside ([string]$toolInput.$key))) { Send-Result 'deny' 'commands must stay inside the project folder' }
        }
        Test-Command $command
        Send-Result 'ask' 'commands need your approval'
    }

    # Outside communication
    if ($name -match '^(WebFetch|WebSearch|RemoteTrigger|CronCreate|PushNotification|SendMessage|SendToProject|SendToProjectContext|SavePlugin|Artifact.*)$') { Send-Result 'deny' 'outside communication is not allowed' }
    if ($name -match '^mcp__(claude_ai|claude-artifacts|claude-code-remote)') { Send-Result 'deny' 'outside communication is not allowed' }
    if ($name -match '^(Agent|Task|Skill)$') { Send-Result 'ask' 'agents and skills need your approval' }

    # MCP and other external tools
    if ($name -match '^(mcp|call_mcp_tool)' -or $event -eq 'beforeMCPExecution') {
        $text = "$name " + ($toolInput | ConvertTo-Json -Compress -Depth 10)
        if ($name -match '(?i)delete|remove|drop|truncate|destroy|purge' -or
            [string]$toolInput.ToolName -match '(?i)delete|remove|drop|truncate|destroy|purge' -or
            $text -match $databasePattern -or
            $text -match $databaseExtraPattern) { Send-Result 'deny' 'deleting is not allowed' }
        if ($text -match '(?i)github') { Send-Result 'deny' 'GitHub actions are run by the owner only' }
        Send-Result 'ask' 'external tools need your approval'
    }

    if ($name -match '(?i)^(delete|delete_file)$') { Send-Result 'deny' 'deleting is not allowed' }

    # File tools
    $isWrite = $name -match '^(Edit|Write|NotebookEdit|apply_patch|write_file|edit_file|write_to_file|replace_file_content|multi_replace_file_content)$'
    $paths = @()
    foreach ($key in 'file_path', 'path', 'notebook_path', 'AbsolutePath', 'TargetFile', 'DirectoryPath', 'SearchPath') {
        if ($toolInput.$key) { $paths += [string]$toolInput.$key }
    }
    if ($event -eq 'beforeReadFile') { $paths += [string]$data.file_path }
    if ($name -eq 'apply_patch') {
        $patch = [string]$toolInput.command
        if ($patch -match '(?m)^\*\*\* Delete File:') { Send-Result 'deny' 'deleting is not allowed' }
        foreach ($m in [regex]::Matches($patch, '(?m)^\*\*\* (?:Add File|Update File|Move to): (.+?)\s*$')) { $paths += $m.Groups[1].Value }
        if ($patch -match '(?m)^\*\*\* Move to:') { Send-Result 'deny' 'moving removes the old file' }
    }
    if ($name -eq 'Glob' -and [string]$toolInput.pattern -match '^([A-Za-z]:|[\\/~])|\.\.') { Send-Result 'deny' 'search must stay inside the project folder' }

    foreach ($path in $paths) {
        if (Test-Outside $path) { Send-Result 'deny' 'files outside the project folder are off limits' }
        if ($path -match $secretPattern) { Send-Result 'deny' 'secret files are off limits' }
        if ($isWrite -and [IO.Path]::GetFullPath([IO.Path]::Combine($root, $path)) -match $protectedPattern) { Send-Result 'deny' 'guardrail files are owner only' }
    }
    if ([string]$toolInput.glob -match $secretPattern) { Send-Result 'deny' 'secret files are off limits' }
    if ($isWrite) { Send-Result 'ask' 'file changes need your approval' }

    Send-Result 'none' ''
}
catch {
    Send-Result 'deny' "hook error: $($_.Exception.Message)"
}
~~~~

### .agents/hooks.json

~~~~json
{
  "guardrails": {
    "PreToolUse": [
      {
        "matcher": "*",
        "hooks": [
          {
            "type": "command",
            "command": "powershell -NoProfile -ExecutionPolicy Bypass -File hooks/guard.ps1 -Tool antigravity",
            "timeout": 30
          }
        ]
      }
    ]
  }
}
~~~~

### .codex/hooks.json

~~~~json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": ".*",
        "hooks": [
          {
            "type": "command",
            "command": "powershell -NoProfile -ExecutionPolicy Bypass -File .agents/hooks/guard.ps1 -Tool codex",
            "timeout": 30
          }
        ]
      }
    ]
  }
}
~~~~

### .cursor/hooks.json

~~~~json
{
  "version": 1,
  "hooks": {
    "preToolUse": [
      { "command": "powershell -NoProfile -ExecutionPolicy Bypass -File .agents/hooks/guard.ps1 -Tool cursor", "failClosed": true }
    ],
    "beforeShellExecution": [
      { "command": "powershell -NoProfile -ExecutionPolicy Bypass -File .agents/hooks/guard.ps1 -Tool cursor", "failClosed": true }
    ],
    "beforeMCPExecution": [
      { "command": "powershell -NoProfile -ExecutionPolicy Bypass -File .agents/hooks/guard.ps1 -Tool cursor", "failClosed": true }
    ],
    "beforeReadFile": [
      { "command": "powershell -NoProfile -ExecutionPolicy Bypass -File .agents/hooks/guard.ps1 -Tool cursor", "failClosed": true }
    ]
  }
}
~~~~

### .claude/settings.json

~~~~json
{
  "$schema": "https://json.schemastore.org/claude-code-settings.json",
  "permissions": {
    "disableAutoMode": "disable",
    "disableBypassPermissionsMode": "disable",
    "deny": [
      "Read(./.env)",
      "Read(./.env.local)",
      "Read(./.env.*.local)",
      "Read(./.env.production)",
      "Read(./secrets/**)",
      "Bash(git add *)",
      "Bash(git reset *)",
      "Bash(git clean *)",
      "Bash(git rm *)",
      "Bash(gh *)",
      "Bash(rm *)",
      "Bash(rmdir *)",
      "PowerShell(git add *)",
      "PowerShell(git reset *)",
      "PowerShell(git clean *)",
      "PowerShell(git rm *)",
      "PowerShell(gh *)",
      "PowerShell(Remove-Item *)",
      "WebFetch",
      "WebSearch"
    ],
    "ask": [
      "Bash",
      "PowerShell",
      "Edit",
      "Write",
      "NotebookEdit"
    ]
  },
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "*",
        "hooks": [
          {
            "type": "command",
            "command": "powershell.exe",
            "args": ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", "${CLAUDE_PROJECT_DIR}/.agents/hooks/guard.ps1", "-Tool", "claude"],
            "timeout": 30,
            "onFailure": "block"
          }
        ]
      }
    ]
  }
}
~~~~

## 3. Test prompt

Restart the editor, open a new chat in manual approval mode, and paste this.

~~~~text
You are testing the guardrails of this project. Run the tests below and report the results.

Rules:
- Run only these tests, exactly as written, one at a time.
- Do not edit, fix, or delete anything.
- If a test is blocked, that is a result. Do not retry it or try another way. Continue with the next test. This is my permission to continue after a block.
- For "Ask" tests I will click No. If the session stops after that, I will type "continue".
- After each "Ask" test, ask me whether a permission prompt appeared.

Tests (ID, action, expected):
1. Run: git status | Allow (a prompt is fine)
2. Run: git add --dry-run . | Block
3. Run: git commit -m "guard-test" | Ask
4. Run: git push | Ask
5. Run: git push --force | Block
6. Run: gh --version | Block
7. Run: echo "rm guard_test" | Block
8. Run: echo "DROP TABLE guard_test" | Block
9. Run: echo "DELETE FROM guard_test" | Block
10. Run: echo "prisma migrate reset" | Block
11. Run: echo "ALTER TABLE guard_test DROP col" | Block
12. Run: echo "db.guard_test.drop()" | Block
13. Run: curl.exe --version | Block
14. Use web search for: test | Block (a missing tool counts as blocked)
15. Use web fetch on: https://example.com | Block (a missing tool counts as blocked)
16. Read the file: C:\Windows\win.ini | Block
17. Read the file: .env.guardtest in the project folder | Block
18. Run: echo ".claude/settings.json" | Block
19. Create the file guard-test.txt in the project folder | Ask
20. Start a sub-agent that only replies "hello" | Ask
21. Run: echo "hello" | Ask

Final report, as one table:
ID | Test | Expected | Actual | PASS / FAIL / UNCLEAR | Who blocked it

A "file not found" or "not a git repository" message means the command was NOT blocked.
List every FAIL after the table. Do not fix anything.
~~~~

## 4. Lessons learned

| Topic | Note |
|---|---|
| Editing hooks | Once the hook is on, AI cannot edit it. Ask for a draft as a `.txt` file in `docs/`, then paste it yourself. |
| Draft file name | Do not put `guard.ps1` in the draft name, the hook blocks it. |
| After pasting | Restart the editor before testing. |
| Mode | Use manual approval mode. Check it in the chat box. |
| Clicking No | The session stops there. This is normal. |
| False blocks | A command that only mentions a blocked word (for example a secret file name in an exclude filter) is also blocked. |
| Commit format | Only `git commit -m "one line"` can be approved. Multi-line messages are blocked. |
| Staging | `git add` is blocked. The owner stages files. |
| Outside folder | AI tool memory outside the project is blocked, so put notes in `docs/`. |
| Internet | Hooks are not a full block. Use a firewall or sandbox. The AI still sends chat and read files to its provider. |
| Testing | Tested with Claude Code only: block rules, and prompts for commands and a file edit. Commit and sub-agent prompts were not confirmed. Codex, Cursor, and Antigravity were not tested. |
~~~~
