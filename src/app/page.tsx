import React from 'react';
import Link from 'next/link';
import fs from 'node:fs';
import path from 'node:path';
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Package,
  Terminal,
} from 'lucide-react';
import { CinematicHero } from '@/components/hero/CinematicHero';
import { SkillsEcosystem } from '@/components/SkillsEcosystem';
import { PortfolioAssistant } from '@/components/PortfolioAssistant';
import { ContactForm } from '@/components/ContactForm';
import { certifications, education, experience, profile } from '@/data/profile';
import { getFeaturedProjects } from '@/data/projects';
import { getGitHubSnapshot } from '@/lib/github';
import type { HeroFrameManifest } from '@/lib/hero-frames';

function loadHeroManifest(): HeroFrameManifest | null {
  try {
    const manifestPath = path.join(process.cwd(), 'public', 'hero-frames', 'manifest.json');
    if (!fs.existsSync(manifestPath)) return null;
    const raw = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    if (!raw?.totalFrames || !raw?.desktop?.frameUrlPattern) return null;
    return {
      totalFrames: raw.totalFrames,
      width: raw.desktop.width,
      height: raw.desktop.height,
      format: raw.format ?? 'webp',
      posterUrl: raw.posterUrl ?? '/hero-frames/poster.webp',
      frameUrlPattern: raw.desktop.frameUrlPattern,
      dark: raw.dark,
      light: raw.light,
    };
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const featuredProjects = getFeaturedProjects();
  const github = await getGitHubSnapshot();
  const heroManifest = loadHeroManifest();

  return (
    <div>
      {/* 1. Signature Cinematic Scroll Hero (#home) */}
      <CinematicHero manifest={heroManifest} />

      {/* 2. Professional Introduction (#about) */}
      <section id="about" className="mx-auto max-w-6xl px-4 sm:px-6 py-20 space-y-6 scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
              01 / Identity & Engineering Focus
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2">
              Turning complex ideas into production software.
            </h2>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            Full Biography & Timeline
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {profile.bio.map((paragraph, i) => (
            <div key={i} className="studio-card p-6 text-[var(--text-secondary)] leading-relaxed">
              {paragraph}
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Projects (#projects) */}
      <section id="projects" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-8 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
              02 / Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2">Featured Case Studies</h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            Explore All Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, idx) => (
            <article
              key={project.slug}
              className={`studio-card p-6 flex flex-col justify-between gap-5 ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[var(--accent-secondary)]">{project.category}</span>
                  <span className="rounded-full border border-[var(--border)] bg-[var(--background-secondary)] px-2.5 py-0.5 text-[var(--text-secondary)]">
                    {project.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">{project.name}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {project.summary}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[var(--background-secondary)] px-2 py-0.5 text-xs font-mono text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[var(--border)] text-sm">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent)] hover:underline"
                >
                  Read Case Study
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
                    aria-label={`${project.name} GitHub repository`}
                    className="hover:text-[var(--text-primary)]"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Interactive Technical Capabilities (#skills) */}
      <section id="skills" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-8 scroll-mt-20">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
            03 / Technical Ecosystem
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            Skills grounded in shipped code.
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-2 max-w-2xl">
            Select any technology to inspect how it is applied and jump directly to the repositories built with it.
          </p>
        </div>
        <SkillsEcosystem />
      </section>

      {/* 5. Native GitHub & Open-Source Snapshot (#github) */}
      <section id="github" className="mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-12 scroll-mt-20">
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
                04 / Open Source & GitHub
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold mt-2">Live Engineering Activity</h2>
            </div>
            <Link
              href="/github"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
            >
              Full GitHub & npm Dashboard
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="studio-card p-6 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)]">
                <Github className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>PUBLIC REPOSITORIES</span>
              </div>
              <p className="text-4xl font-bold">{github.publicRepos}</p>
              <p className="text-xs text-[var(--text-secondary)]">
                @{github.username} · {github.followers} followers
              </p>
            </div>

            <div className="studio-card p-6 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)]">
                <Package className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                <span>NPM PACKAGE</span>
              </div>
              <p className="text-2xl font-bold font-mono">{github.npmStackDoctor.packageName}</p>
              <p className="text-xs text-[var(--text-secondary)]">
                v{github.npmStackDoctor.version} ·{' '}
                {github.npmStackDoctor.monthlyDownloads ?? '—'} downloads / 30d ·{' '}
                {github.npmStackDoctor.license}
              </p>
            </div>

            <div className="studio-card p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)]">
                <Code2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>TOP LANGUAGES</span>
              </div>
              <div className="space-y-1.5">
                {github.languages.slice(0, 4).map((lang) => (
                  <div key={lang.language} className="flex items-center justify-between text-xs">
                    <span className="text-[var(--text-primary)]">{lang.language}</span>
                    <span className="font-mono text-[var(--text-secondary)]">
                      {lang.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Experience, Education & Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
              <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
              <span>05 / Experience & Education</span>
            </div>
            <div className="space-y-4">
              {experience.map((item) => (
                <div key={`${item.company}-${item.period}`} className="studio-card p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-[var(--text-primary)]">{item.role}</h3>
                    <span className="text-xs font-mono text-[var(--accent)]">{item.period}</span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)]">{item.company}</p>
                  <ul className="list-disc list-inside text-xs text-[var(--text-secondary)] space-y-1">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="studio-card p-5 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-secondary)]">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                      <span>{edu.status}</span>
                    </div>
                    <h3 className="font-bold text-[var(--text-primary)]">{edu.degree}</h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {edu.institution} · {edu.location}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-[var(--text-secondary)] shrink-0">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>06 / Awards & Certifications</span>
            </div>
            <div className="space-y-3">
              {certifications.map((cert) => (
                <div key={cert.title} className="studio-card p-4 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-[var(--accent)] uppercase">
                      {cert.category}
                    </span>
                    <span className="text-xs font-mono text-[var(--text-secondary)]">
                      {cert.year}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">{cert.title}</h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {cert.issuer} — {cert.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Portfolio AI Assistant & Lab CTA */}
        <PortfolioAssistant />

        <div className="studio-card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-secondary)]">
              <Terminal className="h-4 w-4" aria-hidden="true" />
              <span>DEVELOPER LAB & INTERACTIVE SHELL</span>
            </div>
            <h3 className="text-2xl font-bold">Prefer exploring via CLI?</h3>
            <p className="text-sm text-[var(--text-secondary)]">
              Launch the simulated developer terminal to query projects, skills, and achievements.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/lab"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--button-secondary)] px-5 py-3 text-sm font-semibold hover:border-[var(--accent)] transition-colors"
            >
              Open Terminal Lab
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Contact Section (#contact) */}
      <section id="contact" className="mx-auto max-w-6xl px-4 sm:px-6 py-20 space-y-8 scroll-mt-20">
        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
            07 / Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold">Let&apos;s build something impactful.</h2>
          <p className="text-sm text-[var(--text-secondary)] max-w-2xl">
            {profile.availability.status}. Submit an inquiry below or reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-4">
            <div className="studio-card p-6 space-y-4">
              <h3 className="text-lg font-bold">Direct Channels</h3>
              <div className="space-y-3 text-sm text-[var(--text-secondary)]">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 hover:text-[var(--accent)]"
                >
                  <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/harshposhiya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-[var(--accent)]"
                >
                  <Linkedin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>linkedin.com/in/harshposhiya</span>
                </a>
                <a
                  href="https://github.com/poshiyaharsh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-[var(--accent)]"
                >
                  <Github className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>github.com/poshiyaharsh</span>
                </a>
                <div className="flex items-center gap-3 pt-2 border-t border-[var(--border)]">
                  <MapPin className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
