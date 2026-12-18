'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowUpRight,
  Code2,
  FileDown,
  FolderGit2,
  Github,
  Home,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
  User,
  X,
} from 'lucide-react';
import { projects } from '@/data/projects';
import { useTheme } from '@/components/ThemeProvider';

interface CommandItem {
  id: string;
  label: string;
  category: 'Navigation' | 'Projects' | 'Actions';
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const items: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = [
      { id: 'nav-home', label: 'Home', category: 'Navigation', keywords: 'home hero', icon: <Home className="h-4 w-4" />, run: () => router.push('/') },
      { id: 'nav-about', label: 'About & Timeline', category: 'Navigation', keywords: 'about education experience', icon: <User className="h-4 w-4" />, run: () => router.push('/about') },
      { id: 'nav-projects', label: 'Projects Explorer', category: 'Navigation', keywords: 'projects work portfolio', icon: <FolderGit2 className="h-4 w-4" />, run: () => router.push('/projects') },
      { id: 'nav-github', label: 'GitHub & Open Source', category: 'Navigation', keywords: 'github stackdoctor npm open source', icon: <Github className="h-4 w-4" />, run: () => router.push('/github') },
      { id: 'nav-lab', label: 'Interactive Terminal & Lab', category: 'Navigation', keywords: 'terminal lab cli commands', icon: <Terminal className="h-4 w-4" />, run: () => router.push('/lab') },
      { id: 'nav-resume', label: 'Resume & Recruiter View', category: 'Navigation', keywords: 'resume cv pdf recruiter', icon: <FileDown className="h-4 w-4" />, run: () => router.push('/resume') },
      { id: 'nav-contact', label: 'Contact Harsh', category: 'Navigation', keywords: 'contact email hire', icon: <Mail className="h-4 w-4" />, run: () => router.push('/contact') },
    ];

    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `proj-${p.slug}`,
      label: p.name,
      category: 'Projects',
      keywords: `${p.name} ${p.category} ${p.techStack.join(' ')}`,
      icon: <Code2 className="h-4 w-4 text-[var(--accent-primary)]" />,
      run: () => router.push(`/projects/${p.slug}`),
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'act-theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Theme`,
        category: 'Actions',
        keywords: 'theme dark light mode',
        icon: theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
        run: () => toggleTheme(),
      },
      {
        id: 'act-github',
        label: 'Open GitHub Profile (poshiyaharsh)',
        category: 'Actions',
        keywords: 'github external',
        icon: <ArrowUpRight className="h-4 w-4" />,
        run: () => window.open('https://github.com/poshiyaharsh', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        label: 'Open LinkedIn Profile',
        category: 'Actions',
        keywords: 'linkedin external',
        icon: <Linkedin className="h-4 w-4" />,
        run: () => window.open('https://www.linkedin.com/in/harshposhiya', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-ai',
        label: "Ask Harsh's Portfolio AI",
        category: 'Actions',
        keywords: 'ai assistant ask rag',
        icon: <Sparkles className="h-4 w-4 text-[var(--accent-secondary)]" />,
        run: () => router.push('/#ask-portfolio'),
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [router, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  // Reset activeIndex when query changes via input handler instead of synchronous effect

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 backdrop-blur-sm pt-20 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
          <input
            id="command-palette-search"
            name="command-search"
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search pages, projects, technologies, or actions..."
            aria-label="Search commands"
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-lg p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-[var(--text-secondary)]">
              No matching commands found.
            </p>
          ) : (
            filtered.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  item.run();
                  onClose();
                }}
                className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                  index === activeIndex
                    ? 'bg-[var(--accent-primary)]/15 text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="flex items-center gap-3">
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                </span>
                <span className="text-xs font-mono opacity-70">{item.category}</span>
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-4 py-2 text-[11px] font-mono text-[var(--text-secondary)]">
          <span>↑↓ Navigate · Enter Select · Esc Close</span>
          <span>Ctrl/Cmd + K</span>
        </div>
      </div>
    </div>
  );
}
