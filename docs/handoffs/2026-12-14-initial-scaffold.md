# Handoff: Initial repository scaffold

**Date:** 2026-12-14  
**Repository:** https://github.com/EliteKnight17-lordran/tabula  
**Branch:** `chore/initial-project-skeleton`  
**Pull request:** https://github.com/EliteKnight17-lordran/tabula/pull/1  
**Current branch head:** `82646a077da6504e13e802cebe4d1cf79c25de1a` (may advance if CI fixes are committed)

## Objective

Continue building Tabula, a local-first study and assignment tracker. Milestone 1 is course CRUD, assignment CRUD/status management, a dashboard showing upcoming/overdue work, filtering by course/status, and SQLite persistence.

## Current state

- Repository bootstrap commit exists on `main`.
- Initial scaffold is on `chore/initial-project-skeleton`.
- Next.js App Router, React, TypeScript, Tailwind CSS, Prisma, and SQLite have been selected.
- Prisma schema defines Course and Assignment with a restrictive course-delete relation.
- A starter landing page exists.
- `isOverdue` utility and four Vitest cases exist.
- A Playwright landing-page smoke test exists.
- GitHub Actions CI is configured for Prisma generation, unit tests, lint, build, and Playwright.
- README, architecture, contribution rules, and handoff template exist.
- No course/assignment CRUD API or functional UI has been implemented yet.
- No authentication, multi-user collaboration, cloud deployment, or notifications are in scope.

## Verification

- GitHub Actions run was observed starting for PR #1.
- At the last check, dependency installation was still in progress; test, lint, build, and browser-test results were **UNVERIFIED / PENDING**.
- No local Node.js execution was performed by the previous agent.
- Do not report the scaffold as fully verified until the CI run completes successfully.

## Decisions

See [ADR-0001](../decisions/0001-initial-architecture.md). In summary: Next.js full-stack, modular monolith, SQLite + Prisma, and authentication deferred for the first milestone.

## Next steps

1. Check PR #1 and its GitHub Actions result. Fix any actual CI failures on this branch; do not assume the current setup is correct.
2. Inspect package versions and configuration compatibility. Add a lockfile and use `npm ci` in CI once dependencies are resolved.
3. Run and verify the documented setup locally if an execution environment is available.
4. Implement server-side validation and course CRUD, with tests.
5. Implement assignment CRUD and status transitions, with tests.
6. Build the dashboard and course/status filters.
7. Add database-backed Playwright workflows and verify persistence across reloads.
8. Update this handoff with exact commits, commands, and test outcomes.

## Working rules

- Do not merge PR #1. The repository owner must review and merge.
- Do not claim tests/builds passed unless their actual results are available.
- Keep changes focused and commit to the existing feature branch or a clearly named follow-up branch after coordinating with the owner.
- Preserve the first milestone's scope. No Kubernetes, microservices, authentication, cloud database, or AI features unless the owner approves a scope change.
- Record architecture changes as decision records.
