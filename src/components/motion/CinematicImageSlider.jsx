import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const VARIANTS = {
  'slide-left': {
    initial: { x: '100%', opacity: 0.4, scale: 1.04 },
    animate: { x: 0, opacity: 1, scale: 1 },
    exit: { x: '-35%', opacity: 0, scale: 0.98 },
  },
  'slide-right': {
    initial: { x: '-100%', opacity: 0.4, scale: 1.04 },
    animate: { x: 0, opacity: 1, scale: 1 },
    exit: { x: '35%', opacity: 0, scale: 0.98 },
  },
  'zoom-fade': {
    initial: { opacity: 0, scale: 1.12 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
  },
  'clip-reveal': {
    initial: { clipPath: 'inset(0 100% 0 0)', opacity: 0.7, scale: 1.05 },
    animate: { clipPath: 'inset(0 0% 0 0)', opacity: 1, scale: 1 },
    exit: { clipPath: 'inset(0 0 0 100%)', opacity: 0.3 },
  },
};

export default function CinematicImageSlider({
  slides = [],
  effect = 'slide-left',
  intervalMs = 3800,
  heightClass = 'h-[420px] sm:h-[520px] lg:h-[580px]',
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Preload slide images to prevent flicker
  useEffect(() => {
    slides.forEach((s) => {
      if (s.image) {
        const img = new Image();
        img.src = s.image;
      }
    });
  }, [slides]);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [paused, slides.length, intervalMs]);

  if (!slides.length) return null;

  const current = slides[index];
  const anim = VARIANTS[effect] || VARIANTS['slide-left'];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`relative w-full ${heightClass} overflow-hidden bg-[#140D09] select-none`}
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={current.image + index}
          initial={anim.initial}
          animate={anim.animate}
          exit={anim.exit}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={current.image}
            alt={current.title}
            className="w-full h-full object-cover img-vibrant"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#140D09]/90 via-[#140D09]/30 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Minimal Overlaid Typography */}
      <div className="relative z-10 h-full max-w-[1380px] mx-auto px-6 md:px-14 flex flex-col justify-end pb-10 sm:pb-14">
        <motion.div
          key={current.title}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          {current.eyebrow && (
            <span className="inline-block text-[11px] uppercase tracking-[0.3em] text-[#E5A93B] font-bold">
              {current.eyebrow}
            </span>
          )}
          <h3 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-white leading-tight">
            {current.title}
          </h3>
          {current.subtitle && (
            <p className="mt-2 text-sm sm:text-base text-[#EEDCC8]/90 max-w-xl">
              {current.subtitle}
            </p>
          )}
        </motion.div>
      </div>

      {/* Controls */}
      {slides.length > 1 && (
        <div className="absolute bottom-6 right-6 md:right-14 z-20 flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 mr-2">
            {slides.map((s, i) => (
              <button
                key={s.title + i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === index ? 'w-7 bg-[#E5A93B]' : 'w-2 bg-white/40 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Previous Slide"
            onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
            className="w-10 h-10 rounded-full bg-black/45 hover:bg-[#C95B2B] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Next Slide"
            onClick={() => setIndex((i) => (i + 1) % slides.length)}
            className="w-10 h-10 rounded-full bg-black/45 hover:bg-[#C95B2B] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
}
