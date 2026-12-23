# FairNest — Technical Architecture

## 1. Scope and Architecture Goals

This document implements the technical direction agreed for the product described in `plan.md`.

Build a full-stack web application with an independently organized backend, a simple frontend, a single relational database, and a maintainable modular structure. Favor simplicity and testability over infrastructure complexity.

## 2. Agreed Technology Stack

| Area | Choice |
| --- | --- |
| Frontend | Next.js, React, TypeScript |
| UI | Tailwind CSS, shadcn/ui |
| Backend | Node.js, Express.js, TypeScript |
| API | REST over HTTP, JSON |
| Database | PostgreSQL |
| ORM | Prisma |
| Backend architecture | Modular Monolith |
| Authentication | JWT |
| Scheduling | Cron Jobs |
| Testing | Vitest, Supertest |
| Source control | Git and GitHub, Monorepo |

The frontend does not duplicate business logic in Next.js API routes. Express is the application backend and owns the database, authorization, and business rules.

## 3. System Overview

```mermaid
flowchart LR
    User[User] --> UI[Next.js Frontend]
    UI <-->|REST API| API
    subgraph Backend[Express Backend]
        API[Routes and Controllers] --> Services[Feature Services]
        Scheduler[Cron Scheduler] --> Services
        Services --> ORM[Prisma]
    end
    ORM --> DB[(PostgreSQL)]
```

The scheduler runs within the backend application and invokes application services to process scheduled chores. Redis, separate workers, and microservices are not required for the MVP.

## 4. Repository Organization

Proposed initial repository structure:

```text
fairnest/
├── frontend/
├── backend/
├── plan.md
├── architecture.md
├── tasks.md
├── AGENTS.md
└── process.md
```

Both applications live in one repository, but retain their own runtime responsibilities. Package manager, workspace configuration, and exact directory structure will be finalized during project bootstrapping.

## 5. Backend Architecture

Organize the Express application into feature-oriented modules rather than a single global collection of controllers and services.

Proposed modules:

| Module | Responsibility |
| --- | --- |
| Auth | Registration, login, JWT authentication, logout |
| Households | Household creation and management |
| Members | Membership, invite codes, manually added members |
| Chores | Chore definitions, assignments, recurrence, status |
| Scheduling | Scheduled occurrences and assignment rotation |
| Dashboard | Current, upcoming, overdue and completed chores |

Use layers inside modules where useful:

- Routes and controllers: HTTP handling and request validation.
- Services: business logic, authorization and use-case coordination.
- Data access: Prisma queries; add repository abstractions only when they add value.

Keep shared middleware and cross-cutting utilities small. Do not introduce additional layers or patterns without a concrete need.

## 6. Data Model Direction

The following conceptual entities are proposed, not a finalized Prisma schema.

- User: a registered account.
- Household: the shared home.
- HouseholdMember: a registered or manually added household participant, with a role; a manually added member need not have a user account.
- InviteCode: a way to join a household.
- Chore: the definition of a one-time or recurring responsibility, including assignment and optional rotation settings.
- ChoreOccurrence: an individual assigned instance with a due date, status and completion information.

Separating recurring chore definitions from individual occurrences allows completed history and overdue instances to be preserved while future responsibilities rotate. Exact relationships, fields, constraints and retention behavior will be specified during task grooming.

## 7. Authentication and Authorization

JWT is the agreed authentication approach. The recommended browser implementation uses HttpOnly cookies rather than storing tokens in localStorage. Finalize token expiry, renewal, logout and cookie configuration before implementation.

Security requirements for the implementation:

- Hash passwords using an appropriate password-hashing algorithm.
- Validate incoming requests and enforce authentication and authorization in the backend.
- Check household membership and role for every protected resource; do not trust frontend controls for access control.
- Prevent unauthorized cross-household data access.
- Use appropriate cookie security and CSRF protections for the selected deployment configuration.
- Store credentials and secrets in environment configuration, not Git.
- Avoid logging passwords, tokens or invite codes.

Admins manage households, members and chores. Members are limited to viewing and updating their assigned chores as specified in the product plan.

## 8. Recurrence and Scheduling

Use a periodic cron job in the Express backend to find due work and invoke a scheduling service.

Recommended reliability requirements:

- Persist scheduling state in PostgreSQL.
- Make processing idempotent so rerunning a job cannot generate duplicate occurrences or rotate the same assignment twice.
- Use transactions and database constraints where necessary to keep occurrence creation and assignment changes consistent.
- Process missed scheduled work after restarts, subject to the agreed recurrence rules.
- Preserve overdue and completed occurrences.

Detailed recurrence, missed-cycle behavior, time zones, rotation order, membership changes and scheduling frequency remain open for feature-level specification.

## 9. Testing Strategy

Use Vitest for unit tests and Supertest with Vitest for HTTP API integration tests.

Prioritize coverage of:

- Authentication, role permissions and household data isolation.
- Chore creation, assignment, status transitions and overdue handling.
- Recurrence and automatic rotation, including duplicate prevention.
- Membership and invite-code rules.

Use isolated test data and a dedicated test database for database integration tests. Frontend automated tests and full end-to-end automation are not initial MVP requirements.

## 10. Decisions Deferred

- Exact package versions, package manager, validation library and linting/formatting tools.
- Final directory structure, Prisma schema, API contracts and error format.
- JWT lifecycle, exact cookie settings and deployment origin strategy.
- Recurrence and rotation algorithms, date/time conventions and edge cases.
- Local database setup, deployment provider, and CI workflow.

These details will be agreed at bootstrapping or during feature-level specification rather than treated as final design decisions here.

## 11. Next Step

Convert the agreed product scope and technical direction into a prioritized development backlog in `tasks.md`. Keep individual tasks small, independently testable and aligned with the product specification.
