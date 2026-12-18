import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, BriefcaseBusiness, GraduationCap, ArrowRight } from 'lucide-react';
import { certifications, education, experience, profile } from '@/data/profile';
import { SkillsEcosystem } from '@/components/SkillsEcosystem';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Background, education (MCA at GLS University, BCA at SSSDIIT), internships, certifications, and technical skills of Harsh Poshiya.',
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 space-y-16">
      <section className="space-y-4">
        <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
          About Harsh Poshiya
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold">{profile.headline}</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {profile.bio.map((p, i) => (
            <p key={i} className="studio-card p-6 text-[var(--text-secondary)] leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
          <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
          <span>Experience</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experience.map((job) => (
            <article key={`${job.company}-${job.period}`} className="studio-card p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">{job.role}</h2>
                <span className="text-xs font-mono text-[var(--accent-primary)]">{job.period}</span>
              </div>
              <p className="text-sm font-medium text-[var(--text-secondary)]">{job.company}</p>
              <ul className="list-disc list-inside text-sm text-[var(--text-secondary)] space-y-1.5">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
          <GraduationCap className="h-4 w-4" aria-hidden="true" />
          <span>Education</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((edu) => (
            <article key={edu.degree} className="studio-card p-6 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[var(--accent-secondary)]">{edu.status}</span>
                <span className="text-[var(--text-secondary)]">{edu.period}</span>
              </div>
              <h2 className="text-xl font-bold">{edu.degree}</h2>
              <p className="text-sm text-[var(--text-secondary)]">
                {edu.institution} · {edu.location}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">{edu.field}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
          <Award className="h-4 w-4" aria-hidden="true" />
          <span>Achievements & Certifications</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert) => (
            <article key={cert.title} className="studio-card p-5 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[var(--accent-primary)]">{cert.category}</span>
                <span className="text-[var(--text-secondary)]">{cert.year}</span>
              </div>
              <h3 className="font-bold text-base">{cert.title}</h3>
              <p className="text-xs text-[var(--text-secondary)]">
                {cert.issuer} — {cert.summary}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Interactive Technology Ecosystem</h2>
        <SkillsEcosystem />
      </section>

      <div className="flex justify-end">
        <Link
          href="/resume"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-[#080B12]"
        >
          View Recruiter Resume
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
