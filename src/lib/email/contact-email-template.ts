import type { ContactIntent } from '@/features/contact/types/contact.types';

export interface ContactEmailTemplateInput {
  intent: ContactIntent;
  name: string;
  email: string;
  company?: string;
  message: string;
  sentAtIso: string;
}

const escapeHtml = (raw: string): string =>
  raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const INTENT_META: Record<
  ContactIntent,
  { label: string; color: string; bg: string; border: string }
> = {
  hiring: {
    label: 'HIRING / INTERNSHIP',
    color: '#2DD4BF',
    bg: 'rgba(45, 212, 191, 0.14)',
    border: 'rgba(45, 212, 191, 0.45)',
  },
  freelance: {
    label: 'FREELANCE PROJECT',
    color: '#71B3FF',
    bg: 'rgba(113, 179, 255, 0.14)',
    border: 'rgba(113, 179, 255, 0.45)',
  },
  collaboration: {
    label: 'COLLABORATION',
    color: '#C7B8FF',
    bg: 'rgba(119, 84, 245, 0.18)',
    border: 'rgba(119, 84, 245, 0.5)',
  },
};

export const buildContactEmailHtml = ({
  intent,
  name,
  email,
  company,
  message,
  sentAtIso,
}: ContactEmailTemplateInput): string => {
  const badge = INTENT_META[intent];
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCompany = company ? escapeHtml(company) : '—';
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br />');
  const safeDate = escapeHtml(sentAtIso);
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
    `Re: [${badge.label}] Izzyverse.dev`,
  )}`;

  return `<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Nuevo mensaje — Izzyverse.dev</title>
  </head>
  <body style="margin:0;padding:0;background-color:#0A0A0F;color:#F5F7FA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Inter,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#0A0A0F;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#121922;border:1px solid #223040;border-radius:16px;overflow:hidden;">
            <!-- Top accent bar -->
            <tr>
              <td style="height:4px;background:linear-gradient(90deg,#2DD4BF 0%,#71B3FF 50%,#7754F5 100%);font-size:0;line-height:0;">&nbsp;</td>
            </tr>

            <!-- Header -->
            <tr>
              <td style="padding:28px 32px 20px 32px;border-bottom:1px solid #223040;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td style="font-size:18px;font-weight:700;letter-spacing:-0.02em;color:#F5F7FA;">
                      Izzyverse<span style="color:#2DD4BF;">.dev</span>
                    </td>
                    <td align="right">
                      <span style="display:inline-block;padding:5px 10px;border-radius:999px;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;font-weight:600;letter-spacing:0.06em;color:${badge.color};background-color:${badge.bg};border:1px solid ${badge.border};">
                        ${badge.label}
                      </span>
                    </td>
                  </tr>
                </table>
                <p style="margin:14px 0 0 0;font-size:14px;line-height:1.5;color:#A7B3C2;">
                  Has recibido una nueva transmisión desde el formulario de contacto de tu portafolio.
                </p>
              </td>
            </tr>

            <!-- Sender metadata -->
            <tr>
              <td style="padding:24px 32px 0 32px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#1A2430;border:1px solid #223040;border-radius:12px;">
                  <tr>
                    <td style="padding:16px 20px;border-bottom:1px solid #223040;">
                      <span style="display:block;font-family:ui-monospace,monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#71B3FF;">Remitente</span>
                      <span style="display:block;margin-top:4px;font-size:15px;font-weight:600;color:#F5F7FA;">${safeName}</span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:16px 20px;border-bottom:1px solid #223040;">
                      <span style="display:block;font-family:ui-monospace,monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#71B3FF;">Correo de respuesta</span>
                      <a href="mailto:${safeEmail}" style="display:inline-block;margin-top:4px;font-size:14px;color:#2DD4BF;text-decoration:none;">${safeEmail}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:16px 20px;">
                      <span style="display:block;font-family:ui-monospace,monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#71B3FF;">Empresa / Equipo</span>
                      <span style="display:block;margin-top:4px;font-size:14px;color:#F5F7FA;">${safeCompany}</span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Message body -->
            <tr>
              <td style="padding:20px 32px 24px 32px;">
                <div style="background-color:#0A0A0F;border:1px solid #223040;border-left:3px solid #2DD4BF;border-radius:12px;padding:18px 20px;">
                  <span style="display:block;font-family:ui-monospace,monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#A7B3C2;margin-bottom:10px;">Mensaje</span>
                  <div style="font-size:14px;line-height:1.7;color:#F5F7FA;">
                    ${safeMessage}
                  </div>
                </div>
              </td>
            </tr>

            <!-- CTA -->
            <tr>
              <td style="padding:0 32px 28px 32px;">
                <a href="${replyHref}" style="display:inline-block;background-color:#2DD4BF;color:#0A0A0F;font-size:14px;font-weight:700;text-decoration:none;padding:12px 22px;border-radius:10px;">
                  Responder a ${safeName}
                </a>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:16px 32px;background-color:#0D121A;border-top:1px solid #223040;font-family:ui-monospace,monospace;font-size:11px;color:#A7B3C2;">
                Izzyverse.dev · Medellín, Colombia · ${safeDate}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
};

export const buildContactEmailText = ({
  intent,
  name,
  email,
  company,
  message,
  sentAtIso,
}: ContactEmailTemplateInput): string =>
  [
    `Izzyverse.dev — Nuevo mensaje [${intent.toUpperCase()}]`,
    `Fecha: ${sentAtIso}`,
    `Nombre: ${name}`,
    `Correo: ${email}`,
    company ? `Empresa: ${company}` : null,
    '',
    'Mensaje:',
    message,
  ]
    .filter(Boolean)
    .join('\n');
