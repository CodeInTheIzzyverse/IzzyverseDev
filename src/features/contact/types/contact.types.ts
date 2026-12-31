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
  id?: string;
  code?: string;
  fields?: string[];
  message?: string;
  fallbackToMailto?: boolean;
}
