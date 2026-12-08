import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable GSAP ScrollTrigger container that animates child `.overlap-card`
 * elements through a 3D converge -> overlap -> spread sequence bound to scroll.
 */
export default function OverlapSpreadGroup({
  children,
  variant = 'food-converge',
  className = '',
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.overlap-card', el);
      if (!cards.length) return;

      const isMobile = window.innerWidth < 768;
      const spreadFactor = isMobile ? 0.35 : 1;

      const presets = {
        'food-converge': (idx, total) => {
          const mid = (total - 1) / 2;
          const offset = idx - mid;
          return {
            fromX: offset * -130 * spreadFactor,
            fromY: (idx % 2 === 0 ? -70 : 70) * spreadFactor,
            fromRot: offset * -10,
            fromRotY: offset * 14,
            fromScale: idx === Math.floor(mid) ? 1.08 : 0.86,
          };
        },
        'spaces-orbit': (idx, total) => {
          const mid = (total - 1) / 2;
          const offset = idx - mid;
          return {
            fromX: (idx % 2 === 0 ? -160 : 160) * spreadFactor,
            fromY: offset * 45 * spreadFactor,
            fromRot: (idx % 2 === 0 ? -8 : 8),
            fromRotY: offset * -16,
            fromScale: idx === 0 ? 1.06 : 0.84,
          };
        },
        'editorial-fan': (idx, total) => {
          const mid = (total - 1) / 2;
          const offset = idx - mid;
          return {
            fromX: offset * -95 * spreadFactor,
            fromY: Math.abs(offset) * 38 * spreadFactor,
            fromRot: offset * 11,
            fromRotY: offset * 10,
            fromScale: 0.9,
          };
        },
      };

      const getPreset = presets[variant] || presets['food-converge'];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          end: 'center 42%',
          scrub: 1.1,
        },
      });

      cards.forEach((card, idx) => {
        const p = getPreset(idx, cards.length);
        tl.fromTo(
          card,
          {
            x: p.fromX,
            y: p.fromY,
            rotation: p.fromRot,
            rotationY: p.fromRotY,
            scale: p.fromScale,
            opacity: 0.65,
            transformPerspective: 1000,
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            rotationY: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            duration: 1,
          },
          idx * 0.06
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [variant]);

  return (
    <div
      ref={containerRef}
      style={{ perspective: '1200px' }}
      className={className}
    >
      {children}
    </div>
  );
}
