import type { IconType } from 'react-icons';
import {
  SiDocker,
  SiFigma,
  SiFirebase,
  SiGit,
  SiGithubactions,
  SiJavascript,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiReact,
  SiSpringboot,
  SiSupabase,
  SiTypescript,
} from 'react-icons/si';
import { FaAws, FaJava } from 'react-icons/fa6';
import { Code2 } from 'lucide-react';

interface LogoMeta {
  icon: IconType;
  color: string;
}

const TECH_LOGO_MAP: Record<string, LogoMeta> = {
  typescript: { icon: SiTypescript, color: '#3178C6' },
  javascript: { icon: SiJavascript, color: '#F7DF1E' },
  java: { icon: FaJava, color: '#ED8B00' },
  react: { icon: SiReact, color: '#61DAFB' },
  nextjs: { icon: SiNextdotjs, color: '#F5F7FA' },
  nodejs: { icon: SiNodedotjs, color: '#5FA04E' },
  nestjs: { icon: SiNestjs, color: '#E0234E' },
  springboot: { icon: SiSpringboot, color: '#6DB33F' },
  postgresql: { icon: SiPostgresql, color: '#699ECA' },
  prisma: { icon: SiPrisma, color: '#A7B3C2' },
  mongodb: { icon: SiMongodb, color: '#47A248' },
  aws: { icon: FaAws, color: '#FF9900' },
  docker: { icon: SiDocker, color: '#2496ED' },
  'github-actions': { icon: SiGithubactions, color: '#71B3FF' },
  supabase: { icon: SiSupabase, color: '#3ECF8E' },
  firebase: { icon: SiFirebase, color: '#FFCA28' },
  git: { icon: SiGit, color: '#F05032' },
  postman: { icon: SiPostman, color: '#FF6C37' },
  figma: { icon: SiFigma, color: '#A259FF' },
};

export interface TechLogoProps {
  id: string;
  className?: string;
}

export const TechLogo = ({ id, className }: TechLogoProps) => {
  const entry = TECH_LOGO_MAP[id];
  if (!entry) {
    return <Code2 className={className ?? 'h-5 w-5 text-brand-teal'} aria-hidden="true" />;
  }
  const Icon = entry.icon;
  return (
    <Icon
      className={className ?? 'h-5 w-5 shrink-0'}
      style={{ color: entry.color }}
      aria-hidden="true"
    />
  );
};
