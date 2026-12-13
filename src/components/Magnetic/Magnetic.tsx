import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import type { PointerEvent, PropsWithChildren } from 'react';

type MagneticProps = PropsWithChildren<{ className?: string }>;

export function Magnetic({ children, className }: MagneticProps) {
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 240, damping: 22, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 240, damping: 22, mass: 0.35 });

  const handlePointerMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    rawX.set((event.clientX - bounds.left - bounds.width / 2) * 0.16);
    rawY.set((event.clientY - bounds.top - bounds.height / 2) * 0.16);
  };

  const resetPosition = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.span
      className={className ? `magnetic-wrap ${className}` : 'magnetic-wrap'}
      style={{ x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPosition}
    >
      {children}
    </motion.span>
  );
}
