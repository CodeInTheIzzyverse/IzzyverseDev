'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ShieldCheck } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

export interface LegalNoticeModalProps {
  triggerLabel: string;
  className?: string;
}

interface LegalSection {
  heading: string;
  body: string;
}

export const LegalNoticeModal = ({
  triggerLabel,
  className,
}: LegalNoticeModalProps) => {
  const [open, setOpen] = useState(false);
  const t = useTranslations('legal');
  const sections = t.raw('sections') as LegalSection[];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className={
            className ??
            'inline-flex items-center gap-1.5 text-xs text-ink-secondary underline-offset-4 transition-colors md:hover:text-brand-teal md:hover:underline cursor-pointer'
          }
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>{triggerLabel}</span>
        </button>
      </DialogTrigger>
      <DialogContent closeLabel={t('close')} className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{t('title')}</DialogTitle>
          <DialogDescription>
            {sections[0]?.body}
          </DialogDescription>
        </DialogHeader>
        <div className="mt-2 space-y-5 border-t border-line pt-4">
          {sections.slice(1).map((section) => (
            <div key={section.heading}>
              <h4 className="font-display text-sm font-semibold text-ink-primary">
                {section.heading}
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                {section.body}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="secondary" size="sm" onClick={() => setOpen(false)}>
            {t('close')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
