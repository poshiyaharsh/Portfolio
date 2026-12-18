import type { Metadata } from 'next';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { profile } from '@/data/profile';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Harsh Poshiya for software engineering, AI development, internships, or freelance collaborations.',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 space-y-10">
      <div className="space-y-2">
        <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent-secondary)]">
          Get In Touch
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold">Contact Harsh Poshiya</h1>
        <p className="text-base text-[var(--text-secondary)] max-w-2xl">
          {profile.availability.status}. Inquiries are validated server-side with spam protection and direct email fallback.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-4">
          <div className="studio-card p-6 space-y-4">
            <h2 className="text-lg font-bold">Direct Channels</h2>
            <div className="space-y-3 text-sm text-[var(--text-secondary)]">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 hover:text-[var(--accent-primary)]"
              >
                <Mail className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>{profile.email}</span>
              </a>
              <a
                href="https://www.linkedin.com/in/harshposhiya"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-[var(--accent-primary)]"
              >
                <Linkedin className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>linkedin.com/in/harshposhiya</span>
              </a>
              <a
                href="https://github.com/poshiyaharsh"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-[var(--accent-primary)]"
              >
                <Github className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>github.com/poshiyaharsh</span>
              </a>
              <div className="flex items-center gap-3 pt-2 border-t border-[var(--border-subtle)]">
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
    </div>
  );
}
