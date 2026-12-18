'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Github, LayoutGrid, List, Search, X } from 'lucide-react';
import { projects, type ProjectCategory, type ProjectStatus } from '@/data/projects';

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Artificial Intelligence',
  'Open Source & DevTools',
  'Full Stack',
  'Three.js & 3D',
  'Data Analytics',
  'UI/UX & Frontend',
  'Academic',
];

const STATUSES: ('All' | ProjectStatus)[] = [
  'All',
  'Live',
  'Open Source',
  'Completed',
  'Experimental',
  'Academic',
];

export function ProjectsExplorer() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [status, setStatus] = useState<'All' | ProjectStatus>('All');
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (status !== 'All' && p.status !== status) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, category, status]);

  const hasFilters = query !== '' || category !== 'All' || status !== 'All';

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="studio-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1">
            <Search
              className="h-4 w-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              id="projects-search"
              name="projects-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by project name, description, or technology..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] pl-10 pr-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as 'All' | ProjectStatus)}
              aria-label="Filter by status"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 text-sm text-[var(--text-primary)]"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  Status: {s}
                </option>
              ))}
            </select>

            <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-1">
              <button
                type="button"
                onClick={() => setView('grid')}
                aria-label="Grid view"
                className={`rounded-lg p-1.5 ${
                  view === 'grid' ? 'bg-[var(--accent-primary)] text-[#080B12]' : 'text-[var(--text-secondary)]'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setView('list')}
                aria-label="List view"
                className={`rounded-lg p-1.5 ${
                  view === 'list' ? 'bg-[var(--accent-primary)] text-[#080B12]' : 'text-[var(--text-secondary)]'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors ${
                category === cat
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat}
            </button>
          ))}
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
                setStatus('All');
              }}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs text-rose-400 hover:underline"
            >
              <X className="h-3.5 w-3.5" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      <p className="text-xs font-mono text-[var(--text-secondary)]">
        Showing {filtered.length} of {projects.length} verified projects
      </p>

      {filtered.length === 0 ? (
        <div className="studio-card p-12 text-center space-y-3">
          <p className="text-lg font-semibold">No matching projects found</p>
          <p className="text-sm text-[var(--text-secondary)]">
            Try clearing your search or selecting a different category.
          </p>
        </div>
      ) : (
        <div
          className={
            view === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
          }
        >
          {filtered.map((project) => (
            <article
              key={project.slug}
              className={`studio-card p-6 flex flex-col justify-between gap-4 ${
                view === 'list' ? 'sm:flex-row sm:items-center' : ''
              }`}
            >
              <div className="space-y-2.5 flex-1">
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[var(--accent-secondary)]">{project.category}</span>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-0.5 text-[var(--text-secondary)]">
                    {project.status}
                  </span>
                </div>
                <h2 className="text-xl font-bold">{project.name}</h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {project.summary}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[var(--bg-secondary)] px-2 py-0.5 text-xs font-mono text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-[var(--border-subtle)]">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  Case Study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <div className="flex items-center gap-3 text-[var(--text-secondary)]">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} live demo`}
                      className="hover:text-[var(--text-primary)]"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} GitHub`}
                    className="hover:text-[var(--text-primary)]"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
