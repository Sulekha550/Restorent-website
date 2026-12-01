import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Sparkles } from 'lucide-react';
import FoodPhysicsCanvas from '../motion/FoodPhysicsCanvas';
import UniqueBackgroundArt from '../motion/UniqueBackgroundArt';

gsap.registerPlugin(ScrollTrigger);

const TITLE_LINES = ['THE ART OF', 'RANGREZZA'];

export default function AboutHero() {
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const float1Ref = useRef(null);
  const float2Ref = useRef(null);
  const [burstSignal, setBurstSignal] = useState(0);
  const [clickPoint, setClickPoint] = useState(null);

  const handleStageClick = (e) => {
    if (e.target.closest('button, a')) return;
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    setClickPoint({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setBurstSignal((s) => s + 1);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          scale: 1.14,
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (float1Ref.current) {
        gsap.to(float1Ref.current, {
          y: -24,
          rotation: 8,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (float2Ref.current) {
        gsap.to(float2Ref.current, {
          y: 20,
          rotation: -6,
          duration: 4.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      onClick={handleStageClick}
      className="relative h-screen min-h-[680px] w-full overflow-hidden bg-[#1B120E] text-[#FAF5EC] flex items-center justify-center"
    >
      {/* Interactive Food Physics Canvas (Click anywhere for burst) */}
      <FoodPhysicsCanvas burstSignal={burstSignal} clickPoint={clickPoint} />
      <UniqueBackgroundArt mode="mandala" />

      {/* Breathing Saffron Spotlight Sweep (Unique to About Hero) */}
      <motion.div
        aria-hidden="true"
        animate={{ x: ['-25%', '25%', '-25%'], opacity: [0.22, 0.45, 0.22] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/4 left-1/4 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(229,169,59,0.28),transparent_68%)] blur-2xl z-10"
      />

      {/* Counter-Rotating Sacred Geometry Diamonds */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: [0, 360], scale: [0.96, 1.04, 0.96] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none hidden sm:block absolute top-24 left-[18%] w-16 h-16 border border-[#E5A93B]/45 rotate-45 shadow-[0_0_24px_rgba(229,169,59,0.25)] z-10"
      />
      <motion.div
        aria-hidden="true"
        animate={{ rotate: [360, 0], y: [-10, 10, -10] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none hidden sm:block absolute bottom-28 right-[18%] w-12 h-12 rounded-full border border-dashed border-[#C95B2B]/60 shadow-[0_0_20px_rgba(201,91,43,0.3)] z-10"
      />
      {/* Cinematic Background with Up-Down & Left-Right Drift + Scroll Parallax */}
      <div ref={bgRef} className="absolute inset-0 w-full h-full will-change-transform">
        <motion.img
          src="/images/hero-interior.jpg"
          alt="Rangrezza Luxury Dining Interior"
          animate={{ scale: [1.05, 1.11, 1.05], y: [-14, 14, -14], x: [-10, 10, -10] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full object-cover object-center"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Multi-layered Cinematic Lighting & Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1B120E]/80 via-[#1B120E]/45 to-[#1B120E]/95 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(229,169,59,0.16),transparent_60%)] pointer-events-none" />

      {/* Floating Decorative Food-Inspired Elements */}
      <div
        ref={float1Ref}
        className="hidden md:flex absolute top-28 left-12 lg:left-24 w-24 h-24 rounded-full border border-[#E5A93B]/30 bg-[#1B120E]/40 backdrop-blur-md items-center justify-center pointer-events-none shadow-2xl"
      >
        <img
          src="/images/dish-biryani.jpg"
          alt="Saffron Biryani"
          className="w-20 h-20 rounded-full object-cover opacity-90"
        />
      </div>

      <div
        ref={float2Ref}
        className="hidden md:flex absolute bottom-32 right-12 lg:right-24 w-28 h-28 rounded-full border border-[#C95B2B]/40 bg-[#1B120E]/40 backdrop-blur-md items-center justify-center pointer-events-none shadow-2xl"
      >
        <img
          src="/images/dish-jalebi.jpg"
          alt="Artisanal Saffron Jalebi"
          className="w-24 h-24 rounded-full object-cover opacity-90"
        />
      </div>

      {/* Center Editorial Typography */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E5A93B]/40 bg-[#1B120E]/60 backdrop-blur-md text-[#E5A93B] text-xs uppercase tracking-[0.28em] mb-8"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Est. 2018 · Gorakhpur</span>
        </motion.div>

        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] font-semibold tracking-tight leading-[0.95] text-[#FAF5EC]">
          {TITLE_LINES.map((line, lineIdx) => (
            <span key={line} className="block overflow-hidden py-1">
              {line.split('').map((char, charIdx) => (
                <motion.span
                  key={`${lineIdx}-${charIdx}`}
                  initial={{ y: '115%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.2 + lineIdx * 0.22 + charIdx * 0.032,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`inline-block ${
                    lineIdx === 1 ? 'text-[#E5A93B] italic font-normal' : ''
                  }`}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-xl mx-auto text-base sm:text-lg text-[#FAF5EC]/80 font-light leading-relaxed tracking-wide"
        >
          Where architectural warmth meets the timeless soul of Indian fine dining.
        </motion.p>
      </div>

      {/* Smooth Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#E5A93B]/90"
      >
        <span className="text-[10px] uppercase tracking-[0.35em]">Scroll to Explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-8 h-12 rounded-full border border-[#E5A93B]/40 flex items-center justify-center"
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
