# Release Notes — Portfolio v2.0.0

## Highlights
- **Architecture:** Upgraded from Vite + React 18 SPA to Next.js 16.5.3 (App Router, TypeScript, Tailwind CSS v4).
- **Cinematic Scroll-Controlled Hero:** 90-frame WebP sequences for both **Dark** (`#080B12`) and **Light** (`#F8FAFC`) modes with seamless edge feathering, mid-scroll theme switching, and `prefers-reduced-motion` fallback.
- **Global Theme System:** Centralized `light` / `dark` / `system` persistence (`harsh-portfolio-theme`) with pre-hydration anti-FOUC initialization.
- **Active Section Navigation (Scroll Spy):** Deterministic `useScrollSpy()` + route-aware `Navbar` highlighting `#home`, `#about`, `#projects`, `#skills`, `#github`, `#contact`, and nested `/projects/[slug]` routes.
- **Typography-First Asymmetric Bento Grid:** Unified 12-column exhibition showcasing *KrishiSetu AI*, *StackDoctor* (with Copy Command), *Hackathon Idea Generator Agent* (Cybershadez 2026 Second Prize), *StayHive*, *Clutch*, and *Moonshine & Money*.
- **Functional Contact Pipeline:** Zod-validated `/api/contact` with honeypot, rate limiting, header-injection stripping, offline/timeout/retry states, and Resend delivery.
- **Native GitHub & npm Telemetry:** Server-cached `/github` dashboard + `/resume` (real 66.7 KB PDF) + `/lab` simulated CLI & RAG assistant.
