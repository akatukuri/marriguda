import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from 'framer-motion';

const stats = [
  { value: 4, suffix: '', label: 'Seasons to discover' },
  { value: 1, suffix: '', label: 'Village to call yours' },
  { value: 100, suffix: '%', label: 'Room to slow down' },
];

export function Stats() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const values = root.querySelectorAll<HTMLElement>('[data-count]');
    const animate = () => {
      values.forEach((node, index) => {
        const value = Number(node.dataset.count);
        if (reduceMotion) {
          node.textContent = `${value}${node.dataset.suffix ?? ''}`;
          return;
        }
        const counter = { value: 0 };
        gsap.to(counter, {
          value,
          duration: 1.2,
          delay: index * 0.12,
          ease: 'power2.out',
          onUpdate: () => {
            node.textContent = `${Math.round(counter.value)}${node.dataset.suffix ?? ''}`;
          },
        });
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, [reduceMotion]);

  return (
    <div className="stats" ref={rootRef} aria-label="A little of what makes Marriguda special">
      {stats.map((stat) => (
        <div className="stats__item" key={stat.label}>
          <p className="stats__value">
            <span data-count={stat.value} data-suffix={stat.suffix}>
              0
            </span>
          </p>
          <p>{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
