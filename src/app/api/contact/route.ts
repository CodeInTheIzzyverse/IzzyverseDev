import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';
import {
  buildContactEmailHtml,
  buildContactEmailText,
} from '@/lib/email/contact-email-template';
import { resolveProtectedEmail } from '@/lib/utils/email';

export const runtime = 'nodejs';

const stripEnvQuotes = (value?: string): string =>
  (value ?? '').trim().replace(/^["']|["']$/g, '').trim();

const contactRequestSchema = z.object({
  intent: z.enum(['hiring', 'freelance', 'collaboration']).default('hiring'),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180),
  company: z.string().trim().max(120).optional().default(''),
  message: z.string().trim().min(10).max(4000),
  website: z.string().max(200).optional().default(''),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: 'INVALID_JSON', message: 'Invalid JSON payload.' },
      { status: 400 },
    );
  }

  const parsed = contactRequestSchema.safeParse(body);
  if (!parsed.success) {
    console.error('[api/contact] Validation failed:', parsed.error.flatten());
    return NextResponse.json(
      {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Please review the required fields.',
      },
      { status: 400 },
    );
  }

  const { intent, name, email, company, message, website } = parsed.data;

  // Silent honeypot trap for automated spam bots
  if (website && website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const apiKey = stripEnvQuotes(process.env.RESEND_API_KEY);
  if (!apiKey) {
    console.error('[api/contact] Missing RESEND_API_KEY environment variable.');
    return NextResponse.json(
      {
        ok: false,
        code: 'MISSING_API_KEY',
        fallbackToMailto: true,
        message: 'Email service is not configured in this environment.',
      },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const fromEmail =
    stripEnvQuotes(process.env.CONTACT_FROM_EMAIL) ||
    'Izzyverse Portfolio <onboarding@resend.dev>';
  const toEmail =
    stripEnvQuotes(process.env.CONTACT_TO_EMAIL) || resolveProtectedEmail();
  const sentAtIso = new Date().toISOString();

  const subjectPrefix = `[${intent.toUpperCase()}]`;
  const subject = `${subjectPrefix} ${name}${company ? ` — ${company}` : ''}`;

  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject,
      html: buildContactEmailHtml({
        intent,
        name,
        email,
        company,
        message,
        sentAtIso,
      }),
      text: buildContactEmailText({
        intent,
        name,
        email,
        company,
        message,
        sentAtIso,
      }),
    });

    if (error) {
      console.error('[api/contact] Resend provider error:', error);
      return NextResponse.json(
        {
          ok: false,
          code: 'PROVIDER_ERROR',
          fallbackToMailto: true,
          message: error.message || 'Email provider rejected the delivery.',
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, id: data?.id });
  } catch (err) {
    console.error('[api/contact] Unexpected server error:', err);
    return NextResponse.json(
      {
        ok: false,
        code: 'SERVER_ERROR',
        fallbackToMailto: true,
        message: 'Unexpected error while sending email.',
      },
      { status: 500 },
    );
  }
}
