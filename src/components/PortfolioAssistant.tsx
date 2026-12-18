'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Bot, RotateCcw, Send, Sparkles } from 'lucide-react';
import { certifications, education, experience, profile } from '@/data/profile';
import { projects } from '@/data/projects';

interface Message {
  role: 'assistant' | 'user';
  text: string;
  links?: { label: string; href: string }[];
}

const SAMPLE_QUESTIONS = [
  "What are Harsh's strongest AI projects?",
  'Does Harsh have Django experience?',
  'What did Harsh build at Cybershadez 2026?',
  'Show open-source tools on npm',
  'How can I contact Harsh?',
];

function answerPortfolioQuery(rawQuery: string): Omit<Message, 'role'> {
  const q = rawQuery.toLowerCase();

  if (q.includes('cybershadez') || q.includes('award') || q.includes('prize') || q.includes('hackathon')) {
    return {
      text: 'Harsh won Second Prize at Cybershadez 2026 for the Hackathon Idea Generator Agent — an agentic AI web app built with Gemini, Groq, Express.js, and MongoDB.',
      links: [
        { label: 'Hackathon Idea Generator Case Study', href: '/projects/hackathon-idea-generator-agent' },
        { label: 'Clutch Hackathon Portal', href: '/projects/clutch' },
      ],
    };
  }

  if (q.includes('django') || q.includes('stayhive') || q.includes('backend')) {
    return {
      text: 'Yes! Harsh built StayHive using React, Django REST Framework, and MySQL (multi-role hotel & booking management), as well as Aurevia Motors in Django/Python.',
      links: [
        { label: 'StayHive Case Study', href: '/projects/stayhive' },
        { label: 'Explore All Projects', href: '/projects' },
      ],
    };
  }

  if (q.includes('stackdoctor') || q.includes('open-source') || q.includes('open source') || q.includes('npm')) {
    return {
      text: 'Harsh created and published @harshposhiya/stackdoctor (v0.2.0, MIT) on npm — an open-source TypeScript CLI for local developer environment diagnostics and safe remediation.',
      links: [
        { label: 'StackDoctor Case Study', href: '/projects/stackdoctor' },
        { label: 'GitHub & Open Source Dashboard', href: '/github' },
      ],
    };
  }

  if (q.includes('ai') || q.includes('krishisetu') || q.includes('rag') || q.includes('ml')) {
    return {
      text: 'Harsh’s flagship AI projects include KrishiSetu AI (Python ML crop recommendation + multilingual RAG PWA, live on Vercel) and the Cybershadez-winning Hackathon Idea Generator Agent (Gemini + Groq).',
      links: [
        { label: 'KrishiSetu AI Case Study', href: '/projects/krishisetu-ai' },
        { label: 'Hackathon Idea Generator', href: '/projects/hackathon-idea-generator-agent' },
      ],
    };
  }

  if (q.includes('education') || q.includes('mca') || q.includes('bca') || q.includes('gls')) {
    return {
      text: `Harsh is pursuing an MCA at ${education[0].institution} (${education[0].period}) and completed his BCA at ${education[1].institution} (${education[1].period}).`,
      links: [{ label: 'About & Timeline', href: '/about' }],
    };
  }

  if (q.includes('experience') || q.includes('intern') || q.includes('codesoft') || q.includes('sparks')) {
    return {
      text: `Verified internships: ${experience.map((e) => `${e.role} at ${e.company} (${e.period})`).join(' and ')}.`,
      links: [{ label: 'Experience & Resume', href: '/resume' }],
    };
  }

  if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('available')) {
    return {
      text: `${profile.availability.status}. You can reach Harsh directly at ${profile.email} or via the verified contact form.`,
      links: [{ label: 'Open Contact Form', href: '/contact' }],
    };
  }

  // Keyword match across projects
  const matchedProject = projects.find(
    (p) =>
      q.includes(p.name.toLowerCase()) ||
      p.techStack.some((t) => q.includes(t.toLowerCase()))
  );
  if (matchedProject) {
    return {
      text: `${matchedProject.name}: ${matchedProject.summary}`,
      links: [{ label: `View ${matchedProject.name}`, href: `/projects/${matchedProject.slug}` }],
    };
  }

  return {
    text: `I can answer questions strictly from Harsh's verified portfolio data (${projects.length} documented projects, ${certifications.length} certifications/awards, education, and contact details). Try asking about KrishiSetu AI, StackDoctor, Django, Cybershadez 2026, or availability!`,
    links: [
      { label: 'Explore Projects', href: '/projects' },
      { label: 'View Resume', href: '/resume' },
    ],
  };
}

export function PortfolioAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: "Hi! I'm an automated portfolio assistant (not Harsh directly). Ask me about Harsh's verified projects, tech stack, Cybershadez 2026 award, education, or availability.",
    },
  ]);
  const [input, setInput] = useState('');

  const handleAsk = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const reply = answerPortfolioQuery(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'assistant', ...reply },
    ]);
    setInput('');
  };

  return (
    <div id="ask-portfolio" className="studio-card p-6 space-y-5">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-[var(--accent-primary)]/15 border border-[var(--accent-primary)]/30 flex items-center justify-center text-[var(--accent-primary)]">
            <Bot className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
              Ask Harsh&apos;s Portfolio
              <span className="rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] px-2 py-0.5 text-[10px] font-mono text-[var(--accent-secondary)]">
                VERIFIED RAG
              </span>
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              Automated assistant grounded strictly in verified public portfolio records.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            setMessages([
              {
                role: 'assistant',
                text: "Conversation reset. Ask anything about Harsh's verified projects, skills, or background.",
              },
            ])
          }
          aria-label="Reset conversation"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {SAMPLE_QUESTIONS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => handleAsk(q)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <Sparkles className="h-3 w-3 text-[var(--accent-secondary)]" aria-hidden="true" />
            {q}
          </button>
        ))}
      </div>

      <div className="max-h-72 overflow-y-auto space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                m.role === 'user'
                  ? 'bg-[var(--button-primary)] text-[var(--button-primary-text)] font-medium'
                  : 'bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)]'
              }`}
            >
              <p>{m.text}</p>
              {m.links && m.links.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {m.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="inline-flex items-center rounded-md bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-medium text-[var(--accent-primary)] hover:underline"
                    >
                      {link.label} →
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleAsk(input);
        }}
        className="flex gap-2"
      >
        <input
          id="portfolio-assistant-input"
          name="portfolio-question"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about projects, Django, AI, StackDoctor, or contact..."
          aria-label="Ask portfolio assistant"
          className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent-primary)] focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--button-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--button-primary-text)] hover:bg-[var(--accent-hover)] transition-colors"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Ask</span>
        </button>
      </form>
    </div>
  );
}
