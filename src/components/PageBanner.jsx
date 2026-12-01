import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import FoodPhysicsCanvas from './motion/FoodPhysicsCanvas';

export default function PageBanner({
  eyebrow,
  title,
  highlight,
  subtitle,
  image,
  secondaryImage,
}) {
  const bannerRef = useRef(null);
  const { pathname } = useLocation();
  const [burstSignal, setBurstSignal] = useState(0);
  const [clickPoint, setClickPoint] = useState(null);

  const theme = (() => {
    if (pathname.includes('menu') || pathname.includes('restaurant')) return 'culinary';
    if (pathname.includes('pods') || pathname.includes('rangrezza-3')) return 'pods';
    if (pathname.includes('banquet')) return 'banquet';
    if (pathname.includes('neurons')) return 'neurons';
    if (pathname.includes('janta')) return 'janta';
    if (pathname.includes('rooftop')) return 'rooftop';
    if (pathname.includes('gallery')) return 'gallery';
    return 'contact';
  })();

  const handleStageClick = (e) => {
    if (e.target.closest('button, a')) return;
    const rect = bannerRef.current?.getBoundingClientRect();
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
      onClick={handleStageClick}
      className="relative overflow-hidden h-screen min-h-[680px] flex items-center justify-center pt-24 pb-16 bg-[#140D09] text-white"
    >
      {/* Full-Bleed Cinematic Background Image with Up-Down & Slow Zoom Motion */}
      <motion.img
        src={image}
        alt={`${title} ${highlight}`}
        initial={{ scale: 1.14, opacity: 0.6, y: -18 }}
        animate={{ scale: [1.04, 1.1, 1.04], y: [-14, 14, -14], opacity: 1 }}
        transition={{
          opacity: { duration: 1.2 },
          scale: { duration: 18, repeat: Infinity, ease: 'easeInOut' },
          y: { duration: 14, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute inset-0 w-full h-full object-cover img-vibrant"
      />
      {/* Left-to-Right Drifting Atmospheric Overlay */}
      <motion.div
        aria-hidden="true"
        animate={{ x: ['-15%', '15%', '-15%'] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(229,169,59,0.16),transparent_65%)]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#140D09]/75 via-[#140D09]/50 to-[#140D09]/85" />

      {/* Interactive Food Physics Canvas */}
      <FoodPhysicsCanvas burstSignal={burstSignal} clickPoint={clickPoint} />

      {/* Gliding Golden Silk Ribbons */}
      <motion.div
        aria-hidden="true"
        animate={{ x: ['-30%', '130%'] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-16 left-0 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#E5A93B]/60 to-transparent z-10"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: ['130%', '-30%'] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-16 left-0 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#C95B2B]/55 to-transparent z-10"
      />

      {/* Luxury Architectural Corner Brackets */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none hidden sm:block absolute inset-8 md:inset-12 z-10"
      >
        <span className="absolute top-0 left-0 w-8 h-8 border-t border-l border-[#E5A93B]/45" />
        <span className="absolute top-0 right-0 w-8 h-8 border-t border-r border-[#E5A93B]/45" />
        <span className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-[#E5A93B]/45" />
        <span className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-[#E5A93B]/45" />
      </motion.div>

      {/* Rising Saffron Ember Particles */}
      {[
        { left: '18%', delay: 0, dur: 5.5 },
        { left: '38%', delay: 1.4, dur: 6.2 },
        { left: '64%', delay: 0.8, dur: 5.8 },
        { left: '82%', delay: 2.1, dur: 6.5 },
      ].map((p, idx) => (
        <motion.span
          key={idx}
          aria-hidden="true"
          style={{ left: p.left }}
          animate={{ y: [40, -140], opacity: [0, 0.75, 0] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeOut' }}
          className="pointer-events-none absolute bottom-10 w-1.5 h-1.5 rounded-full bg-[#E5A93B] shadow-[0_0_10px_#E5A93B] z-10"
        />
      ))}

      {/* Optional Floating Secondary Showcase Medallion */}
      {secondaryImage && (
        <motion.div
          initial={{ opacity: 0, scale: 0.75, rotateY: 180 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:flex absolute bottom-12 left-12 w-28 h-28 rounded-full border border-[#E5A93B]/40 bg-[#140D09]/50 backdrop-blur-md items-center justify-center shadow-2xl z-10 pointer-events-none"
        >
          <img
            src={secondaryImage}
            alt={title}
            className="w-24 h-24 rounded-full object-cover"
          />
        </motion.div>
      )}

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

      {/* Page-Specific Ambient Animation Layer */}
      {theme === 'culinary' && (
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.25, 0.55, 0.25], scale: [1, 1.08, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[620px] h-[320px] rounded-full bg-[radial-gradient(circle,rgba(201,91,43,0.45),transparent_70%)] blur-2xl z-10"
        />
      )}
      {theme === 'pods' && (
        <motion.div
          aria-hidden="true"
          animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.2, 0.45, 0.2] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full border border-[#E5A93B]/30 z-10"
        />
      )}
      {theme === 'banquet' && (
        <motion.div
          aria-hidden="true"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] rounded-full border border-dashed border-[#E5A93B]/25 z-10"
        />
      )}
      {theme === 'neurons' && (
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-20%', '20%', '-20%'], opacity: [0.25, 0.5, 0.25] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-1/3 left-1/4 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(229,169,59,0.28),transparent_65%)] blur-3xl z-10"
        />
      )}
      {(theme === 'janta' || theme === 'rooftop' || theme === 'gallery' || theme === 'contact') && (
        <motion.div
          aria-hidden="true"
          animate={{ y: [-18, 18, -18], opacity: [0.22, 0.42, 0.22] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-1/4 right-1/4 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(31,95,74,0.35),transparent_70%)] blur-2xl z-10"
        />
      )}

      {(theme === 'culinary' || theme === 'neurons') &&
        [
          {
            src: theme === 'neurons' ? '/images/experience-cocktail.jpg' : '/images/dish-biryani.jpg',
            left: '12%',
            size: 52,
            dur: 12,
            delay: 0,
          },
          {
            src: theme === 'neurons' ? '/images/gal-mocktails.jpg' : '/images/dish-tandoor.jpg',
            left: '42%',
            size: 44,
            dur: 14,
            delay: 2.5,
          },
          {
            src: theme === 'neurons' ? '/images/rangrezza-sizzler-real.jpg' : '/images/dish-jalebi.jpg',
            left: '78%',
            size: 48,
            dur: 13,
            delay: 1.2,
          },
        ].map((item, idx) => (
          <motion.div
            key={`hero-fall-${idx}`}
            aria-hidden="true"
            style={{ left: item.left, width: item.size, height: item.size }}
            initial={{ y: '-15%', opacity: 0, rotate: 0 }}
            animate={{
              y: ['-15%', '115%'],
              x: [0, idx % 2 === 0 ? 22 : -22, 0],
              opacity: [0, 0.75, 0.75, 0],
              rotate: [0, idx % 2 === 0 ? 160 : -160],
            }}
            transition={{ duration: item.dur, delay: item.delay, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute top-0 rounded-full overflow-hidden border border-[#E5A93B]/55 shadow-xl z-10"
          >
            <img src={item.src} alt="" className="w-full h-full object-cover" loading="lazy" />
          </motion.div>
        ))}

      {/* Smooth Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[#E5A93B]/85"
      >
        <span className="text-[10px] uppercase tracking-[0.32em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.div>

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
