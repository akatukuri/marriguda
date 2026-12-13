import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { FocusEvent, KeyboardEvent, PointerEvent, TransitionEvent } from 'react';
import { useReducedMotion } from 'framer-motion';
import styles from './HeroCarousel.module.scss';

export type HeroCarouselSlide = {
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  description: string;
};

type HeroCarouselProps = {
  slides: readonly HeroCarouselSlide[];
  label: string;
  autoPlay?: boolean;
  interval?: number;
};

type DragPoint = { pointerId: number; startX: number; currentX: number };

const wrapIndex = (index: number, length: number) => (index + length) % length;

export function HeroCarousel({
  slides,
  label,
  autoPlay = true,
  interval = 6500,
}: HeroCarouselProps) {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [trackPosition, setTrackPosition] = useState(1);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isDocumentHidden, setIsDocumentHidden] = useState(false);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [hasEntered, setHasEntered] = useState(false);
  const dragPoint = useRef<DragPoint | null>(null);
  const carouselRef = useRef<HTMLElement | null>(null);

  if (slides.length < 3 || slides.length > 5) {
    throw new Error('HeroCarousel expects three to five slides.');
  }

  const activeSlide = slides[activeIndex]!;
  const visibleSlides: readonly HeroCarouselSlide[] = [
    slides[wrapIndex(activeIndex - 1, slides.length)]!,
    activeSlide,
    slides[wrapIndex(activeIndex + 1, slides.length)]!,
  ];
  const shouldAnimate = !reduceMotion;
  const isAutoPlaying =
    autoPlay &&
    isPlaying &&
    shouldAnimate &&
    !isHovered &&
    !hasFocus &&
    !isDragging &&
    !isDocumentHidden;

  useEffect(() => {
    setHasEntered(true);
  }, []);

  useEffect(() => {
    const updateVisibility = () => setIsDocumentHidden(document.hidden);
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  const resetTrack = useCallback((nextIndex: number) => {
    setTransitionEnabled(false);
    setActiveIndex(nextIndex);
    setDragOffset(0);
    setTrackPosition(1);
    window.requestAnimationFrame(() => setTransitionEnabled(true));
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(
      () => {
        if (trackPosition === 1) setTrackPosition(2);
      },
      Math.max(interval, 4000),
    );
    return () => window.clearInterval(timer);
  }, [interval, isAutoPlaying, trackPosition]);

  const move = (direction: -1 | 1) => {
    if (isDragging || trackPosition !== 1) return;
    if (!shouldAnimate) {
      resetTrack(wrapIndex(activeIndex + direction, slides.length));
      return;
    }
    setTrackPosition(direction > 0 ? 2 : 0);
  };

  const handleTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') return;
    if (trackPosition === 2) {
      resetTrack(wrapIndex(activeIndex + 1, slides.length));
    } else if (trackPosition === 0) {
      resetTrack(wrapIndex(activeIndex - 1, slides.length));
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    if (trackPosition !== 1 || (event.pointerType === 'mouse' && event.button !== 0)) return;
    if (event.target instanceof Element && event.target.closest('a, button')) return;
    dragPoint.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      currentX: event.clientX,
    };
    setDragOffset(0);
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const pointer = dragPoint.current;
    if (!pointer || pointer.pointerId !== event.pointerId) return;
    pointer.currentX = event.clientX;
    setDragOffset(pointer.currentX - pointer.startX);
  };

  const finishPointer = (event: PointerEvent<HTMLElement>) => {
    const pointer = dragPoint.current;
    if (!pointer || pointer.pointerId !== event.pointerId) return;
    pointer.currentX = event.clientX;
    const delta = pointer.currentX - pointer.startX;
    const width = carouselRef.current?.getBoundingClientRect().width ?? 0;
    dragPoint.current = null;
    setIsDragging(false);

    if (width > 0 && Math.abs(delta) > width * 0.14) {
      if (!shouldAnimate) {
        resetTrack(wrapIndex(activeIndex + (delta < 0 ? 1 : -1), slides.length));
      } else {
        setTrackPosition(delta < 0 ? 2 : 0);
      }
      return;
    }

    setDragOffset(0);
  };

  const cancelPointer = (event: PointerEvent<HTMLElement>) => {
    const pointer = dragPoint.current;
    if (!pointer || pointer.pointerId !== event.pointerId) return;
    dragPoint.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      move(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      move(-1);
    }
  };

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHasFocus(false);
  };

  const handleFocus = (event: FocusEvent<HTMLElement>) => {
    setHasFocus(true);
    const target = event.target;
    const focusIsOnPlayControl =
      target instanceof Element && target.closest(`.${styles.playButton}`) !== null;
    if (!focusIsOnPlayControl) setIsPlaying(false);
  };

  const goToSlide = (index: number) => {
    if (index === activeIndex) return;
    resetTrack(index);
  };

  const trackTransform = `translate3d(calc(-${(trackPosition * 100) / 3}% + ${dragOffset}px), 0, 0)`;

  return (
    <section
      ref={carouselRef}
      className={`${styles.carousel}${hasEntered ? ` ${styles.entered}` : ''}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishPointer}
      onPointerCancel={cancelPointer}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setIsHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setIsHovered(false);
      }}
      onFocusCapture={handleFocus}
      onBlurCapture={handleBlur}
    >
      <div
        className={`${styles.track}${isDragging ? ` ${styles.dragging}` : ''}`}
        style={{
          transform: trackTransform,
          transitionDuration: shouldAnimate ? undefined : '0ms',
          transitionProperty: transitionEnabled && shouldAnimate ? 'transform' : 'none',
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {visibleSlides.map((slide, position) => {
          const isCurrent = position === 1;
          const logicalIndex = wrapIndex(activeIndex + position - 1, slides.length);
          return (
            <div
              className={`${styles.slide}${isCurrent ? ` ${styles.currentSlide}` : ''}`}
              key={`${logicalIndex}-${position}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${logicalIndex + 1} of ${slides.length}`}
              aria-hidden={!isCurrent}
            >
              <img
                className={styles.image}
                src={slide.image}
                alt={slide.imageAlt}
                loading={isCurrent ? 'eager' : 'lazy'}
                fetchPriority={isCurrent ? 'high' : 'auto'}
                decoding="async"
                draggable={false}
              />
              <div className={styles.scrim} aria-hidden="true" />
              <div className={styles.slideContent} aria-hidden={!isCurrent}>
                <p className={styles.eyebrow}>
                  <span />
                  {slide.eyebrow}
                </p>
                {isCurrent ? (
                  <h1 className="hero-heading">{slide.title}</h1>
                ) : (
                  <h2 className="hero-heading">{slide.title}</h2>
                )}
                <p className={styles.description}>{slide.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.topControls}>
        <span
          className={styles.slideCount}
          aria-live={isAutoPlaying ? 'off' : 'polite'}
          aria-atomic="true"
        >
          <strong>{String(activeIndex + 1).padStart(2, '0')}</strong>
          <span aria-hidden="true">/</span>
          {String(slides.length).padStart(2, '0')}
        </span>
        {autoPlay && (
          <button
            className={styles.playButton}
            type="button"
            aria-label={
              isPlaying && shouldAnimate
                ? 'Pause automatic slide changes'
                : 'Start automatic slide changes'
            }
            aria-pressed={isPlaying && shouldAnimate}
            onClick={() => {
              const shouldStart = !isPlaying;
              setIsPlaying(shouldStart);
              if (shouldStart) setHasFocus(false);
            }}
          >
            {isPlaying && shouldAnimate ? <Pause size={15} /> : <Play size={15} />}
            <span>{isPlaying && shouldAnimate ? 'Pause' : 'Play'}</span>
          </button>
        )}
      </div>

      <div className={styles.bottomControls}>
        <button
          className={styles.arrowButton}
          type="button"
          aria-label="Previous slide"
          onClick={() => move(-1)}
        >
          <ArrowLeft size={19} aria-hidden="true" />
        </button>
        <div className={styles.dots} role="group" aria-label="Choose a slide">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              className={`${styles.dot}${index === activeIndex ? ` ${styles.activeDot}` : ''}`}
              aria-label={`Show slide ${index + 1}: ${slide.title}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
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
