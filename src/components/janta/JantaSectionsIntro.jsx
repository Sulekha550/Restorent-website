import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Leaf,
  Package,
  Sparkles,
  Users,
  Utensils,
} from 'lucide-react';
import NeuronNetworkCanvas from '../motion/NeuronNetworkCanvas';
import MagneticButton from '../motion/MagneticButton';
import { WordReveal } from './JantaMotionPrimitives';
import { JANTA_PROCESS_STEPS, WHY_STARTED_CARDS } from './jantaData';
import RestaurantVibeBackground from '../RestaurantVibeBackground';

const HERO_BACKDROPS = [
  {
    src: '/images/janta-family-warmth.jpg',
    caption: 'Respectful food sharing directly with neighbors and elders',
  },
  {
    src: '/images/janta-kitchen-prep.jpg',
    caption: 'Clean morning kitchen preparation of vegetarian meal boxes',
  },
  {
    src: '/images/janta-distribution.jpg',
    caption: 'Community drives delivering food packets & essentials across Gorakhpur',
  },
];

export function JantaIntroHero({ onJumpParticipate }) {
  const [idx, setIdx] = useState(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxX = useSpring(mouseX, { stiffness: 45, damping: 18 });
  const parallaxY = useSpring(mouseY, { stiffness: 45, damping: 18 });
  const bgTiltY = useTransform(parallaxX, [-18, 18], [3, -3]);
  const bgTiltX = useTransform(parallaxY, [-12, 12], [-2.5, 2.5]);

  useEffect(() => {
    const t = setInterval(() => {
      setIdx((prev) => (prev + 1) % HERO_BACKDROPS.length);
    }, 5200);
    return () => clearInterval(t);
  }, []);

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    mouseX.set((e.clientX / innerWidth - 0.5) * -18);
    mouseY.set((e.clientY / innerHeight - 0.5) * -12);
  };

  const scene = HERO_BACKDROPS[idx];

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
      style={{ perspective: 1400 }}
      className="relative min-h-screen w-full overflow-hidden bg-[#21110D] text-[#FFFDF9] flex flex-col justify-between pt-24 pb-8"
    >
      {/* Full-Bleed Crossfading Humanitarian Photography with Subtle 3D Depth Tilt */}
      <motion.div
        style={{
          x: parallaxX,
          y: parallaxY,
          rotateY: bgTiltY,
          rotateX: bgTiltX,
          transformStyle: 'preserve-3d',
        }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-6"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={scene.src}
            src={scene.src}
            alt={scene.caption}
            initial={{ scale: 1.06, opacity: 0.45 }}
            animate={{ scale: 1, opacity: 0.8 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover img-vibrant"
          />
        </AnimatePresence>
      </motion.div>

      {/* Warm Translucent Burgundy-Earth Atmospheric Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(33,17,13,0.72) 0%, rgba(42,13,20,0.46) 50%, rgba(24,12,10,0.9) 100%)',
        }}
      />

      {/* Subtle Warm Kindness Network & Ambient Soft Glow */}
      <div className="pointer-events-none absolute inset-0 z-[1] opacity-75">
        <NeuronNetworkCanvas
          glow={false}
          density={0.000075}
          maxNodes={56}
          linkDistance={160}
          palette={['#E5A93B', '#34D399', '#F6C56A']}
          nodeOpacity={0.7}
          linkOpacity={0.16}
        />
      </div>

      {/* Subtle 3D Floating Concentric Brass Halo Behind Content */}
      <motion.div
        aria-hidden="true"
        animate={{ rotateZ: [0, 360] }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] rounded-full border border-[#E5A93B]/15 z-[1]"
      />

      {/* Gentle Floating 3D-Tilted Visual Story Plaques */}
      <motion.div
        animate={{ y: [-6, 6, -6], rotateY: [-6, 6, -6] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden xl:flex items-center gap-3 absolute top-32 left-10 z-10 bg-[#FAF6EE]/95 text-[#1E1510] p-2.5 pr-4 rounded-2xl border border-[#DFD1BE] shadow-2xl max-w-[230px]"
      >
        <img
          src="/images/janta-packets-table.jpg"
          alt="Vegetarian meal boxes"
          className="w-12 h-12 rounded-xl object-cover img-vibrant shrink-0"
        />
        <div>
          <span className="text-[9px] uppercase tracking-[0.2em] text-[#1F5F4A] font-bold block">
            100% Vegetarian
          </span>
          <p className="text-xs font-semibold leading-snug">Free Fresh Meal Parcels</p>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [6, -6, 6], rotateY: [6, -6, 6] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden xl:flex items-center gap-3 absolute bottom-24 right-10 z-10 bg-[#FAF6EE]/95 text-[#1E1510] p-2.5 pr-4 rounded-2xl border border-[#DFD1BE] shadow-2xl max-w-[240px]"
      >
        <div className="w-12 h-12 rounded-full overflow-hidden border border-[#C58A28] shrink-0 bg-[#FAF6EE]">
          <img
            src="/images/E.png"
            alt="Supriya Dwivedi"
            className="w-full h-full object-cover origin-[50%_47%] scale-[1.2] img-vibrant"
          />
        </div>
        <div>
          <span className="text-[9px] uppercase tracking-[0.2em] text-[#8E1C35] font-bold block">
            Founded By
          </span>
          <p className="text-xs font-semibold leading-snug">Supriya Dwivedi &amp; Rangrezza</p>
        </div>
      </motion.div>

      {/* Main Centered Editorial Composition */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 md:px-14 text-center my-auto py-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-[#E5A93B]/45 px-4 py-1.5 rounded-full shadow-lg"
        >
          <HeartHandshake className="w-3.5 h-3.5 text-[#E5A93B]" />
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#E5A93B] font-bold">
            Humanitarian Food Initiative By Rangrezza · Gorakhpur
          </span>
        </motion.div>

        <WordReveal
          as="h1"
          immediate
          text="Janta Fridge – Food For Everyone, Hunger For No One."
          stagger={0.055}
          className="mt-6 font-display text-4xl sm:text-5xl md:text-7xl font-semibold leading-[1.06] text-white"
        />

        <WordReveal
          as="p"
          immediate
          text="Janta Fridge is a social initiative by Rangrezza that helps people who cannot afford food by providing free vegetarian meals and essential food items."
          delay={0.45}
          stagger={0.022}
          className="mt-5 text-base sm:text-lg leading-relaxed text-[#FAF5EB]/95 max-w-2xl mx-auto"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.7 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            onClick={() =>
              document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="inline-flex items-center gap-2.5 bg-[#E5A93B] hover:bg-[#D4972A] text-[#21110D] px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-bold shadow-xl transition-colors cursor-pointer"
          >
            <span>See How It Works</span>
            <ArrowDown className="w-4 h-4" />
          </MagneticButton>

          <button
            type="button"
            onClick={onJumpParticipate}
            className="inline-flex items-center gap-2 bg-white/12 hover:bg-white/22 backdrop-blur-md text-white border border-white/25 px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer"
          >
            <HeartHandshake className="w-4 h-4 text-[#E5A93B]" />
            <span>Participate Or Contribute</span>
          </button>
        </motion.div>

        {/* Instant 4-Clarity Understanding Cards */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.85 }}
          className="mt-9 grid grid-cols-2 md:grid-cols-4 gap-2.5 max-w-4xl mx-auto text-left"
        >
          {[
            { label: 'What It Is', val: 'Free community meal & grocery support', icon: Leaf },
            { label: 'Started By', val: 'Rangrezza & Supriya Dwivedi', icon: Sparkles },
            { label: 'Why It Exists', val: 'So neighbors never sleep hungry', icon: HeartHandshake },
            { label: 'Who Benefit', val: 'Anyone in genuine need of food', icon: Users },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl bg-[#180C0A]/75 backdrop-blur-md border border-[#E5A93B]/30 p-3.5"
            >
              <div className="flex items-center gap-2 text-[#E5A93B] mb-1">
                <item.icon className="w-3.5 h-3.5 shrink-0" />
                <span className="text-[10px] uppercase tracking-[0.18em] font-bold">
                  {item.label}
                </span>
              </div>
              <p className="text-xs text-[#FAF5EB]/90 leading-snug">{item.val}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Interactive Photo Scene Indicator Dots */}
      <div className="relative z-10 flex items-center justify-center gap-2.5 pt-2">
        {HERO_BACKDROPS.map((item, i) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setIdx(i)}
            aria-label={`View slide ${i + 1}: ${item.caption}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              i === idx ? 'w-10 bg-[#E5A93B]' : 'w-2.5 bg-white/35 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </section>
  );
}

export function WhyStartedSection() {
  const [focusIdx, setFocusIdx] = useState(0);
  const current = WHY_STARTED_CARDS[focusIdx];

  return (
    <section className="py-16 md:py-24 bg-[#FAF6EE] text-[#1E1510] border-b border-[#E5D6C3]">
      <RestaurantVibeBackground variant="seva" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="max-w-3xl mb-12">
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#8E1C35] font-bold">
            01 · Why Was Janta Fridge Started?
          </span>
          <WordReveal
            as="h2"
            text="Because No One Should Sleep Hungry."
            stagger={0.055}
            className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#1E1510]"
          />
          <WordReveal
            as="p"
            text="Access to clean, nutritious food is a basic human dignity — yet everyday circumstances leave individuals and families struggling for their next meal."
            delay={0.25}
            stagger={0.022}
            className="mt-4 text-base sm:text-lg text-[#4E3D31] leading-relaxed"
          />
        </div>

        {/* Asymmetric Editorial Photo & 4-Point Visual Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="relative bg-[#FFFDF9] p-3 rounded-t-[170px] rounded-b-[28px] border border-[#DFD1BE] shadow-2xl">
              <div className="relative aspect-[4/4.6] rounded-t-[156px] rounded-b-[20px] overflow-hidden bg-[#21110D]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.image}
                    src={current.image}
                    alt={current.title}
                    initial={{ opacity: 0.35, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.6 }}
                    className="w-full h-full object-cover img-vibrant"
                  />
                </AnimatePresence>
              </div>
              <div className="px-3 pt-3.5 pb-1.5">
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#8E1C35] font-bold block">
                  Reason {current.code}
                </span>
                <p className="font-display text-xl sm:text-2xl font-medium text-[#1E1510] mt-0.5 leading-snug">
                  {current.title}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHY_STARTED_CARDS.map((card, i) => {
              const active = focusIdx === i;
              return (
                <motion.button
                  key={card.code}
                  type="button"
                  onClick={() => setFocusIdx(i)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={`text-left p-6 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between ${
                    active
                      ? 'bg-[#2A0D14] border-[#2A0D14] text-white shadow-xl'
                      : 'bg-[#FFFDF9] border-[#DFD1BE] text-[#1E1510] hover:border-[#8E1C35]'
                  }`}
                >
                  <div>
                    <span
                      className={`text-xs font-bold uppercase tracking-[0.22em] ${
                        active ? 'text-[#E5A93B]' : 'text-[#B84A24]'
                      }`}
                    >
                      {card.code}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-semibold leading-snug">
                      {card.title}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        active ? 'text-[#FAF5EB]/90' : 'text-[#5C493C]'
                      }`}
                    >
                      {card.body}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  const [stepIdx, setStepIdx] = useState(0);
  const current = JANTA_PROCESS_STEPS[stepIdx];

  return (
    <section
      id="how-it-works"
      className="relative py-16 md:py-24 bg-[#1B090E] text-[#FAF5EB] overflow-hidden"
    >
      <RestaurantVibeBackground variant="heritage" dark />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-bold">
              02 · Step-by-Step Humanitarian Flow
            </span>
            <WordReveal
              as="h2"
              text="How Does Janta Fridge Work?"
              stagger={0.055}
              className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-white"
            />
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                setStepIdx((prev) => (prev - 1 + JANTA_PROCESS_STEPS.length) % JANTA_PROCESS_STEPS.length)
              }
              aria-label="Previous step"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#E5A93B] hover:text-[#1B090E] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setStepIdx((prev) => (prev + 1) % JANTA_PROCESS_STEPS.length)}
              aria-label="Next step"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#E5A93B] hover:text-[#1B090E] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Connected 5-Step Progress Track */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
          {JANTA_PROCESS_STEPS.map((item, i) => {
            const isActive = i === stepIdx;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => setStepIdx(i)}
                className={`relative text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#2C1018] border-[#E5A93B] shadow-xl'
                    : 'bg-white/[0.04] border-white/15 hover:border-[#E5A93B]/50'
                }`}
              >
                <span className="block text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold">
                  Step {item.code}
                </span>
                <p className="font-display text-lg font-medium text-white mt-1 leading-snug">
                  {item.title}
                </p>
                {isActive && (
                  <motion.div
                    layoutId="jantaStepIndicator"
                    className="mt-3 h-1 rounded-full bg-[#E5A93B]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Large Illustrated Step Journey Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#120609] rounded-[32px] p-5 sm:p-8 border border-[#E5A93B]/25 shadow-2xl">
          <div className="lg:col-span-7 relative aspect-[16/10] rounded-2xl overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.image}
                src={current.image}
                alt={current.title}
                initial={{ opacity: 0.35, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0.25, x: -24 }}
                transition={{ duration: 0.55 }}
                className={`w-full h-full object-cover img-vibrant ${current.imgPosition || 'object-center'}`}
              />
            </AnimatePresence>
            <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#120609]/85 border border-[#E5A93B]/45 text-[11px] uppercase tracking-[0.2em] text-[#E5A93B] font-bold">
              {current.code} · {current.title}
            </span>
          </div>

          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.code}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
              >
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#E5A93B] font-semibold">
                  Process · {current.code} of 0{JANTA_PROCESS_STEPS.length}
                </span>
                <h3 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
                  {current.headline}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-[#FAF5EB]/90 leading-relaxed">
                  {current.description}
                </p>

                <div className="mt-6 pt-5 border-t border-white/15 flex items-center gap-3 text-xs text-[#E5A93B]">
                  {stepIdx === 0 && <Utensils className="w-4 h-4 shrink-0" />}
                  {stepIdx === 1 && <Package className="w-4 h-4 shrink-0" />}
                  {stepIdx > 1 && <HeartHandshake className="w-4 h-4 shrink-0" />}
                  <span>{current.detail}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
