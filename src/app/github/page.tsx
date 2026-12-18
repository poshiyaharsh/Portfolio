import type { Metadata } from 'next';
import { ExternalLink, GitFork, Github, Package, Star, Terminal } from 'lucide-react';
import { getGitHubSnapshot } from '@/lib/github';

export const metadata: Metadata = {
  title: 'GitHub & Open Source',
  description:
    'Native GitHub repository analytics, language distribution, and @harshposhiya/stackdoctor npm package showcase.',
};

export default async function GitHubPage() {
  const snapshot = await getGitHubSnapshot();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
            Native GitHub & npm Telemetry
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold">GitHub & Open Source</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Server-cached public data for @{snapshot.username}{' '}
            {snapshot.isFallback ? '(showing verified fallback snapshot)' : '(live synced)'}.
          </p>
        </div>
        <a
          href={`https://github.com/${snapshot.username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[#080B12]"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          Visit GitHub Profile
        </a>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="studio-card p-5 space-y-1">
          <p className="text-xs font-mono text-[var(--text-secondary)]">PUBLIC REPOS</p>
          <p className="text-3xl font-bold">{snapshot.publicRepos}</p>
        </div>
        <div className="studio-card p-5 space-y-1">
          <p className="text-xs font-mono text-[var(--text-secondary)]">FOLLOWERS</p>
          <p className="text-3xl font-bold">{snapshot.followers}</p>
        </div>
        <div className="studio-card p-5 space-y-1">
          <p className="text-xs font-mono text-[var(--text-secondary)]">TOTAL STARS</p>
          <p className="text-3xl font-bold">{snapshot.totalStars}</p>
        </div>
        <div className="studio-card p-5 space-y-1">
          <p className="text-xs font-mono text-[var(--text-secondary)]">NPM DOWNLOADS (30D)</p>
          <p className="text-3xl font-bold">{snapshot.npmStackDoctor.monthlyDownloads ?? '—'}</p>
        </div>
      </div>

      {/* Open Source Highlight: StackDoctor */}
      <section className="studio-card p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-secondary)]">
              <Package className="h-4 w-4" aria-hidden="true" />
              <span>PUBLISHED NPM PACKAGE · v{snapshot.npmStackDoctor.version}</span>
            </div>
            <h2 className="text-2xl font-bold font-mono">{snapshot.npmStackDoctor.packageName}</h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Find the cause. Fix the environment. Ship the code. Open-source developer environment diagnostics and remediation engine.
            </p>
          </div>
          <a
            href="https://www.npmjs.com/package/@harshposhiya/stackdoctor"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm font-semibold hover:border-[var(--accent-primary)] shrink-0"
          >
            View on npm
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="rounded-xl border border-[#202B3C] bg-[#080B12] p-4 font-mono text-xs sm:text-sm text-[#F4F5F7] space-y-1.5">
          <div className="flex items-center gap-2 text-[#64E9EE]">
            <Terminal className="h-4 w-4" aria-hidden="true" />
            <span>npx @harshposhiya/stackdoctor@latest diagnose</span>
          </div>
          <p className="text-[#A7B0C0]">
            License: {snapshot.npmStackDoctor.license} · Monthly Downloads:{' '}
            {snapshot.npmStackDoctor.monthlyDownloads ?? 'N/A'}
          </p>
        </div>
      </section>

      {/* Native Language Distribution */}
      <section className="studio-card p-6 space-y-4">
        <h2 className="text-xl font-bold">Primary Language Distribution (Public Non-Fork Repos)</h2>
        <div className="space-y-3">
          {snapshot.languages.map((lang) => (
            <div key={lang.language} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-mono">
                <span>{lang.language}</span>
                <span className="text-[var(--text-secondary)]">
                  {lang.count} repos ({lang.percentage}%)
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[var(--bg-secondary)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#4F8CFF] to-[#64E9EE]"
                  style={{ width: `${lang.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recently Updated Repositories */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Recently Updated Repositories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {snapshot.recentRepos.map((repo) => (
            <article key={repo.name} className="studio-card p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-[var(--text-secondary)]">
                  <span>{repo.language ?? 'Multi'}</span>
                  <span>{repo.updatedAt}</span>
                </div>
                <h3 className="font-bold text-lg">{repo.name}</h3>
                <p className="text-xs text-[var(--text-secondary)] line-clamp-2">
                  {repo.description || 'Public software repository by Harsh Poshiya.'}
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)] text-xs">
                <div className="flex items-center gap-3 text-[var(--text-secondary)] font-mono">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5" /> {repo.stars}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3.5 w-3.5" /> {repo.forks}
                  </span>
                </div>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  Repo →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
