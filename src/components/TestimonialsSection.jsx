import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/restaurantData';
import RestaurantVibeBackground from './RestaurantVibeBackground';

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  const current = TESTIMONIALS[index];
  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#F7EBF3] text-[#2A1922] py-20 md:py-32"
    >
      {/* Concentric Champagne Ripples + Floating Lilac & Gold Orbs */}
      <div className="absolute inset-0 bg-concentric-arcs animate-bg-drift pointer-events-none" />
      <div className="absolute top-12 right-20 w-80 h-80 rounded-full bg-[#B84A7A]/12 blur-3xl animate-float-orb pointer-events-none" />
      <div className="absolute bottom-12 left-16 w-80 h-80 rounded-full bg-[#E5A93B]/15 blur-3xl animate-float-orb-reverse pointer-events-none" />
      <RestaurantVibeBackground variant="warm" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left: Sliding Experience Frame */}
        <div className="lg:col-span-5">
          <div className="bg-white p-3 rounded-3xl shadow-xl border border-[#F0D5E3] animate-image-ud-slow">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#F4E3EC]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt={current.occasion}
                  initial={{ opacity: 0, x: 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -32 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover img-vibrant"
                />
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right: Animated Oversized Quote */}
        <div className="lg:col-span-7">
          <span className="text-[11px] uppercase tracking-[0.32em] text-[#C95B2B] font-semibold">
            Guest Chronicles
          </span>

          <div className="mt-4 flex items-center gap-1.5">
            {Array.from({ length: current.rating }).map((_, idx) => (
              <Star key={idx} className="w-4 h-4 fill-[#E5A93B] text-[#E5A93B]" />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.author}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote className="mt-5 font-display text-3xl sm:text-4xl md:text-[42px] leading-[1.24] text-[#2A1922]">
                “{current.quote}”
              </blockquote>

              <div className="mt-8 pt-6 border-t border-[#E6CBD9]">
                <p className="font-display text-2xl font-semibold text-[#1F5F4A]">
                  {current.author}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-[#6E4D5D] mt-1">
                  {current.role} · {current.occasion}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center gap-3">
            <button
              onClick={prev}
              aria-label="Previous Testimonial"
              className="w-11 h-11 rounded-full bg-white border border-[#E5C6D6] flex items-center justify-center text-[#2A1922] hover:bg-[#C95B2B] hover:text-white hover:border-[#C95B2B] transition-colors cursor-pointer shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              aria-label="Next Testimonial"
              className="w-11 h-11 rounded-full bg-white border border-[#E5C6D6] flex items-center justify-center text-[#2A1922] hover:bg-[#C95B2B] hover:text-white hover:border-[#C95B2B] transition-colors cursor-pointer shadow-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
