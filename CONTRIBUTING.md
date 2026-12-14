# Contributing

## Branches

- Keep `main` releasable.
- Create feature branches from the latest `main`.
- Use prefixes such as `feat/`, `fix/`, `docs/`, `test/`, and `chore/`.
- Keep each branch focused on one change.

## Commits

Use concise Conventional Commit-style messages, for example:
- `feat: add course creation`
- `fix: validate assignment due dates`
- `test: cover assignment status rules`
- `docs: clarify local setup`

## Pull requests

- Open a PR for changes targeting `main`.
- Explain the problem, solution, and scope.
- Include relevant test/build results. Do not claim checks passed unless they were run.
- Link related tasks or decisions when available.
- Request review for behavior or architecture changes.
- Do not merge your own PR unless the project owner explicitly authorizes it.

## Quality expectations

Before opening a PR, run `npm run lint`, `npm test`, and `npm run build`. For browser workflow changes, also run `npm run test:e2e`.

Never commit secrets, local environment files, database files, generated build output, or dependency folders.
