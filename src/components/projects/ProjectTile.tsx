'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Box,
  BrainCircuit,
  Building2,
  Check,
  Copy,
  ExternalLink,
  Github,
  Package,
  Sprout,
  Terminal,
  Trophy,
} from 'lucide-react';
import type { ProjectCaseStudy, ProjectIconName } from '@/data/projects';

interface ProjectTileProps {
  project: ProjectCaseStudy;
  className?: string;
  index?: number;
}

function ProjectIcon({ name, color }: { name?: ProjectIconName; color: string }) {
  const props = { className: 'h-5 w-5', style: { color }, 'aria-hidden': true as const };
  switch (name) {
    case 'sprout':
      return <Sprout {...props} />;
    case 'terminal':
      return <Terminal {...props} />;
    case 'brain':
      return <BrainCircuit {...props} />;
    case 'building':
      return <Building2 {...props} />;
    case 'trophy':
      return <Trophy {...props} />;
    case 'box':
    default:
      return <Box {...props} />;
  }
}

export function ProjectTile({ project, className = '', index = 0 }: ProjectTileProps) {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const accent = project.accentColor ?? '#4F8CFF';
  const variant = project.cardVariant ?? 'compact-supporting';

  const handleCopyCommand = async () => {
    if (!project.command) return;
    try {
      await navigator.clipboard.writeText(project.command);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 1, y: 0 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.01 }}
      transition={{ duration: 0.3, delay: prefersReduced ? 0 : index * 0.03, ease: 'easeOut' }}
      className={`group relative flex flex-col justify-between rounded-[8px] border border-[var(--border)] bg-[var(--surface-elevated)] p-5 sm:p-6 transition-colors duration-200 hover:border-[color-mix(in_srgb,var(--tile-accent)_55%,var(--border))] ${className}`}
      style={{ '--tile-accent': accent } as Record<string, string>}
    >
      {/* Top Row: Icon + Category + External Quick Links */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border)]"
              style={{ backgroundColor: `${accent}18` }}
            >
              <ProjectIcon name={project.iconName} color={accent} />
            </span>
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider" style={{ color: accent }}>
                {project.category}
              </p>
              <p className="text-[11px] font-mono text-[var(--text-muted)]">{project.status}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[var(--text-muted)]">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} live demo`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} GitHub repository`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Title & Description scaled by variant */}
        <div className="space-y-2">
          <h3
            className={
              variant === 'featured-large'
                ? 'text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)]'
                : variant === 'developer-tool' || variant === 'award-highlight'
                  ? 'text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]'
                  : 'text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)]'
            }
          >
            {project.name}
          </h3>
          <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* Variant A: Featured Large — Key Features + Verified Metrics */}
        {variant === 'featured-large' && (
          <div className="space-y-4 pt-1">
            <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
              {project.highlights.slice(0, 4).map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: accent }}
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {project.verifiedMetrics && (
              <div className="grid grid-cols-2 gap-2.5 pt-2">
                {project.verifiedMetrics.map((m) => (
                  <div
                    key={m.value}
                    className="rounded-lg border border-[var(--border)] bg-[var(--background-secondary)] px-3 py-2.5"
                  >
                    <p className="text-base sm:text-lg font-bold" style={{ color: accent }}>
                      {m.value}
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)]">{m.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Variant E: Developer Tool — Package Info + Verified CLI Command + Copy Button */}
        {variant === 'developer-tool' && project.command && (
          <div className="space-y-2.5 pt-1">
            {project.packageLabel && (
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)]">
                <Package className="h-3.5 w-3.5" style={{ color: accent }} aria-hidden="true" />
                <span>{project.packageLabel}</span>
              </div>
            )}
            <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 font-mono text-xs sm:text-sm">
              <code className="truncate text-[var(--text-primary)]">{project.command}</code>
              <button
                type="button"
                onClick={handleCopyCommand}
                aria-label="Copy StackDoctor scan command"
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--background-secondary)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Variant C: Award Highlight — Verified Achievement Callout */}
        {variant === 'award-highlight' && project.achievement && (
          <div
            className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs sm:text-sm font-semibold"
            style={{
              borderColor: `${accent}44`,
              backgroundColor: `${accent}14`,
              color: accent,
            }}
          >
            <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{project.achievement}</span>
          </div>
        )}

        {/* Variant B: Wide Horizontal — Single Key Highlight */}
        {variant === 'wide-horizontal' && project.highlights[0] && (
          <p className="text-xs font-mono text-[var(--text-muted)]">
            Key Highlight: <span className="text-[var(--text-primary)]">{project.highlights.slice(0, 2).join(' · ')}</span>
          </p>
        )}
      </div>

      {/* Bottom Row: Tech Stack & Case Study Link */}
      <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-[var(--background-secondary)] px-2 py-0.5 text-xs font-mono text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold transition-colors hover:underline"
          style={{ color: accent }}
        >
          <span>Case Study</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </motion.article>
  );
}
