import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { FocusEvent } from 'react';
import { useReducedMotion } from 'framer-motion';
import styles from './GalleryCarousel.module.scss';

export type GalleryCarouselSlide = {
  id: string;
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  description: string;
};

type GalleryCarouselProps = Readonly<{
  slides: readonly GalleryCarouselSlide[];
  label: string;
  interval?: number;
  variant?: 'standard' | 'featured' | 'modal';
  controlsClassName?: string;
  showContent?: boolean;
}>;

type DragPoint = { pointerId: number; startX: number; currentX: number };

const wrapIndex = (index: number, length: number) => ((index % length) + length) % length;
const joinClasses = (...classNames: Array<string | false | undefined>) =>
  classNames.filter(Boolean).join(' ');

export function GalleryCarousel({
  slides,
  label,
  interval = 7000,
  variant = 'standard',
  controlsClassName,
  showContent = true,
}: GalleryCarouselProps) {
  const reduceMotion = useReducedMotion();
  const shouldAnimate = reduceMotion !== true;
  const [rotationIndex, setRotationIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => reduceMotion !== true);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [panelDepth, setPanelDepth] = useState(0);
  const [isDocumentHidden, setIsDocumentHidden] = useState(false);
  const showcaseRef = useRef<HTMLElement | null>(null);
  const dragPoint = useRef<DragPoint | null>(null);

  if (slides.length !== 4) {
    throw new Error('GalleryCarousel expects exactly four slides.');
  }

  const activeIndex = wrapIndex(rotationIndex, slides.length);
  const activeSlide = slides[activeIndex]!;
  const isAutoPlaying =
    isPlaying && shouldAnimate && !isHovered && !hasFocus && !isDragging && !isDocumentHidden;
  const showcaseWidth = panelDepth * 2;
  const dragAngle = showcaseWidth > 0 ? (dragOffset / showcaseWidth) * 90 : 0;

  useLayoutEffect(() => {
    const showcase = showcaseRef.current;
    if (!showcase) return;
    const updateDepth = () => setPanelDepth(showcase.getBoundingClientRect().width / 2);
    updateDepth();
    const observer = new ResizeObserver(updateDepth);
    observer.observe(showcase);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion) setIsPlaying(false);
  }, [reduceMotion]);

  useEffect(() => {
    const updateVisibility = () => setIsDocumentHidden(document.hidden);
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || slides.length < 2) return;
    const timer = window.setInterval(() => setRotationIndex((current) => current + 1), interval);
    return () => window.clearInterval(timer);
  }, [interval, isAutoPlaying, slides.length]);

  const move = (direction: -1 | 1) => {
    setRotationIndex((current) => current + direction);
  };

  const goToSlide = (index: number) => {
    const forwardDistance = wrapIndex(index - activeIndex, slides.length);
    const backwardDistance = forwardDistance - slides.length;
    const distance =
      Math.abs(forwardDistance) <= Math.abs(backwardDistance) ? forwardDistance : backwardDistance;
    setRotationIndex((current) => current + distance);
  };

  const handleFocus = (event: FocusEvent<HTMLElement>) => {
    setHasFocus(true);
    if (!(event.target instanceof Element && event.target.closest('[data-carousel-play]'))) {
      setIsPlaying(false);
    }
  };

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHasFocus(false);
  };

  useEffect(() => {
    const showcase = showcaseRef.current;
    if (!showcase) return;

    const handlePointerDown = (event: globalThis.PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      if (event.target instanceof Element && event.target.closest('a, button')) return;
      dragPoint.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        currentX: event.clientX,
      };
      setDragOffset(0);
      setIsDragging(true);
      showcase.setPointerCapture(event.pointerId);
    };
    const handlePointerMove = (event: globalThis.PointerEvent) => {
      const pointer = dragPoint.current;
      if (pointer?.pointerId !== event.pointerId) return;
      pointer.currentX = event.clientX;
      setDragOffset(pointer.currentX - pointer.startX);
    };
    const finishPointer = (event: globalThis.PointerEvent) => {
      const pointer = dragPoint.current;
      if (pointer?.pointerId !== event.pointerId) return;
      pointer.currentX = event.clientX;
      const delta = pointer.currentX - pointer.startX;
      const width = showcase.getBoundingClientRect().width;
      dragPoint.current = null;
      setIsDragging(false);
      setDragOffset(0);
      if (width > 0 && Math.abs(delta) > width * 0.12) {
        setRotationIndex((current) => current + (delta < 0 ? 1 : -1));
      }
    };
    const cancelPointer = (event: globalThis.PointerEvent) => {
      if (dragPoint.current?.pointerId !== event.pointerId) return;
      dragPoint.current = null;
      setIsDragging(false);
      setDragOffset(0);
    };
    const handlePointerEnter = (event: globalThis.PointerEvent) => {
      if (event.pointerType === 'mouse') setIsHovered(true);
    };
    const handlePointerLeave = (event: globalThis.PointerEvent) => {
      if (event.pointerType === 'mouse') setIsHovered(false);
    };

    showcase.addEventListener('pointerdown', handlePointerDown);
    showcase.addEventListener('pointermove', handlePointerMove);
    showcase.addEventListener('pointerup', finishPointer);
    showcase.addEventListener('pointercancel', cancelPointer);
    showcase.addEventListener('pointerenter', handlePointerEnter);
    showcase.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      showcase.removeEventListener('pointerdown', handlePointerDown);
      showcase.removeEventListener('pointermove', handlePointerMove);
      showcase.removeEventListener('pointerup', finishPointer);
      showcase.removeEventListener('pointercancel', cancelPointer);
      showcase.removeEventListener('pointerenter', handlePointerEnter);
      showcase.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  const rotation = rotationIndex * -90 + dragAngle;

  return (
    <section
      ref={showcaseRef}
      className={joinClasses(
        styles.showcase,
        variant !== 'standard' && styles.featured,
        variant === 'modal' && styles.modal,
        isDragging && styles.dragging,
        !shouldAnimate && styles.reducedMotion,
      )}
      aria-roledescription="carousel"
      aria-label={label}
      onFocusCapture={handleFocus}
      onBlurCapture={handleBlur}
    >
      <div className={styles.scene}>
        <div
          className={styles.cube}
          style={{ transform: `translateZ(-${panelDepth}px) rotateY(${rotation}deg)` }}
        >
          {slides.map((slide, index) => {
            const isCurrent = index === activeIndex;
            return (
              <article
                className={styles.face}
                key={slide.id}
                style={{ transform: `rotateY(${index * 90}deg) translateZ(${panelDepth}px)` }}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${slides.length}`}
                aria-hidden={!isCurrent}
              >
                <img
                  className={styles.image}
                  src={slide.image}
                  alt={slide.imageAlt}
                  loading="lazy"
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  decoding="async"
                  draggable={false}
                  width="2200"
                  height="1400"
                />
                <div className={styles.scrim} aria-hidden="true" />
                {showContent && (
                  <div className={styles.content} aria-hidden={!isCurrent}>
                    <p className={styles.eyebrow}>
                      <span aria-hidden="true" />
                      {slide.eyebrow}
                    </p>
                    {isCurrent && variant !== 'modal' ? (
                      <h1 className="hero-heading">{slide.title}</h1>
                    ) : (
                      <h2 className="hero-heading">{slide.title}</h2>
                    )}
                    <p className={styles.description}>{slide.description}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      <div className={styles.topControls}>
        <span className={styles.slideCount} aria-live={isAutoPlaying ? 'off' : 'polite'}>
          <strong>{String(activeIndex + 1).padStart(2, '0')}</strong>
          <span aria-hidden="true">/</span>
          {String(slides.length).padStart(2, '0')}
        </span>
        <button
          className={styles.playButton}
          type="button"
          data-carousel-play
          aria-label={
            isPlaying && shouldAnimate
              ? 'Pause automatic slide changes'
              : 'Start automatic slide changes'
          }
          aria-pressed={isPlaying && shouldAnimate}
          disabled={!shouldAnimate}
          onClick={() => {
            setIsPlaying((playing) => !playing);
            setHasFocus(false);
          }}
        >
          {isPlaying && shouldAnimate ? (
            <Pause size={15} aria-hidden="true" />
          ) : (
            <Play size={15} aria-hidden="true" />
          )}
          <span>{isPlaying && shouldAnimate ? 'Pause' : 'Play'}</span>
        </button>
      </div>

      <div className={joinClasses(styles.bottomControls, controlsClassName)}>
        <button
          className={styles.arrowButton}
          type="button"
          aria-label="Previous slide"
          onClick={() => move(-1)}
        >
          <ArrowLeft size={19} aria-hidden="true" />
        </button>
        <fieldset className={styles.pagination}>
          <legend className={styles.srOnly}>Choose a gallery highlight</legend>
          {slides.map((slide, index) => (
            <button
              className={joinClasses(
                styles.paginationButton,
                index === activeIndex && styles.paginationActive,
              )}
              key={slide.id}
              type="button"
              aria-label={`Show slide ${index + 1}: ${slide.title}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => goToSlide(index)}
            />
          ))}
        </fieldset>
        <button
          className={styles.arrowButton}
          type="button"
          aria-label="Next slide"
          onClick={() => move(1)}
        >
          <ArrowRight size={19} aria-hidden="true" />
        </button>
      </div>

      <span className={styles.srOnly} aria-live={isAutoPlaying ? 'off' : 'polite'}>
        {activeSlide.title}
      </span>
    </section>
  );
}
