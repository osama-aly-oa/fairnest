# FairNest

FairNest is a household chore management project. The current scaffold includes a Next.js frontend and an Express backend.

## Local development

Use Node.js 22.13 or newer and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The page displays the backend connection status. Express serves http://localhost:4000/health, and Next.js forwards /api/health to that endpoint. The local rewrite assumes the backend uses port 4000.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start both development servers |
| `npm run build` | Build both workspaces |
| `npm run lint` | Lint both workspaces |
| `npm run typecheck` | Check TypeScript in both workspaces |

Individual workspace commands can be run with `npm run <command> -w frontend` or `npm run <command> -w backend`.
