import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ProjectCaseStudy } from '@/data/projects';
import { ProjectTile } from '@/components/projects/ProjectTile';

interface ProjectMosaicProps {
  projects: ProjectCaseStudy[];
}

/**
 * Deterministic 12-column asymmetric Bento Grid placement for 6 curated projects.
 * Zero images — hierarchy achieved through typography, accents, icons, and grid proportions.
 */
const SLOT_CLASSES: string[] = [
  // Slot 0: Primary Flagship (KrishiSetu AI) — Tall Left Card spanning rows 1–2
  'col-span-1 md:col-span-8 lg:col-span-5 lg:row-span-2',
  // Slot 1: Developer Tool (StackDoctor) — Top-Right Wide
  'col-span-1 md:col-span-4 lg:col-span-7',
  // Slot 2: Award Highlight (Hackathon Idea Generator Agent) — Mid-Right Wide
  'col-span-1 md:col-span-4 lg:col-span-7',
  // Slot 3: Supporting (StayHive) — Bottom-Left
  'col-span-1 md:col-span-8 lg:col-span-5',
  // Slot 4: Supporting (Clutch) — Bottom-Mid
  'col-span-1 md:col-span-4 lg:col-span-4',
  // Slot 5: Compact Supporting (Moonshine & Money) — Bottom-Right
  'col-span-1 md:col-span-4 lg:col-span-3',
];

export function ProjectMosaic({ projects }: ProjectMosaicProps) {
  const curated = projects.slice(0, 6);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-6 scroll-mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
            SELECTED WORK
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold">Engineering ideas into reality.</h2>
          <p className="text-sm text-[var(--text-secondary)] max-w-xl">
            A curated collection of intelligent applications, developer tools, and digital experiences.
          </p>
        </div>

        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline shrink-0"
        >
          Explore All Projects
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Unified Rectangular Modular Block */}
      <div className="rounded-[18px] border border-[var(--border)] bg-[var(--background-secondary)] p-1.5 sm:p-2 shadow-[var(--shadow)]">
        <div className="grid grid-cols-1 md:grid-cols-8 lg:grid-cols-12 gap-1.5">
          {curated.map((project, index) => (
            <ProjectTile
              key={project.slug}
              project={project}
              index={index}
              className={SLOT_CLASSES[index] ?? 'col-span-1 lg:col-span-4'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
