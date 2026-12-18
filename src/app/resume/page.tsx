import type { Metadata } from 'next';
import { FileDown, Mail } from 'lucide-react';
import { certifications, education, experience, profile, skillCategories } from '@/data/profile';
import { getFeaturedProjects } from '@/data/projects';
import { PrintResumeButton } from '@/components/PrintResumeButton';

export const metadata: Metadata = {
  title: 'Resume',
  description:
    'Recruiter-friendly HTML and printable resume for Harsh Poshiya — AI & Full Stack Developer.',
};

export default function ResumePage() {
  const featured = getFeaturedProjects().slice(0, 5);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-14 space-y-8">
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
            Recruiter Fast Mode
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold">Resume & Qualifications</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <PrintResumeButton />
          <a
            href="/Harsh-Poshiya-Resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[#080B12]"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            Download PDF
          </a>
        </div>
      </div>

      {/* Printable HTML Resume */}
      <div className="studio-card p-6 sm:p-10 space-y-8">
        <header className="border-b border-[var(--border-subtle)] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold">{profile.name}</h2>
            <p className="text-base font-medium text-[var(--accent-primary)]">{profile.headline}</p>
            <p className="text-xs text-[var(--text-secondary)] mt-1">{profile.location}</p>
          </div>
          <div className="text-xs space-y-1 text-[var(--text-secondary)] sm:text-right">
            <p className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {profile.email}
            </p>
            <p>github.com/poshiyaharsh · linkedin.com/in/harshposhiya</p>
          </div>
        </header>

        <section className="space-y-2">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
            Summary
          </h3>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{profile.bio[0]}</p>
        </section>

        <section className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
            Technical Skills
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {skillCategories.map((cat) => (
              <div key={cat.id}>
                <span className="font-semibold text-[var(--text-primary)]">{cat.title}: </span>
                <span className="text-[var(--text-secondary)]">
                  {cat.items.map((i) => i.name).join(', ')}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
            Selected Projects
          </h3>
          <div className="space-y-3">
            {featured.map((p) => (
              <div key={p.slug} className="space-y-0.5">
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span>{p.name}</span>
                  <span className="text-xs font-mono text-[var(--text-secondary)]">{p.year}</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">{p.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
            Experience
          </h3>
          <div className="space-y-3">
            {experience.map((job) => (
              <div key={`${job.company}-${job.period}`} className="space-y-1">
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span>
                    {job.role} — {job.company}
                  </span>
                  <span className="text-xs font-mono text-[var(--text-secondary)]">{job.period}</span>
                </div>
                <ul className="list-disc list-inside text-xs text-[var(--text-secondary)]">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
            Education & Awards
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {education.map((e) => (
              <div key={e.degree}>
                <p className="font-semibold text-[var(--text-primary)]">{e.degree}</p>
                <p className="text-[var(--text-secondary)]">
                  {e.institution} ({e.period})
                </p>
              </div>
            ))}
          </div>
          <p className="text-xs text-[var(--text-secondary)] pt-1">
            <strong>Achievements:</strong> {certifications.map((c) => c.title).join(' · ')}
          </p>
        </section>
      </div>
    </div>
  );
}
