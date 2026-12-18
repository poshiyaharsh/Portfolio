'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, FileDown, Mail, Sparkles } from 'lucide-react';
import { profile } from '@/data/profile';
import { useTheme } from '@/components/ThemeProvider';
import {
  buildPreloadOrder,
  calculateScrollProgress,
  getFrameUrl,
  progressToFrameIndex,
  type HeroFrameManifest,
} from '@/lib/hero-frames';

interface CinematicHeroProps {
  manifest?: HeroFrameManifest | null;
}

export function CinematicHero({ manifest = null }: CinematicHeroProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cachesRef = useRef<{
    dark: Map<number, HTMLImageElement>;
    light: Map<number, HTMLImageElement>;
  }>({
    dark: new Map(),
    light: new Map(),
  });
  const progressRef = useRef<number>(0);

  const { theme } = useTheme();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [readyVersion, setReadyVersion] = useState(0);

  // Respect prefers-reduced-motion & track mobile breakpoint for lightweight frames
  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mqMotion.addEventListener('change', onMotionChange);

    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    queueMicrotask(() => {
      setReducedMotion(mqMotion.matches);
      checkMobile();
    });
    window.addEventListener('resize', checkMobile, { passive: true });

    return () => {
      mqMotion.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // Resolve active theme's frame URL pattern and poster
  const activeSequence = useMemo(() => {
    if (!manifest) return null;
    const variant = theme === 'light' ? manifest.light : manifest.dark;
    if (variant) {
      return {
        pattern: isMobile ? variant.mobile.frameUrlPattern : variant.desktop.frameUrlPattern,
        posterUrl: variant.posterUrl,
      };
    }
    return {
      pattern: manifest.frameUrlPattern,
      posterUrl: manifest.posterUrl,
    };
  }, [manifest, theme, isMobile]);

  // Progressive image-sequence preloader for the ACTIVE theme only (prioritizing current frame!)
  useEffect(() => {
    if (!manifest || !activeSequence || reducedMotion || manifest.totalFrames <= 1) return;

    let cancelled = false;
    const cache = cachesRef.current[theme];
    const currentIdx = progressToFrameIndex(progressRef.current, manifest.totalFrames);
    const baseOrder = buildPreloadOrder(manifest.totalFrames, 8);
    // Prioritize current scroll frame first so theme switches are instantaneous without flicker
    const order = [currentIdx, ...baseOrder.filter((idx) => idx !== currentIdx)];

    const loadBatch = async () => {
      for (const idx of order) {
        if (cancelled) return;
        if (cache.has(idx)) {
          if (idx === currentIdx) setReadyVersion((v) => v + 1);
          continue;
        }

        await new Promise<void>((resolve) => {
          const img = new Image();
          img.decoding = 'async';
          img.onload = () => {
            if (!cancelled) {
              cache.set(idx, img);
              if (idx === currentIdx || idx === 0) {
                setReadyVersion((v) => v + 1);
              }
            }
            resolve();
          };
          img.onerror = () => resolve();
          img.src = getFrameUrl(activeSequence.pattern, idx);
        });
      }
    };

    loadBatch();

    return () => {
      cancelled = true;
    };
  }, [manifest, activeSequence, reducedMotion, theme]);

  // Scroll-controlled rAF loop (forward on scroll down, reverse on scroll up)
  useEffect(() => {
    let rafId = 0;

    const drawFrame = (progress: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const activeCache = cachesRef.current[theme];

      if (manifest && !reducedMotion) {
        const frameIdx = progressToFrameIndex(progress, manifest.totalFrames);

        let img = activeCache.get(frameIdx);
        if (!img) {
          for (let offset = 1; offset < 16; offset += 1) {
            img = activeCache.get(frameIdx - offset) ?? activeCache.get(frameIdx + offset);
            if (img) break;
          }
        }

        if (img && img.complete && img.naturalWidth > 0) {
          const scale = Math.max(rect.width / img.naturalWidth, rect.height / img.naturalHeight);
          const drawW = img.naturalWidth * scale;
          const drawH = img.naturalHeight * scale;
          // On portrait/narrow viewports (< 1024px), shift focus right so the right-third portrait stays framed
          const focusX = rect.width < 1024 ? 0.72 : 0.5;
          const drawX = (rect.width - drawW) * focusX;
          const drawY = (rect.height - drawH) * 0.5;
          ctx.drawImage(img, drawX, drawY, drawW, drawH);
          ctx.restore();
          return;
        }
      }

      // Theme-aware studio atmospheric fallback (never shows wrong theme's background)
      const isLight = theme === 'light';
      ctx.fillStyle = isLight ? '#F8FAFC' : '#080B12';
      ctx.fillRect(0, 0, rect.width, rect.height);

      const grad = ctx.createRadialGradient(
        rect.width * (0.72 - progress * 0.06),
        rect.height * 0.42,
        20,
        rect.width * 0.72,
        rect.height * 0.45,
        Math.max(rect.width, rect.height) * 0.65
      );
      grad.addColorStop(0, isLight ? 'rgba(37, 99, 235, 0.12)' : 'rgba(79, 140, 255, 0.24)');
      grad.addColorStop(0.45, isLight ? 'rgba(8, 145, 178, 0.05)' : 'rgba(100, 233, 238, 0.08)');
      grad.addColorStop(1, isLight ? 'rgba(248, 250, 252, 0.96)' : 'rgba(8, 11, 18, 0.96)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, rect.width, rect.height);
      ctx.restore();
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const container = containerRef.current;
        if (!container) return;
        const rect = container.getBoundingClientRect();
        const scrollable = Math.max(1, container.offsetHeight - window.innerHeight);
        const progress = calculateScrollProgress(-rect.top, 0, scrollable);
        progressRef.current = progress;
        setScrollProgress(progress);
        drawFrame(progress);
      });
    };

    drawFrame(progressRef.current);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [manifest, reducedMotion, theme, readyVersion]);

  return (
    <section
      id="home"
      ref={containerRef}
      aria-label="Cinematic Hero"
      className="relative min-h-[135vh] sm:min-h-[155vh] bg-[var(--background)] text-[var(--text-primary)] scroll-mt-16"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center">
        {/* Background Canvas Sequence */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Reduced-motion static poster fallback */}
        {reducedMotion && activeSequence?.posterUrl && (
          <img
            src={activeSequence.posterUrl}
            alt="Harsh Poshiya studio portrait"
            className="absolute inset-0 h-full w-full object-cover object-[68%_center] md:object-center"
          />
        )}

        {/* Seamless left-side typography scrim (stronger on narrow screens for crisp text contrast) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 md:w-3/5 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, var(--hero-scrim-start) 0%, var(--hero-scrim-mid) 68%, transparent 100%)',
          }}
        />

        {/* Seamless top & bottom edge feathering so hero transitions invisibly into navbar and #about */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-16 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, var(--hero-edge-gradient), transparent)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, var(--hero-edge-gradient), transparent)',
          }}
        />

        {/* Accessible HTML Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-secondary)] backdrop-blur-sm"
              style={{ backgroundColor: 'var(--hero-badge-bg)' }}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{profile.availability.status}</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95] text-[var(--text-primary)]">
              HARSH
              <br />
              POSHIYA<span className="text-[var(--accent)]">.</span>
            </h1>

            <div className="space-y-2">
              <p className="text-xl sm:text-2xl font-semibold text-[var(--accent)]">
                {profile.headline}
              </p>
              <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl">
                {profile.tagline} MCA @ GLS University · Building AI systems, full-stack platforms, and open-source developer tools.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--button-primary)] px-5 py-3 text-sm font-semibold text-[var(--button-primary-text)] hover:bg-[var(--accent-hover)] transition-colors shadow-sm"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--button-secondary)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                View Resume
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--hero-badge-bg)] px-5 py-3 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-secondary)] transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </Link>
            </div>

            {/* Subtle scroll-progress telemetry */}
            <div className="pt-4 flex items-center gap-3 text-xs font-mono text-[var(--text-muted)]">
              <span>SCROLL SEQUENCE</span>
              <div className="h-1 w-28 rounded-full bg-[var(--border)] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-secondary)] transition-[width] duration-75"
                  style={{ width: `${Math.round(scrollProgress * 100)}%` }}
                />
              </div>
              <span>{Math.round(scrollProgress * 100)}%</span>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
