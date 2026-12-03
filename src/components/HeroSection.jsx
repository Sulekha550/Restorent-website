import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, UtensilsCrossed } from 'lucide-react';
import RestaurantVibeBackground from './RestaurantVibeBackground';
import AnimatedImage from './motion/AnimatedImage';
import MagneticButton from './motion/MagneticButton';
import FoodPhysicsCanvas from './motion/FoodPhysicsCanvas';
import UniqueBackgroundArt from './motion/UniqueBackgroundArt';
import { BRAND_INFO } from '../data/restaurantData';

export default function HeroSection({ onOpenReservation }) {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const visualRef = useRef(null);
  const [burstSignal, setBurstSignal] = useState(0);
  const [clickPoint, setClickPoint] = useState(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 65]);
  const insetY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const handleStageClick = (e) => {
    if (e.target.closest('button, a')) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    setClickPoint({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setBurstSignal((s) => s + 1);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { opacity: 0, y: 34, skewY: 2.5 },
        {
          opacity: 1,
          y: 0,
          skewY: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power4.out',
        }
      );

      gsap.set(visualRef.current, { transformPerspective: 1400 });
      gsap.fromTo(
        visualRef.current,
        { opacity: 0, rotateY: 360, scale: 0.84, y: 18 },
        {
          opacity: 1,
          rotateY: 0,
          scale: 1,
          y: 0,
          duration: 1.2,
          delay: 0.65,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      onClick={handleStageClick}
      className="relative min-h-screen w-full overflow-hidden bg-[#FFF9F0] flex items-center pt-28 pb-20"
    >
      {/* Asymmetric Architectural Color Panels */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-full lg:w-[46%] h-full bg-[#FCE7D2]/75 -skew-x-6 origin-top-right pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-[12%] w-72 h-72 rounded-full bg-[#CBEAD8]/55 blur-3xl animate-float-orb pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-20 left-[18%] w-80 h-80 rounded-full bg-[#FFE2B8]/50 blur-3xl animate-float-orb-reverse pointer-events-none"
      />
      <RestaurantVibeBackground variant="warm" />
      <UniqueBackgroundArt mode="arches" />

      {/* Magical Shining Light Sweep (Left to Right) */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '-100%', opacity: 0 }}
        animate={{ x: '200%', opacity: [0, 0.45, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FFE8B3]/45 to-transparent -skew-x-12 z-10"
      />

      {/* Magical Floating & Shining Triangles (Up-Down & Left-Right) */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [-14, 14, -14], x: [-8, 10, -8], rotate: [0, 18, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none hidden sm:block absolute top-28 left-[44%] w-10 h-10 bg-gradient-to-br from-[#E5A93B]/70 to-[#C95B2B]/40 shadow-[0_0_24px_rgba(229,169,59,0.45)] z-10"
        style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [16, -16, 16], x: [10, -10, 10], rotate: [180, 198, 180] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none hidden sm:block absolute bottom-24 left-[36%] w-8 h-8 bg-gradient-to-br from-[#1F5F4A]/50 to-[#E5A93B]/60 shadow-[0_0_20px_rgba(229,169,59,0.4)] z-10"
        style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [-10, 12, -10], rotate: [12, -12, 12], scale: [1, 1.15, 1] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none hidden md:block absolute top-40 right-[8%] w-7 h-7 bg-gradient-to-br from-[#FFE28A]/80 to-[#C95B2B]/55 shadow-[0_0_22px_rgba(229,169,59,0.55)] z-10"
        style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
      />

      <FoodPhysicsCanvas
        mode="unified"
        cardStyle="glass"
        burstSignal={burstSignal}
        clickPoint={clickPoint}
      />

      {/* Vertical Editorial Side Rail */}
      <div className="hidden xl:flex absolute left-6 top-1/2 -translate-y-1/2 flex-col items-center gap-6 z-20 pointer-events-none">
        <span className="w-[1px] h-14 bg-[#C95B2B]/50" />
        <span
          className="text-[10px] uppercase tracking-[0.38em] text-[#7A5E4B] font-semibold"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          {BRAND_INFO.name} {BRAND_INFO.edition} · {BRAND_INFO.city} · Est. {BRAND_INFO.established}
        </span>
        <span className="w-[1px] h-14 bg-[#C95B2B]/50" />
      </div>

      {/* Main Asymmetric Editorial Grid */}
      <div className="relative z-20 w-full max-w-[1380px] mx-auto px-6 md:px-14 xl:pl-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        {/* Left: GSAP Staggered Typography */}
        <div ref={contentRef} className="lg:col-span-6">
          <div className="hero-stagger inline-flex items-center gap-2.5 bg-white/92 backdrop-blur-sm border border-[#E7D4BC] px-4 py-1.5 rounded-full shadow-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-[#C95B2B] animate-pulse" />
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#1F5F4A] font-semibold">
              {BRAND_INFO.tagline} · Est. {BRAND_INFO.established}
            </span>
          </div>

          <h1 className="hero-stagger font-display text-5xl sm:text-6xl md:text-7xl lg:text-[80px] font-semibold leading-[0.98] tracking-[-0.015em] text-[#231812]">
            <span className="block">
              Culinary <span className="font-semibold text-[#C95B2B]">Heritage</span>
            </span>
            <span className="block">in Living Color</span>
          </h1>

          <p className="hero-stagger mt-6 max-w-xl text-base md:text-lg leading-[1.75] text-[#4A382C] font-normal bg-[#FFF9F0]/60 backdrop-blur-[2px] rounded-xl">
            Sculptural timber dining pods, copper-handi Awadhi biryanis, live charcoal
            tandoors, and sunlit terrace gatherings in the heart of Gorakhpur.
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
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
          </div>
        </div>

        {/* Right: Parallax Dual-Photo Composition + Rotating Culinary Seal */}
        <div ref={visualRef} className="lg:col-span-6 relative pb-6 sm:pb-16 sm:pl-6 flex flex-col gap-10 sm:block">
          {/* Rotating Editorial Seal */}
          <div
            aria-hidden="true"
            className="hidden sm:flex absolute -top-6 -right-4 z-30 w-24 h-24 rounded-full bg-[#FFF9F0]/95 border border-[#C95B2B]/40 shadow-lg items-center justify-center animate-spin-gentle pointer-events-none"
          >
            <svg viewBox="0 0 100 100" className="w-20 h-20 text-[#C95B2B]">
              <defs>
                <path
                  id="heroSealPath"
                  d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                />
              </defs>
              <text className="text-[9.5px] uppercase tracking-[0.22em] font-bold fill-current">
                <textPath href="#heroSealPath">
                  RANGREZZA 3.0 • EST 2018 • GORAKHPUR •
                </textPath>
              </text>
            </svg>
            <span className="absolute w-2.5 h-2.5 rounded-full bg-[#1F5F4A]" />
          </div>

          <motion.div
            style={{ y: photoY }}
            animate={{ rotate: [0, 10, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.015 }}
            className="bg-white p-3 rounded-[32px] shadow-2xl border border-[#EEDCC8]"
          >
            <AnimatedImage
              src="/images/rangrezza-pods-2.jpg"
              alt="Rangrezza 3.0 luxury dining pods"
              aspectClass="aspect-[16/10]"
              containerClass="rounded-[24px]"
              reveal="clip-up"
              priority
            />
          </motion.div>

          {/* Overlapping Dish Inset */}
          <motion.div
            style={{ y: insetY }}
            className="relative z-10 mt-6 sm:mt-0 sm:absolute sm:-bottom-4 sm:-left-4 w-full sm:w-[54%] bg-white p-2.5 rounded-3xl shadow-2xl border border-[#EEDCC8] animate-image-ud"
          >
            <AnimatedImage
              src="/images/rangrezza-platter-real.jpg"
              alt="Rangrezza Signature Royal Platter"
              aspectClass="aspect-[4/3]"
              containerClass="rounded-2xl"
              reveal="circle"
              delay={0.15}
            />
            <div className="px-3 pt-2.5 pb-1 flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#1F5F4A] font-bold">
                Royal Signature Platter
              </span>
              <span className="text-[11px] font-semibold text-[#C95B2B]">
                Rangrezza 3.0
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
