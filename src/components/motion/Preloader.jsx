import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LETTERS = 'RANGREZZA'.split('');

const FALLING_DISHES = [
  { src: '/images/dish-biryani.jpg', left: '8%', delay: 0, dur: 1.25, rot: 25 },
  { src: '/images/dish-tandoor.jpg', left: '22%', delay: 0.12, dur: 1.15, rot: -30 },
  { src: '/images/dish-butter-chicken.jpg', left: '38%', delay: 0.05, dur: 1.35, rot: 20 },
  { src: '/images/dish-jalebi.jpg', left: '58%', delay: 0.18, dur: 1.2, rot: -25 },
  { src: '/images/rangrezza-pizza-real.jpg', left: '74%', delay: 0.08, dur: 1.3, rot: 35 },
  { src: '/images/gal-mocktails.jpg', left: '88%', delay: 0.15, dur: 1.1, rot: -20 },
];

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      onComplete?.();
      return;
    }

    const start = performance.now();
    const duration = 1250;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] bg-gradient-to-br from-[#F4A62A] via-[#E88B28] to-[#D46224] text-white flex flex-col items-center justify-center px-6 overflow-hidden"
        >
          {/* Subtle Spice Pattern & Radial Glow */}
          <div className="absolute inset-0 bg-spice-diamonds opacity-25 pointer-events-none" />
          <div
            aria-hidden="true"
            className="absolute w-[520px] h-[520px] rounded-full bg-[#FFE28A]/30 blur-3xl pointer-events-none"
          />

          {/* Falling Dish Images (Up to Down) */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
            {FALLING_DISHES.map((dish, idx) => (
              <motion.div
                key={dish.src + idx}
                initial={{ y: '-18vh', rotate: 0, opacity: 0, scale: 0.85 }}
                animate={{ y: '110vh', rotate: dish.rot, opacity: [0, 1, 1, 0.4], scale: 1 }}
                transition={{ duration: dish.dur, delay: dish.delay, ease: 'easeIn' }}
                style={{ left: dish.left }}
                className="absolute top-0 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl p-1 bg-white/90 shadow-xl border border-white"
              >
                <img
                  src={dish.src}
                  alt=""
                  className="w-full h-full object-cover rounded-xl img-vibrant"
                />
              </motion.div>
            ))}
          </div>

          {/* Center Burst Logo Composition */}
          <div className="relative flex flex-col items-center">
            {/* Radiating Burst Rays */}
            <motion.svg
              initial={{ scale: 0.4, opacity: 0, rotate: -20 }}
              animate={{ scale: 1.05, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="w-64 h-64 sm:w-80 sm:h-80 absolute -top-24 text-[#FFF4DC]/35 pointer-events-none"
              viewBox="0 0 200 200"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <line x1="100" y1="8" x2="100" y2="28" />
              <line x1="100" y1="172" x2="100" y2="192" />
              <line x1="8" y1="100" x2="28" y2="100" />
              <line x1="172" y1="100" x2="192" y2="100" />
              <line x1="34" y1="34" x2="48" y2="48" />
              <line x1="152" y1="152" x2="166" y2="166" />
              <line x1="166" y1="34" x2="152" y2="48" />
              <line x1="48" y1="152" x2="34" y2="166" />
            </motion.svg>

            {/* Popping Brand Crest + Wordmark */}
            <motion.div
              initial={{ scale: 0.55, opacity: 0 }}
              animate={{ scale: [0.55, 1.08, 1], opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex flex-col items-center"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-24 h-24 rounded-full bg-white p-1.5 shadow-2xl overflow-hidden border-2 border-white/60">
                  <img
                    src="/images/r.jpg"
                    alt="Rangrezza Restaurant Logo"
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
                <span className="bg-[#1F5F4A] text-white px-4 py-1.5 rounded-full text-xs uppercase tracking-[0.26em] font-bold shadow-lg border border-white/30">
                  3.0
                </span>
              </div>

              <div className="flex items-center gap-1 sm:gap-2">
                {LETTERS.map((char, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ y: 34, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.12 + idx * 0.035,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-[0.12em] text-white drop-shadow-[0_6px_24px_rgba(35,24,18,0.28)]"
                  >
                    {char}
                  </motion.span>
                ))}
              </div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.48, duration: 0.45 }}
                className="mt-3 text-xs sm:text-sm uppercase tracking-[0.34em] text-[#FFF8EE] font-semibold"
              >
                Redefining Dining in Gorakhpur
              </motion.p>
            </motion.div>
          </div>

          {/* Sleek Bottom Loading Bar */}
          <div className="relative z-10 mt-12 w-56 sm:w-64">
            <div className="h-[3px] w-full bg-white/25 overflow-hidden rounded-full">
              <div
                className="h-full bg-white rounded-full transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-white/90 font-semibold">
              <span>Opening Rangrezza 3.0</span>
              <span>{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
