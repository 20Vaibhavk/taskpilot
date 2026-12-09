# TaskPilot

A full-stack task manager with projects, tasks, tags, search and filters,
and a dashboard. TaskPilot is the example project for the
**Claude Code and Agentic Coding** course - clone this starter and follow
along with the lectures.

## Stack

- **Next.js** (App Router) with **TypeScript**
- **Tailwind CSS** for styling
- **Prisma** ORM with **SQLite** locally (the schema ports to Postgres later)
- **Vitest** for unit tests, **Playwright** for end-to-end tests

## Prerequisites

- Node.js 20 or later

## Getting started

```bash
npm install
cp .env.example .env
npx prisma migrate dev   # create the SQLite database and apply the init migration
npx prisma db seed       # load sample data: 3 projects, 6 tags, 24 tasks
npm run dev              # http://localhost:3000
```

The seed uses fixed dates (some tasks are overdue relative to March 10,
2026), so the dashboard counts and screenshots are predictable.

## Scripts

| Command         | What it does                          |
| --------------- | ------------------------------------- |
| `npm run dev`   | Start the dev server                  |
| `npm run build` | Generate the Prisma client and build  |
| `npm run test`  | Run unit tests (Vitest)               |
| `npm run lint`  | Run ESLint                            |
| `npx prisma studio` | Browse the database in a browser  |

## Project structure

```
prisma/                 schema, migrations, seed script
src/app/                routes and pages (dashboard, tasks, projects)
src/components/         React components (server components by default)
src/server/services/    service layer - all Prisma access lives here
src/lib/                pure helper functions (no database)
tests/e2e/              Playwright end-to-end tests
```

One rule holds the architecture together: **pages and components never
import Prisma directly.** They call the service layer, and the services
call Prisma. An ESLint rule (`no-restricted-imports`) blocks Prisma
imports inside `src/app` and `src/components`.

## Testing

Unit tests live next to the code as `*.test.ts` files and run with
`npm run test`. The filter logic tests are pure (tasks and a filter go
in, filtered tasks come out); the service tests run against a separate
test database (`prisma/test.db`), never your dev data.

End-to-end tests live in `tests/e2e` and include an accessibility scan
with Axe. They need the Playwright browsers installed first:

```bash
npx playwright install
npx playwright test
```

## Conventions

`CLAUDE.md` holds the working agreement for AI pair programming in this
repo (commands, conventions, folder map) and is read automatically at the
start of every Claude Code session. `spec.md` is the product spec the app
is built against.
