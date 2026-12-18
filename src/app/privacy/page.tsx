import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy and data handling practices for harshposhiya.tech.',
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-14 space-y-6">
      <h1 className="text-3xl sm:text-4xl font-bold">Privacy Policy</h1>
      <div className="studio-card p-6 space-y-4 text-sm text-[var(--text-secondary)] leading-relaxed">
        <p>
          <strong>Data Minimization:</strong> This portfolio website collects only the information you explicitly submit through the Contact form (name, email, subject, inquiry type, optional company, and message).
        </p>
        <p>
          <strong>Use of Information:</strong> Contact inquiries are used solely to respond to your message. No visitor data is sold, shared with third-party advertisers, or used for cross-site tracking.
        </p>
        <p>
          <strong>Local Preferences:</strong> Your light/dark theme choice is stored locally in your browser&apos;s <code>localStorage</code> under <code>hp-theme</code>.
        </p>
        <p>
          <strong>Security:</strong> All external API integrations (GitHub and npm telemetry) are fetched server-side without exposing credentials.
        </p>
      </div>
    </div>
  );
}
