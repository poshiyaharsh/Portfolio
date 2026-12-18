# Reference Website Comparison Report

**Reference Tutorial:** *Build a $5,000 Animated Portfolio Website for FREE (Google Antigravity Tutorial)* — Darsh Jain (`https://youtu.be/KRMCZwYmcuI`)  
**Comparison Target:** Harsh Poshiya — Portfolio 2.0 (`feature/portfolio-v2`, local Next.js build)  
**Access Limitation Note:** Direct video stream playback is unavailable in this environment; reference behavior is evaluated from confirmed tutorial metadata, timestamps (`00:14–22:22`), and the Google Flow + scroll-driven frame-extraction architecture.

---

| Feature | Reference Behavior (Tutorial) | Current Portfolio 2.0 Behavior | Identified Gap | Recommended Improvement | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Cinematic Scroll Hero** | Google Flow video → extracted frame sequence scrubbed by scroll | 90-frame WebP sequence (`desktop` & `mobile`) scrubbed via `requestAnimationFrame` `<canvas>` | Hero was hardcoded dark-only, breaking Light mode | Make hero overlay, typography & surfaces theme-aware while preserving portrait | **In Progress** |
| **Hero Typography** | High-contrast display title + role on clean negative space | `Space Grotesk` display typography (`HARSH POSHIYA.`) on left 2/3 | Contrast broke in Light mode | Use semantic `--text-primary` / `--hero-scrim` tokens | **In Progress** |
| **Header & Scroll Spy** | Sticky header with section links | Sticky header with `Ctrl+K` Command Palette & theme toggle | No active-section Scroll Spy on `/` | Implement `useScrollSpy()` with `IntersectionObserver` + tie-breaking | **In Progress** |
| **Theme Consistency** | Single-theme dark cinematic look | Dual Dark + Light themes | Light mode left Hero dark & had hydration flash | Full semantic token system + pre-hydration `<script>` | **In Progress** |
| **Project Presentation** | Featured project cards | Filterable `/projects` explorer + 11 static `/projects/[slug]` case studies | Case study top link clipped slightly under sticky header | Add `scroll-padding-top` & `scroll-mt-20` | **Verified** |
| **Contact Functionality** | Basic contact section | Zod-validated `/api/contact` + Resend transport + honeypot + rate limit | Missing `#contact` section on `/`; error leaks `RESEND_API_KEY` name | Add `#contact` on `/`, sanitize error message, add offline/timeout states | **In Progress** |
| **Accessibility & Speed** | Responsive layout | `prefers-reduced-motion`, DPR cap, skip link, semantic HTML | Missing `id`/`name` on 4 search inputs | Add `id`/`name` & Playwright A11y/theme/scroll-spy tests | **In Progress** |
