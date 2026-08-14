# SASSTY-CLOTHING Git Branching Strategy

## Core Branches

1. **`main`** (Production)
   - Stable, production-ready release code.
   - Protected branch: Requires mandatory PR approval and passing CI checks.

2. **`dev`** (Staging / Integration)
   - Active development integration branch.
   - All feature branches merge into `dev` after review.

## Supporting Branches

- **`feature/<feature-name>`**
  - Branch off: `dev`
  - Merge into: `dev`
  - Example: `feature/auth-jwt-middleware`

- **`bugfix/<issue-name>`**
  - Branch off: `dev`
  - Merge into: `dev`
  - Example: `bugfix/cart-drawer-price-calc`

- **`hotfix/<critical-fix>`**
  - Branch off: `main`
  - Merge into: `main` and `dev`
  - Example: `hotfix/payment-webhook-timeout`

## Conventional Commit Format

All commit messages should follow Conventional Commits:

- `feat: add Google OAuth callback route`
- `fix: resolve Prisma singleton connection leakage`
- `chore: update pnpm workspace configurations`
- `docs: update Git workflow specification`
