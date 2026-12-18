'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

interface UseScrollSpyOptions {
  sectionIds: readonly string[];
  enabled: boolean;
  headerOffset?: number;
}

export function useScrollSpy({
  sectionIds,
  enabled,
  headerOffset = 80,
}: UseScrollSpyOptions) {
  const [activeId, setActiveId] = useState<string | null>(
    enabled && sectionIds.length > 0 ? sectionIds[0] : null
  );
  const lockUntilRef = useRef<number>(0);
  const rafRef = useRef<number>(0);

  const lockToSection = useCallback((id: string, durationMs = 650) => {
    setActiveId(id);
    lockUntilRef.current = Date.now() + durationMs;
  }, []);

  useEffect(() => {
    if (!enabled || sectionIds.length === 0) {
      return;
    }

    const computeActive = () => {
      if (Date.now() < lockUntilRef.current) return;

      const doc = document.documentElement;
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;

      // Explicit bottom-of-page handling so final section activates reliably
      if (scrollY + viewportHeight >= doc.scrollHeight - 24) {
        const lastId = sectionIds[sectionIds.length - 1];
        if (document.getElementById(lastId)) {
          setActiveId(lastId);
          return;
        }
      }

      const activationPoint = scrollY + headerOffset + Math.min(80, viewportHeight * 0.15);
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (top <= activationPoint) {
          current = id;
        }
      }

      setActiveId(current);
    };

    const scheduleUpdate = () => {
      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        computeActive();
      });
    };

    // IntersectionObserver triggers deterministic recalculation on section boundary crossings
    const observer = new IntersectionObserver(scheduleUpdate, {
      rootMargin: `-${headerOffset}px 0px -40% 0px`,
      threshold: [0, 0.1, 0.5],
    });

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      observer.disconnect();
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [enabled, sectionIds, headerOffset]);

  return { activeId: enabled ? activeId : null, lockToSection };
}
