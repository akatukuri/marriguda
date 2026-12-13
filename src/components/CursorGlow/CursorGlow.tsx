import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const glow = glowRef.current;
    const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!glow || reduceMotion || !supportsFinePointer) return;

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        glow.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
        glow.classList.add('cursor-glow--visible');
        frame = 0;
      });
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (event.relatedTarget === null) glow.classList.remove('cursor-glow--visible');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerout', handlePointerOut, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerout', handlePointerOut);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reduceMotion]);

  if (reduceMotion) return null;
  return <div className="cursor-glow" ref={glowRef} aria-hidden="true" />;
}
