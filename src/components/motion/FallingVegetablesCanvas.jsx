import React, { useEffect, useRef } from 'react';

const VEGETABLES = [
  { name: 'tomato', color: '#E04832', accent: '#2E7D32', size: 50, type: 'tomato' },
  { name: 'chili', color: '#D32F2F', accent: '#388E3C', size: 46, type: 'chili' },
  { name: 'lemon', color: '#FBC02D', accent: '#FFF59D', size: 44, type: 'lemon' },
  { name: 'leaf', color: '#2E7D32', accent: '#66BB6A', size: 42, type: 'leaf' },
  { name: 'onion', color: '#8E24AA', accent: '#E1BEE7', size: 46, type: 'onion' },
  { name: 'pepper', color: '#43A047', accent: '#A5D6A7', size: 48, type: 'pepper' },
  { name: 'carrot', color: '#EF6C00', accent: '#2E7D32', size: 52, type: 'carrot' },
  { name: 'garlic', color: '#F5EFE6', accent: '#D7CCC8', size: 38, type: 'garlic' },
];

function VegGraphic({ type, color, accent, size }) {
  switch (type) {
    case 'tomato':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="22" r="13" fill={color} />
          <ellipse cx="16" cy="17" rx="4" ry="2.2" fill="#FF8A65" opacity="0.55" transform="rotate(-25 16 17)" />
          <path d="M20 9C18 6 14 7 15 10C17 9 19 10 20 12C21 10 23 9 25 10C26 7 22 6 20 9Z" fill={accent} />
        </svg>
      );
    case 'chili':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
          <path d="M28 10C26 22 18 30 9 32C15 26 19 18 22 9Z" fill={color} />
          <path d="M22 9C23 6 26 5 28 7" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'lemon':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="13" fill={color} />
          <circle cx="20" cy="20" r="10" fill={accent} />
          <path d="M20 10V30M10 20H30M13 13L27 27M27 13L13 27" stroke={color} strokeWidth="1.5" />
        </svg>
      );
    case 'leaf':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
          <path d="M10 30C10 16 18 10 30 10C30 22 24 30 10 30Z" fill={color} />
          <path d="M11 29L27 13" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'onion':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="12" stroke={color} strokeWidth="3.5" fill={accent} fillOpacity="0.35" />
          <circle cx="20" cy="20" r="7" stroke={color} strokeWidth="2" />
        </svg>
      );
    case 'pepper':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
          <rect x="11" y="12" width="18" height="20" rx="8" fill={color} />
          <path d="M20 12V7" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'carrot':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
          <path d="M14 12L28 18L11 32Z" fill={color} />
          <path d="M26 15L32 9M24 13L27 7" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
          <ellipse cx="20" cy="22" rx="10" ry="12" fill={color} stroke={accent} strokeWidth="1.5" />
          <path d="M20 10V33" stroke={accent} strokeWidth="1.2" />
        </svg>
      );
  }
}

/**
 * Lightweight falling vegetable animation with natural rotation, varied speeds,
 * and subtle bottom bounce.
 */
export default function FallingVegetablesCanvas({ count = 10 }) {
  const containerRef = useRef(null);
  const itemRefs = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const isMobile = window.innerWidth < 768;
    const activeCount = isMobile ? Math.min(5, count) : Math.min(count, VEGETABLES.length * 2);

    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;

    const particles = Array.from({ length: activeCount }).map((_, idx) => {
      const fromSide = idx % 3 === 0;
      return {
        x: fromSide
          ? (idx % 2 === 0 ? -40 : w + 20)
          : Math.random() * Math.max(200, w - 60),
        y: fromSide ? Math.random() * (h * 0.45) : -50 - Math.random() * (h * 0.5),
        vx: fromSide ? (idx % 2 === 0 ? 1.8 + Math.random() * 1.4 : -(1.8 + Math.random() * 1.4)) : (Math.random() - 0.5) * 1.2,
        vy: 1.4 + Math.random() * 1.8,
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 2.4,
        bounced: false,
      };
    });

    const step = () => {
      const cw = container.clientWidth || window.innerWidth;
      const ch = container.clientHeight || window.innerHeight;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.vy += 0.02;
        p.vy = Math.min(p.vy, 3.2);
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;

        if (p.x < 12 || p.x > cw - 40) p.vx *= -1;

        if (p.y > ch - 42) {
          if (!p.bounced) {
            p.y = ch - 42;
            p.vy = -Math.abs(p.vy) * 0.55;
            p.bounced = true;
          } else if (p.y > ch + 20) {
            p.y = -40 - Math.random() * 80;
            p.x = 20 + Math.random() * (cw - 60);
            p.vy = 0.9 + Math.random() * 1.3;
            p.bounced = false;
          }
        }

        const el = itemRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) rotate(${p.rot}deg)`;
        }
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [count]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none z-10 opacity-75"
    >
      {Array.from({ length: count }).map((_, idx) => {
        const veg = VEGETABLES[idx % VEGETABLES.length];
        return (
          <div
            key={`${veg.id}-${idx}`}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            className="absolute top-0 left-0 will-change-transform drop-shadow-md"
          >
            <VegGraphic {...veg} />
          </div>
        );
      })}
    </div>
  );
}
