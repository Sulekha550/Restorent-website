import React from 'react';
import { motion } from 'framer-motion';
import { Award, Sparkles } from 'lucide-react';
import { CHEF_SPECIAL } from '../data/restaurantData';
import RestaurantVibeBackground from './RestaurantVibeBackground';
import AnimatedImage from './motion/AnimatedImage';
import MagneticButton from './motion/MagneticButton';
import SequentialText from './motion/SequentialText';

export default function ChefSpecialSection({ onOpenReservation }) {
  return (
    <section
      id="chef-special"
      className="relative overflow-hidden bg-[#FCE4DC] text-[#231812] py-12 md:py-16"
    >
      {/* Diagonal Terrazzo + Oversized Watermark */}
      <div className="absolute inset-0 bg-terrazzo-light animate-bg-drift pointer-events-none" />
      <div className="absolute top-20 left-20 w-80 h-80 rounded-full bg-[#C95B2B]/14 blur-3xl animate-float-orb pointer-events-none" />
      <div className="absolute bottom-16 right-16 w-80 h-80 rounded-full bg-[#E5A93B]/18 blur-3xl animate-float-orb-reverse pointer-events-none" />
      <RestaurantVibeBackground variant="warm" />

      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-10 right-8 font-display text-[80px] sm:text-[130px] md:text-[180px] tracking-[0.12em] text-[#C95B2B]/[0.06] whitespace-nowrap"
      >
        CHEF&apos;S TABLE
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto px-6 md:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: 3D Perspective Platter Reveal + Up-Down Float */}
          <div className="lg:col-span-6 relative">
            <div className="bg-white p-3.5 rounded-[32px] shadow-2xl border border-[#F3CFC3] animate-image-ud">
              <div className="relative rounded-[24px] overflow-hidden">
                <AnimatedImage
                  src={CHEF_SPECIAL.image}
                  alt={CHEF_SPECIAL.title}
                  aspectClass="aspect-[4/3]"
                  reveal="perspective-3d"
                  flip="none"
                />
                <span className="absolute top-4 left-4 bg-[#C95B2B] text-white px-4 py-1.5 rounded-full text-[10px] uppercase tracking-[0.24em] font-semibold flex items-center gap-2 shadow-md">
                  <Award className="w-3.5 h-3.5" />
                  {CHEF_SPECIAL.badge}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Line-by-Line Editorial Typography Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <span className="text-[11px] uppercase tracking-[0.32em] text-[#C95B2B] font-semibold">
              From The Executive Kitchen
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-[54px] font-semibold leading-[1.05]">
              {CHEF_SPECIAL.title}
            </h2>
            <SequentialText
              as="p"
              text={`${CHEF_SPECIAL.chefName} · ${CHEF_SPECIAL.chefRole}`}
              cursorClassName="bg-[#1F5F4A]"
              className="mt-2 font-display text-2xl text-[#1F5F4A]"
            />

            <SequentialText
              as="p"
              delay={0.22}
              text={CHEF_SPECIAL.description}
              cursorClassName="bg-[#C95B2B]"
              className="mt-5 text-base md:text-[17px] leading-[1.82] text-[#3D2E24]"
            />

            {/* 3 Staggered Provenance Highlights */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {CHEF_SPECIAL.highlights.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.12 * idx, duration: 0.6 }}
                  className="group bg-white rounded-2xl p-2.5 shadow-md border border-[#F3CFC3]"
                >
                  <AnimatedImage
                    src={item.img}
                    alt={item.label}
                    aspectClass="aspect-[4/3]"
                    containerClass="rounded-xl"
                    reveal="zoom-out"
                    delay={idx * 0.1}
                    flip="none"
                  />
                  <p className="mt-2.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#C95B2B]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[#5C4636] leading-snug">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-9">
              <MagneticButton
                onClick={onOpenReservation}
                className="inline-flex items-center gap-2.5 bg-[#C95B2B] hover:bg-[#B0491E] text-white px-8 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-semibold shadow-lg shadow-[#C95B2B]/25 transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Reserve Chef&apos;s Table</span>
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
