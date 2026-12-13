import { motion, useReducedMotion } from 'framer-motion';
import type { PropsWithChildren } from 'react';

type RevealVariant = 'fade-up' | 'slide-left' | 'slide-right' | 'zoom-in';

type RevealProps = PropsWithChildren<{
  className?: string;
  delay?: number;
  variant?: RevealVariant;
}>;

const hiddenStyles: Record<
  RevealVariant,
  { opacity: number; x?: number; y?: number; scale?: number }
> = {
  'fade-up': { opacity: 0, y: 28 },
  'slide-left': { opacity: 0, x: 36 },
  'slide-right': { opacity: 0, x: -36 },
  'zoom-in': { opacity: 0, y: 12, scale: 0.96 },
};

export function Reveal({ children, className, delay = 0, variant = 'fade-up' }: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : hiddenStyles[variant]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduceMotion ? 0 : 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
