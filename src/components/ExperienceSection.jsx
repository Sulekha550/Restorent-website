import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Sparkles, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/restaurantData';
import RestaurantVibeBackground from './RestaurantVibeBackground';
import MagneticButton from './motion/MagneticButton';
import UniqueBackgroundArt from './motion/UniqueBackgroundArt';
import FoodPhysicsCanvas from './motion/FoodPhysicsCanvas';

export default function ExperienceSection({ onOpenReservation }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % EXPERIENCES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = EXPERIENCES[activeIdx];
  const nextItem = EXPERIENCES[(activeIdx + 1) % EXPERIENCES.length];

  const handlePrev = () =>
    setActiveIdx((prev) => (prev - 1 + EXPERIENCES.length) % EXPERIENCES.length);
  const handleNext = () =>
    setActiveIdx((prev) => (prev + 1) % EXPERIENCES.length);

  return (
    <section
      id="experience"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden bg-gradient-to-br from-[#D7F0E0] via-[#E3F3E8] to-[#CBEAD7] text-[#1A2920] py-20 md:py-32"
    >
      {/* Animated Botanical Grid + Floating Orbs + Restaurant Vibes */}
      <div className="absolute inset-0 bg-botanical-grid animate-bg-drift pointer-events-none" />
      <div className="absolute top-12 right-12 w-96 h-96 rounded-full bg-[#1F5F4A]/12 blur-3xl animate-float-orb pointer-events-none" />
      <div className="absolute bottom-12 left-12 w-96 h-96 rounded-full bg-[#E5A93B]/20 blur-3xl animate-float-orb-reverse pointer-events-none" />
      <RestaurantVibeBackground variant="emerald" />
      <UniqueBackgroundArt mode="geometric" />
      <FoodPhysicsCanvas mode="collision" cardStyle="glass" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-14">
        {/* Top Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <span className="inline-flex items-center gap-2 bg-white/90 border border-[#C6E2CF] px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.28em] text-[#1F5F4A] font-semibold shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-[#C95B2B]" />
              Rangrezza 3.0 Showcase
            </span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.02]">
              Explore Our <span className="font-semibold text-[#C95B2B]">Spaces</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-white/85 backdrop-blur-md p-1.5 rounded-full border border-[#CBE3D3] shadow-sm">
              {EXPERIENCES.map((exp, idx) => (
                <button
                  key={exp.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
                    idx === activeIdx
                      ? 'bg-[#1F5F4A] text-white shadow-sm'
                      : 'text-[#2D4A3A] hover:bg-[#E3F3E8]'
                  }`}
                >
                  {exp.number} · {exp.title.replace('Rangrezza 3.0 ', '')}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                aria-label="Previous Space"
                className="w-10 h-10 rounded-full bg-white border border-[#CBE3D3] flex items-center justify-center text-[#1F5F4A] hover:bg-[#1F5F4A] hover:text-white transition-colors cursor-pointer shadow-sm"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next Space"
                className="w-10 h-10 rounded-full bg-white border border-[#CBE3D3] flex items-center justify-center text-[#1F5F4A] hover:bg-[#1F5F4A] hover:text-white transition-colors cursor-pointer shadow-sm"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Panoramic Multi-Layered 3D Visual Stage with Clip-Path Crossfade */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch" style={{ perspective: '1200px' }}>
          <motion.div
            whileHover={{ rotateY: -3, rotateX: 2, scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 180, damping: 20 }}
            className="lg:col-span-8 relative group bg-white p-3 rounded-[32px] shadow-2xl border border-[#CBE3D3]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] bg-[#DCECE1]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt={current.title}
                  initial={{ opacity: 0, clipPath: 'inset(0% 0% 0% 100%)', scale: 1.06 }}
                  animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                  exit={{ opacity: 0, clipPath: 'inset(0% 100% 0% 0%)' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={`w-full h-full object-cover ${
                    current.image.includes('about-chef') ? 'object-top' : 'object-center'
                  } img-vibrant`}
                />
              </AnimatePresence>
              <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#13241B]/80 via-[#13241B]/15 to-transparent pointer-events-none" />

              <div className="absolute top-3 left-3 md:top-5 md:left-5 flex items-center gap-2 bg-white/95 backdrop-blur-md px-3 py-1.5 md:px-4 md:py-2 rounded-full shadow-lg">
                <span className="w-2 h-2 rounded-full bg-[#C95B2B]" />
                <span className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.22em] font-semibold text-[#1F5F4A]">
                  {current.number} · {current.tag}
                </span>
              </div>

              <div className="hidden md:flex absolute bottom-6 left-6 right-6 flex-row items-end justify-between gap-4">
                <div className="max-w-lg">
                  <h3 className="font-display text-4xl md:text-5xl text-white font-semibold">
                    {current.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-white/90 leading-relaxed">
                    {current.description}
                  </p>
                </div>
                <MagneticButton
                  onClick={onOpenReservation}
                  className="inline-flex items-center gap-2 bg-[#C95B2B] hover:bg-[#B0491E] text-white px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold shadow-lg transition-colors cursor-pointer shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Book This Space</span>
                </MagneticButton>
              </div>
            </div>

            {/* Mobile: Text & CTA cleanly below the image */}
            <div className="md:hidden px-3 pt-4 pb-2 flex flex-col gap-3">
              <h3 className="font-display text-2xl sm:text-3xl text-[#13241B] font-semibold leading-tight">
                {current.title}
              </h3>
              <p className="text-sm text-[#4A6355] leading-relaxed">
                {current.description}
              </p>
              <MagneticButton
                onClick={onOpenReservation}
                className="inline-flex items-center justify-center gap-2 bg-[#C95B2B] hover:bg-[#B0491E] text-white px-6 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-semibold shadow-md transition-colors cursor-pointer self-start"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Book This Space</span>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Right Stacked Secondary & Up-Next Visual Cards */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="flex-1 bg-white p-2.5 rounded-[28px] shadow-xl border border-[#CBE3D3] group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[#DCECE1]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.secondaryImage}
                    src={current.secondaryImage}
                    alt={current.tag}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55 }}
                    className="w-full h-full object-cover object-center img-vibrant"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#13241B]/65 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-4 left-4 bg-white/95 text-[#231812] px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-[0.22em] font-semibold shadow-sm">
                  Closer View · {current.tag}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="bg-white hover:bg-[#FAFDFB] p-3.5 rounded-[24px] shadow-lg border border-[#CBE3D3] flex items-center gap-4 text-left transition-all duration-300 hover:-translate-y-0.5 cursor-pointer group"
            >
              <div className="w-24 h-20 rounded-2xl overflow-hidden shrink-0">
                <img
                  src={nextItem.image}
                  alt={nextItem.title}
                  loading="lazy"
                  className="w-full h-full object-cover img-vibrant transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#C95B2B] font-semibold">
                  Up Next · {nextItem.number}
                </span>
                <p className="font-display text-2xl font-semibold text-[#1A2920] truncate">
                  {nextItem.title}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#1F5F4A] shrink-0 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
