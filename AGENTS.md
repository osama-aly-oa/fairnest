# FairNest

## Project overview

FairNest helps families and roommates assign household chores, track completion and overdue work, and eventually rotate recurring responsibilities. Each registered user belongs to one household at a time. See [plan.md](plan.md) for product scope.

## Stack and architecture

- The current npm monorepo contains a Next.js, React and TypeScript frontend and an Express and TypeScript backend. The frontend uses Tailwind CSS and shadcn/ui components.
- Express owns business rules and the REST/JSON API. Keep feature logic out of Next.js API routes.
- [architecture.md](architecture.md) describes the intended modular monolith, PostgreSQL, Prisma, JWT authentication, cron scheduling, and Vitest/Supertest testing. These are planned where absent from the scaffold.

## Repository layout

- `frontend/src/app/` contains Next.js pages and layout; `frontend/src/components/ui/` contains UI components and `frontend/src/lib/` shared frontend utilities.
- `backend/src/` contains the Express application and entry point. `backend/prisma/` contains the Prisma schema and migrations, and `backend/tests/` contains integration tests.
- `package.json` and `package-lock.json` define the npm workspaces and locked dependencies.
- [tasks.md](tasks.md) preserves the original planning backlog. GitHub Issues are the active backlog.

## Development and verification

Use Node.js 22.13 or newer, npm and local PostgreSQL. From the root in PowerShell:

```sh
npm ci
Copy-Item backend/.env.example backend/.env
```

Create the dedicated `fairnest` and `fairnest_test` databases and configure `backend/.env` privately as described in [README.md](README.md). Then run:

```powershell
npm test
npm run dev
npm run build
npm run lint
npm run typecheck
```

`dev` starts both servers. The frontend at port 3000 displays the backend health status from port 4000. Run a workspace command with `npm run <command> -w frontend` or `-w backend`. Tests use `TEST_DATABASE_URL` for the separate test database. Use `npm run test:watch` for watch mode. Docker Compose is optional and unverified. See the README for its port configuration.

Use `npm run db:generate` to generate the Prisma client, `npm run db:migrate -- --name <name>` to create and apply development migrations, and `npm run db:deploy` to apply existing migrations. The initial schema has no domain models or migrations. Keep generated migrations with schema changes. See [README.md](README.md) for environment setup.

## Conventions

- Follow existing TypeScript and ESLint conventions. Keep frontend UI in the frontend workspace.
- As backend features are added, organize them by feature. Keep HTTP handling in routes/controllers and business rules in services. Use Prisma queries directly unless an abstraction adds value.
- Follow [process.md](process.md) for issue grooming, implementation, verification and review. Update documentation when behavior or setup changes.
- Use [task-template.md](task-template.md) for feature-level specifications. The [Product Manager Agent](team/pm.md) grooms one issue at a time before implementation.

## Security and dependencies

- Follow the household permissions and data isolation requirements in [architecture.md](architecture.md). Keep credentials out of Git and avoid logging sensitive values.
- Manage dependencies through npm workspaces and keep `package-lock.json` in sync. The architecture leaves additional tooling choices open until bootstrapping or task grooming.

## References

- [README.md](README.md) for local setup and commands
- [plan.md](plan.md) for product requirements
- [architecture.md](architecture.md) for technical direction and deferred decisions
- [tasks.md](tasks.md) for the original planning backlog
- [process.md](process.md) for the development workflow
- [task-template.md](task-template.md) for the feature-level specification template
- [team/pm.md](team/pm.md) for the Product Manager Agent role
