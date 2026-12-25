# Project Brief

This project is about a broker platform where we ( @Mystify7777 @itzskgithub @manishkumar9525) will be making this project from scratch and use minimal amount of Ai.

[Progress checklist](progress.md) · [Development log](logs.md)

Fill in each section when the team agrees on it.

## Problem and goals

<!-- Add agreed details here. -->

## First release and future ideas

<!-- Add agreed details here. -->

## User profiles and permissions

<!-- Add agreed details here. -->

## Landing page and wireframes

<!-- Add agreed details here. -->

## Core features

<!-- Add agreed details here. -->

## Customer and broker workflows

<!-- Add agreed details here. -->

## Technology stack

<!-- Add agreed details here. -->

## Architecture and diagrams

<!-- Add agreed details here. -->

## Database schema

<!-- Add agreed details here. -->

## API

<!-- Add agreed details here. -->

## Security and privacy

<!-- Add agreed details here. -->

## Local setup

<!-- Add agreed details here. -->

## Testing

<!-- Add agreed details here. -->

## Deployment

<!-- Add agreed details here. -->

## Before committing

Install the [pre-commit check](pre-commit) once per clone from the repository root in Git Bash or sh. If you already use custom hooks, integrate the check into your existing hook instead.

```sh
hook=$(git rev-parse --git-path hooks/pre-commit)
if [ -e "$hook" ]; then
  echo "Existing hook found. Merge the check manually."
else
  mkdir -p "$(dirname "$hook")" && cp pre-commit "$hook" && chmod +x "$hook"
fi
```

Stage your changes, then run `sh autolog.sh "Short summary"`. Review the staged entry in logs.md and commit. The hook pauses commits without a new log bullet.
