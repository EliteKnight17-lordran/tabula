# Tabula

A lightweight study and assignment tracker for students. The first milestone focuses on course and assignment management, deadline visibility, filtering, and reliable local persistence.

## Status

**Milestone 1 — foundation in progress.** This repository contains the initial application scaffold, database schema, CI workflow, and starter tests. Full course and assignment workflows are not yet implemented.

## Requirements

- Node.js 20.9 or later
- npm
- Git

## Getting started

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` (PowerShell: `Copy-Item .env.example .env`).
3. Generate the Prisma client and create the local database: `npx prisma migrate dev --name init`
4. Start the development server: `npm run dev`
5. Open http://localhost:3000.

## Verification

- Unit tests: `npm test`
- Lint: `npm run lint`
- Production build: `npm run build`
- Browser tests: `npx playwright install chromium` then `npm run test:e2e`

## Structure

- `src/app`: Next.js routes and global styles
- `src/features`: feature modules
- `src/lib`: shared utilities and database client
- `prisma`: database schema and migrations
- `tests/unit`: Vitest tests
- `tests/e2e`: Playwright tests
- `docs`: architecture and contributor handoffs

## First milestone

Course CRUD; assignment CRUD and status management; dashboard with upcoming/overdue assignments; filtering by course and status; local SQLite persistence.

Authentication, multi-user collaboration, notifications, calendar integrations, deployment, and AI features are out of scope for this milestone.

## Project truthfulness

A feature is not complete merely because it appears in a task list or documentation. Record implementation evidence and test results as they become available. Items not yet verified must be marked **UNVERIFIED**.
