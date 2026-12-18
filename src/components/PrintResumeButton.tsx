'use client';

import React from 'react';
import { Printer } from 'lucide-react';

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-semibold hover:border-[var(--accent-primary)]"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      Print View
    </button>
  );
}
