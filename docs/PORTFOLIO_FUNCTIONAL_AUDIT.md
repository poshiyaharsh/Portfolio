# Portfolio Functional Audit Report

**Project:** Harsh Poshiya — Portfolio 2.0 (`feature/portfolio-v2`)  
**Audit Date:** 2026-12-18  
**Framework:** Next.js 16.5.3 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4

---

## Executive Summary of Reported Issues

| ID | Issue | Severity | Status | Root Cause |
| :--- | :--- | :--- | :--- | :--- |
| **ISSUE 01** | Light theme leaves main page sections (especially Hero) in dark mode | **Critical** | Reproduced | `CinematicHero.tsx` hardcodes `bg-[#080B12]`, `text-[#F4F5F7]`, and dark overlays instead of semantic theme tokens; `layout.tsx` lacks pre-hydration theme script. |
| **ISSUE 02** | Header does not highlight active section while scrolling | **Critical** | Reproduced | Homepage `<section>` elements lack `id` attributes; `Navbar.tsx` only checks `usePathname()` and has no Scroll Spy observer. |
| **ISSUE 03** | Contact form delivery verification | **High** | **REQUIRES CONFIGURATION** | `ContactForm.tsx` + `/api/contact` implement real Zod validation and Resend API calls (no fake success), but `RESEND_API_KEY` is not configured in `.env.local`, returning `503`. Also missing homepage `#contact` section and offline/timeout UX states. |

---

## Detailed Issue Breakdown

### ISSUE 01: Incomplete Global Light/Dark Theme System
- **Reproduction Steps:** Open `/`, click the theme toggle button in the header to switch from Dark to Light mode.
- **Current Behavior:** The navbar and lower cards switch to light mode, while the entire Hero section (`CinematicHero.tsx`) remains dark (`#080B12`) with light text (`#F4F5F7`) and a dark gradient scrim. Reloading in light mode also briefly flashes dark mode before React hydrates.
- **Expected Behavior:** The entire page, including hero background/overlay/typography/buttons, inputs, charts, and footer, responds cohesively to `html[data-theme="light"]` and `html[data-theme="dark"]` with zero flash of wrong theme.
- **Affected Files:** `src/app/globals.css`, `src/app/layout.tsx`, `src/components/ThemeProvider.tsx`, `src/components/hero/CinematicHero.tsx`, `src/components/BrandMark.tsx`, `src/components/DeveloperTerminal.tsx`.
- **Proposed Fix:** Define full semantic CSS variables in `globals.css`, add an inline pre-hydration theme script in `layout.tsx`, support `light` / `dark` / `system` in `ThemeProvider.tsx` (`harsh-portfolio-theme`), and replace hardcoded hex colors in `CinematicHero.tsx` with theme-aware tokens while keeping the studio portrait intact.

### ISSUE 02: Missing Active Section Navigation (Scroll Spy)
- **Reproduction Steps:** Load `/`, scroll down through About, Projects, Skills, GitHub, Experience, and Contact.
- **Current Behavior:** `Home` remains highlighted in the header regardless of scroll position.
- **Expected Behavior:** Header automatically highlights the currently visible section (`Home`, `About`, `Projects`, `GitHub`, `Contact`) during forward and reverse scrolling, with `aria-current`, sticky-header offset (`scroll-margin-top`), and route awareness on subpages (`/projects/[slug]`).
- **Affected Files:** `src/app/page.tsx`, `src/components/Navbar.tsx`, `src/hooks/useScrollSpy.ts` (new).
- **Proposed Fix:** Add `id` + `scroll-mt-20` to homepage sections, implement `useScrollSpy()` with `IntersectionObserver` + deterministic scroll-position tie-breaking + document-bottom handling, and wire `Navbar.tsx` to support both homepage Scroll Spy and multi-page route awareness.

### ISSUE 03: Contact Form Delivery & UX Hardening
- **Reproduction Steps:** Open `/contact`, fill out all fields, submit form without `RESEND_API_KEY` set.
- **Current Behavior:** Form submits `POST /api/contact`, receives HTTP `503` (`Automated email transport is not yet configured (RESEND_API_KEY missing)`), and displays an error with a direct email link. It does **not** fake success.
- **Expected Behavior:** Keep truthful delivery reporting, sanitize public error messages (do not expose internal env var names like `RESEND_API_KEY` to visitors), add offline detection (`navigator.onLine`), 10s request timeout, duplicate-click prevention, and embed `<ContactForm />` in a `#contact` section on `/`.
- **Affected Files:** `src/components/ContactForm.tsx`, `src/app/api/contact/route.ts`, `src/app/page.tsx`.
