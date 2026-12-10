# Installs the visual-tutor skill for Claude Code into ~/.claude/skills/visual-tutor
# Usage (cmd or PowerShell):
#   powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/Veracept/study_with_claude/main/install.ps1 | iex"
# Optional: set VISUAL_TUTOR_DEST to install somewhere else.

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12

$dest = $env:VISUAL_TUTOR_DEST
if (-not $dest) { $dest = Join-Path $HOME '.claude\skills\visual-tutor' }
$url = 'https://github.com/Veracept/study_with_claude/archive/refs/heads/main.zip'
$tmp = Join-Path ([IO.Path]::GetTempPath()) ('visual-tutor-' + [guid]::NewGuid())

try {
    New-Item -ItemType Directory -Path $tmp | Out-Null
    $zip = Join-Path $tmp 'repo.zip'
    Write-Host "Downloading visual-tutor..."
    Invoke-WebRequest -UseBasicParsing -Uri $url -OutFile $zip
    Expand-Archive -Path $zip -DestinationPath $tmp
    $src = Join-Path $tmp 'study_with_claude-main\visual-tutor'
    if (-not (Test-Path (Join-Path $src 'SKILL.md'))) { throw "SKILL.md not found in the download." }
    if (Test-Path $dest) { Remove-Item -Recurse -Force $dest }
    New-Item -ItemType Directory -Force -Path (Split-Path $dest) | Out-Null
    Copy-Item -Recurse -Path $src -Destination $dest
    Write-Host "Installed visual-tutor to $dest"
    Write-Host "Restart Claude Code (or open a new session) to use it."
}
finally {
    if (Test-Path $tmp) { Remove-Item -Recurse -Force $tmp }
}
