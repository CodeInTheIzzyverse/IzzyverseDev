export type ContactIntent = 'hiring' | 'freelance' | 'collaboration';

export interface ContactFormValues {
  name: string;
  email: string;
  company: string;
  message: string;
  website?: string;
}

export type ContactSubmitState = 'idle' | 'submitting' | 'sent' | 'fallback' | 'error';

export interface ContactApiResponse {
  ok: boolean;
  message?: string;
  fallbackToMailto?: boolean;
}
