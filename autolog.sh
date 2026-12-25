#!/bin/sh
set -eu
cd "$(git rev-parse --show-toplevel)"
git diff --quiet -- logs.md || { echo "Review and stage your edits to logs.md first."; exit 1; }
git diff --cached --quiet -- . ':!logs.md' && { echo "Stage your changes first."; exit 1; }
summary=$(printf '%s' "$*" | tr '\r\n' '  ')
case "$summary" in *[![:space:]]*) ;; *) echo 'Provide a short summary.'; exit 1;; esac
stamp=$(date -u "+$(tail -1 .logs | tr -d '\r')")
author=$(git config user.name || echo Contributor)
count=$(git diff --cached --name-only -- . ':!logs.md' | wc -l | tr -d ' ')
printf '%s | %s | %s | Files changed: %s\n' "- $stamp" "$author" "$summary" "$count" >> logs.md
git add -- logs.md
