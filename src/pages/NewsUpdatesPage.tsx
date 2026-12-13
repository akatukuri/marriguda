import { useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useLocation } from 'react-router';
import { ContentPage } from './ContentPage';
import { RrrUpdateArticle } from './RrrUpdatePage';

export function NewsUpdatesPage() {
  const { hash } = useLocation();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (hash !== '#rrr-nalgonda') return;
    let secondFrame = 0;
    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        document.getElementById('rrr-nalgonda')?.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      });
    });
    return () => {
      window.cancelAnimationFrame(firstFrame);
      if (secondFrame) window.cancelAnimationFrame(secondFrame);
    };
  }, [hash, reduceMotion]);

  return (
    <>
      <ContentPage pageKey="events" />
      <RrrUpdateArticle />
    </>
  );
}
