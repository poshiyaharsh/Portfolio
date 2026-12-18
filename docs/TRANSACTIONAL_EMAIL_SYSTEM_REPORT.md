# Executive Transactional Email System Report

**Project:** Harsh Poshiya — Portfolio 2.0 (`https://www.harshposhiya.tech/`)  
**Date:** 2026-12-18

---

## 1. Existing System Analysis & Upgrade Summary
- **Preserved:** `/api/contact` route, Zod validation (`contactSchema`), Resend API transport, `RESEND_API_KEY` / `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL` env vars, IP rate limiting (`5 req / 10 min`), honeypot spam field, and frontend `ContactForm.tsx`.
- **Upgraded:** Replaced plain-text-only Resend payload with modular **Executive Editorial** HTML + Plain-Text templates, 6-category dynamic configuration, SHA-256 duplicate submission suppression (`5 min` window), and a feature-flagged Visitor Confirmation flow (`ENABLE_VISITOR_CONFIRMATION=false` by default).

## 2. Final Brand & Visual System
- **Strict Brand Identity:** Full-name wordmark **`Harsh Poshiya`** (`AI & Full Stack Developer` · `Building ideas into intelligent systems.`) — zero `HP` monograms or initials logos.
- **Palette:** Midnight Navy `#14243B`, Royal Blue `#244C9B`, Pure White `#FFFFFF`, Soft Mist `#F5F7FA`, Slate Grey `#64748B`.
- **Email Engineering:** Responsive `600px` table-based layout, inline CSS, email-safe system fonts, hidden preheader, `color-scheme: light dark`, zero JavaScript/external stylesheets/CSS Grid/Flexbox.

## 3. Files Created / Modified
- [sanitize.ts](file:///e:/03%20Study/Portfolio/src/lib/email/sanitize.ts) — `escapeHtml`, `stripHeaderNewlines`, `formatSafeMessageHtml` (neutralizes untrusted URLs), `formatSafeSubject`, `formatSubmissionTimestamp`.
- [categories.ts](file:///e:/03%20Study/Portfolio/src/lib/email/categories.ts) — Central config for all 6 categories (`Job Opportunity`, `Internship`, `Freelance Project`, `Collaboration`, `Open Source`, `General Inquiry`).
- [layout.ts](file:///e:/03%20Study/Portfolio/src/lib/email/layout.ts) — `renderExecutiveLayout` (`600px` table wrapper).
- [templates.ts](file:///e:/03%20Study/Portfolio/src/lib/email/templates.ts) — `renderOwnerNotificationEmail` (Template A) & `renderVisitorConfirmationEmail` (Template B).
- [route.ts](file:///e:/03%20Study/Portfolio/src/app/api/contact/route.ts) — Integrated HTML+text templates, duplicate suppression (`409`), and `ENABLE_VISITOR_CONFIRMATION` flag.
- [.env.example](file:///e:/03%20Study/Portfolio/.env.example) — Added `ENABLE_VISITOR_CONFIRMATION=false` and `CONTACT_FROM_EMAIL="Harsh Poshiya | Portfolio <portfolio@notify.harshposhiya.tech>"`.
- [email-templates.test.ts](file:///e:/03%20Study/Portfolio/src/test/email-templates.test.ts) — Unit/security tests + generator for all 12 HTML & TXT previews under `docs/email-previews/`.

## 4. Security & Testing Verification
- **Tests (`npm run test`):** `11 / 11` passed (`portfolio.test.ts`: 8, `email-templates.test.ts`: 3).
- **Verified Cases:** All 6 categories (Owner + Visitor), missing optional organization, 2500-char & Unicode (`ગુજરાતી`, `नमस्ते`) messages, HTML/XSS escaping (`<script>`, `<img onerror>`), untrusted URL defanging (`https:&#8203;//`), header newline stripping, and strict full-name branding.
- **Lint, Typecheck & Build:** `eslint .` (`0` errors), `tsc --noEmit` (`0` errors), `next build` (`25/25` routes).
- **Note:** Real inbox delivery was **not** triggered in this pass; `ENABLE_VISITOR_CONFIRMATION` remains `false` until approved.

## 5. Deployment Instructions
1. Commit and push to `main` (or preview branch) when ready.
2. In Vercel → Settings → Environment Variables:
   - Keep `RESEND_API_KEY` and `CONTACT_TO_EMAIL=harshposhiya92@gmail.com`.
   - Set `CONTACT_FROM_EMAIL=Harsh Poshiya | Portfolio <portfolio@notify.harshposhiya.tech>` (must match your verified Resend domain).
   - Keep `ENABLE_VISITOR_CONFIRMATION=false` until you explicitly wish to enable visitor auto-replies.
