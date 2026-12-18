# Deployment Guide — Harsh Poshiya: Portfolio 2.0

## Branching Strategy
- `main`: Current live production portfolio (`harshposhiya.tech`). Do not force-push.
- `feature/portfolio-v2`: Next.js App Router Portfolio 2.0 branch.

## Environment Variables (Vercel / `.env.local`)
Configure the following in Vercel Project Settings → Environment Variables (see `.env.example`):
- `NEXT_PUBLIC_SITE_URL=https://harshposhiya.tech`
- `GITHUB_TOKEN` *(Optional server-side PAT for higher GitHub API rate limits)*
- `RESEND_API_KEY` *(Required for live `/api/contact` email delivery)*
- `CONTACT_FROM_EMAIL=portfolio@harshposhiya.tech`
- `CONTACT_TO_EMAIL=harshposhiya92@gmail.com`

## Pre-Deployment Verification
```bash
npm run typecheck
npm run test
npm run build
```

## Staging Preview on Vercel
1. Push `feature/portfolio-v2` to GitHub (`git push -u origin feature/portfolio-v2`).
2. Vercel automatically generates a Preview Deployment URL for the branch.
3. Verify the Preview URL across desktop and mobile before merging `feature/portfolio-v2` into `main`.
