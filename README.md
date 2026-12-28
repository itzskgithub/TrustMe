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

TrustMe will initially support the following account types:

**Unauthenticated Visitor (Guest)**
- Visitors who are not logged in are treated as Guests by default.
- Can browse publicly available listings.
- Can view public broker profiles.
- Must register or log in to access protected features.

**Customer**
- Can manage their own customer profile.
- Can browse and search listings.
- Can contact brokers.
- Can submit and manage their own requests and offers.
- Customer accounts are maintained separately from broker accounts.

**Broker**
- Broker accounts are separate from customer accounts.
- Broker accounts can only be created or activated after Admin approval.
- Approved brokers receive credentials to access their broker accounts.
- Can manage their own broker profile.
- Can create, update and manage their own listings.
- Can respond to customer requests.
- Can communicate with interested customers.
- Broker accounts must be used only for brokerage-related activities.
- Broker login, logout and other account activities will be tracked separately.

**Admin**
- Can manage user accounts.
- Can approve and manage broker accounts.
- Can review broker verification requests.
- Can moderate listings and reported content.
- Can manage platform-level access and permissions.

### 2. Permissions

| Permission | Unauthenticated Visitor | Customer | Broker | Admin |
|---|---|---|---|---|
| View public listings | Yes | Yes | Yes | Yes |
| Search listings | Yes | Yes | Yes | Yes |
| Manage own profile | No | Yes | Yes | Yes |
| Create listings | No | No | Yes | Yes |
| Edit own listings | No | No | Yes | Yes |
| Contact brokers | No | Yes | Yes | Yes |
| Manage own offers | No | Yes | Yes | Yes |
| Approve broker accounts | No | No | No | Yes |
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
- Broker accounts require Admin approval before activation.
- Broker credentials must only be used for brokerage-related activities.
- Broker login, logout and other account activities must be tracked separately.

### 6. Open Decisions

The following decisions require further team agreement:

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

## Technology Stack

### 1. Frontend
**Next.js (React):** Used to build the responsive user interface, application routing and reusable components.

**TypeScript:** Provides static typing, better maintainability and early error detection.

**Tailwind CSS & shadcn/ui:** Used for responsive styling and reusable UI components.

**React Hook Form & Zod:** Handle form management and input validation.

### 2. Backend
**Node.js & Express.js:** Handle server-side logic, REST APIs, middleware and business operations.

**TypeScript:** Maintains type safety and consistency across the application.

**JWT** Manage user authentication, authorization and role-based permissions.

**Socket.IO:** Enables real-time communication, messaging and notifications.

### 3. Database
**PostgreSQL:** Primary relational database for storing users, brokers, customers and application data.

**Prisma ORM:** Simplifies database operations, schema management and migrations.

**Redis:** Supports caching and rate limiting to improve application performance.

### 4. Storage & Services
**Cloudinary:** Handle image and document storage.

**Resend:** Manages transactional emails and account notifications.

**BullMQ:** Handles background jobs and asynchronous tasks.

**Razorpay:** Provides payment gateway integration.

### 5. Development Tools
**Git & GitHub:** Version control, collaboration, issue tracking and pull requests.

**Postman:** API development and testing.

**Docker:** Provides consistent development environments through containerization.

### 6. Deployment
**Vercel:** Frontend deployment.

**Render:** Backend deployment.

**Managed PostgreSQL:** Database hosting and management.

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
