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
