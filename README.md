# Project Brief

This project is about a broker platform where we ( @Mystify7777 @itzskgithub @manishkumar9525) will be making this project from scratch and use minimal amount of Ai.

[Progress checklist](progress.md) · [Development log](logs.md)

Fill in each section when the team agrees on it.

## Problem and goals

<!-- Add agreed details here. -->

## First release and future ideas

<!-- Add agreed details here. -->

## User profiles and permissions

### 1. User Roles

TrustMe will initially support the following roles:

**Guest**
- Can browse publicly available listings.
- Can view public broker profiles.
- Must register or log in to access protected features.

**Customer**
- Can manage their own profile.
- Can browse and search listings.
- Can contact brokers.
- Can submit and manage their own requests and offers.

**Broker**
- Can manage their own broker profile.
- Can create, update and manage their own listings.
- Can respond to customer requests.
- Can communicate with interested customers.
- Must satisfy the platform's broker verification requirements.

**Admin**
- Can manage user accounts.
- Can review broker verification requests.
- Can moderate listings and reported content.
- Can manage platform-level access and permissions.

### 2. Permissions

| Permission | Guest | Customer | Broker | Admin |
|---|---|---|---|---|
| View public listings | Yes | Yes | Yes | Yes |
| Search listings | Yes | Yes | Yes | Yes |
| Manage own profile | No | Yes | Yes | Yes |
| Create listings | No | No | Yes | Yes |
| Edit own listings | No | No | Yes | Yes |
| Contact brokers | No | Yes | Yes | Yes |
| Manage own offers | No | Yes | Yes | Yes |
| Verify brokers | No | No | No | Yes |
| Manage users | No | No | No | Yes |
| Moderate listings | No | No | No | Yes |

### 3. Public Profile Fields

The following information may be visible to other users:

- Display name
- Profile picture
- Public bio
- City or general location
- Broker verification status (for brokers)

### 4. Private Profile Fields

The following information must not be publicly accessible:

- Email address
- Phone number
- Password and authentication credentials
- Government identification documents
- Private verification documents
- Account security information

Passwords must never be exposed or stored in plain text.

### 5. Access and Privacy Rules

- Users can update their own profile information.
- Users cannot modify another user's private information.
- Admin access to sensitive information must be restricted to authorized operations.
- Private contact information must not be publicly exposed.
- Broker verification must be completed before granting verified broker privileges.

### 6. Open Decisions

The following decisions require team agreement:

- Can one account act as both a customer and a broker?
- Which contact details can be shared after user consent?
- What verification requirements should brokers satisfy?
- Which administrative actions require additional authorization?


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
