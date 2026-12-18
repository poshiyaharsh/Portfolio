import { profile } from '@/data/profile';

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  url: string;
  homepage: string | null;
  updatedAt: string;
  archived: boolean;
}

export interface LanguageStat {
  language: string;
  count: number;
  percentage: number;
}

export interface GitHubSnapshot {
  username: string;
  publicRepos: number;
  followers: number;
  following: number;
  totalStars: number;
  totalForks: number;
  languages: LanguageStat[];
  recentRepos: GitHubRepoSummary[];
  npmStackDoctor: {
    packageName: string;
    version: string;
    monthlyDownloads: number | null;
    license: string;
  };
  syncedAt: string;
  isFallback: boolean;
}

const FALLBACK_SNAPSHOT: GitHubSnapshot = {
  username: profile.githubUsername,
  publicRepos: 21,
  followers: 5,
  following: 32,
  totalStars: 1,
  totalForks: 0,
  languages: [
    { language: 'TypeScript', count: 6, percentage: 30 },
    { language: 'Python', count: 5, percentage: 25 },
    { language: 'HTML', count: 4, percentage: 20 },
    { language: 'JavaScript', count: 3, percentage: 15 },
    { language: 'C# / PHP / EJS', count: 3, percentage: 10 },
  ],
  recentRepos: [
    {
      name: 'StackDoctor',
      description: 'Open-source developer environment diagnostics and remediation engine.',
      language: 'TypeScript',
      stars: 1,
      forks: 0,
      url: 'https://github.com/poshiyaharsh/StackDoctor',
      homepage: null,
      updatedAt: '2026-12-07',
      archived: false,
    },
    {
      name: 'Moonshine-Money',
      description: 'Procedural 3D world and interactive browser game built with Three.js.',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/poshiyaharsh/Moonshine-Money',
      homepage: null,
      updatedAt: '2026-12-03',
      archived: false,
    },
    {
      name: 'KRISHISETU-AI',
      description: 'Smarter Farming. Better Decisions. Brighter Tomorrow.',
      language: 'Python',
      stars: 0,
      forks: 0,
      url: 'https://github.com/poshiyaharsh/KRISHISETU-AI',
      homepage: 'https://krishisetu-ai-gamma.vercel.app/',
      updatedAt: '2026-11-19',
      archived: false,
    },
    {
      name: 'clutch',
      description: 'Hackathon portal built with ASP.NET Core 8.',
      language: 'C#',
      stars: 0,
      forks: 0,
      url: 'https://github.com/poshiyaharsh/clutch',
      homepage: null,
      updatedAt: '2026-11-12',
      archived: false,
    },
  ],
  npmStackDoctor: {
    packageName: '@harshposhiya/stackdoctor',
    version: '0.2.0',
    monthlyDownloads: 86,
    license: 'MIT',
  },
  syncedAt: new Date().toISOString(),
  isFallback: true,
};

export function computeLanguageDistribution(
  repos: { language: string | null; fork?: boolean }[]
): LanguageStat[] {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (repo.fork || !repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }
  const total = Array.from(counts.values()).reduce((sum, n) => sum + n, 0);
  if (total === 0) return [];

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([language, count]) => ({
      language,
      count,
      percentage: Math.round((count / total) * 100),
    }));
}

export async function getGitHubSnapshot(): Promise<GitHubSnapshot> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'Harsh-Poshiya-Portfolio-v2',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const [userRes, reposRes, npmPkgRes, npmDlRes] = await Promise.all([
      fetch(`https://api.github.com/users/${profile.githubUsername}`, {
        headers,
        signal: controller.signal,
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/users/${profile.githubUsername}/repos?per_page=100&sort=updated`, {
        headers,
        signal: controller.signal,
        next: { revalidate: 3600 },
      }),
      fetch('https://registry.npmjs.org/@harshposhiya/stackdoctor', {
        signal: controller.signal,
        next: { revalidate: 3600 },
      }).catch(() => null),
      fetch('https://api.npmjs.org/downloads/point/last-month/@harshposhiya/stackdoctor', {
        signal: controller.signal,
        next: { revalidate: 3600 },
      }).catch(() => null),
    ]);

    clearTimeout(timeout);

    if (!userRes.ok || !reposRes.ok) {
      return FALLBACK_SNAPSHOT;
    }

    const user = await userRes.json();
    const repos = (await reposRes.json()) as Array<{
      name: string;
      description: string | null;
      language: string | null;
      stargazers_count: number;
      forks_count: number;
      html_url: string;
      homepage: string | null;
      pushed_at: string;
      archived: boolean;
      fork: boolean;
    }>;

    const nonForks = repos.filter(
      (r) => !r.fork && r.name.toLowerCase() !== profile.githubUsername.toLowerCase()
    );

    const totalStars = nonForks.reduce((sum, r) => sum + (r.stargazers_count ?? 0), 0);
    const totalForks = nonForks.reduce((sum, r) => sum + (r.forks_count ?? 0), 0);

    let npmVersion = FALLBACK_SNAPSHOT.npmStackDoctor.version;
    let npmLicense = FALLBACK_SNAPSHOT.npmStackDoctor.license;
    let monthlyDownloads: number | null = FALLBACK_SNAPSHOT.npmStackDoctor.monthlyDownloads;

    if (npmPkgRes && npmPkgRes.ok) {
      const pkg = await npmPkgRes.json();
      npmVersion = pkg['dist-tags']?.latest ?? npmVersion;
      npmLicense = pkg.license ?? npmLicense;
    }
    if (npmDlRes && npmDlRes.ok) {
      const dl = await npmDlRes.json();
      if (typeof dl.downloads === 'number') {
        monthlyDownloads = dl.downloads;
      }
    }

    return {
      username: user.login ?? profile.githubUsername,
      publicRepos: user.public_repos ?? nonForks.length,
      followers: user.followers ?? 0,
      following: user.following ?? 0,
      totalStars,
      totalForks,
      languages: computeLanguageDistribution(nonForks),
      recentRepos: nonForks.slice(0, 6).map((r) => ({
        name: r.name,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        url: r.html_url,
        homepage: r.homepage || null,
        updatedAt: r.pushed_at?.slice(0, 10) ?? '',
        archived: Boolean(r.archived),
      })),
      npmStackDoctor: {
        packageName: '@harshposhiya/stackdoctor',
        version: npmVersion,
        monthlyDownloads,
        license: npmLicense,
      },
      syncedAt: new Date().toISOString(),
      isFallback: false,
    };
  } catch {
    return FALLBACK_SNAPSHOT;
  }
}
