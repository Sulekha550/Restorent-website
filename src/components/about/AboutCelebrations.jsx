import React from 'react';
import { motion } from 'framer-motion';

export default function AboutCelebrations() {
  return (
    <section className="relative py-28 md:py-36 bg-[#FAF5EC] text-[#1B120E] overflow-hidden">
      <div className="absolute inset-0 bg-spice-diamonds opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs uppercase tracking-[0.3em] text-[#C95B2B] font-semibold">
              Section 05 · Designed for Celebrations
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl mt-3 leading-[1.05]">
              Private Pods &{' '}
              <span className="italic text-[#C95B2B] font-normal">Grand Banquets</span>
            </h2>
          </motion.div>

          {/* Rotating Circular Design Element */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="hidden sm:flex w-28 h-28 rounded-full border border-dashed border-[#C95B2B]/50 items-center justify-center shrink-0"
          >
            <div className="w-20 h-20 rounded-full border border-[#163A2E]/30 flex items-center justify-center text-center">
              <span className="text-[9px] uppercase tracking-[0.22em] text-[#163A2E] font-semibold leading-tight px-2">
                400+ Guests
              </span>
            </div>
          </motion.div>
        </div>

        {/* Immersive 3-Part Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative rounded-3xl overflow-hidden shadow-2xl group min-h-[380px]"
          >
            <img
              src="/images/rangrezza-pods-real.jpg"
              alt="Luxury Private Dining Pods"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1B120E]/85 via-transparent to-transparent" />
            <div className="absolute bottom-7 left-7 right-7 text-[#FAF5EC]">
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#E5A93B]">
                Intimate Luxury
              </span>
              <h3 className="font-display text-3xl mt-1">Sculpted Dining Pods</h3>
            </div>
          </motion.div>

          <div className="lg:col-span-6 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, x: 45 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.12 }}
              className="relative rounded-3xl overflow-hidden shadow-xl group aspect-[16/9]"
            >
              <img
                src="/images/rangrezza-banquet-real.jpg"
                alt="Grand Banquet Hall"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B120E]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 text-[#FAF5EC]">
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#E5A93B]">
                  Bespoke Gatherings
                </span>
                <h3 className="font-display text-2xl sm:text-3xl mt-1">The Royal Banquet</h3>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 45 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.24 }}
              className="relative rounded-3xl overflow-hidden shadow-xl group aspect-[16/9]"
            >
              <img
                src="/images/ambience-rooftop.jpg"
                alt="Ruhani Rooftop Dining"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B120E]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 text-[#FAF5EC]">
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#E5A93B]">
                  Under the Stars
                </span>
                <h3 className="font-display text-2xl sm:text-3xl mt-1">Ruhani Rooftop</h3>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
