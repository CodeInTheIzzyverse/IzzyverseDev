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

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

export const useContactForm = () => {
  const [intent, setIntent] = useState<ContactIntent>('hiring');
  const [submitState, setSubmitState] = useState<ContactSubmitState>('idle');
  const [submittedPayload, setSubmittedPayload] = useState<ContactFormValues | null>(null);
  const [errorDetail, setErrorDetail] = useState<string | null>(null);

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
      setErrorDetail(null);
      setSubmittedPayload(values);

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            intent,
            name: values.name.trim(),
            email: values.email.trim(),
            company: values.company.trim(),
            message: values.message.trim(),
            website: values.website ?? '',
          }),
        });

        let data: ContactApiResponse | null = null;
        try {
          data = (await response.json()) as ContactApiResponse;
        } catch {
          console.error('[contact] Non-JSON response from /api/contact:', response.status);
          setErrorDetail(`HTTP ${response.status}`);
          setSubmitState('error');
          return;
        }

        if (response.ok && data.ok) {
          setSubmitState('sent');
          return;
        }

        if (data.code === 'MISSING_API_KEY') {
          setSubmitState('fallback');
          return;
        }

        // If the backend or email provider flags specific invalid fields, keep the form open
        // and highlight the exact input so the user can fix it directly.
        if (data.code === 'VALIDATION_ERROR' && Array.isArray(data.fields) && data.fields.length > 0) {
          data.fields.forEach((field) => {
            if (field === 'name' || field === 'email' || field === 'message') {
              form.setError(field, {
                type: 'server',
                message: data.message ?? 'Invalid value',
              });
            }
          });
          setSubmitState('idle');
          return;
        }

        if (
          data.code === 'PROVIDER_ERROR' &&
          typeof data.message === 'string' &&
          /reply_to|email/i.test(data.message)
        ) {
          form.setError('email', {
            type: 'server',
            message: data.message,
          });
          setSubmitState('idle');
          return;
        }

        console.error('[contact] Delivery failed:', response.status, data);
        setErrorDetail(data.message ?? `HTTP ${response.status}`);
        setSubmitState('error');
      } catch (err) {
        console.error('[contact] Network error:', err);
        setErrorDetail(err instanceof Error ? err.message : 'Network error');
        setSubmitState('error');
      }
    },
    [form, intent],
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
    setErrorDetail(null);
    form.reset();
  }, [form]);

  return {
    intent,
    setIntent,
    submitState,
    submittedPayload,
    errorDetail,
    form,
    onSubmit,
    handleOpenMailClient,
    handleResetForm,
  };
};
