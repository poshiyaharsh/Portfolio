# Harsh Poshiya — Portfolio 2.0

Cinematic, intelligent personal brand platform for **Harsh Poshiya** (`harshposhiya.tech`), built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and an **FFmpeg + HTML5 Canvas** scroll-controlled hero engine.

## Features

- **Cinematic Scroll-Controlled Hero:** 90-frame WebP image sequence (`desktop` & `mobile`) driven by `requestAnimationFrame` with forward/reverse scroll playback, progressive keyframe-first preloading, and `prefers-reduced-motion` fallback.
- **Project Explorer & Case Studies:** Filterable `/projects` catalog and static-generated `/projects/[slug]` case studies for *KrishiSetu AI*, *StackDoctor*, *Hackathon Idea Generator Agent*, *StayHive*, *Clutch*, *Moonshine & Money*, and more.
- **Native GitHub & npm Telemetry:** Server-cached GitHub API + `@harshposhiya/stackdoctor` npm metrics on `/github` with last-known-good fallback.
- **Interactive Skills & Developer Lab:** Project-linked `SkillsEcosystem`, simulated CLI (`DeveloperTerminal`), and verified RAG assistant (*Ask Harsh's Portfolio*) on `/lab`.
- **Command Palette (`Ctrl+K` / `Cmd+K`) & Theme Switcher:** Instant search across routes, projects, and actions with Dark/Light mode support.
- **Recruiter Mode & Contact Pipeline:** Printable HTML + PDF resume on `/resume` and Zod-validated `/api/contact` endpoint with honeypot and rate limiting.

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Verification Commands

```bash
npm run typecheck
npm run test
npm run build
```

## Hero Frame Pipeline

To regenerate the scroll-controlled WebP sequence from a new 16:9 portrait video:

```bash
node scripts/process-hero-frames.mjs path/to/portrait-video.mp4 18
```
