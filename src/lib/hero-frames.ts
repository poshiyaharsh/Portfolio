export interface HeroSequenceVariant {
  desktop: {
    width: number;
    height: number;
    frameUrlPattern: string;
  };
  mobile: {
    width: number;
    height: number;
    frameUrlPattern: string;
  };
  posterUrl: string;
}

export interface HeroFrameManifest {
  totalFrames: number;
  width: number;
  height: number;
  format: 'webp' | 'avif' | 'svg';
  posterUrl: string;
  frameUrlPattern: string;
  dark?: HeroSequenceVariant;
  light?: HeroSequenceVariant;
}

/**
 * Clamp a number between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(Math.max(value, min), max);
}

/**
 * Normalize scroll progress inside a sticky hero container into [0, 1].
 */
export function calculateScrollProgress(
  scrollY: number,
  containerTop: number,
  scrollableDistance: number
): number {
  if (scrollableDistance <= 0) return 0;
  const raw = (scrollY - containerTop) / scrollableDistance;
  return clamp(raw, 0, 1);
}

/**
 * Map normalized scroll progress [0, 1] to a zero-based frame index [0, totalFrames - 1].
 * Supports both forward (scroll down) and reverse (scroll up) playback.
 */
export function progressToFrameIndex(progress: number, totalFrames: number): number {
  if (totalFrames <= 1) return 0;
  const normalized = clamp(progress, 0, 1);
  return Math.min(totalFrames - 1, Math.round(normalized * (totalFrames - 1)));
}

/**
 * Build a zero-padded frame URL from a pattern like "/hero-frames/desktop/frame-{index}.webp".
 */
export function getFrameUrl(pattern: string, index: number, padLength = 4): string {
  const safeIndex = Math.max(1, index + 1);
  const padded = String(safeIndex).padStart(padLength, '0');
  return pattern.replace('{index}', padded);
}

/**
 * Compute progressive preload order: keyframes first (stride 8), then remaining frames.
 */
export function buildPreloadOrder(totalFrames: number, stride = 8): number[] {
  if (totalFrames <= 0) return [];
  const order: number[] = [];
  const seen = new Set<number>();

  for (let i = 0; i < totalFrames; i += stride) {
    order.push(i);
    seen.add(i);
  }
  for (let i = 0; i < totalFrames; i += 1) {
    if (!seen.has(i)) {
      order.push(i);
    }
  }
  return order;
}
