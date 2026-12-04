import React from 'react';
import { motion } from 'framer-motion';

export default function AboutPhilosophy() {
  return (
    <section className="relative py-12 md:py-16 bg-[#122E24] text-[#FAF5EC] overflow-hidden">
      {/* Animated Decorative Botanical / Mandala Ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="absolute -right-32 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border border-[#E5A93B]/15 pointer-events-none"
      />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        className="absolute -right-20 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-dashed border-[#C95B2B]/25 pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Founder Portrait with Mask Reveal */}
        <motion.div
          initial={{ clipPath: 'circle(15% at 50% 50%)', opacity: 0 }}
          whileInView={{ clipPath: 'circle(75% at 50% 50%)', opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="max-w-sm mx-auto flex flex-col items-center">
            <div className="relative w-full aspect-square rounded-full p-2.5 bg-gradient-to-br from-[#E5A93B]/60 via-[#FAF5EC]/20 to-[#E5A93B]/35 shadow-2xl">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#122E24]">
                <img
                  src="/images/E.png"
                  alt="Supriya Dwivedi · Founder of Rangrezza"
                  className="w-full h-full object-cover origin-[50%_47.4%] scale-[1.16] img-vibrant"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="mt-[-18px] relative z-10 w-full max-w-xs bg-[#122E24] border border-[#E5A93B]/35 rounded-2xl px-5 py-3.5 text-center shadow-xl">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#E5A93B] font-semibold block">
                Founder &amp; Restaurateur · @supriya_rangrezza
              </span>
              <p className="font-display text-2xl text-[#FAF5EC] mt-0.5">Supriya Dwivedi</p>
            </div>
          </div>
        </motion.div>

        {/* Minimalist Editorial Quote */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="lg:col-span-7"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-[#E5A93B] font-semibold">
            Section 06 · Our Philosophy
          </span>
          <blockquote className="font-display text-3xl sm:text-4xl md:text-5xl leading-[1.18] mt-6 text-[#FAF5EC]">
            “Luxury is not excess—it is the quiet{' '}
            <span className="italic text-[#E5A93B] font-normal">reverence</span> we give to every
            spice, every guest, and every shared table.”
          </blockquote>
          <div className="mt-10 flex items-center gap-4">
            <span className="w-12 h-[1px] bg-[#E5A93B]" />
            <span className="text-xs uppercase tracking-[0.28em] text-[#FAF5EC]/70">
              Rooted in Heritage · Crafted for Today
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
