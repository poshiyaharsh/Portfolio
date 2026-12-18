# Rollback Guide — Harsh Poshiya: Portfolio 2.0

## Instant Rollback via Vercel Dashboard
1. Open the Vercel project dashboard for `harshposhiya.tech`.
2. Navigate to **Deployments**.
3. Locate the last verified production deployment (from `main`).
4. Click **⋮ → Instant Rollback**.

## Git Branch Rollback
If `feature/portfolio-v2` was merged to `main` and needs to be reverted:
```bash
git checkout main
git revert -m 1 <merge-commit-sha>
git push origin main
```
Never force-push (`git push --force`) to `main`.
