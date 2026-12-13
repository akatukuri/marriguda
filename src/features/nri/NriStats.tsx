import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from 'framer-motion';
import { nriStats } from './content';

export function NriStats() {
  const rootRef = useRef<HTMLDListElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const nodes = root.querySelectorAll<HTMLElement>('[data-count]');
    const tweens: gsap.core.Tween[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        nodes.forEach((node, index) => {
          const value = Number(node.dataset.count);
          const suffix = node.dataset.suffix ?? '';
          if (reduceMotion) {
            node.textContent = `${value.toLocaleString()}${suffix}`;
            return;
          }
          const counter = { value: 0 };
          tweens.push(
            gsap.to(counter, {
              value,
              duration: 1.35,
              delay: index * 0.1,
              ease: 'power2.out',
              onUpdate: () => {
                node.textContent = `${Math.round(counter.value).toLocaleString()}${suffix}`;
              },
            }),
          );
        });
        observer.disconnect();
      },
      { threshold: 0.25 },
    );

    observer.observe(root);
    return () => {
      observer.disconnect();
      tweens.forEach((tween) => tween.kill());
    };
  }, [reduceMotion]);

  return (
    <dl className="nri-stats" ref={rootRef}>
      {nriStats.map((stat) => (
        <div className="nri-stats__item" key={stat.label}>
          <dt>{stat.label}</dt>
          <dd>
            <span data-count={stat.value} data-suffix={stat.suffix}>
              0{stat.suffix}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
