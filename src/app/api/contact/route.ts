import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';
import {
  buildContactEmailHtml,
  buildContactEmailText,
} from '@/lib/email/contact-email-template';
import { resolveProtectedEmail } from '@/lib/utils/email';

const contactRequestSchema = z.object({
  intent: z.enum(['hiring', 'freelance', 'collaboration']).default('hiring'),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180),
  company: z.string().trim().max(120).optional().default(''),
  message: z.string().trim().min(15).max(4000),
  website: z.string().max(200).optional().default(''),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid JSON payload.' },
      { status: 400 },
    );
  }

  const parsed = contactRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: 'Please review the required fields.' },
      { status: 400 },
    );
  }

  const { intent, name, email, company, message, website } = parsed.data;

  // Silent honeypot trap for automated spam bots
  if (website && website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        fallbackToMailto: true,
        message: 'Email service is not configured in this environment.',
      },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || 'Izzyverse Portfolio <onboarding@resend.dev>';
  const toEmail = process.env.CONTACT_TO_EMAIL || resolveProtectedEmail();
  const sentAtIso = new Date().toISOString();

  const subjectPrefix = `[${intent.toUpperCase()}]`;
  const subject = `${subjectPrefix} ${name}${company ? ` — ${company}` : ''}`;

  try {
    const { error } = await resend.emails.send({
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
      return NextResponse.json(
        {
          ok: false,
          fallbackToMailto: true,
          message: 'Email provider rejected the delivery.',
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        fallbackToMailto: true,
        message: 'Unexpected error while sending email.',
      },
      { status: 500 },
    );
  }
}
