#!/usr/bin/env bash
# Installs the visual-tutor skill for Claude Code into ~/.claude/skills/visual-tutor
# Usage:
#   curl -fsSL https://raw.githubusercontent.com/Veracept/study_with_claude/main/install.sh | bash
# Optional: set VISUAL_TUTOR_DEST to install somewhere else.
set -euo pipefail

dest="${VISUAL_TUTOR_DEST:-$HOME/.claude/skills/visual-tutor}"
url="https://github.com/Veracept/study_with_claude/archive/refs/heads/main.tar.gz"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

echo "Downloading visual-tutor..."
curl -fsSL "$url" | tar -xz -C "$tmp"
src="$tmp/study_with_claude-main/visual-tutor"
[ -f "$src/SKILL.md" ] || { echo "SKILL.md not found in the download." >&2; exit 1; }

rm -rf "$dest"
mkdir -p "$(dirname "$dest")"
cp -R "$src" "$dest"
echo "Installed visual-tutor to $dest"
echo "Restart Claude Code (or open a new session) to use it."
