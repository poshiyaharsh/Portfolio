# Hero Theme Blending Audit

**Target:** `http://localhost:3000/` (`section#home` / `CinematicHero.tsx`)  
**Audit Date:** 2026-12-18

---

## Root Cause Analysis
1. **Opaque Dark-Baked Source Frames:** The initial 90-frame WebP sequence (`public/hero-frames/desktop/` & `mobile/`) was generated from `public/images/harsh-hero-studio.jpg`, which has an opaque `#080B12` midnight-black studio background baked into every frame (no alpha transparency).
2. **Light-Mode Scrim Washout & Rectangular Seam:** Overlaying a light gradient (`#F8FAFC` → `transparent`) over an opaque dark-baked `<canvas>` produced a cloudy grey-white haze across Harsh's right shoulder, hair, and cheek, while leaving a dark rectangle on the far right and a sharp horizontal cutoff above `#about`.
3. **Tablet (`768x1024`) Framing & Header Overflow:** `focusX` only shifted for `< 768px` (`0.5` at `768px`), which cropped the right-third portrait on tall `768x1024` viewports, and `md:flex` cramped 8 desktop links at `768px`.

## Strategy Selection: Approach C (Dedicated Light & Dark Sequences)
- **Approach A (CSS Compositing Only):** Rejected — `mix-blend-mode` or CSS filters cannot cleanly remove a baked-in `#080B12` background around black hair and a black t-shirt without inverting skin tones or washing out contrast.
- **Approach B (Per-Frame Alpha Segmentation):** Rejected — 90-frame alpha matting risks hair-edge halos and larger lossless/alpha WebP payloads.
- **Approach C (Selected):** Generate a pixel-matched Light-Theme 16:9 studio portrait (`public/images/harsh-hero-studio-light.jpg`) on `#F8FAFC` using Harsh's approved portrait reference, extract an identical 90-frame dolly sequence (`public/hero-frames/light/`), and feather all edges into `--hero-edge-gradient`.
