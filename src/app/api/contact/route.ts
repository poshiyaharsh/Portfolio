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

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown';

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { delivered: false, error: 'Too many requests. Please try again in a few minutes.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { delivered: false, error: 'Invalid JSON request payload.' },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        delivered: false,
        error: parsed.error.issues[0]?.message || 'Validation failed.',
      },
      { status: 400 }
    );
  }

  const clean = {
    name: sanitizeText(parsed.data.name),
    email: sanitizeText(parsed.data.email),
    subject: sanitizeText(parsed.data.subject),
    inquiryType: parsed.data.inquiryType,
    company: sanitizeText(parsed.data.company || ''),
    message: sanitizeText(parsed.data.message),
  };

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'harshposhiya92@gmail.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'portfolio@harshposhiya.tech';

  if (!resendApiKey) {
    return NextResponse.json(
      {
        delivered: false,
        error:
          'Automated email transport is not yet configured (RESEND_API_KEY missing). Please use the direct email link below.',
      },
      { status: 503 }
    );
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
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

    if (!res.ok) {
      return NextResponse.json(
        {
          delivered: false,
          error: 'Email service rejected the delivery. Please email harshposhiya92@gmail.com directly.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      delivered: true,
      message: 'Thank you! Your inquiry has been delivered to Harsh Poshiya.',
    });
  } catch {
    return NextResponse.json(
      {
        delivered: false,
        error: 'Unable to reach email service. Please email harshposhiya92@gmail.com directly.',
      },
      { status: 502 }
    );
  }
}
