import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, UtensilsCrossed } from 'lucide-react';
import RestaurantVibeBackground from './RestaurantVibeBackground';
import AnimatedImage from './motion/AnimatedImage';
import MagneticButton from './motion/MagneticButton';
import FloatingFoodLayer from './motion/FloatingFoodLayer';
import UniqueBackgroundArt from './motion/UniqueBackgroundArt';

export default function HeroSection({ onOpenReservation }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const insetY = useTransform(scrollYProgress, [0, 1], [0, -45]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#FFF9F0] flex items-center pt-28 pb-20"
    >
      {/* Asymmetric Architectural Color Panels */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-full lg:w-[46%] h-full bg-[#FCE7D2]/75 -skew-x-6 origin-top-right pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-[12%] w-72 h-72 rounded-full bg-[#CBEAD8]/60 blur-3xl animate-float-orb pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-20 left-[18%] w-80 h-80 rounded-full bg-[#FFE2B8]/50 blur-3xl animate-float-orb-reverse pointer-events-none"
      />
      <RestaurantVibeBackground variant="warm" />
      <UniqueBackgroundArt mode="arches" />
      <FloatingFoodLayer />

      {/* Vertical Editorial Side Rail */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="hidden xl:flex absolute left-6 top-1/2 -translate-y-1/2 flex-col items-center gap-6 z-20"
      >
        <span className="w-[1px] h-14 bg-[#C95B2B]/50" />
        <span
          className="text-[10px] uppercase tracking-[0.38em] text-[#7A5E4B] font-semibold"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          Rangrezza 3.0 · Gorakhpur · Est. 2018
        </span>
        <span className="w-[1px] h-14 bg-[#C95B2B]/50" />
      </motion.div>

      {/* Main Asymmetric Editorial Grid */}
      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-6 md:px-14 xl:pl-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left: Staggered Editorial Typography */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 bg-white/90 border border-[#E7D4BC] px-4 py-1.5 rounded-full shadow-sm mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#C95B2B]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#1F5F4A] font-semibold">
              Redefining Dining in Gorakhpur · Est. 2018
            </span>
          </motion.div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[82px] font-semibold leading-[0.98] tracking-[-0.015em] text-[#231812]">
            <motion.span
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              Culinary <span className="font-semibold text-[#C95B2B]">Heritage</span>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              in Living Color
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base md:text-lg leading-[1.75] text-[#4A382C] font-normal"
          >
            Sculptural timber dining pods, copper-handi Awadhi biryanis, live charcoal
            tandoors, and sunlit terrace gatherings in the heart of Gorakhpur.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={onOpenReservation}
              className="inline-flex items-center gap-3 bg-[#C95B2B] hover:bg-[#B0491E] text-white px-8 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-semibold shadow-lg shadow-[#C95B2B]/25 transition-colors duration-300 cursor-pointer"
            >
              <span>Reserve Your Table</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>

            <Link
              to="/menu"
              className="inline-flex items-center gap-2.5 bg-white hover:bg-[#FFF5E8] text-[#231812] border border-[#D9C4B0] px-7 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-semibold shadow-sm transition-all duration-300"
            >
              <UtensilsCrossed className="w-4 h-4 text-[#1F5F4A]" />
              <span>Explore Menu</span>
            </Link>
          </motion.div>
        </div>

        {/* Right: Clip-Path Reveal + Parallax Dual-Photo Composition */}
        <div className="lg:col-span-6 relative pb-10 sm:pb-14">
          <motion.div
            style={{ y: photoY }}
            className="bg-white p-3 rounded-[32px] shadow-2xl border border-[#EEDCC8] animate-image-lr"
          >
            <AnimatedImage
              src="/images/bright-hero.jpg"
              alt="Rangrezza 3.0 sunlit timber dining pods"
              aspectClass="aspect-[16/10]"
              containerClass="rounded-[24px]"
              reveal="clip-up"
              priority
            />
          </motion.div>

          {/* Overlapping Feast Frame with Circular Reveal & Up-Down Float */}
          <motion.div
            style={{ y: insetY }}
            className="relative sm:absolute sm:-bottom-2 sm:-left-8 mt-4 sm:mt-0 w-full sm:w-[54%] bg-white p-2.5 rounded-3xl shadow-2xl border border-[#EEDCC8] animate-image-ud"
          >
            <AnimatedImage
              src="/images/bright-feast.jpg"
              alt="Rangrezza royal Indian feast spread"
              aspectClass="aspect-[4/3]"
              containerClass="rounded-2xl"
              reveal="circle"
              delay={0.25}
              priority
            />
          </motion.div>

          {/* Floating Heritage Seal */}
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.55, type: 'spring', stiffness: 220, damping: 16 }}
            className="hidden sm:flex absolute -top-5 right-6 w-24 h-24 rounded-full bg-[#1F5F4A] text-white flex-col items-center justify-center shadow-xl border-4 border-white"
          >
            <span className="text-[9px] uppercase tracking-[0.26em] text-[#FCE7D2]">Est.</span>
            <span className="font-display text-2xl font-bold leading-none mt-0.5">2018</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
