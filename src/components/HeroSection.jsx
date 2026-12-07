import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Calendar, MapPin, Phone, Sparkles } from 'lucide-react';
import MagneticButton from './motion/MagneticButton';
import { BRAND_INFO } from '../data/restaurantData';

const HERO_SCENES = [
  {
    code: '01',
    name: 'Rangrezza 3.0',
    title: 'Sculptural Dining Pods',
    location: 'Arbit 30 · Medical College Road',
    image: '/images/bright-hero.jpg',
    route: '/dining-pods',
    accent: 'text-[#C84B24]',
  },
  {
    code: '02',
    name: 'Ruhani Rooftop',
    title: 'Open-Air Twilight Terrace',
    location: 'Park Road · Civil Lines',
    image: '/images/ambience-rooftop.jpg',
    route: '/rooftop',
    accent: 'text-[#1F6B52]',
  },
  {
    code: '03',
    name: 'Grand Banquet',
    title: 'Celebrations Up To 500 Guests',
    location: 'Rangrezza 3.0 · Gorakhpur',
    image: '/images/banquet-seating.jpg',
    route: '/banquet',
    accent: 'text-[#9E2A4B]',
  },
  {
    code: '04',
    name: 'Garden Pergola',
    title: 'Bougainvillea Rooftop Deck',
    location: 'Civil Lines & Arbit 30',
    image: '/images/bright-rooftop.jpg',
    route: '/rooftop',
    accent: 'text-[#B87314]',
  },
];

export default function HeroSection({ onOpenReservation }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeScene = HERO_SCENES[activeIdx];

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-screen w-full flex flex-col justify-end overflow-hidden bg-[#FFF6E8] pt-28 sm:pt-32 pb-8 sm:pb-12"
    >
      {/* Full-Bleed Widescreen Bright Colorful HD Photography (No Darkish Wash) */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeScene.image}
            src={activeScene.image}
            alt={activeScene.title}
            decoding="sync"
            fetchPriority="high"
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.5 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
      </div>

      {/* Bottom Interactive Container: Luminous Frosted-Ivory Card + Colorful Scene Selector */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 md:px-14 grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
        {/* Left: Luminous Frosted-Cream Editorial Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 rounded-[28px] bg-[#FFFDF8]/90 backdrop-blur-xl border border-white/90 p-6 sm:p-8 shadow-[0_24px_60px_rgba(60,28,12,0.18)] space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF0E6] border border-[#F2C6AA] text-[10px] uppercase tracking-[0.22em] text-[#C84B24] font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              Gorakhpur · Est. 2018
            </span>

            <a
              href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F6B52] hover:underline"
            >
              <Phone className="w-3.5 h-3.5" />
              {BRAND_INFO.phone}
            </a>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-semibold leading-[1.0] text-[#1E1510]">
            Where Indian Heritage{' '}
            <span className="italic font-normal text-[#C84B24]">Meets</span>{' '}
            <span className="text-[#1F6B52]">Fine Dining</span>
          </h1>

          <p className="text-sm sm:text-base text-[#4E3D31] leading-relaxed max-w-xl">
            Experience curved bamboo dining pods at Rangrezza 3.0, sunlit lunches, Ruhani Rooftop evenings, and 500-guest celebrations.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <MagneticButton
              onClick={onOpenReservation}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C84B24] via-[#D96B27] to-[#E5A93B] hover:brightness-105 text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-bold shadow-lg transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Reserve Your Table</span>
            </MagneticButton>

            <Link
              to="/menu"
              className="inline-flex items-center gap-2 bg-white hover:bg-[#1E1510] hover:text-white text-[#1E1510] border border-[#E2D2BD] px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-bold shadow-sm transition-colors"
            >
              <span>Explore Menu</span>
              <ArrowRight className="w-4 h-4 text-[#C84B24]" />
            </Link>
          </div>
        </motion.div>

        {/* Right: Colorful Frosted Wing Switcher Pills */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-2.5">
          {HERO_SCENES.map((scene, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={scene.code}
                onClick={() => setActiveIdx(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActiveIdx(idx);
                }}
                className={`relative overflow-hidden rounded-2xl p-3.5 backdrop-blur-xl border transition-all cursor-pointer shadow-lg ${
                  isActive
                    ? 'bg-[#FFFDF8] border-[#C84B24] shadow-xl -translate-y-0.5'
                    : 'bg-[#FFFDF8]/82 border-white/80 hover:bg-[#FFFDF8]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[10px] font-bold tracking-[0.2em] ${scene.accent}`}>
                    {scene.code}
                  </span>
                  <Link
                    to={scene.route}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Visit ${scene.name}`}
                    className="text-[#4E3D31] hover:text-[#C84B24] transition-colors"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <p className="font-display text-base font-semibold text-[#1E1510] mt-0.5 truncate">
                  {scene.name}
                </p>
                <p className="text-[11px] text-[#5C4436] truncate flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 shrink-0 text-[#C84B24]" />
                  <span className="truncate">{scene.title}</span>
                </p>

                {isActive && (
                  <motion.span
                    key={`home-hero-bar-${activeIdx}-${isPaused ? 'p' : 'l'}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isPaused ? 0.35 : 1 }}
                    transition={{ duration: isPaused ? 0.2 : 5.2, ease: 'linear' }}
                    style={{ transformOrigin: 'left' }}
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#C84B24] via-[#E5A93B] to-[#1F6B52]"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
