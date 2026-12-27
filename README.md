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
