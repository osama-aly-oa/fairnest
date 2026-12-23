# FairNest

FairNest is a household chore management project. The current scaffold includes a Next.js frontend and an Express backend.

## Local development

Use Node.js 22.13 or newer, npm and a local PostgreSQL installation. From the repository root in PowerShell, run

```sh
npm ci
Copy-Item backend/.env.example backend/.env
```

Start your local PostgreSQL service. Using a PostgreSQL administrator account, create a dedicated role and two databases. The commands prompt for the role password and administrator authentication as needed. Use unused names if these already exist.

```powershell
createuser -U postgres --createdb --pwprompt fairnest
createdb -U postgres -O fairnest fairnest
createdb -U postgres -O fairnest fairnest_test
```

Edit `backend/.env` privately to replace `REPLACE_ME` with the role password. URL-encode special characters in the password. Adjust the host, port and database names if needed. Keep this file out of Git. Then run `npm run dev`.

Open http://localhost:3000. The page displays the backend connection status. Express serves http://localhost:4000/health, and Next.js forwards /api/health to that endpoint. The local rewrite assumes the backend uses port 4000.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start both development servers |
| `npm run build` | Build both workspaces |
| `npm run lint` | Lint both workspaces |
| `npm run typecheck` | Check TypeScript in both workspaces |
| `npm test` | Run backend integration tests |
| `npm run test:watch` | Watch backend tests |

Individual workspace commands can be run with `npm run <command> -w frontend` or `npm run <command> -w backend`.

## Database and tests

The default local setup uses separate `fairnest` and `fairnest_test` databases on port 5432. Supply deployment credentials through the environment. Docker Compose is optional and unverified. If using it, run `docker compose up -d --wait` and configure the private `.env` with the Compose role password and test port 5433. Stop it with `docker compose down`. Named volumes retain data.

Prisma reads `backend/.env` when running backend workspace commands. After changing the schema, create and apply a development migration with `npm run db:migrate -- --name <name>` (replace `<name>` with a migration name). Keep generated migration files with the schema. Use `npm run db:deploy` to apply existing migrations to the database selected by `DATABASE_URL`. Run `npm run db:generate` to regenerate the client when needed. The initial schema has no domain models or migrations.

Run `npm test` with the test database running. The database test uses `TEST_DATABASE_URL` and the health test uses Supertest without starting a server.
