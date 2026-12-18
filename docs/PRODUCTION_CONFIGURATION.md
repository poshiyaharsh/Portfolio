# Production Configuration — Harsh Poshiya Portfolio 2.0

## Hosting & Domain
- **Hosting Provider:** Vercel (connected to `poshiyaharsh/Portfolio`)
- **Framework Preset:** Next.js (`16.5.3`, App Router, Turbopack)
- **Install Command:** `npm ci` (or `npm install`)
- **Build Command:** `npm run build`
- **Output Directory:** `.next` (Vercel default for Next.js)
- **Production Domain:** `https://harshposhiya.tech` (`A 216.198.79.1`)
- **WWW Subdomain:** `https://www.harshposhiya.tech` (`CNAME cab03b8fdb06a740.vercel-dns-017.com`)
- **DNS Status:** Already pointing to Vercel. **Zero DNS changes required.**

## Environment Variables (Vercel Project Settings)
Configure securely in Vercel (never commit real values):
- `NEXT_PUBLIC_SITE_URL=https://harshposhiya.tech`
- `RESEND_API_KEY` *(Required for live `/api/contact` email delivery to `harshposhiya92@gmail.com`)*
- `CONTACT_FROM_EMAIL=portfolio@harshposhiya.tech`
- `CONTACT_TO_EMAIL=harshposhiya92@gmail.com`
- `GITHUB_TOKEN` *(Optional server-side token for higher GitHub API rate limits)*
