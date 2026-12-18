import { createHash } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { contactSchema, sanitizeText } from '@/lib/contact';
import { stripHeaderNewlines } from '@/lib/email/sanitize';
import {
  renderOwnerNotificationEmail,
  renderVisitorConfirmationEmail,
} from '@/lib/email/templates';

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const duplicateMap = new Map<string, number>();

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const DUPLICATE_WINDOW_MS = 5 * 60 * 1000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function isDuplicateSubmission(email: string, subject: string, message: string): boolean {
  const now = Date.now();
  // Prune expired hashes
  for (const [key, expiresAt] of duplicateMap.entries()) {
    if (now > expiresAt) duplicateMap.delete(key);
  }
  const digest = createHash('sha256')
    .update(`${email.toLowerCase()}|${subject.toLowerCase()}|${message.trim()}`)
    .digest('hex');

  const existing = duplicateMap.get(digest);
  if (existing && now < existing) {
    return true;
  }
  duplicateMap.set(digest, now + DUPLICATE_WINDOW_MS);
  return false;
}

async function sendViaResend({
  apiKey,
  from,
  to,
  replyTo,
  subject,
  html,
  text,
  timeoutMs = 10000,
}: {
  apiKey: string;
  from: string;
  to: string[];
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
  timeoutMs?: number;
}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to,
        ...(replyTo ? { reply_to: replyTo } : {}),
        subject,
        html,
        text,
      }),
    });
    return { ok: res.ok, status: res.status };
  } finally {
    clearTimeout(timeout);
  }
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown';

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      {
        delivered: false,
        code: 'RATE_LIMITED',
        error: 'Too many requests. Please wait a few minutes before retrying.',
      },
      { status: 429, headers: { 'Retry-After': '600' } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { delivered: false, code: 'BAD_REQUEST', error: 'Invalid request payload.' },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        delivered: false,
        code: 'VALIDATION_ERROR',
        error: parsed.error.issues[0]?.message || 'Validation failed.',
      },
      { status: 400 }
    );
  }

  const clean = {
    name: stripHeaderNewlines(sanitizeText(parsed.data.name)),
    email: stripHeaderNewlines(sanitizeText(parsed.data.email)),
    subject: stripHeaderNewlines(sanitizeText(parsed.data.subject)),
    inquiryType: parsed.data.inquiryType,
    company: stripHeaderNewlines(sanitizeText(parsed.data.company || '')),
    message: parsed.data.message.trim(),
  };

  if (isDuplicateSubmission(clean.email, clean.subject, clean.message)) {
    return NextResponse.json(
      {
        delivered: false,
        code: 'DUPLICATE_SUBMISSION',
        error: 'This exact inquiry was already submitted recently. Please wait before resending.',
      },
      { status: 409 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'harshposhiya92@gmail.com';
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ||
    'Harsh Poshiya | Portfolio <portfolio@notify.harshposhiya.tech>';
  const visitorConfirmationEnabled = process.env.ENABLE_VISITOR_CONFIRMATION === 'true';

  if (!resendApiKey) {
    return NextResponse.json(
      {
        delivered: false,
        code: 'CONFIGURATION_ERROR',
        error:
          'Automated email delivery is currently unavailable. Please use the direct email option below.',
      },
      { status: 503 }
    );
  }

  const submittedAtIso = new Date().toISOString();
  const ownerEmail = renderOwnerNotificationEmail(clean, submittedAtIso);

  try {
    const ownerRes = await sendViaResend({
      apiKey: resendApiKey,
      from: fromEmail,
      to: [toEmail],
      replyTo: clean.email,
      subject: ownerEmail.subject,
      html: ownerEmail.html,
      text: ownerEmail.text,
    });

    if (!ownerRes.ok) {
      return NextResponse.json(
        {
          delivered: false,
          code: 'PROVIDER_ERROR',
          error:
            'Email delivery service could not accept the message. Please try again or email directly.',
        },
        { status: 502 }
      );
    }

    // Secondary visitor confirmation behind server-side feature flag
    let visitorConfirmationSent = false;
    if (visitorConfirmationEnabled) {
      try {
        const visitorEmail = renderVisitorConfirmationEmail(clean, submittedAtIso);
        const visitorRes = await sendViaResend({
          apiKey: resendApiKey,
          from: fromEmail,
          to: [clean.email],
          replyTo: toEmail,
          subject: visitorEmail.subject,
          html: visitorEmail.html,
          text: visitorEmail.text,
          timeoutMs: 8000,
        });
        visitorConfirmationSent = visitorRes.ok;
      } catch {
        // Preserve successful owner notification even if secondary confirmation fails
        visitorConfirmationSent = false;
      }
    }

    return NextResponse.json({
      delivered: true,
      accepted: true,
      visitorConfirmationSent,
      message: 'Your inquiry has been accepted for delivery to Harsh Poshiya.',
    });
  } catch (err) {
    const isTimeout = err instanceof Error && err.name === 'AbortError';
    return NextResponse.json(
      {
        delivered: false,
        code: isTimeout ? 'TIMEOUT' : 'NETWORK_ERROR',
        error: isTimeout
          ? 'The email service timed out. Your message is preserved — please retry.'
          : 'Unable to reach the email service. Please retry or use direct email.',
      },
      { status: 504 }
    );
  }
}
