import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { easings, durations } from '@/lib/animations';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  duration?: number;
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  duration = durations.entrance,
}: ScrollRevealProps) {
  const getInitialPosition = () => {
    switch (direction) {
      case 'up':
        return { y: 60 };
      case 'down':
        return { y: -60 };
      case 'left':
        return { x: 60 };
      case 'right':
        return { x: -60 };
      case 'none':
        return {};
      default:
        return { y: 60 };
    }
  };

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        ...getInitialPosition(),
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration,
        delay,
        ease: easings.outExpo,
      }}
    >
      {children}
    </motion.div>
  );
}
