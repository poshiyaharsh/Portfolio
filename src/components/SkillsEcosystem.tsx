'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Cpu } from 'lucide-react';
import { skillCategories } from '@/data/profile';
import { getProjectBySlug } from '@/data/projects';

export function SkillsEcosystem() {
  const [selectedSkill, setSelectedSkill] = useState<{
    name: string;
    context: string;
    projectSlugs: string[];
  }>(skillCategories[0].items[0]);

  const relatedProjects = selectedSkill.projectSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {skillCategories.map((cat) => (
          <div key={cat.id} className="studio-card p-5 space-y-3">
            <div>
              <h3 className="text-base font-semibold text-[var(--text-primary)]">{cat.title}</h3>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">{cat.description}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {cat.items.map((skill) => {
                const isSelected = selectedSkill.name === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() => setSelectedSkill(skill)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium border transition-colors ${
                      isSelected
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {skill.name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="lg:col-span-5 studio-card p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-secondary)]">
          <Cpu className="h-4 w-4" aria-hidden="true" />
          <span>VERIFIED TECHNOLOGY CONTEXT</span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-[var(--text-primary)]">{selectedSkill.name}</h3>
          <p className="text-sm text-[var(--text-secondary)] mt-1">{selectedSkill.context}</p>
        </div>

        <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
          <p className="text-xs font-mono text-[var(--text-secondary)] uppercase">
            Projects Using {selectedSkill.name}
          </p>
          {relatedProjects.length === 0 ? (
            <p className="text-xs text-[var(--text-secondary)]">Applied across coursework and engineering labs.</p>
          ) : (
            <div className="space-y-2">
              {relatedProjects.map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/projects/${proj.slug}`}
                  className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm hover:border-[var(--accent-primary)] transition-colors"
                >
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">{proj.name}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{proj.category}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
