import type { Metadata } from 'next';
import { ProjectsExplorer } from '@/components/ProjectsExplorer';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Explore verified AI, Full Stack, Open Source, Three.js, and Academic projects built by Harsh Poshiya.',
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
          Project Catalog
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold">Projects & Case Studies</h1>
        <p className="text-base text-[var(--text-secondary)] max-w-2xl">
          Filterable archive of production applications, open-source developer tools, hackathon winners, and technical experiments.
        </p>
      </div>
      <ProjectsExplorer />
    </div>
  );
}
