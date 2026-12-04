import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import {
  ArrowDown,
  Cake,
  Coffee,
  Compass,
  Music,
  Sparkles,
  Users,
  Utensils,
  Wine,
} from 'lucide-react';
import NeuronNetworkCanvas from '../motion/NeuronNetworkCanvas';
import MagneticButton from '../motion/MagneticButton';
import SequentialText from '../motion/SequentialText';
import { NEURONS_INFO } from '../../data/restaurantData';
import RestaurantVibeBackground from '../RestaurantVibeBackground';
import { NEURONS_ACTIVITIES, RESTROBAR_MEANING } from './neuronsData';

const HERO_SCENES = [
  {
    src: '/images/neurons-burgundy.jpg',
    label: 'Burgundy Lounge Interior',
  },
  {
    src: '/images/rangrezza-lounge-1.jpg',
    label: 'Comfortable Booth Seating',
  },
  {
    src: '/images/rangrezza-lounge-2.jpg',
    label: 'Warm Evening Atmosphere',
  },
];

const PILLAR_ICONS = {
  restaurant: Utensils,
  bar: Wine,
  lounge: Coffee,
};

const ACTIVITY_ICONS = [Utensils, Wine, Users, Cake, Music, Sparkles];

export function NeuronsHero() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const parallaxY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const timer = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    mouseX.set((e.clientX / innerWidth - 0.5) * -22);
    mouseY.set((e.clientY / innerHeight - 0.5) * -14);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scene = HERO_SCENES[sceneIdx];

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
      className="relative min-h-screen w-full overflow-hidden bg-[#120508] text-white flex flex-col justify-between pt-24 pb-6"
    >
      {/* Parallax Full-Bleed Interior Backdrop */}
      <motion.div
        style={{ x: parallaxX, y: parallaxY }}
        animate={{ scale: [1, 1.07, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-4"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={scene.src}
            src={scene.src}
            alt={`Neurons Restrobar — ${scene.label}`}
            initial={{ scale: 1.08, opacity: 0.4 }}
            animate={{ scale: 1, opacity: 0.78 }}
            exit={{ opacity: 0.3 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover img-vibrant"
          />
        </AnimatePresence>
      </motion.div>

      {/* Rich Deep Burgundy-Black Atmospheric Gradient Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(18,5,8,0.78) 0%, rgba(42,10,19,0.45) 48%, rgba(14,5,7,0.92) 100%)',
        }}
      />

      {/* Ambient Floating Gradient Lights */}
      <motion.div
        aria-hidden="true"
        animate={{ x: ['-12%', '12%', '-12%'], y: ['-8%', '8%', '-8%'] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-20 -left-24 w-[460px] h-[460px] rounded-full blur-[110px]"
        style={{ background: 'radial-gradient(circle, rgba(229,169,59,0.22), transparent 70%)' }}
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: ['10%', '-10%', '10%'], y: ['8%', '-8%', '8%'] }}
        transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-10 -right-24 w-[480px] h-[480px] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(158,31,54,0.34), transparent 70%)' }}
      />

      {/* Animated Particle Light Network */}
      <div className="pointer-events-none absolute inset-0 z-[1] opacity-85">
        <NeuronNetworkCanvas
          density={0.000095}
          maxNodes={72}
          linkDistance={155}
          palette={['#E5A93B', '#F6C56A', '#BE185D']}
          nodeOpacity={0.85}
          linkOpacity={0.22}
        />
      </div>

      {/* Diagonal Champagne Light Beam */}
      <motion.div
        aria-hidden="true"
        animate={{ x: ['-100%', '220%'] }}
        transition={{ duration: 5.5, repeat: Infinity, repeatDelay: 2.8, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#E5A93B]/15 to-transparent -skew-x-12 z-[2]"
      />

      {/* Centered Cinematic Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 md:px-14 text-center my-auto py-4">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-[#E5A93B]/45 px-4 py-1.5 rounded-full shadow-lg"
        >
          <Wine className="w-3.5 h-3.5 text-[#E5A93B]" />
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#E5A93B] font-bold">
            Neurons RestroBar · By Rangrezza · {NEURONS_INFO.address}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12 }}
          className="mt-6 font-display text-4xl sm:text-6xl md:text-7xl lg:text-[78px] font-semibold leading-[1.03] text-white"
        >
          More Than A Restaurant.{' '}
          <span className="block italic font-normal text-[#E5A93B] mt-1">
            A Place To Feel Alive.
          </span>
        </motion.h1>

        <SequentialText
          as="p"
          immediate
          delay={0.26}
          text="A place where delicious food, refreshing drinks, music, celebrations and unforgettable moments come together."
          className="mt-5 text-base sm:text-lg leading-relaxed text-[#F2E3D0]/95 max-w-2xl mx-auto"
        />

        {/* Dual Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            onClick={() => scrollTo('what-is-neurons')}
            className="inline-flex items-center gap-2.5 bg-[#E5A93B] hover:bg-[#D4972A] text-[#1B080B] px-8 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-bold shadow-xl transition-colors cursor-pointer"
          >
            <Compass className="w-4 h-4" />
            <span>Explore Neurons</span>
          </MagneticButton>

          <button
            type="button"
            onClick={() => scrollTo('neurons-experience')}
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/25 px-7 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-bold transition-colors cursor-pointer"
          >
            <span>Discover Our Experience</span>
            <ArrowDown className="w-4 h-4 text-[#E5A93B]" />
          </button>
        </motion.div>

        {/* Instant Simple Understanding Legend */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.54 }}
          className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-3xl mx-auto"
        >
          {[
            { label: 'Delicious Food', sub: 'Platters, Pizza & Curries' },
            { label: 'Refreshing Drinks', sub: 'Mocktails, Shakes & Bar' },
            { label: 'Music & Lounge', sub: 'Cozy Burgundy Seating' },
            { label: 'Celebrations', sub: 'Birthdays & Group Fun' },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl bg-white/[0.08] backdrop-blur-md border border-[#E5A93B]/25 px-3 py-3 text-center"
            >
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E5A93B]">
                {item.label}
              </p>
              <p className="text-[11px] text-[#EEDCC8]/85 mt-0.5">{item.sub}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <div className="relative z-10 flex flex-col items-center gap-2 pb-2">
        <button
          type="button"
          onClick={() => scrollTo('what-is-neurons')}
          aria-label="Scroll to What is Neurons section"
          className="group inline-flex flex-col items-center gap-1.5 text-[10px] uppercase tracking-[0.26em] text-[#EEDCC8]/80 hover:text-[#E5A93B] transition-colors cursor-pointer"
        >
          <span>Scroll To Discover</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-7 h-7 rounded-full border border-[#E5A93B]/45 flex items-center justify-center group-hover:border-[#E5A93B]"
          >
            <ArrowDown className="w-3.5 h-3.5 text-[#E5A93B]" />
          </motion.span>
        </button>
      </div>
    </section>
  );
}

export function WhatIsNeuronsSection() {
  const [selectedKey, setSelectedKey] = useState('restaurant');
  const active = RESTROBAR_MEANING.find((item) => item.key === selectedKey) || RESTROBAR_MEANING[0];

  return (
    <section
      id="what-is-neurons"
      className="relative py-16 md:py-24 bg-[#FAF6EE] text-[#1E1510] border-b border-[#E5D7C3]"
    >
      <RestaurantVibeBackground variant="burgundy" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        {/* Intro Story Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.65 }}
          className="max-w-3xl mx-auto text-center"
        >
          <span className="inline-block text-[11px] uppercase tracking-[0.28em] text-[#8E1C35] font-bold">
            01 · Explained Simply
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#1E1510] leading-tight">
            What Exactly Is <span className="italic font-normal text-[#B84A24]">Neurons Restrobar?</span>
          </h2>
          <SequentialText
            as="p"
            text="Neurons is a place where you can enjoy delicious food, spend quality time with friends and family, celebrate special occasions, enjoy music and experience a lively restaurant and bar atmosphere."
            cursorClassName="bg-[#8E1C35]"
            className="mt-5 text-base sm:text-lg leading-relaxed text-[#4E3D31]"
          />
        </motion.div>

        {/* Simple Formula Equation Banner */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-semibold">
          {RESTROBAR_MEANING.map((item, idx) => {
            const Icon = PILLAR_ICONS[item.key] || Utensils;
            const isSelected = selectedKey === item.key;
            return (
              <React.Fragment key={item.key}>
                {idx > 0 && <span className="text-xl font-display text-[#B84A24]">+</span>}
                <button
                  type="button"
                  onClick={() => setSelectedKey(item.key)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#2A0C14] text-[#E5A93B] border-[#2A0C14] shadow-lg scale-[1.03]'
                      : 'bg-[#FFFDF9] text-[#1E1510] border-[#DFD1BE] hover:border-[#8E1C35]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.word}</span>
                </button>
              </React.Fragment>
            );
          })}
          <span className="text-xl font-display text-[#B84A24]">=</span>
          <span className="px-5 py-2.5 rounded-full bg-[#E5A93B] text-[#1E1510] font-bold shadow-sm">
            Neurons Restrobar
          </span>
        </div>

        {/* Interactive Restrobar Visual Breakdown */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: 3 Clear Interactive Visual Cards */}
          <div className="lg:col-span-6 space-y-4">
            {RESTROBAR_MEANING.map((item) => {
              const Icon = PILLAR_ICONS[item.key] || Utensils;
              const isSelected = selectedKey === item.key;
              return (
                <motion.button
                  key={item.key}
                  type="button"
                  onClick={() => setSelectedKey(item.key)}
                  whileHover={{ x: 6 }}
                  className={`w-full text-left p-5 sm:p-6 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                    isSelected
                      ? 'bg-[#FFFDF9] border-[#8E1C35] shadow-[0_20px_45px_-16px_rgba(42,12,20,0.16)]'
                      : 'bg-[#FFFDF9]/70 border-[#DFD1BE] hover:bg-[#FFFDF9]'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-2xl shrink-0 flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-[#2A0C14] text-[#E5A93B]' : 'bg-[#F4ECE0] text-[#8E1C35]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] uppercase tracking-[0.22em] font-bold text-[#B84A24]">
                        Part {item.step} · {item.word}
                      </span>
                      <span className="text-xs font-medium text-[#6B5749]">{item.tagline}</span>
                    </div>
                    <p className="mt-2 text-sm text-[#4E3D31] leading-relaxed">
                      {item.simpleSummary}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Illustrated Live Venue Photo Preview */}
          <div className="lg:col-span-6">
            <div className="relative bg-[#FFFDF9] p-3 sm:p-4 rounded-[32px] border border-[#DFD1BE] shadow-2xl">
              <div className="relative aspect-[4/3] rounded-[24px] overflow-hidden bg-[#1B080B]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active.image}
                    src={active.image}
                    alt={`${active.word} — ${active.tagline}`}
                    initial={{ opacity: 0.35, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.6 }}
                    className="w-full h-full object-cover img-vibrant rotate-180-lr"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16070B]/85 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#E5A93B] font-bold">
                    {active.word} = {active.tagline}
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {active.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-[11px] text-[#FAF5EB] border border-white/20"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhatCanYouDoSection() {
  return (
    <section className="relative py-16 md:py-24 bg-[#16070B] text-[#FAF5EB] overflow-hidden">
      <RestaurantVibeBackground variant="burgundy" dark />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(229,169,59,0.12),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(142,28,53,0.22),transparent_55%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-bold">
              02 · Six Ways To Enjoy Your Visit
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-white">
              What Can You Do <span className="italic font-normal text-[#E5A93B]">At Neurons?</span>
            </h2>
          </div>
          <SequentialText
            as="p"
            text="Whether you drop in for crispy bar bites with friends or plan an evening birthday celebration, here is everything waiting inside."
            className="text-sm sm:text-base text-[#EEDCC8]/85 max-w-md leading-relaxed"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {NEURONS_ACTIVITIES.map((card, idx) => {
            const Icon = ACTIVITY_ICONS[idx % ACTIVITY_ICONS.length];
            return (
              <motion.article
                key={card.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.55, delay: idx * 0.07 }}
                whileHover={{ y: -8 }}
                className="group rounded-[26px] overflow-hidden bg-[#220B11] border border-[#E5A93B]/25 hover:border-[#E5A93B] transition-colors shadow-2xl flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    className={`w-full h-full object-cover img-vibrant transition-transform duration-700 group-hover:scale-105 ${
                      idx % 2 === 0 ? 'rotate-180-lr' : 'rotate-180-ud'
                    }`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#220B11] via-transparent to-black/25" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#16070B]/85 backdrop-blur-sm border border-[#E5A93B]/40 text-[10px] uppercase tracking-[0.2em] text-[#E5A93B] font-bold">
                    {card.number} · {card.accent}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#2F1018] border border-[#E5A93B]/30 flex items-center justify-center text-[#E5A93B] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-white">{card.title}</h3>
                  </div>
                  <p className="mt-3 text-sm text-[#EEDCC8]/85 leading-relaxed">
                    {card.simpleText}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
