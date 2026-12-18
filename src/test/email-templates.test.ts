import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { INQUIRY_TYPES } from '@/lib/contact';
import {
  escapeHtml,
  formatSafeMessageHtml,
  stripHeaderNewlines,
} from '@/lib/email/sanitize';
import {
  renderOwnerNotificationEmail,
  renderVisitorConfirmationEmail,
} from '@/lib/email/templates';

const SAMPLE_DATE = '2026-12-18T14:50:00.000Z';

describe('Executive Transactional Email System', () => {
  it('renders all 6 inquiry categories for Owner & Visitor with strict Harsh Poshiya branding and generates local previews', () => {
    const previewDir = path.resolve(process.cwd(), 'docs/email-previews');
    fs.mkdirSync(previewDir, { recursive: true });

    for (const category of INQUIRY_TYPES) {
      const slug = category.toLowerCase().replace(/\s+/g, '-');
      const payload = {
        name: 'Ananya Sharma',
        email: 'ananya.sharma@example.com',
        subject: `${category}: Executive Engineering Discussion`,
        inquiryType: category,
        company: category === 'General Inquiry' ? '' : 'Vertex Systems',
        message:
          'Hello Harsh,\n\nWe reviewed KrishiSetu AI and StackDoctor and would like to connect regarding an upcoming initiative.\n\nBest regards,\nAnanya',
      };

      const owner = renderOwnerNotificationEmail(payload, SAMPLE_DATE);
      const visitor = renderVisitorConfirmationEmail(payload, SAMPLE_DATE);

      // Strict brand identity checks
      expect(owner.html).toContain('Harsh Poshiya');
      expect(owner.html).toContain('AI &amp; Full Stack Developer');
      expect(owner.html).toContain('Building ideas into intelligent systems.');
      expect(owner.html).not.toContain('>HP<');

      expect(visitor.html).toContain('Harsh Poshiya');
      expect(visitor.html).toContain('Dear Ananya Sharma,');
      expect(visitor.html).toContain('Received for Review');
      expect(visitor.html).not.toContain('>HP<');
      expect(visitor.html).not.toContain('RESEND_API_KEY');

      // Plain-text checks
      expect(owner.text).toContain('Ananya Sharma');
      expect(visitor.text).toContain('Dear Ananya Sharma,');

      // Write all 12 preview files (HTML + TXT)
      fs.writeFileSync(path.join(previewDir, `owner-${slug}.html`), owner.html, 'utf8');
      fs.writeFileSync(path.join(previewDir, `owner-${slug}.txt`), owner.text, 'utf8');
      fs.writeFileSync(path.join(previewDir, `visitor-${slug}.html`), visitor.html, 'utf8');
      fs.writeFileSync(path.join(previewDir, `visitor-${slug}.txt`), visitor.text, 'utf8');
    }

    expect(fs.readdirSync(previewDir).filter((f) => f.endsWith('.html'))).toHaveLength(12);
  });

  it('escapes HTML/XSS injection, neutralizes untrusted URLs, and prevents header injection', () => {
    expect(escapeHtml('<script>alert("xss")</script>')).toBe(
      '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'
    );
    expect(stripHeaderNewlines("Hello\r\nBcc: attacker@evil.com")).toBe(
      'Hello Bcc: attacker@evil.com'
    );

    const formatted = formatSafeMessageHtml(
      '<img src=x onerror=alert(1)> Visit https://evil.example/phish\nLine two'
    );
    expect(formatted).not.toContain('<img');
    expect(formatted).toContain('&lt;img');
    expect(formatted).toContain('https:&#8203;//evil.example/phish');
    expect(formatted).toContain('<br />');
  });

  it('handles missing optional organization, Unicode characters, and lengthy messages gracefully', () => {
    const longMsg = 'A'.repeat(2500) + '\nUnicode: नमस्ते · ગુજરાતી · 🚀';
    const owner = renderOwnerNotificationEmail(
      {
        name: 'Rohan Patel',
        email: 'rohan@example.org',
        subject: 'Unicode & Long Message Test',
        inquiryType: 'Collaboration',
        company: '',
        message: longMsg,
      },
      SAMPLE_DATE
    );

    expect(owner.html).not.toContain('>Organization<');
    expect(owner.html).toContain('ગુજરાતી');
    expect(owner.html).toContain('Reply to Rohan Patel');
  });
});
