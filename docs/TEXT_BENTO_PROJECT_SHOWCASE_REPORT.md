# Typography-First Asymmetric Bento Project Showcase Report

**Status:** **VERIFIED** (`feature/portfolio-v2`)  
**Date:** 2026-12-18

---

## 1. Grid Architecture & Card Variants
Replaced image-based tiles with a **100% typography-first 12-column CSS Grid** inside a unified rectangular exhibition container (`rounded-[18px]`, `p-1.5 sm:p-2`, `gap-1.5`):
- **Variant A (`featured-large`) — KrishiSetu AI:** Tall left card (`lg:col-span-5 lg:row-span-2`), Emerald `#22C55E` accent, `Sprout` icon, verified metrics (`22 Crops`, `23 Locales` — 3 Ready `en/hi/gu` · 20 Beta), 4 key features, tech stack, Case Study + Live Demo + GitHub links.
- **Variant E (`developer-tool`) — StackDoctor:** Top-right wide (`lg:col-span-7`), Electric Blue `#4F8CFF` accent, `Terminal` icon, `@harshposhiya/stackdoctor · v0.2.0`, verified `npx @harshposhiya/stackdoctor scan` command + functional **Copy** button (`Copied` state verified).
- **Variant C (`award-highlight`) — Hackathon Idea Generator Agent:** Mid-right wide (`lg:col-span-7`), Violet `#A78BFA` accent, `BrainCircuit` icon, verified `Cybershadez 2026 — Second Prize` badge.
- **Variant B (`wide-horizontal`) — StayHive:** Bottom-left (`lg:col-span-5`), Champagne `#D4A574` accent, `Building2` icon.
- **Variant D (`compact-supporting`) — Clutch & Moonshine & Money:** Bottom-mid (`lg:col-span-4`, Cyan `#22D3EE`, `Trophy`) & Bottom-right (`lg:col-span-3`, Muted Olive `#A3B18A`, `Box`).

## 2. Files Modified
- [projects.ts](file:///e:/03%20Study/Portfolio/src/data/projects.ts) — Added `accentColor`, `iconName`, `verifiedMetrics`, `achievement`, `command`, `packageLabel`, and updated `CardVariant`.
- [ProjectTile.tsx](file:///e:/03%20Study/Portfolio/src/components/projects/ProjectTile.tsx) — Implemented all 5 typography-first variants, Copy Command interaction, and `opacity: 1` immediate visibility on hash jumps.
- [ProjectMosaic.tsx](file:///e:/03%20Study/Portfolio/src/components/projects/ProjectMosaic.tsx) — Updated heading (`SELECTED WORK` / `Engineering ideas into reality.`) and 12-column unified rectangular block.
- [projects/[slug]/page.tsx](file:///e:/03%20Study/Portfolio/src/app/projects/%5Bslug%5D/page.tsx) — Removed image cover so case studies remain consistent.

## 3. Verification & Visual Evidence (`docs/qa/project-mosaic/`)
- **Zero Images:** Confirmed `0` `<img>` elements inside `section#projects` and `0` project image network requests.
- **Copy Command & Navigation:** Clicking `Copy` on StackDoctor toggled to `Copied`; clicking `Case Study` opened `/projects/krishisetu-ai`; Scroll Spy highlighted `Projects`.
- **Responsive & Theme QA:** Verified Desktop (`1440x900`) & Mobile (`375x812`) in both Dark and Light modes with `0` console errors and `0` failed network requests. Fixed `opacity: 0` `whileInView` trap on `768x1024` hash jumps so all cards are immediately visible.
- **Screenshots:** `PROJECTS_BEFORE_DESKTOP.webp`, `TEXT_AFTER_DARK_DESKTOP.webp`, `TEXT_AFTER_DARK_BOTTOM_ROW.webp`, `TEXT_HOVER_STATE.webp`, `TEXT_AFTER_LIGHT_DESKTOP.webp`, `TEXT_AFTER_DARK_MOBILE.webp`, `TEXT_AFTER_LIGHT_MOBILE.webp`.
