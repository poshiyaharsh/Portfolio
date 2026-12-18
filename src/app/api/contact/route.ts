import { NextRequest, NextResponse } from 'next/server';
import { contactSchema, sanitizeText } from '@/lib/contact';

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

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

function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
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
    message: sanitizeText(parsed.data.message),
  };

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'harshposhiya92@gmail.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'portfolio@harshposhiya.tech';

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

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: clean.email,
        subject: `[Portfolio 2.0 | ${clean.inquiryType}] ${clean.subject}`,
        text: [
          `Name: ${clean.name}`,
          `Email: ${clean.email}`,
          `Inquiry Type: ${clean.inquiryType}`,
          clean.company ? `Company: ${clean.company}` : null,
          '',
          clean.message,
        ]
          .filter(Boolean)
          .join('\n'),
      }),
    });

    clearTimeout(timeout);

    if (!res.ok) {
      return NextResponse.json(
        {
          delivered: false,
          code: 'PROVIDER_ERROR',
          error: 'Email delivery service could not accept the message. Please try again or email directly.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      delivered: true,
      accepted: true,
      message: 'Your inquiry has been accepted for delivery to Harsh Poshiya.',
    });
  } catch (err) {
    clearTimeout(timeout);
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
