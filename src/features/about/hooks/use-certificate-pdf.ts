'use client';

import { useCallback, useEffect, useState } from 'react';
import { BRAND_INFO } from '@/lib/constants';
import { buildCertificatePdfBlobUrl } from '@/lib/utils/pdf-generator';
import type { Locale } from '@/types/common.types';
import type { CertificateDocument, CertificationItem } from '../types/about.types';

export const useCertificatePdf = (
  certification: CertificationItem | null,
  locale: Locale,
  open: boolean,
) => {
  const [selection, setSelection] = useState<{ certId: string; index: number }>({
    certId: '',
    index: 0,
  });
  const [pdfEntry, setPdfEntry] = useState<{ key: string; url: string } | null>(null);

  const certId = certification?.id ?? '';
  const documents: CertificateDocument[] = certification?.documents ?? [];
  const rawIndex = selection.certId === certId ? selection.index : 0;
  const safeIndex = documents.length > 0 && rawIndex < documents.length ? rawIndex : 0;
  const activeDocument = documents[safeIndex] ?? null;
  const resolvedStaticPath = activeDocument?.pdfPath ?? certification?.pdfPath ?? null;

  const setSelectedDocIndex = useCallback(
    (index: number) => {
      setSelection({ certId, index });
    },
    [certId],
  );

  const activeKey =
    certification && open
      ? `${certification.id}-${activeDocument?.id ?? 'single'}-${locale}`
      : '';

  useEffect(() => {
    if (!certification || !open) return;

    let cancelled = false;
    let objectUrlToRevoke: string | null = null;

    if (resolvedStaticPath) {
      const staticPath = resolvedStaticPath;
      queueMicrotask(() => {
        if (!cancelled) setPdfEntry({ key: activeKey, url: staticPath });
      });
    } else {
      const generatedUrl = buildCertificatePdfBlobUrl({
        title: certification.title,
        issuer: certification.issuer,
        instructors: certification.instructors,
        recipient: BRAND_INFO.fullName,
        hoursLabel: certification.hoursLabel,
        levelLabel: certification.levelLabel?.[locale],
        yearLabel: certification.yearLabel,
        note: certification.note[locale],
      });
      objectUrlToRevoke = generatedUrl;
      queueMicrotask(() => {
        if (!cancelled) setPdfEntry({ key: activeKey, url: generatedUrl });
      });
    }

    return () => {
      cancelled = true;
      if (objectUrlToRevoke) {
        URL.revokeObjectURL(objectUrlToRevoke);
      }
    };
  }, [activeKey, certification, locale, open, resolvedStaticPath]);

  return {
    pdfUrl: pdfEntry && pdfEntry.key === activeKey ? pdfEntry.url : null,
    isStaticPdf: Boolean(resolvedStaticPath),
    documents,
    activeDocument,
    selectedDocIndex: safeIndex,
    setSelectedDocIndex,
  };
};
