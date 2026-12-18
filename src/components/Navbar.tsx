'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { useTheme } from '@/components/ThemeProvider';
import { CommandPalette } from '@/components/CommandPalette';
import { useScrollSpy } from '@/hooks/useScrollSpy';

const HOME_SECTION_IDS = ['home', 'about', 'projects', 'skills', 'github', 'contact'] as const;

interface NavItem {
  label: string;
  href: string;
  sectionId?: (typeof HOME_SECTION_IDS)[number];
  routePrefixes?: string[];
}

const navLinks: NavItem[] = [
  { label: 'Home', href: '/#home', sectionId: 'home' },
  { label: 'About', href: '/#about', sectionId: 'about', routePrefixes: ['/about'] },
  { label: 'Projects', href: '/#projects', sectionId: 'projects', routePrefixes: ['/projects'] },
  { label: 'Skills', href: '/#skills', sectionId: 'skills' },
  { label: 'GitHub', href: '/#github', sectionId: 'github', routePrefixes: ['/github'] },
  { label: 'Contact', href: '/#contact', sectionId: 'contact', routePrefixes: ['/contact'] },
  { label: 'Lab', href: '/lab', routePrefixes: ['/lab'] },
  { label: 'Resume', href: '/resume', routePrefixes: ['/resume'] },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const { activeId, lockToSection } = useScrollSpy({
    sectionIds: HOME_SECTION_IDS,
    enabled: isHome,
    headerOffset: 80,
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isLinkActive = (link: NavItem): boolean => {
    if (isHome) {
      return Boolean(link.sectionId && activeId === link.sectionId);
    }
    return Boolean(link.routePrefixes?.some((prefix) => pathname.startsWith(prefix)));
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: NavItem,
    closeMobile = false
  ) => {
    if (closeMobile) setMobileOpen(false);
    if (!isHome || !link.sectionId) return;

    const target = document.getElementById(link.sectionId);
    if (!target) return;

    e.preventDefault();
    lockToSection(link.sectionId);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    window.history.pushState(null, '', link.sectionId === 'home' ? '/' : `/#${link.sectionId}`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/88 backdrop-blur-md transition-colors">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, navLinks[0])}
            className="focus-visible:outline-none"
          >
            <BrandMark />
          </Link>

          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isLinkActive(link);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  aria-current={active ? (isHome ? 'location' : 'page') : undefined}
                  data-active={active ? 'true' : 'false'}
                  className={`relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[var(--accent)]/12 text-[var(--accent)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--background-secondary)]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-[var(--accent)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--background-secondary)] px-2.5 py-1.5 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
            >
              <Command className="h-3.5 w-3.5" aria-hidden="true" />
              <span>K</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background-secondary)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background-secondary)] text-[var(--text-primary)]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden border-t border-[var(--border)] bg-[var(--background)] px-4 py-3 space-y-1"
          >
            {navLinks.map((link) => {
              const active = isLinkActive(link);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link, true)}
                  aria-current={active ? (isHome ? 'location' : 'page') : undefined}
                  data-active={active ? 'true' : 'false'}
                  className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                    active
                      ? 'bg-[var(--accent)]/12 text-[var(--accent)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--background-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setPaletteOpen(true);
              }}
              className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--background-secondary)]"
            >
              <Command className="h-4 w-4" />
              Search Portfolio (Command Palette)
            </button>
          </nav>
        )}
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
