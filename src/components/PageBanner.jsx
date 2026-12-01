import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';

export default function PageBanner({
  eyebrow,
  title,
  highlight,
  subtitle,
  image,
}) {
  const bannerRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.banner-stagger', {
        y: 36,
        skewY: 2.5,
        duration: 0.85,
        delay: 0.65,
        stagger: 0.1,
        ease: 'power4.out',
        clearProps: 'transform',
      });
    }, bannerRef);

    return () => ctx.revert();
  }, [title]);

  return (
    <section
      ref={bannerRef}
      className="relative overflow-hidden min-h-[62vh] flex items-center justify-center pt-32 pb-20 md:pt-40 md:pb-24 bg-[#140D09] text-white"
    >
      {/* Full-Bleed Cinematic Background Image with Slow Zoom */}
      <motion.img
        src={image}
        alt={`${title} ${highlight}`}
        initial={{ scale: 1.12, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 w-full h-full object-cover img-vibrant"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#140D09]/75 via-[#140D09]/50 to-[#140D09]/85" />

      {/* Animated Background Designs: Drifting Aurora Orbs & Rotating Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#C95B2B]/25 blur-3xl animate-float-orb"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#E5A93B]/20 blur-3xl animate-float-orb-reverse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border border-[#E5A93B]/15 animate-spin-gentle"
      />

      {/* Centered Editorial Typography */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <span className="banner-stagger inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-semibold">
          <span className="w-2 h-2 rounded-full bg-[#E5A93B]" />
          {eyebrow}
        </span>

        <h1 className="banner-stagger mt-6 font-display text-5xl sm:text-6xl md:text-7xl font-semibold leading-[1.02] text-white">
          {title} <span className="italic font-normal text-[#E5A93B]">{highlight}</span>
        </h1>

        {subtitle && (
          <p className="banner-stagger mt-5 text-base md:text-lg leading-relaxed text-[#EEDCC8]/90 max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
