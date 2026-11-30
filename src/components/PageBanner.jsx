import React from 'react';
import { motion } from 'framer-motion';
import RestaurantVibeBackground from './RestaurantVibeBackground';
import AnimatedImage from './motion/AnimatedImage';

export default function PageBanner({
  eyebrow,
  title,
  highlight,
  subtitle,
  image,
  secondaryImage = '/images/rangrezza-lounge-2.jpg',
  bgClass = 'bg-[#FFF2E2]',
  patternClass = 'bg-jaipur-lattice',
}) {
  return (
    <section className={`relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28 ${bgClass}`}>
      <div className={`absolute inset-0 pointer-events-none animate-bg-drift ${patternClass}`} />
      <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-white/50 blur-3xl animate-float-orb pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-[#FDE2C8]/55 blur-3xl animate-float-orb-reverse pointer-events-none" />
      <RestaurantVibeBackground variant="warm" />

      {/* Oversized Subtle Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-24 left-1/2 -translate-x-1/2 font-display text-[90px] sm:text-[140px] md:text-[190px] tracking-[0.16em] text-[#C95B2B]/[0.05] whitespace-nowrap"
      >
        RANGREZZA 3.0
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto px-6 md:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Editorial Typography */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <span className="inline-flex items-center gap-2 bg-white/95 border border-[#E5D3BF] px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.28em] text-[#C95B2B] font-semibold shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#1F5F4A]" />
            {eyebrow}
          </span>

          <h1 className="mt-5 font-display text-5xl sm:text-6xl md:text-7xl font-semibold leading-[1.0] text-[#231812]">
            {title} <br />
            <span className="font-semibold text-[#1F5F4A]">{highlight}</span>
          </h1>

          {subtitle && (
            <p className="mt-5 text-base md:text-lg leading-[1.75] text-[#4A382C] max-w-md">
              {subtitle}
            </p>
          )}

          <div className="mt-7 flex items-center gap-4">
            <span className="h-[2px] w-14 bg-[#C95B2B]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#7A5E4B] font-semibold">
              2nd Floor, Arbit 30 · Gorakhpur
            </span>
          </div>
        </motion.div>

        {/* Right: Unique Overlapping Dual-Photo Kinetic Composition */}
        <div className="lg:col-span-7 relative pb-10 sm:pb-12">
          <div className="w-full sm:w-[86%] ml-auto bg-white p-3 rounded-[30px] shadow-2xl border border-white/90 animate-image-lr">
            <AnimatedImage
              src={image}
              alt={`${title} ${highlight}`}
              aspectClass="aspect-[4/3]"
              containerClass="rounded-[22px]"
              reveal="curtain"
              priority
            />
          </div>

          <div className="relative sm:absolute sm:bottom-0 sm:left-0 mt-4 sm:mt-0 w-full sm:w-[48%] bg-white p-2.5 rounded-3xl shadow-2xl border border-white/90 animate-image-ud">
            <AnimatedImage
              src={secondaryImage}
              alt={`${highlight} detail`}
              aspectClass="aspect-[4/3]"
              containerClass="rounded-2xl"
              reveal="circle"
              delay={0.2}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
