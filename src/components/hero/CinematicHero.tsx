'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, FileDown, Mail, Sparkles } from 'lucide-react';
import { profile } from '@/data/profile';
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
  const frameCacheRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const currentFrameRef = useRef<number>(0);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [framesReady, setFramesReady] = useState(false);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Progressive image-sequence preloader when manifest is present
  useEffect(() => {
    if (!manifest || reducedMotion || manifest.totalFrames <= 1) return;

    let cancelled = false;
    const order = buildPreloadOrder(manifest.totalFrames, 8);
    const cache = frameCacheRef.current;

    const loadBatch = async () => {
      for (const idx of order) {
        if (cancelled) return;
        if (cache.has(idx)) continue;

        await new Promise<void>((resolve) => {
          const img = new Image();
          img.decoding = 'async';
          img.onload = () => {
            if (!cancelled) {
              cache.set(idx, img);
              if (idx === 0) setFramesReady(true);
            }
            resolve();
          };
          img.onerror = () => resolve();
          img.src = getFrameUrl(manifest.frameUrlPattern, idx);
        });
      }
    };

    loadBatch();

    return () => {
      cancelled = true;
      cache.clear();
    };
  }, [manifest, reducedMotion]);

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

      if (manifest && framesReady && !reducedMotion) {
        const frameIdx = progressToFrameIndex(progress, manifest.totalFrames);
        currentFrameRef.current = frameIdx;

        // Find exact or nearest loaded frame
        let img = frameCacheRef.current.get(frameIdx);
        if (!img) {
          for (let offset = 1; offset < 12; offset += 1) {
            img =
              frameCacheRef.current.get(frameIdx - offset) ??
              frameCacheRef.current.get(frameIdx + offset);
            if (img) break;
          }
        }

        if (img && img.complete) {
          const scale = Math.max(rect.width / img.naturalWidth, rect.height / img.naturalHeight);
          const drawW = img.naturalWidth * scale;
          const drawH = img.naturalHeight * scale;
          const drawX = (rect.width - drawW) / 2;
          const drawY = (rect.height - drawH) / 2;
          ctx.drawImage(img, drawX, drawY, drawW, drawH);
          ctx.restore();
          return;
        }
      }

      // Studio-lit fallback atmospheric backdrop when portrait sequence is awaiting owner assets
      const grad = ctx.createRadialGradient(
        rect.width * (0.72 - progress * 0.06),
        rect.height * 0.42,
        20,
        rect.width * 0.72,
        rect.height * 0.45,
        Math.max(rect.width, rect.height) * 0.65
      );
      grad.addColorStop(0, 'rgba(79, 140, 255, 0.24)');
      grad.addColorStop(0.45, 'rgba(100, 233, 238, 0.08)');
      grad.addColorStop(1, 'rgba(8, 11, 18, 0.96)');
      ctx.fillStyle = '#080B12';
      ctx.fillRect(0, 0, rect.width, rect.height);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, rect.width, rect.height);

      // Subtle architectural grid lines reacting to scroll
      ctx.strokeStyle = 'rgba(79, 140, 255, 0.08)';
      ctx.lineWidth = 1;
      const shift = progress * 48;
      for (let x = 0; x < rect.width; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x - (shift % 64), 0);
        ctx.lineTo(x - (shift % 64), rect.height);
        ctx.stroke();
      }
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
        setScrollProgress(progress);
        drawFrame(progress);
      });
    };

    drawFrame(0);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [manifest, framesReady, reducedMotion]);

  return (
    <section
      ref={containerRef}
      aria-label="Cinematic Hero"
      className="relative min-h-[135vh] sm:min-h-[155vh] bg-[#080B12] text-[#F4F5F7]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center">
        {/* Background Canvas Sequence */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Left-side editorial contrast scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080B12] via-[#080B12]/85 to-transparent sm:w-3/4"
        />

        {/* Accessible HTML Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#202B3C] bg-[#101622]/90 px-3.5 py-1.5 text-xs font-medium text-[#64E9EE]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{profile.availability.status}</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95] text-[#F4F5F7]">
              HARSH
              <br />
              POSHIYA<span className="text-[#4F8CFF]">.</span>
            </h1>

            <div className="space-y-2">
              <p className="text-xl sm:text-2xl font-medium text-[#4F8CFF]">
                {profile.headline}
              </p>
              <p className="text-base sm:text-lg text-[#A7B0C0] max-w-xl">
                {profile.tagline} MCA @ GLS University · Building AI systems, full-stack platforms, and open-source developer tools.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[#4F8CFF] px-5 py-3 text-sm font-semibold text-[#080B12] hover:bg-[#6aa0ff] transition-colors"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-xl border border-[#202B3C] bg-[#101622]/90 px-5 py-3 text-sm font-semibold text-[#F4F5F7] hover:border-[#4F8CFF] transition-colors"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                View Resume
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#202B3C] bg-transparent px-5 py-3 text-sm font-semibold text-[#A7B0C0] hover:text-[#F4F5F7] hover:border-[#64E9EE] transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </Link>
            </div>

            {/* Subtle scroll-progress telemetry */}
            <div className="pt-4 flex items-center gap-3 text-xs font-mono text-[#A7B0C0]/80">
              <span>SCROLL SEQUENCE</span>
              <div className="h-1 w-28 rounded-full bg-[#202B3C] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#4F8CFF] to-[#64E9EE] transition-[width] duration-75"
                  style={{ width: `${Math.round(scrollProgress * 100)}%` }}
                />
              </div>
              <span>{Math.round(scrollProgress * 100)}%</span>
            </div>
          </div>

          {/* Right-side studio portrait frame (placeholder until approved portrait sequence is loaded) */}
          <div className="hidden lg:flex lg:col-span-5 justify-end">
            {!manifest && (
              <div className="relative w-full max-w-sm rounded-2xl border border-[#202B3C] bg-[#101622]/75 p-6 backdrop-blur-sm space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-[#64E9EE]">
                  <span>STUDIO PORTRAIT SLOT</span>
                  <span>16:9 CANVAS READY</span>
                </div>
                <div className="aspect-[4/5] rounded-xl border border-dashed border-[#202B3C] bg-gradient-to-b from-[#151D2A] to-[#080B12] flex flex-col items-center justify-center p-6 text-center space-y-3">
                  <div className="h-16 w-16 rounded-2xl bg-[#4F8CFF]/15 border border-[#4F8CFF]/40 flex items-center justify-center text-xl font-bold text-[#4F8CFF]">
                    HP
                  </div>
                  <p className="text-sm font-medium text-[#F4F5F7]">
                    Awaiting Approved Portrait Sequence
                  </p>
                  <p className="text-xs text-[#A7B0C0] leading-relaxed">
                    Run <code className="text-[#64E9EE]">node scripts/process-hero-frames.mjs</code> on your approved Google Flow portrait video to activate 90–150 WebP scroll frames.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
