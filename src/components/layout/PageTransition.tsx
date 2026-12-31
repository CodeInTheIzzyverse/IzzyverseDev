'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { useReducedMotionPreference } from '@/hooks/use-reduced-motion';

export interface PageTransitionProps {
  children: ReactNode;
}

export const PageTransition = ({ children }: PageTransitionProps) => {
  const prefersReducedMotion = useReducedMotionPreference();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
};
