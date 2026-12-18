import React from 'react';
import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { profile } from '@/data/profile';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background-secondary)]/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <BrandMark />
            <p className="text-sm text-[var(--text-secondary)]">
              {profile.headline} · {profile.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--text-secondary)]">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="hover:text-[var(--accent)] transition-colors"
              >
                {s.label}
              </a>
            ))}
            <Link href="/privacy" className="hover:text-[var(--accent)] transition-colors">
              Privacy
            </Link>
            <Link
              href="/#home"
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Top
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
          <p>© {new Date().getFullYear()} Harsh Poshiya. Built with Next.js, TypeScript & Tailwind CSS.</p>
          <p className="font-mono">harshposhiya.tech</p>
        </div>
      </div>
    </footer>
  );
}
