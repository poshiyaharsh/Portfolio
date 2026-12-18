'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Terminal as TerminalIcon } from 'lucide-react';
import { certifications, education, experience, profile } from '@/data/profile';
import { projects } from '@/data/projects';

interface TerminalLine {
  type: 'cmd' | 'out';
  text: string;
}

const COMMANDS = [
  'help',
  'whoami',
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'achievements',
  'github',
  'resume',
  'contact',
  'clear',
];

export function DeveloperTerminal() {
  const router = useRouter();
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: 'out', text: 'Harsh Poshiya — Simulated Portfolio Shell v2.0' },
    { type: 'out', text: 'Type "help" to list safe portfolio commands.' },
  ]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    const nextLines: TerminalLine[] = [{ type: 'cmd', text: `harsh@portfolio:~$ ${cmd}` }];

    switch (cmd) {
      case 'help':
        nextLines.push({
          type: 'out',
          text: `Available commands: ${COMMANDS.join(', ')}`,
        });
        break;
      case 'whoami':
        nextLines.push({
          type: 'out',
          text: `${profile.name} — ${profile.headline} | ${profile.location}`,
        });
        break;
      case 'about':
        nextLines.push({ type: 'out', text: profile.bio[0] });
        break;
      case 'skills':
        nextLines.push({
          type: 'out',
          text: 'Languages: Python, TypeScript, JavaScript, C#, PHP, SQL | AI: RAG, ML, NLP, Ollama | Web: React, Next.js, Django, ASP.NET Core 8, Three.js',
        });
        break;
      case 'projects':
        nextLines.push({
          type: 'out',
          text: projects.slice(0, 6).map((p) => `• ${p.name} [${p.category}]`).join('\n'),
        });
        break;
      case 'experience':
        nextLines.push({
          type: 'out',
          text: experience.map((e) => `• ${e.role} @ ${e.company} (${e.period})`).join('\n'),
        });
        break;
      case 'education':
        nextLines.push({
          type: 'out',
          text: education.map((e) => `• ${e.degree} — ${e.institution} (${e.period})`).join('\n'),
        });
        break;
      case 'achievements':
        nextLines.push({
          type: 'out',
          text: certifications.map((c) => `• ${c.title} (${c.issuer}, ${c.year})`).join('\n'),
        });
        break;
      case 'github':
        nextLines.push({ type: 'out', text: 'Opening /github dashboard...' });
        router.push('/github');
        break;
      case 'resume':
        nextLines.push({ type: 'out', text: 'Opening /resume...' });
        router.push('/resume');
        break;
      case 'contact':
        nextLines.push({ type: 'out', text: `Email: ${profile.email} — Opening /contact...` });
        router.push('/contact');
        break;
      default:
        nextLines.push({
          type: 'out',
          text: `Command not found: "${cmd}". Type "help" for available commands.`,
        });
    }

    setLines((prev) => [...prev, ...nextLines]);
  };

  return (
    <div className="rounded-2xl border border-[#202B3C] bg-[#080B12] text-[#F4F5F7] overflow-hidden shadow-xl">
      <div className="flex items-center justify-between border-b border-[#202B3C] bg-[#101622] px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-mono text-[#A7B0C0]">
          <TerminalIcon className="h-4 w-4 text-[#64E9EE]" aria-hidden="true" />
          <span>harsh@portfolio:~ (simulated-shell)</span>
        </div>
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#202B3C]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#202B3C]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#4F8CFF]" />
        </div>
      </div>

      <div className="p-4 font-mono text-xs sm:text-sm space-y-2 max-h-72 overflow-y-auto">
        {lines.map((line, i) => (
          <pre
            key={i}
            className={`whitespace-pre-wrap font-mono ${
              line.type === 'cmd' ? 'text-[#64E9EE]' : 'text-[#A7B0C0]'
            }`}
          >
            {line.text}
          </pre>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
          setInput('');
        }}
        className="flex items-center gap-2 border-t border-[#202B3C] bg-[#101622]/60 px-4 py-2.5 font-mono text-xs sm:text-sm"
      >
        <span className="text-[#4F8CFF] shrink-0">harsh@portfolio:~$</span>
        <input
          id="terminal-command-input"
          name="terminal-command"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type a command (e.g. help, projects, skills)"
          aria-label="Simulated developer terminal input"
          className="w-full bg-transparent text-[#F4F5F7] placeholder:text-[#A7B0C0]/50 focus:outline-none"
        />
      </form>
    </div>
  );
}
