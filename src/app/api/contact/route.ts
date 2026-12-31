import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import type { ContactIntent } from '@/features/contact/types/contact.types';
import {
  buildContactEmailHtml,
  buildContactEmailText,
} from '@/lib/email/contact-email-template';
import { resolveProtectedEmail } from '@/lib/utils/email';

export const runtime = 'nodejs';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const VALID_INTENTS: readonly ContactIntent[] = [
  'hiring',
  'freelance',
  'collaboration',
];

const stripEnvQuotes = (value?: string): string =>
  (value ?? '').trim().replace(/^["']|["']$/g, '').trim();

const asTrimmedString = (value: unknown): string =>
  typeof value === 'string' ? value.trim() : '';

export async function POST(request: Request) {
  let raw: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== 'object') {
      return NextResponse.json(
        { ok: false, code: 'INVALID_JSON', message: 'Invalid JSON payload.' },
        { status: 400 },
      );
    }
    raw = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, code: 'INVALID_JSON', message: 'Invalid JSON payload.' },
      { status: 400 },
    );
  }

  const rawIntent = asTrimmedString(raw.intent) as ContactIntent;
  const intent: ContactIntent = VALID_INTENTS.includes(rawIntent)
    ? rawIntent
    : 'hiring';
  const name = asTrimmedString(raw.name);
  const email = asTrimmedString(raw.email);
  const company = asTrimmedString(raw.company).slice(0, 120);
  const message = asTrimmedString(raw.message);
  const website = asTrimmedString(raw.website);

  // Silent honeypot trap for automated spam bots
  if (website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const invalidFields: string[] = [];
  if (name.length < 2 || name.length > 120) invalidFields.push('name');
  if (!EMAIL_REGEX.test(email) || email.length > 180) invalidFields.push('email');
  if (message.length < 10 || message.length > 4000) invalidFields.push('message');

  if (invalidFields.length > 0) {
    console.error('[api/contact] Validation failed for fields:', invalidFields, {
      nameLen: name.length,
      emailValid: EMAIL_REGEX.test(email),
      messageLen: message.length,
    });
    return NextResponse.json(
      {
        ok: false,
        code: 'VALIDATION_ERROR',
        fields: invalidFields,
        message: `Invalid fields: ${invalidFields.join(', ')}`,
      },
      { status: 400 },
    );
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
