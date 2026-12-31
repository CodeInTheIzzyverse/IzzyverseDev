import type { AccentColor, LocalizedText } from '@/types/common.types';

export interface EducationItem {
  id: string;
  institution: string;
  program: LocalizedText;
  period: string;
  stage: LocalizedText;
  statusNote: LocalizedText;
  highlights: LocalizedText[];
  accent: AccentColor;
}

export interface ExperienceItem {
  id: string;
  company: string;
  website?: string;
  role: LocalizedText;
  period: LocalizedText;
  modality: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
  tools: string[];
  accent: AccentColor;
}

export interface CertificateDocument {
  id: string;
  label: LocalizedText;
  pdfPath: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  instructors: string;
  hoursLabel?: string;
  levelLabel?: LocalizedText;
  yearLabel: string;
  pdfPath?: string;
  documents?: CertificateDocument[];
  accent: AccentColor;
  note: LocalizedText;
}
