const HTML_ESCAPE_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/**
 * Escape all HTML special characters to prevent markup/XSS injection in emails.
 */
export function escapeHtml(input: string): string {
  return input.replace(/[&<>"']/g, (ch) => HTML_ESCAPE_MAP[ch] ?? ch);
}

/**
 * Strip CR/LF characters to prevent SMTP/email header injection.
 */
export function stripHeaderNewlines(input: string): string {
  return input.replace(/[\r\n]+/g, ' ').trim();
}

/**
 * Normalize and escape visitor message text, preserving safe line breaks
 * and breaking potential auto-linking of untrusted URLs.
 */
export function formatSafeMessageHtml(input: string): string {
  const normalized = input.replace(/\r\n/g, '\n').trim();
  const escaped = escapeHtml(normalized);
  // Prevent email clients from auto-linking untrusted raw URLs by inserting zero-width break after protocol
  const delinked = escaped.replace(/(https?:)\/\//gi, '$1&#8203;//');
  return delinked.replace(/\n/g, '<br />');
}

/**
 * Sanitize subject for safe inclusion in headers and confirmation body.
 */
export function formatSafeSubject(input: string, maxLength = 140): string {
  return stripHeaderNewlines(input).slice(0, maxLength);
}

/**
 * Format an ISO timestamp into a clean human-readable date/time string.
 */
export function formatSubmissionTimestamp(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(date) + ' IST';
}
