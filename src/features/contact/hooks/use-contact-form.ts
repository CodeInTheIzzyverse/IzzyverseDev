'use client';

import { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import { resolveProtectedEmail } from '@/lib/utils/email';
import type {
  ContactApiResponse,
  ContactFormValues,
  ContactIntent,
  ContactSubmitState,
} from '../types/contact.types';

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const useContactForm = () => {
  const [intent, setIntent] = useState<ContactIntent>('hiring');
  const [submitState, setSubmitState] = useState<ContactSubmitState>('idle');
  const [submittedPayload, setSubmittedPayload] = useState<ContactFormValues | null>(null);

  const form = useForm<ContactFormValues>({
    defaultValues: {
      name: '',
      email: '',
      company: '',
      message: '',
      website: '',
    },
  });

  const onSubmit = useCallback(
    async (values: ContactFormValues) => {
      setSubmitState('submitting');
      setSubmittedPayload(values);

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            intent,
            name: values.name,
            email: values.email,
            company: values.company,
            message: values.message,
            website: values.website,
          }),
        });

        const data = (await response.json()) as ContactApiResponse;

        if (response.ok && data.ok) {
          setSubmitState('sent');
          return;
        }

        if (data.fallbackToMailto) {
          setSubmitState('fallback');
          return;
        }

        setSubmitState('error');
      } catch {
        setSubmitState('error');
      }
    },
    [intent],
  );

  const handleOpenMailClient = useCallback(() => {
    if (!submittedPayload) return;
    const recipient = resolveProtectedEmail();
    const subject = encodeURIComponent(
      `[${intent.toUpperCase()}] ${submittedPayload.name}${submittedPayload.company ? ` — ${submittedPayload.company}` : ''}`,
    );
    const body = encodeURIComponent(
      `${submittedPayload.message}\n\n—\n${submittedPayload.name}\n${submittedPayload.email}`,
    );
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  }, [intent, submittedPayload]);

  const handleResetForm = useCallback(() => {
    setSubmittedPayload(null);
    setSubmitState('idle');
    form.reset();
  }, [form]);

  return {
    intent,
    setIntent,
    submitState,
    submittedPayload,
    form,
    onSubmit,
    handleOpenMailClient,
    handleResetForm,
  };
};
