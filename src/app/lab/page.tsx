import type { Metadata } from 'next';
import { DeveloperTerminal } from '@/components/DeveloperTerminal';
import { PortfolioAssistant } from '@/components/PortfolioAssistant';

export const metadata: Metadata = {
  title: 'Developer Lab & Terminal',
  description:
    'Interactive simulated developer terminal and verified portfolio AI assistant.',
};

export default function LabPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14 space-y-12">
      <div className="space-y-2">
        <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
          Interactive Lab
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold">Developer Terminal & AI Assistant</h1>
        <p className="text-sm text-[var(--text-secondary)] max-w-2xl">
          Safe, client-side simulated shell and verified RAG assistant for exploring Harsh&apos;s public engineering profile.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">Simulated Portfolio CLI</h2>
        <DeveloperTerminal />
      </section>

      <section className="space-y-4">
        <PortfolioAssistant />
      </section>
    </div>
  );
}
