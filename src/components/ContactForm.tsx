'use client';

import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, RefreshCw, Send } from 'lucide-react';
import { contactSchema, INQUIRY_TYPES } from '@/lib/contact';
import { profile } from '@/data/profile';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    inquiryType: INQUIRY_TYPES[0] as (typeof INQUIRY_TYPES)[number],
    company: '',
    message: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const submitForm = async () => {
    if (status === 'submitting') return;
    setErrors({});
    setServerMessage('');

    const parsed = contactSchema.safeParse(formData);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setStatus('error');
      setServerMessage(
        'You appear to be offline. Your message has been preserved — reconnect and retry.'
      );
      return;
    }

    setStatus('submitting');
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      clearTimeout(timeoutId);

      const json = await res.json().catch(() => ({}));

      if (!res.ok || !json.delivered) {
        setStatus('error');
        if (res.status === 429) {
          setServerMessage(
            json.error || 'Rate limit reached. Please wait a few minutes before retrying.'
          );
        } else {
          setServerMessage(
            json.error ||
              `Unable to deliver automatically right now. Please email ${profile.email} directly.`
          );
        }
        return;
      }

      setStatus('success');
      setServerMessage(
        json.message || 'Your inquiry has been accepted for delivery to Harsh Poshiya.'
      );
      setFormData({
        name: '',
        email: '',
        subject: '',
        inquiryType: INQUIRY_TYPES[0],
        company: '',
        message: '',
        honeypot: '',
      });
    } catch (err) {
      clearTimeout(timeoutId);
      setStatus('error');
      const isTimeout = err instanceof Error && err.name === 'AbortError';
      setServerMessage(
        isTimeout
          ? 'Request timed out. Your message is preserved — please retry or email directly.'
          : `Network error. Your message is preserved — please retry or email ${profile.email} directly.`
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitForm();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="studio-card p-6 sm:p-8 space-y-5">
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-hp">Leave empty</label>
        <input
          id="website-hp"
          name="honeypot"
          tabIndex={-1}
          autoComplete="off"
          value={formData.honeypot}
          onChange={(e) => setFormData((p) => ({ ...p, honeypot: e.target.value }))}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="text-sm font-medium text-[var(--text-primary)]">
            Name <span className="text-[var(--danger)]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={formData.name}
            onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className="w-full rounded-xl border border-[var(--input-border)] bg-[var(--input-background)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          />
          {errors.name && (
            <p id="contact-name-error" role="alert" className="text-xs text-[var(--danger)]">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="text-sm font-medium text-[var(--text-primary)]">
            Email <span className="text-[var(--danger)]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className="w-full rounded-xl border border-[var(--input-border)] bg-[var(--input-background)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          />
          {errors.email && (
            <p id="contact-email-error" role="alert" className="text-xs text-[var(--danger)]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="contact-type" className="text-sm font-medium text-[var(--text-primary)]">
            Inquiry Type
          </label>
          <select
            id="contact-type"
            name="inquiryType"
            value={formData.inquiryType}
            onChange={(e) =>
              setFormData((p) => ({
                ...p,
                inquiryType: e.target.value as (typeof INQUIRY_TYPES)[number],
              }))
            }
            className="w-full rounded-xl border border-[var(--input-border)] bg-[var(--input-background)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          >
            {INQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-company" className="text-sm font-medium text-[var(--text-primary)]">
            Company / Organization (Optional)
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            value={formData.company}
            onChange={(e) => setFormData((p) => ({ ...p, company: e.target.value }))}
            placeholder="Organization name"
            className="w-full rounded-xl border border-[var(--input-border)] bg-[var(--input-background)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-subject" className="text-sm font-medium text-[var(--text-primary)]">
          Subject <span className="text-[var(--danger)]">*</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={formData.subject}
          onChange={(e) => setFormData((p) => ({ ...p, subject: e.target.value }))}
          placeholder="What would you like to discuss?"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
          className="w-full rounded-xl border border-[var(--input-border)] bg-[var(--input-background)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
        />
        {errors.subject && (
          <p id="contact-subject-error" role="alert" className="text-xs text-[var(--danger)]">
            {errors.subject}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="text-sm font-medium text-[var(--text-primary)]">
          Message <span className="text-[var(--danger)]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
          placeholder="Share role details, project scope, or collaboration ideas..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className="w-full rounded-xl border border-[var(--input-border)] bg-[var(--input-background)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
        />
        {errors.message && (
          <p id="contact-message-error" role="alert" className="text-xs text-[var(--danger)]">
            {errors.message}
          </p>
        )}
      </div>

      {status === 'success' && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-sm text-[var(--success)]"
        >
          <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
          <span>{serverMessage}</span>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-sm text-[var(--danger)]"
        >
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
          <div className="space-y-2">
            <p>{serverMessage}</p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={submitForm}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] hover:underline"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Retry Submission
              </button>
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent(formData.subject || 'Portfolio Inquiry')}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Open in Email Client
              </a>
            </div>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--button-primary)] px-6 py-3 text-sm font-semibold text-[var(--button-primary-text)] hover:bg-[var(--accent-hover)] disabled:opacity-50 transition-colors"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {status === 'submitting' ? 'Sending...' : 'Send Inquiry'}
      </button>
    </form>
  );
}
