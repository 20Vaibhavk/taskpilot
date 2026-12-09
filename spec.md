# TaskPilot spec

TaskPilot is a full-stack task manager. This file says **what** we are
building; `CLAUDE.md` says how we work in this repo.

## Entities

- **Project** - `id`, `name`, `createdAt`. A project owns many tasks.
- **Task** - `title`, optional `description`, `status` (`todo`,
  `in_progress`, `done`, default `todo`), `priority` (`low`, `medium`,
  `high`, default `medium`), optional `dueDate`, `createdAt`, and a
  `projectId`. Status and priority are strings in the database; the
  allowed values are enforced in TypeScript.
- **Tag** - `name` (unique). Tags and tasks are many-to-many.

## Rules

1. Deleting a project that still has tasks is **blocked**. Move or delete
   its tasks first.
2. **Overdue** means: the task has a due date, the due date is before
   today, and the status is not `done`. A task due *today* is not overdue.
   A task with no due date is never overdue.
3. **Search** is case insensitive and matches against the task `title`
   and `description`. A blank query (empty or only spaces) matches
   everything.
4. Filters combine: when several filters are set (search, status,
   priority, tag, overdue), they all apply together.
5. **Tag names are normalized** before they are stored: trimmed and
   lowercased. `Urgent`, ` urgent`, and `URGENT` are the same tag.
6. Dates are formatted for display with one fixed locale and time zone
   (a shared helper), so server-rendered HTML and client hydration always
   match.

## Features

1. **Projects** - create, list, and delete projects.
2. **Tasks** - create, list, update status, and delete tasks.
3. **Tags** - attach tags to tasks; filter by tag.
4. **Search and filters** - search tasks and filter by status, priority,
   tag, and overdue. Filters live in the URL so a filtered view can be
   bookmarked (for example `/tasks?status=done`).
5. **Dashboard** - counts of tasks by status, plus overdue items.

## Out of scope (version 1)

- No users, no authentication, no sharing.

## Architecture

Pages and server actions never call Prisma directly. They go through the
service layer in `src/server/services`, which holds the business rules
(for example tag normalization in `createTask`). Services call Prisma,
Prisma talks to SQLite locally (Postgres later).
