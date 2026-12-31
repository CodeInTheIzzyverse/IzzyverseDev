'use client';

import { Download, FileText } from 'lucide-react';
import { useTranslations } from 'next-intl';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';
import type { Locale } from '@/types/common.types';
import { useCertificatePdf } from '../hooks/use-certificate-pdf';
import type { CertificationItem } from '../types/about.types';

export interface CertificatePdfModalProps {
  certification: CertificationItem | null;
  locale: Locale;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CertificatePdfModal = ({
  certification,
  locale,
  open,
  onOpenChange,
}: CertificatePdfModalProps) => {
  const t = useTranslations('about.certificationsSection');
  const {
    pdfUrl,
    isStaticPdf,
    documents,
    activeDocument,
    selectedDocIndex,
    setSelectedDocIndex,
  } = useCertificatePdf(certification, locale, open);

  if (!certification) return null;

  const downloadFilename = `${activeDocument?.id ?? certification.id}-certificate.pdf`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={t('closePdf')} className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="text-xl sm:text-2xl">
            {certification.title}
          </DialogTitle>
          <DialogDescription>
            {certification.issuer} · {certification.instructors}
            {certification.hoursLabel ? ` · ${certification.hoursLabel}` : ''}
            {certification.levelLabel ? ` · ${certification.levelLabel[locale]}` : ''}
          </DialogDescription>
        </DialogHeader>

        {documents.length > 1 && (
          <div
            role="tablist"
            aria-label={certification.title}
            className="flex flex-wrap gap-2"
          >
            {documents.map((doc, idx) => {
              const active = idx === selectedDocIndex;
              return (
                <button
                  key={doc.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDocIndex(idx)}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                    active
                      ? 'border-brand-teal/60 bg-brand-teal/15 text-brand-teal'
                      : 'border-line bg-card text-ink-secondary md:hover:text-ink-primary',
                  )}
                >
                  {doc.label[locale]}
                </button>
              );
            })}
          </div>
        )}

        <div className="overflow-hidden rounded-xl border border-line bg-bg">
          {pdfUrl ? (
            <iframe
              key={pdfUrl}
              src={pdfUrl}
              title={activeDocument ? `${certification.title} — ${activeDocument.label[locale]}` : certification.title}
              className="h-[420px] w-full sm:h-[500px]"
            />
          ) : (
            <div className="flex h-[420px] items-center justify-center text-ink-secondary">
              <FileText className="h-6 w-6" />
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-ink-secondary">
            {isStaticPdf ? certification.yearLabel : t('previewNotice')}
          </p>
          {pdfUrl && (
            <Button asChild size="sm" className="shrink-0">
              <a href={pdfUrl} download={downloadFilename}>
                <Download className="h-3.5 w-3.5" />
                <span>{t('downloadPdf')}</span>
              </a>
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
