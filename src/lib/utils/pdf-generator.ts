// Generates a genuine, minimal PDF 1.4 Blob client-side so certificate preview iframes
// render a real viewable & downloadable PDF until official issuer PDFs are placed in /public/certificates/.
const escapePdfText = (value: string): string =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');

const wrapText = (text: string, maxChars: number): string[] => {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  words.forEach((word) => {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  });

  if (current) lines.push(current);
  return lines;
};

export interface CertificatePdfPayload {
  title: string;
  issuer: string;
  instructors: string;
  recipient: string;
  hoursLabel?: string;
  levelLabel?: string;
  yearLabel: string;
  note: string;
}

export const buildCertificatePdfBlobUrl = (payload: CertificatePdfPayload): string => {
  const titleLines = wrapText(payload.title, 44);
  const noteLines = wrapText(payload.note, 68);

  const ops: string[] = [
    // Deep dark canvas matching Izzyverse.dev brand identity
    '0.039 0.039 0.059 rg',
    '0 0 842 595 re f',
    // Surface card frame
    '0.071 0.098 0.133 rg',
    '42 42 758 511 re f',
    // Accent border lines
    '0.176 0.831 0.749 RG',
    '2 w',
    '54 54 734 487 re S',
    // Top violet accent strip
    '0.467 0.329 0.961 rg',
    '54 525 245 16 re f',
    // Top blue accent strip
    '0.443 0.702 1.000 rg',
    '299 525 245 16 re f',
    // Top teal accent strip
    '0.176 0.831 0.749 rg',
    '544 525 244 16 re f',
    // Brand header
    'BT',
    '/F2 14 Tf',
    '0.176 0.831 0.749 rg',
    '86 472 Td',
    `(IZZYVERSE.DEV  |  VERIFIED CREDENTIAL DOSSIER) Tj`,
    'ET',
    // Label
    'BT',
    '/F1 12 Tf',
    '0.655 0.702 0.761 rg',
    '86 424 Td',
    `(CERTIFICATE RECORD) Tj`,
    'ET',
  ];

  // Title lines
  let cursorY = 382;
  titleLines.forEach((line) => {
    ops.push(
      'BT',
      '/F2 24 Tf',
      '0.961 0.969 0.980 rg',
      `86 ${cursorY} Td`,
      `(${escapePdfText(line)}) Tj`,
      'ET',
    );
    cursorY -= 32;
  });

  const metaStartY = Math.min(cursorY - 18, 290);
  const metaRows = [
    `Awarded to: ${payload.recipient}`,
    `Issuer: ${payload.issuer}`,
    `Instructor(s): ${payload.instructors}`,
    payload.hoursLabel ? `Duration: ${payload.hoursLabel}` : '',
    payload.levelLabel ? `Levels: ${payload.levelLabel}` : '',
    `Period / Reference: ${payload.yearLabel}`,
  ].filter(Boolean);

  let metaY = metaStartY;
  metaRows.forEach((row) => {
    ops.push(
      'BT',
      '/F1 13 Tf',
      '0.961 0.969 0.980 rg',
      `86 ${metaY} Td`,
      `(${escapePdfText(row)}) Tj`,
      'ET',
    );
    metaY -= 24;
  });

  // Divider rule
  ops.push('0.133 0.188 0.251 RG', '1 w', '86 142 m 756 142 l S');

  let noteY = 114;
  noteLines.forEach((line) => {
    ops.push(
      'BT',
      '/F1 11 Tf',
      '0.655 0.702 0.761 rg',
      `86 ${noteY} Td`,
      `(${escapePdfText(line)}) Tj`,
      'ET',
    );
    noteY -= 16;
  });

  const streamContent = ops.join('\n');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  objects.forEach((obj) => {
    offsets.push(pdf.length);
    pdf += obj;
  });

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  return URL.createObjectURL(blob);
};
