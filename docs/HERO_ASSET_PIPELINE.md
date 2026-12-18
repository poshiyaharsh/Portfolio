# Hero Asset Pipeline

## Source Assets (Preserved)
- `public/images/harsh-portrait-original.jpg` — Original uploaded monochrome portrait.
- `public/images/harsh-hero-studio.jpg` — Dark-theme 16:9 studio composition (`#080B12` background).
- `public/images/harsh-hero-studio-light.jpg` — Light-theme 16:9 studio composition (`#F8FAFC` background).

## Extracted WebP Sequences (`90` frames @ `18 fps`, `5s` dolly)
- **Dark Desktop:** `public/hero-frames/desktop/frame-0001.webp` .. `frame-0090.webp` (`1280x720`)
- **Dark Mobile:** `public/hero-frames/mobile/frame-0001.webp` .. `frame-0090.webp` (`720x405`)
- **Light Desktop:** `public/hero-frames/light/desktop/frame-0001.webp` .. `frame-0090.webp` (`1280x720`)
- **Light Mobile:** `public/hero-frames/light/mobile/frame-0001.webp` .. `frame-0090.webp` (`720x405`)
- **Posters:** `public/hero-frames/poster.webp` (dark), `public/hero-frames/light/poster.webp` (light)
- **Manifest:** `public/hero-frames/manifest.json`

## Runtime Loading Strategy
- `CinematicHero.tsx` maintains separate `dark` and `light` frame caches (`Map<number, HTMLImageElement>`).
- Only the **active theme's** sequence is downloaded initially (`720px` mobile frames on `< 768px`, `1280px` desktop frames on `>= 768px`).
- On theme toggle, the exact current scroll frame index (`progressToFrameIndex(progressRef.current, totalFrames)`) is prioritized first in the preload queue so the canvas swaps seamlessly without resetting scroll progress or reloading the page.
