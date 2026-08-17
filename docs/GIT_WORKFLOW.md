# SASSTY Luxury Menswear — Monorepo Git Branching Strategy

## Branch Architecture
1. `main` (Production Branch)
   - Represents live production-ready code deployed to Vercel and Render.
   - Protected branch: Requires passing CI checks before merging.
2. `dev` (Staging / Integration Branch)
   - Active development integration branch where feature branches merge.
3. `feature/*` (Feature Branches)
   - Created off `dev` for specific tasks (e.g. `feature/day-8-auth`, `feature/cart-drawer`).
4. `fix/*` or `hotfix/*` (Bug Fixes)
   - Targeted patches for staging or production issues.

## Commit Message Convention
We adhere to Conventional Commits:
- `feat:` New feature implementation
- `fix:` Bug resolution or syntax correction
- `chore:` Configuration, dependencies, or workspace updates
- `docs:` Documentation updates