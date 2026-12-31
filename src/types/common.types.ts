export type Locale = 'es' | 'en';

export type AccentColor = 'teal' | 'blue' | 'violet';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface SocialLinkItem {
  id: string;
  labelKey: string;
  href: string;
  handle: string;
  category: 'code' | 'social' | 'direct' | 'community' | 'music';
}
