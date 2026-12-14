# Architecture

## Overview

Tabula is a modular monolith built as one Next.js application. It uses server-side route handlers for HTTP operations, Prisma for database access, and SQLite for local persistence. The initial milestone does not require separate services or cloud infrastructure.

## Components

- **Presentation:** Next.js App Router pages and reusable React components.
- **HTTP boundary:** Route Handlers validate requests and return structured responses.
- **Feature modules:** Course and assignment business rules, input validation, and feature-specific types.
- **Persistence:** Prisma Client and SQLite.
- **Verification:** Vitest for unit/integration tests and Playwright for browser workflows.

## Data flow

1. A page requests data from a route handler.
2. The handler validates input and delegates to feature logic.
3. Feature logic applies business rules and calls Prisma.
4. Prisma reads or writes SQLite.
5. The handler returns a response for the UI to render.

## Data model

- **Course:** identifier, name, optional course code and description, timestamps.
- **Assignment:** identifier, title, optional description, due date, status, course relation, timestamps.
- One course has many assignments; each assignment belongs to one course.
- Assignment status is stored as a string and validated by application logic. Initial allowed values: `TODO`, `IN_PROGRESS`, and `COMPLETED`.

Deleting a course should be rejected while it still has assignments, unless a later approved product decision defines another behavior. This avoids silently deleting student work.

## Boundaries

- UI components must not contain database access.
- Route handlers must validate untrusted input.
- Database access must go through the shared Prisma client.
- Business rules should be testable without rendering React components.
- Secrets and local database files must not be committed.

## Risks and mitigations

| Risk | Mitigation |
|---|---|
| Invalid dates or malformed requests | Server-side validation and tests |
| Invalid status strings | Validate against the allowed status set in application logic |
| Orphaned or unexpectedly deleted assignments | Foreign keys and explicit deletion policy |
| Timezone confusion | Store instants consistently; define date-only semantics before implementing deadlines |
| SQLite write contention | Keep SQLite for local milestone only; reassess before multi-user deployment |
| Feature coupling | Keep course and assignment logic in separate feature modules |

## Deferred architecture

Authentication, hosted database, multi-user concurrency, notifications, calendar integrations, and external AI features are not part of Milestone 1. Revisit them only after initial workflows are working and tested.
