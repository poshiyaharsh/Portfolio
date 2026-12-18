import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-28 text-center space-y-6">
      <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent-secondary)]">
        404 · Route Not Found
      </p>
      <h1 className="text-5xl font-bold">Page not found.</h1>
      <p className="text-sm text-[var(--text-secondary)]">
        The page you requested does not exist or has been moved in Portfolio 2.0.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-[#080B12]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Return Home
      </Link>
    </div>
  );
}
