'use client';

import { useTranslations } from 'next-intl';
import {
  AlertTriangle,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Code2,
  Loader2,
  Mail,
  Send,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { CopyEmailButton } from '@/components/shared/CopyEmailButton';
import { LegalNoticeModal } from '@/components/shared/LegalNoticeModal';
import { Button } from '@/components/ui/button';
import { Input, Label, Textarea } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { SOCIAL_LINKS } from '@/lib/constants';
import { cn } from '@/lib/utils/cn';
import { EMAIL_PATTERN, useContactForm } from '../hooks/use-contact-form';
import type { ContactIntent } from '../types/contact.types';

const INTENT_ITEMS: Array<{
  id: ContactIntent;
  icon: typeof Briefcase;
  accent: string;
}> = [
  { id: 'hiring', icon: Briefcase, accent: 'text-brand-teal' },
  { id: 'freelance', icon: Code2, accent: 'text-brand-blue' },
  { id: 'collaboration', icon: Users, accent: 'text-[#c7b8ff]' },
];

export const ContactView = () => {
  const t = useTranslations('contact');
  const tFooter = useTranslations('footer');

  const {
    intent,
    setIntent,
    submitState,
    submittedPayload,
    form: {
      register,
      handleSubmit,
      formState: { errors },
    },
    onSubmit,
    handleOpenMailClient,
    handleResetForm,
  } = useContactForm();

  const isSubmitting = submitState === 'submitting';
  const showResultState =
    Boolean(submittedPayload) &&
    (submitState === 'sent' || submitState === 'fallback' || submitState === 'error');

  const messagePlaceholder =
    intent === 'hiring'
      ? t('form.messagePlaceholderHiring')
      : intent === 'freelance'
        ? t('form.messagePlaceholderFreelance')
        : t('form.messagePlaceholderCollaboration');

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-8 sm:px-6 md:pt-32">
      <SectionHeading
        eyebrow={t('eyebrow')}
        title={t('title')}
        subtitle={t('subtitle')}
      />

      {/* Intent selector to filter leads cleanly */}
      <div className="mt-10">
        <p className="mb-3 text-sm font-medium text-ink-primary">{t('intentLabel')}</p>
        <div
          className="grid grid-cols-1 gap-3 sm:grid-cols-3"
          role="radiogroup"
          aria-label={t('intentLabel')}
        >
          {INTENT_ITEMS.map(({ id, icon: Icon, accent }) => {
            const active = intent === id;
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setIntent(id)}
                className={cn(
                  'flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal cursor-pointer',
                  active
                    ? 'border-brand-teal/70 bg-card'
                    : 'border-line bg-surface md:hover:border-brand-blue/45',
                )}
              >
                <Icon className={cn('h-5 w-5', active ? 'text-brand-teal' : accent)} />
                <span className="mt-3 font-display text-sm font-semibold text-ink-primary">
                  {t(`intents.${id}.title`)}
                </span>
                <span className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  {t(`intents.${id}.description`)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main split: Form + Direct links & spam-protected email */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7">
          {showResultState ? (
            <div className="space-y-6">
              {submitState === 'sent' ? (
                <Alert variant="success">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                  <div>
                    <AlertTitle>{t('form.sentTitle')}</AlertTitle>
                    <AlertDescription>{t('form.sentBody')}</AlertDescription>
                  </div>
                </Alert>
              ) : submitState === 'fallback' ? (
                <Alert variant="success">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                  <div>
                    <AlertTitle>{t('form.successTitle')}</AlertTitle>
                    <AlertDescription>{t('form.successBody')}</AlertDescription>
                  </div>
                </Alert>
              ) : (
                <Alert variant="error">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-status-error" />
                  <div>
                    <AlertTitle>{t('form.serverErrorTitle')}</AlertTitle>
                    <AlertDescription>{t('form.serverErrorBody')}</AlertDescription>
                  </div>
                </Alert>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                {submitState !== 'sent' && (
                  <Button onClick={handleOpenMailClient} size="lg">
                    <Mail className="h-4 w-4" />
                    <span>{t('form.openMailApp')}</span>
                  </Button>
                )}
                <CopyEmailButton
                  label={t('emailCard.copyButton')}
                  copiedLabel={t('emailCard.copiedButton')}
                  failedLabel={t('emailCard.copyFailed')}
                  variant="secondary"
                  size="lg"
                />
              </div>

              <button
                type="button"
                onClick={handleResetForm}
                className="text-xs font-medium text-ink-secondary underline-offset-4 md:hover:text-brand-teal md:hover:underline cursor-pointer"
              >
                {t('form.sendAnother')}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              {/* Hidden honeypot field for basic anti-spam */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
                {...register('website')}
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">{t('form.nameLabel')}</Label>
                  <Input
                    id="contact-name"
                    autoComplete="name"
                    disabled={isSubmitting}
                    placeholder={t('form.namePlaceholder')}
                    aria-invalid={Boolean(errors.name)}
                    {...register('name', {
                      required: t('form.errors.name'),
                      validate: (v) => v.trim().length >= 2 || t('form.errors.name'),
                    })}
                  />
                  {errors.name && (
                    <p className="text-xs text-status-error">{errors.name.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-email">{t('form.emailLabel')}</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    disabled={isSubmitting}
                    placeholder={t('form.emailPlaceholder')}
                    aria-invalid={Boolean(errors.email)}
                    {...register('email', {
                      required: t('form.errors.email'),
                      pattern: { value: EMAIL_PATTERN, message: t('form.errors.email') },
                    })}
                  />
                  {errors.email && (
                    <p className="text-xs text-status-error">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-company">{t('form.companyLabel')}</Label>
                <Input
                  id="contact-company"
                  autoComplete="organization"
                  disabled={isSubmitting}
                  placeholder={t('form.companyPlaceholder')}
                  {...register('company')}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-message">{t('form.messageLabel')}</Label>
                <Textarea
                  id="contact-message"
                  disabled={isSubmitting}
                  placeholder={messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  {...register('message', {
                    required: t('form.errors.message'),
                    validate: (v) => v.trim().length >= 15 || t('form.errors.message'),
                  })}
                />
                {errors.message && (
                  <p className="text-xs text-status-error">{errors.message.message}</p>
                )}
              </div>

              <div className="flex flex-col gap-3 pt-1">
                <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  <span>{isSubmitting ? t('form.sending') : t('form.submit')}</span>
                </Button>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-brand-teal" />
                    <span>{t('form.privacyHint')}</span>
                  </span>
                  <LegalNoticeModal triggerLabel={tFooter('privacy')} />
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Right column: Copyable hidden email + Official profiles */}
        <aside className="flex flex-col gap-6 lg:col-span-5">
          <div className="rounded-2xl border border-brand-teal/35 bg-surface p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-card text-brand-teal">
              <Mail className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-ink-primary">
              {t('emailCard.title')}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {t('emailCard.description')}
            </p>
            <CopyEmailButton
              label={t('emailCard.copyButton')}
              copiedLabel={t('emailCard.copiedButton')}
              failedLabel={t('emailCard.copyFailed')}
              variant="default"
              className="mt-5 w-full justify-center"
            />
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6">
            <h3 className="font-display text-base font-semibold text-ink-primary">
              {t('linksTitle')}
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-line/80 bg-card/70 px-3.5 py-2.5 transition-colors md:hover:border-brand-blue/50"
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-ink-primary">
                        {t(`linkLabels.${link.labelKey}`)}
                      </span>
                      <span className="block truncate font-mono text-[11px] text-ink-secondary">
                        {link.handle}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-brand-blue" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};
