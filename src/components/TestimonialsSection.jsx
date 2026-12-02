import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/restaurantData';

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = TESTIMONIALS[index];
  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section
      id="testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden bg-gradient-to-br from-[#F7EBF3] via-[#FDF5F9] to-[#F3E1EE] text-[#2A1922] py-20 md:py-28"
    >
      <div className="absolute inset-0 bg-concentric-arcs animate-bg-drift pointer-events-none" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-14 text-center">
        <span className="inline-block text-[11px] uppercase tracking-[0.32em] text-[#C95B2B] font-bold">
          Guest Chronicles
        </span>

        <div className="mt-3 flex items-center justify-center gap-1.5">
          {Array.from({ length: current.rating }).map((_, idx) => (
            <Star key={idx} className="w-4 h-4 fill-[#E5A93B] text-[#E5A93B]" />
          ))}
        </div>

        {/* Centered 3D Spotlight Quote */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.author}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-3xl mx-auto"
          >
            <blockquote className="font-display text-2xl sm:text-4xl md:text-[44px] leading-[1.25] text-[#2A1922]">
              “{current.quote}”
            </blockquote>
            <p className="mt-6 font-display text-2xl font-semibold text-[#1F5F4A]">
              {current.author}
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-[#6E4D5D] mt-1">
              {current.role} · {current.occasion}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Interactive 3D Thumbnail Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {TESTIMONIALS.map((item, idx) => (
            <motion.button
              key={item.author}
              type="button"
              onClick={() => setIndex(idx)}
              whileHover={{ y: -6, scale: 1.06 }}
              className={`relative w-full max-w-[320px] aspect-[4/3] sm:w-64 sm:h-48 sm:aspect-auto rounded-3xl overflow-hidden p-1.5 transition-all cursor-pointer ${
                idx === index
                  ? 'bg-[#C95B2B] shadow-2xl sm:scale-105'
                  : 'bg-white/90 opacity-75 hover:opacity-100 shadow-lg'
              }`}
            >
              <img
                src={item.image}
                alt={item.occasion}
                className="w-full h-full object-cover rounded-xl img-vibrant"
              />
            </motion.button>
          ))}
        </div>

        {/* Controls */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous Testimonial"
            className="w-11 h-11 rounded-full bg-white border border-[#E5C6D6] flex items-center justify-center text-[#2A1922] hover:bg-[#C95B2B] hover:text-white transition-colors cursor-pointer shadow-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next Testimonial"
            className="w-11 h-11 rounded-full bg-white border border-[#E5C6D6] flex items-center justify-center text-[#2A1922] hover:bg-[#C95B2B] hover:text-white transition-colors cursor-pointer shadow-sm"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
