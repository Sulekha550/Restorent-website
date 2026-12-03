import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Phone, X } from 'lucide-react';
import NeuronNetworkCanvas from './motion/NeuronNetworkCanvas';
import MagneticButton from './motion/MagneticButton';
import SequentialText from './motion/SequentialText';
import { BRAND_INFO } from '../data/restaurantData';

const HOME_ROW_ONE = [
  { src: '/images/bright-hero.jpg', title: 'Sculptural Bamboo Dining Pods', tag: 'Rangrezza 3.0' },
  { src: '/images/ambience-rooftop.jpg', title: 'Ruhani Evening Terrace', tag: 'Open-Air Sky' },
  { src: '/images/hero-interior.jpg', title: 'Grand Banquet Hall', tag: 'Up To 500 Guests' },
  { src: '/images/rangrezza-dining-real.jpg', title: 'Sunlit Travertine Salon', tag: 'Arbit 30 Flagship' },
  { src: '/images/rangrezza-pods-2.jpg', title: 'Curved Timber Sanctuaries', tag: 'Private Dining' },
];

const HOME_ROW_TWO = [
  { src: '/images/dish-biryani.jpg', title: 'Copper-Handi Awadhi Biryani', tag: 'Awadhi Craft' },
  { src: '/images/rangrezza-platter-real.jpg', title: 'Royal Tandoor Platters', tag: 'World Kitchen' },
  { src: '/images/rangrezza-tandoor-real.jpg', title: 'Charcoal Clay-Oven Kebabs', tag: 'Live Tandoor' },
  { src: '/images/dish-butter-chicken.jpg', title: 'Velvet Murgh Makhani', tag: 'House Classic' },
  { src: '/images/rangrezza-sizzler-real.jpg', title: 'Sizzling Hot Platters', tag: 'Signature Grill' },
];

const HOME_ROW_THREE = [
  { src: '/images/bright-rooftop.jpg', title: 'Bougainvillea Pergola Deck', tag: 'Ruhani Rooftop' },
  { src: '/images/rangrezza-lounge-1.jpg', title: 'Neurons Velvet Lounge', tag: 'Park Road Wing' },
  { src: '/images/dish-jalebi.jpg', title: 'Kesari Jalebi & Saffron Rabri', tag: 'Royal Dessert' },
  { src: '/images/experience-cocktail.jpg', title: 'Botanical Craft Elixirs', tag: 'Mixology Bar' },
  { src: '/images/gal-mocktails.jpg', title: 'Refreshing House Coolers', tag: 'Beverages' },
];

export default function HeroSection({ onOpenReservation }) {
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <>
      {/* FULL-PAGE 100vh HOME HERO MATCHING GALLERY 3-ROW GLIDING WALL & ARCHITECTURAL MOTION */}
      <section
        id="hero"
        className="relative h-screen min-h-[680px] w-full flex items-center justify-center overflow-hidden bg-[#1B120E] text-[#FFF8EE] pt-20"
      >
        {/* Background Layer 1: Full-Bleed 3-Row Counter-Gliding Photography Wall */}
        <div className="absolute inset-0 flex flex-col justify-between gap-3 py-3 opacity-55">
          {/* Row 1: Smooth Leftward Glide */}
          <div className="overflow-hidden flex-1 flex items-center">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
              className="flex gap-3 w-max h-full"
            >
              {[...HOME_ROW_ONE, ...HOME_ROW_ONE, ...HOME_ROW_ONE].map((item, idx) => (
                <button
                  key={`${item.title}-${idx}`}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group relative h-[28vh] min-h-[160px] aspect-[16/10] rounded-xl overflow-hidden border border-[#E5A93B]/25 shrink-0 cursor-pointer"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className={`w-full h-full object-cover img-vibrant transition-transform duration-700 group-hover:scale-105 ${idx % 2 === 0 ? 'rotate-180-lr' : 'rotate-180-ud'
                      }`}
                  />
                </button>
              ))}
            </motion.div>
          </div>

          {/* Row 2: Smooth Rightward Glide */}
          <div className="overflow-hidden flex-1 flex items-center">
            <motion.div
              animate={{ x: ['-50%', '0%'] }}
              transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
              className="flex gap-3 w-max h-full"
            >
              {[...HOME_ROW_TWO, ...HOME_ROW_TWO, ...HOME_ROW_TWO].map((item, idx) => (
                <button
                  key={`${item.title}-${idx}`}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group relative h-[28vh] min-h-[160px] aspect-[16/10] rounded-xl overflow-hidden border border-[#C95B2B]/30 shrink-0 cursor-pointer"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className={`w-full h-full object-cover img-vibrant transition-transform duration-700 group-hover:scale-105 ${idx % 2 === 0 ? 'rotate-180-lr' : 'rotate-180-ud'
                      }`}
                  />
                </button>
              ))}
            </motion.div>
          </div>

          {/* Row 3: Smooth Leftward Glide */}
          <div className="overflow-hidden flex-1 flex items-center">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="flex gap-3 w-max h-full"
            >
              {[...HOME_ROW_THREE, ...HOME_ROW_THREE, ...HOME_ROW_THREE].map((item, idx) => (
                <button
                  key={`${item.title}-${idx}`}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group relative h-[28vh] min-h-[160px] aspect-[16/10] rounded-xl overflow-hidden border border-[#E5A93B]/25 shrink-0 cursor-pointer"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className={`w-full h-full object-cover img-vibrant transition-transform duration-700 group-hover:scale-105 ${idx % 2 === 0 ? 'rotate-180-lr' : 'rotate-180-ud'
                      }`}
                  />
                </button>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Background Layer 2: Living Neuron Network (intro synapse wave on load) */}
        <div className="pointer-events-none absolute inset-0 z-[1]">
          <NeuronNetworkCanvas />
        </div>

        {/* Background Layer 3: Drifting Architectural Lattice + Warm Radial Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-jaipur-lattice animate-bg-drift opacity-30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(27,18,14,0.82)_0%,rgba(27,18,14,0.45)_55%,rgba(27,18,14,0.85)_100%)]"
        />

        {/* Subtle Moving Ambient Warm Lighting Orbs */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-15%', '15%', '-15%'], y: ['-10%', '12%', '-10%'] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-1/4 left-1/4 w-[420px] h-[420px] rounded-full bg-[#C95B2B]/20 blur-[110px]"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: ['15%', '-15%', '15%'], y: ['10%', '-12%', '10%'] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-1/4 right-1/4 w-[420px] h-[420px] rounded-full bg-[#E5A93B]/18 blur-[110px]"
        />

        {/* Animated Architectural Corner Hairlines */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-30%', '130%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-24 left-0 w-1/2 h-px bg-gradient-to-r from-transparent via-[#E5A93B]/65 to-transparent"
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: ['130%', '-30%'] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-12 left-0 w-1/2 h-px bg-gradient-to-r from-transparent via-[#C95B2B]/65 to-transparent"
        />

        {/* Centered Frosted Flagship Plaque Over Full-Bleed Gliding Wall */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-2xl mx-4 sm:mx-auto px-7 py-8 sm:px-12 sm:py-11 rounded-3xl bg-[#1B120E]/78 backdrop-blur-md border border-[#E5A93B]/35 text-center shadow-2xl"
        >
          <div className="flex items-center justify-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-semibold mb-4">
            <span className="w-6 h-px bg-[#E5A93B]" />
            <span>
              {BRAND_INFO.tagline} · Est. {BRAND_INFO.established}
            </span>
            <span className="w-6 h-px bg-[#E5A93B]" />
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-medium leading-[1.02] text-[#FFF8EE]">
            Dining, Pods{' '}
            <span className="italic font-normal text-[#E5A93B]">&amp; Celebrations</span>
          </h1>

          <SequentialText
            as="p"
            immediate
            delay={0.25}
            text="Sculptural bamboo dining pods, copper-handi Awadhi biryanis, open-air rooftop lanterns, and 500-guest gala halls at Arbit 30, Gorakhpur."
            className="mt-4 text-sm sm:text-base text-[#EEDCC8]/90 leading-relaxed max-w-lg mx-auto"
          />

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <MagneticButton
              onClick={onOpenReservation}
              className="inline-flex items-center gap-2.5 bg-[#C95B2B] hover:bg-[#B0491E] text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-colors shadow-lg cursor-pointer"
            >
              <span>Reserve Table</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>

            <Link
              to="/menu"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-[#FFF8EE] border border-white/25 px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              <span>Explore Menu</span>
              <ArrowUpRight className="w-4 h-4 text-[#E5A93B]" />
            </Link>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-center gap-4 text-[11px] uppercase tracking-[0.2em] text-[#EEDCC8]/80">
            <span>Dining {BRAND_INFO.hours.dining}</span>
            <span>·</span>
            <a
              href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 text-[#E5A93B] hover:underline"
            >
              <Phone className="w-3.5 h-3.5" />
              {BRAND_INFO.phone}
            </a>
          </div>
        </motion.div>

        {/* Bottom Hint */}
        <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[#E5A93B]/85">
          <span className="text-[9px] uppercase tracking-[0.32em] font-semibold">
            Tap any background frame to preview
          </span>
        </div>
      </section>

      {/* Lightbox for Background Exhibition Photos */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
          >
            <div onClick={(e) => e.stopPropagation()} className="relative max-w-4xl w-full">
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setLightboxItem(null)}
                className="absolute top-3 right-3 sm:-top-5 sm:-right-5 w-10 h-10 rounded-full bg-[#C95B2B] text-white flex items-center justify-center shadow-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#15100C]">
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  className="w-full max-h-[80vh] object-contain"
                />
              </div>
              <div className="mt-4 text-white">
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#E5A93B] font-semibold">
                  {lightboxItem.tag}
                </span>
                <p className="font-display text-2xl font-medium mt-0.5">{lightboxItem.title}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
