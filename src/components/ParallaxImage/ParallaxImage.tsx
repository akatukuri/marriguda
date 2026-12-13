import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

type ParallaxImageProps = {
  src: string;
  alt: string;
  fetchPriority?: 'high' | 'low' | 'auto';
  parallax?: boolean;
};

export function ParallaxImage({
  src,
  alt,
  fetchPriority = 'auto',
  parallax = true,
}: ParallaxImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <motion.img
      ref={imageRef}
      src={src}
      alt={alt}
      fetchPriority={fetchPriority}
      decoding="async"
      style={{
        y: !parallax || reduceMotion ? 0 : y,
        scale: !parallax || reduceMotion ? 1 : 1.08,
      }}
    />
  );
}
