# ADR-0001: Initial application architecture

- **Status:** Accepted for Milestone 1
- **Date:** 2026-12-14

## Context

Tabula's first milestone is a small student-focused application for course and assignment tracking. It needs a web UI, basic server-side operations, persistent data, and automated checks. A distributed architecture would add operational work without solving a current requirement.

## Decisions

### 1. Next.js full-stack application

Use Next.js App Router and Route Handlers in one application.

**Benefits:** one codebase, shared TypeScript types, simple local development.

**Costs:** UI and server code share a deployment lifecycle; boundaries must be maintained through modules and server-only data access.

### 2. SQLite with Prisma

Use SQLite for local persistence and Prisma as the data access layer.

**Benefits:** no database server to install, simple local setup, schema-driven migrations.

**Costs:** SQLite is not the intended choice for a hosted multi-user workload with concurrent writes. Reassess before adding collaboration or deploying for multiple users.

### 3. Modular monolith

Keep course and assignment features separated inside the same application.

**Benefits:** straightforward debugging and deployment without microservice overhead.

**Costs:** developers must preserve module boundaries as features grow.

### 4. Defer authentication

Do not implement login or multi-user access in Milestone 1.

**Benefits:** focus the first release on validating core assignment workflows.

**Costs:** no user isolation or shared accounts. Authentication must be designed before multi-user use; do not expose a deployed unauthenticated instance with real student data.

## Consequences and review triggers

Revisit these decisions if the project adds multiple simultaneous users, hosted persistence, external integrations, or a requirement for shared access. Any such change should have a new decision record and owner approval.
