import { motion, useReducedMotion } from 'framer-motion';

type CharacterRevealProps = { text: string; delay?: number };

export function CharacterReveal({ text, delay = 0 }: CharacterRevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <span className="character-reveal" aria-hidden="true">
      {Array.from(text).map((character, index) => (
        <motion.span
          className="character-reveal__item"
          key={`${character}-${index}`}
          initial={reduceMotion ? false : { opacity: 0, y: '105%' }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.55, delay: delay + index * 0.022 }}
        >
          {character === ' ' ? '\u00a0' : character}
        </motion.span>
      ))}
    </span>
  );
}
