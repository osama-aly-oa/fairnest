# FairNest — Task Backlog

## 1. Purpose

This backlog translates [plan.md](plan.md) and [architecture.md](architecture.md) into small, ordered development tasks suitable for GitHub Issues.

Each task has a stable ID, a priority, a deliverable, and explicit dependencies. These are initial issue descriptions, not final feature-level specifications. Groom each task before implementation, including acceptance criteria, edge cases, tests, and out-of-scope behavior.

## 2. Priority and Workflow

- **P0 — Foundation:** required before feature implementation.
- **P1 — Core MVP:** required for the basic usable product.
- **P2 — Rotation MVP:** implement after manual assignment and the basic dashboard. Automatic rotation is a core product goal; confirm final release scope during grooming.
- **Post-MVP:** excluded from the initial release; revisit only if needed.

All tasks are initially **To Do**. Work in dependency order. Implement and test one task at a time. Do not use this backlog as permission to begin coding before Phase 2 is established.

## 3. Backlog

### Foundation (P0)

#### [ ] T01 — Bootstrap the monorepo
- **Deliverable:** Working Next.js and Express TypeScript applications in one repository, with Tailwind CSS and shadcn/ui initialized, local development commands, and basic configuration.
- **Depends on:** None.
- **Verification:** Both applications start locally and the frontend can reach a simple backend health endpoint.

#### [ ] T02 — Establish agent instructions and development process
- **Deliverable:** AGENTS.md and process.md covering project context, coding conventions, testing, task execution, and review rules.
- **Depends on:** T01.
- **Verification:** Instructions describe the agreed workflow and identify the commands and checks an agent must run before marking a task complete.

#### [ ] T03 — Configure database and testing foundation
- **Deliverable:** PostgreSQL connection, Prisma setup, migration workflow, environment configuration, Vitest and Supertest test setup.
- **Depends on:** T01, T02.
- **Verification:** A database connectivity check and a sample API integration test pass with isolated test data.

### Authentication and household membership (P1)

#### [ ] T04 — Implement account registration and authentication API
- **Deliverable:** Registration, login, authentication middleware, logout, and current-user handling using JWT.
- **Depends on:** T03.
- **Verification:** Valid credentials work; invalid credentials and unauthenticated requests are rejected. Passwords and tokens are handled securely.
- **Grooming:** Confirm login identifiers, token lifecycle, validation and logout behavior.

#### [ ] T05 — Build authentication screens
- **Deliverable:** Basic registration, login, and logout experience in the frontend, including loading and error states.
- **Depends on:** T04.
- **Verification:** A registered user can sign in, navigate to the application, and sign out.

#### [ ] T06 — Implement household creation and authorization
- **Deliverable:** Household and membership API, admin role, one-household-per-user enforcement, and household resource authorization.
- **Depends on:** T04.
- **Verification:** A user can create a household and becomes its admin; unauthorized or cross-household access is rejected.
- **Grooming:** Define household management and lifecycle rules.

#### [ ] T07 — Implement invite-code joining
- **Deliverable:** Admin-generated invite code and registered-member join flow.
- **Depends on:** T06.
- **Verification:** A valid code permits joining the intended household; invalid codes and duplicate or conflicting membership are rejected.
- **Grooming:** Define code expiry, reuse, regeneration and validation.

#### [ ] T08 — Implement manual member management
- **Deliverable:** Admin can list and manage household members, including members without registered accounts.
- **Depends on:** T06.
- **Verification:** Admin can add a manual member; ordinary members cannot manage membership.
- **Grooming:** Define member removal, active assignments, and whether account linking is required.

#### [ ] T09 — Build household and member management screens
- **Deliverable:** Frontend flows for creating or joining a household, displaying members, and admin invite-code and manual-member management.
- **Depends on:** T05, T06, T07, T08.
- **Verification:** Both registered and manually added members can be represented in a household through the UI.

### Chore management and tracking (P1)

#### [ ] T10 — Implement one-time chore management API
- **Deliverable:** Create, view, update and delete one-time chores, with due dates and manual assignment to household members.
- **Depends on:** T06, T08.
- **Verification:** Admin can manage chores; members cannot create or edit chores; cross-household assignments are rejected.
- **Grooming:** Confirm required fields, date validation and deletion rules that preserve history.

#### [ ] T11 — Implement chore status, overdue handling and completion history
- **Deliverable:** Pending, In Progress and Completed states; overdue identification; authorized status updates; admin reassignment; completion metadata.
- **Depends on:** T10.
- **Verification:** Members can update only their assigned chores; the admin can record progress for manual members; overdue chores retain their assignments unless the admin reassigns them.
- **Grooming:** Confirm status transitions, completion attribution, reopening, reassignment and history retention.

#### [ ] T12 — Build chore management screens
- **Deliverable:** Admin forms for creating, editing, deleting and manually assigning chores; member status updates and admin progress updates for manually managed members.
- **Depends on:** T09, T10, T11.
- **Verification:** A household can manage and complete a one-time chore entirely through the UI.

#### [ ] T13 — Implement dashboard and history API
- **Deliverable:** Role-scoped queries for current, upcoming, overdue and completed chores.
- **Depends on:** T11.
- **Verification:** Returned chores and completion history respect authorization and relevant due dates.
- **Grooming:** Confirm filtering, history visibility, and what counts as upcoming.

#### [ ] T14 — Build dashboard and basic history screens
- **Deliverable:** A simple dashboard for relevant chores, statuses, due dates, overdue items and completion history.
- **Depends on:** T12, T13.
- **Verification:** Admin and member dashboards display the relevant records; no separate notification system or analytics is required.

### Recurrence and automatic rotation (P2)

#### [ ] T15 — Implement recurring chore definitions and occurrences
- **Deliverable:** Recurrence configuration and persistence of individual chore occurrences, preserving previous occurrences and completion history.
- **Depends on:** T10, T11.
- **Verification:** Recurrence produces correctly dated occurrences while preserving previous incomplete and completed work.
- **Grooming:** Confirm supported recurrence frequencies, date/time conventions and overlapping occurrence behavior.

#### [ ] T16 — Implement automatic assignment rotation
- **Deliverable:** Weekly or monthly rotation configurable per recurring chore, with a deterministic assignment rule.
- **Depends on:** T08, T15.
- **Verification:** Responsibility rotates through eligible members in the configured order, without reassigning overdue occurrences automatically.
- **Grooming:** Confirm initial assignee, order, eligible members, membership changes, manual overrides and the relationship between recurrence and rotation intervals.

#### [ ] T17 — Implement cron scheduling and recovery
- **Deliverable:** Periodic scheduling service for recurring occurrences and rotation, with persistent scheduling state and protection against duplicate processing.
- **Depends on:** T15, T16.
- **Verification:** Repeated job execution does not duplicate occurrences or rotate assignments twice; missed scheduled work is handled according to the agreed rules.
- **Grooming:** Confirm processing interval, restart recovery, concurrent execution and transaction boundaries.

#### [ ] T18 — Add recurrence and rotation controls to the frontend
- **Deliverable:** Admin can configure recurring chores and automatic rotation; the dashboard displays generated occurrences and their assignees.
- **Depends on:** T12, T14, T15, T16, T17.
- **Verification:** An admin can configure recurring and rotating chores through the UI without using the API manually.

### MVP verification

#### [ ] T19 — Run MVP system verification and address defects
- **Deliverable:** Review all agreed product success criteria, run automated tests, and perform a manual end-to-end smoke test with an admin, registered member and manual member.
- **Depends on:** T14, T18 for the full proposed MVP; T14 for the first manual-assignment milestone.
- **Verification:** Critical workflows pass, household authorization is tested, and any unresolved defects or limitations are documented.

#### [ ] T20 — Prepare project documentation and release readiness
- **Deliverable:** README with setup, environment configuration, migration, test and run instructions, plus a clear summary of supported features and limitations.
- **Depends on:** T19.
- **Verification:** Another developer can run the project using the documented instructions. A deployment provider is not assumed; select one separately if deployment is required.

## 4. Implementation Milestones

| Milestone | Tasks | Outcome |
| --- | --- | --- |
| Project foundation | T01–T03 | Runnable, documented development environment |
| Accounts and households | T04–T09 | Admin and members can access a shared household |
| Manual chores MVP milestone | T10–T14 | Assign, complete and track one-time chores |
| Recurrence and rotation | T15–T18 | Configurable recurring responsibilities and automatic rotation |
| MVP verification | T19–T20 | Tested and documented application |

## 5. Post-MVP Candidates

Not included in the initial implementation:

- In-app, email or push notifications.
- Multiple household memberships.
- Fairness points and gamification.
- Advanced analytics and reporting.
- A separate approval workflow for completed chores.

These are possible future ideas, not approved implementation commitments.

## 6. Task-Level Definition of Done

For every implementation task:

- The task has been groomed and its acceptance criteria agreed before coding.
- The implementation satisfies those criteria and stays within scope.
- Relevant unit or API integration tests are added and pass.
- Relevant build, lint and type checks pass once configured.
- Authorization and edge cases are covered where relevant.
- Documentation is updated when behavior or setup changes.
- Changes are reviewed and linked to the corresponding GitHub Issue.

Record any unresolved decisions or blockers instead of silently introducing new product requirements or architectural changes.

## 7. Next Step

Create the GitHub repository and turn these task IDs into GitHub Issues with priority, milestone and dependency information. Then proceed to Phase 2: project bootstrapping, AGENTS.md and process.md.
