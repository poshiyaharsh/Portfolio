import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { profile } from '@/data/profile';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://harshposhiya.tech'),
  title: {
    default: 'Harsh Poshiya | AI & Full Stack Developer',
    template: '%s | Harsh Poshiya',
  },
  description:
    'Harsh Poshiya — AI & Full Stack Developer, MCA student at GLS University, and creator of KrishiSetu AI & StackDoctor. Building ideas into intelligent systems.',
  keywords: [
    'Harsh Poshiya',
    'Harsh Poshiya Portfolio',
    'Harsh Poshiya Developer',
    'Harsh Poshiya AI Developer',
    'Harsh Poshiya Full Stack Developer',
    'KrishiSetu AI',
    'StackDoctor',
  ],
  authors: [{ name: 'Harsh Poshiya', url: 'https://harshposhiya.tech' }],
  alternates: {
    canonical: 'https://harshposhiya.tech',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://harshposhiya.tech',
    siteName: 'Harsh Poshiya — Portfolio 2.0',
    title: 'Harsh Poshiya | AI & Full Stack Developer',
    description: 'Building ideas into intelligent systems.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Harsh Poshiya | AI & Full Stack Developer',
    description: 'Building ideas into intelligent systems.',
  },
};

const themeInitScript = `
(function() {
  try {
    var pref = localStorage.getItem('harsh-portfolio-theme') || localStorage.getItem('hp-theme') || 'dark';
    var resolved = pref === 'system'
      ? (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
      : (pref === 'light' ? 'light' : 'dark');
    var root = document.documentElement;
    root.setAttribute('data-theme', resolved);
    if (resolved === 'dark') { root.classList.add('dark'); } else { root.classList.remove('dark'); }
    root.style.colorScheme = resolved;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: profile.website,
    email: profile.email,
    jobTitle: profile.headline,
    sameAs: profile.socials
      .filter((s) => s.href.startsWith('http'))
      .map((s) => s.href),
  };

  return (
    <html
      lang="en"
      data-theme="dark"
      className={`dark ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text-primary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--button-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--button-primary-text)]"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
