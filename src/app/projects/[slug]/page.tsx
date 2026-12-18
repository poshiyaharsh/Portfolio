import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2, ExternalLink, Github, Package } from 'lucide-react';
import { getProjectBySlug, projects } from '@/data/projects';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: project.name,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = projects
    .filter((p) => p.slug !== project.slug && p.category === project.category)
    .slice(0, 2);

  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-6 py-14 space-y-10">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Projects
      </Link>

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
          <span className="text-[var(--accent-secondary)]">{project.category}</span>
          <span>·</span>
          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-0.5">
            {project.status}
          </span>
          <span>·</span>
          <span className="text-[var(--text-secondary)]">{project.year}</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold">{project.name}</h1>
        <p className="text-lg text-[var(--text-secondary)]">{project.tagline}</p>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[#080B12]"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            View Source on GitHub
          </a>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-semibold hover:border-[var(--accent-primary)]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Live Demo
            </a>
          )}
          {project.npmUrl && (
            <a
              href={project.npmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-semibold hover:border-[var(--accent-secondary)]"
            >
              <Package className="h-4 w-4" aria-hidden="true" />
              View on npm
            </a>
          )}
        </div>
      </header>

      <section className="studio-card p-6 space-y-3">
        <h2 className="text-lg font-bold">Overview</h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {project.summary}
        </p>
        <div className="flex flex-wrap gap-2 pt-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] px-2.5 py-1 text-xs font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="studio-card p-6 space-y-2">
          <h2 className="text-lg font-bold">Problem Statement</h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{project.problem}</p>
        </section>

        <section className="studio-card p-6 space-y-2">
          <h2 className="text-lg font-bold">Solution</h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{project.solution}</p>
        </section>

        <section className="studio-card p-6 space-y-2">
          <h2 className="text-lg font-bold">System Architecture</h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {project.architecture}
          </p>
        </section>

        <section className="studio-card p-6 space-y-2">
          <h2 className="text-lg font-bold">My Contribution</h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {project.myContribution}
          </p>
        </section>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="studio-card p-6 space-y-3">
          <h2 className="text-lg font-bold">Core Highlights</h2>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[var(--accent-primary)] mt-0.5 shrink-0" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="studio-card p-6 space-y-3">
          <h2 className="text-lg font-bold">Verified Outcomes</h2>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            {project.outcomes.map((o) => (
              <li key={o} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[var(--accent-secondary)] mt-0.5 shrink-0" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {related.length > 0 && (
        <section className="space-y-4 pt-6 border-t border-[var(--border-subtle)]">
          <h2 className="text-xl font-bold">Related Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/projects/${r.slug}`}
                className="studio-card p-5 space-y-1.5 block"
              >
                <p className="text-xs font-mono text-[var(--accent-secondary)]">{r.category}</p>
                <h3 className="font-bold">{r.name}</h3>
                <p className="text-xs text-[var(--text-secondary)] line-clamp-2">{r.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
