@spec.md

# Commands

- `npm run dev` - start the dev server
- `npm run test` - run unit tests (Vitest)
- `npm run lint` - run ESLint

# Conventions

- No `any` types.
- Pages and components never import Prisma; database access goes through
  the service layer in `src/server/services`.
- Never edit tests to make them pass. If a test looks wrong, stop and ask.
- Server components by default; client components only where interactivity
  requires it.
- Run tests and lint before saying done.

# Folder map

- `src/app` - routes and pages
- `src/components` - React components
- `src/server/services` - service layer (all Prisma access)
- `src/lib` - pure helper functions (no database)
- Tests live next to the code as `*.test.ts` files
- Playwright end-to-end tests live in `tests/e2e`
