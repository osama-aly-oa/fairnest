# FairNest

## Project overview

FairNest helps families and roommates assign household chores, track completion and overdue work, and eventually rotate recurring responsibilities. Each registered user belongs to one household at a time. See [plan.md](plan.md) for product scope.

## Stack and architecture

- The current npm monorepo contains a Next.js, React and TypeScript frontend and an Express and TypeScript backend. The frontend uses Tailwind CSS and shadcn/ui components.
- Express owns business rules and the REST/JSON API. Keep feature logic out of Next.js API routes.
- [architecture.md](architecture.md) describes the intended modular monolith, PostgreSQL, Prisma, JWT authentication, cron scheduling, and Vitest/Supertest testing. These are planned where absent from the scaffold.

## Repository layout

- `frontend/src/app/` contains Next.js pages and layout; `frontend/src/components/ui/` contains UI components and `frontend/src/lib/` shared frontend utilities.
- `backend/src/` contains the Express application entry point.
- `package.json` and `package-lock.json` define the npm workspaces and locked dependencies.
- [tasks.md](tasks.md) preserves the original planning backlog. GitHub Issues are the active backlog.

## Development and verification

Use Node.js 22.13 or newer and npm. From the root:

```sh
npm ci
npm run dev
npm run build
npm run lint
npm run typecheck
```

`dev` starts both servers. The frontend at port 3000 displays the backend health status from port 4000. Run a workspace command with `npm run <command> -w frontend` or `-w backend`. There is no test script yet.

## Conventions

- Follow existing TypeScript and ESLint conventions. Keep frontend UI in the frontend workspace.
- As backend features are added, organize them by feature. Keep HTTP handling in routes/controllers and business rules in services. Use Prisma queries directly unless an abstraction adds value.
- Follow [process.md](process.md) for issue grooming, implementation, verification and review. Update documentation when behavior or setup changes.

## Security and dependencies

- Follow the household permissions and data isolation requirements in [architecture.md](architecture.md). Keep credentials out of Git and avoid logging sensitive values.
- Manage dependencies through npm workspaces and keep `package-lock.json` in sync. The architecture leaves additional tooling choices open until bootstrapping or task grooming.

## References

- [README.md](README.md) for local setup and commands
- [plan.md](plan.md) for product requirements
- [architecture.md](architecture.md) for technical direction and deferred decisions
- [tasks.md](tasks.md) for the original planning backlog
- [process.md](process.md) for the development workflow
