import type { StackItem } from '@/features/home/types/stack.types';

export const TECH_STACK: StackItem[] = [
  // Languages
  { id: 'typescript', name: 'TypeScript', category: 'languages', featured: true, accent: 'blue' },
  { id: 'javascript', name: 'JavaScript', category: 'languages', featured: true, accent: 'teal' },
  { id: 'java', name: 'Java', category: 'languages', featured: true, accent: 'violet' },

  // Frameworks
  { id: 'react', name: 'React', category: 'frameworks', featured: true, accent: 'blue' },
  { id: 'nextjs', name: 'Next.js', category: 'frameworks', featured: true, accent: 'teal' },
  { id: 'nodejs', name: 'Node.js', category: 'frameworks', featured: true, accent: 'teal' },
  { id: 'nestjs', name: 'NestJS', category: 'frameworks', featured: true, accent: 'violet' },
  { id: 'springboot', name: 'Spring Boot', category: 'frameworks', featured: true, accent: 'teal' },

  // Databases
  { id: 'postgresql', name: 'PostgreSQL', category: 'databases', featured: true, accent: 'blue' },
  { id: 'prisma', name: 'Prisma', category: 'databases', featured: true, accent: 'violet' },
  { id: 'mongodb', name: 'MongoDB', category: 'databases', featured: true, accent: 'teal' },

  // Cloud & DevOps
  { id: 'aws', name: 'AWS', category: 'cloud', accent: 'blue' },
  { id: 'docker', name: 'Docker', category: 'cloud', featured: true, accent: 'blue' },
  { id: 'github-actions', name: 'GitHub Actions', category: 'cloud', accent: 'violet' },
  { id: 'supabase', name: 'Supabase', category: 'cloud', accent: 'teal' },
  { id: 'firebase', name: 'Firebase', category: 'cloud', accent: 'blue' },

  // Tools
  { id: 'git', name: 'Git', category: 'tools', accent: 'teal' },
  { id: 'postman', name: 'Postman', category: 'tools', accent: 'violet' },
  { id: 'figma', name: 'Figma', category: 'tools', accent: 'blue' },
];
