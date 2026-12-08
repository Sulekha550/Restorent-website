import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import MagneticButton from './motion/MagneticButton';
import { BRAND_INFO } from '../data/restaurantData';

const HERO_SCENES = [
  {
    code: '01',
    name: 'Rangrezza 3.0',
    title: 'Sculptural Dining Pods',
    subtitle: 'Hand-bent bamboo cocoons & sunlit travertine arches.',
    location: 'Arbit 30 · Medical College Road',
    image: '/images/bright-hero.jpg',
    route: '/dining-pods',
    spine: '#C84B24',
  },
  {
    code: '02',
    name: 'Ruhani Rooftop',
    title: 'Open-Air Twilight Terrace',
    subtitle: 'Warm pendant lanterns & bougainvillea evening breezes.',
    location: 'Park Road · Civil Lines',
    image: '/images/ambience-rooftop.jpg',
    route: '/rooftop',
    spine: '#1F6B52',
  },
  {
    code: '03',
    name: 'Grand Banquet',
    title: 'Celebrations Up To 500',
    subtitle: 'Bespoke Indian wedding receptions & milestone galas.',
    location: 'Rangrezza 3.0 · Gorakhpur',
    image: '/images/banquet-seating.jpg',
    route: '/banquet',
    spine: '#9E2A4B',
  },
  {
    code: '04',
    name: 'Garden Pergola',
    title: 'Sunlit Courtyard Deck',
    subtitle: 'Bright afternoon lunches amidst blooming pergolas.',
    location: 'Civil Lines & Arbit 30',
    image: '/images/bright-rooftop.jpg',
    route: '/menu',
    spine: '#D48A1D',
  },
];

export default function HeroSection({ onOpenReservation }) {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const ptrX = useMotionValue(0);
  const ptrY = useMotionValue(0);
  const smoothPtrX = useSpring(ptrX, { stiffness: 90, damping: 20 });
  const smoothPtrY = useSpring(ptrY, { stiffness: 90, damping: 20 });

  const tiltY = useTransform(smoothPtrX, [-0.5, 0.5], [-10, 10]);
  const tiltX = useTransform(smoothPtrY, [-0.5, 0.5], [8, -8]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const deckScrollY = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const deckScrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const deckScrollRotateX = useTransform(scrollYProgress, [0, 1], [0, 8]);

  const activeScene = HERO_SCENES[activeIdx];
  const prevIdx = (activeIdx - 1 + HERO_SCENES.length) % HERO_SCENES.length;
  const nextIdx = (activeIdx + 1) % HERO_SCENES.length;

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    ptrX.set((e.clientX - rect.left) / rect.width - 0.5);
    ptrY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        ptrX.set(0);
        ptrY.set(0);
      }}
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#FFF8EE] text-[#1E1510] pt-24 sm:pt-28 pb-6"
    >
      {/* Layer 1: Scroll-Parallax Bright Full-Bleed Widescreen HD Scene */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgScrollY }}
        className="pointer-events-none absolute -inset-y-8 inset-x-0"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activeScene.image}
            src={activeScene.image}
            alt={activeScene.title}
            decoding="sync"
            fetchPriority="high"
            initial={{ opacity: 0.45 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.45 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Seamless Sunlit Asymmetric Silk Veil (Left readability, Right 100% vibrant photography) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFF8EE]/95 via-[#FFF8EE]/72 to-[#FFF8EE]/10 lg:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FFF8EE]/90 via-[#FFF8EE]/35 to-transparent" />
      </motion.div>

      {/* Subtle Floating Particle Passage (Capped at 14 motes, honors reduced-motion) */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
          {Array.from({ length: 14 }, (_, i) => (
            <motion.span
              key={i}
              style={{
                left: `${8 + ((i * 7) % 86)}%`,
                top: `${12 + ((i * 11) % 76)}%`,
                width: i % 3 === 0 ? 5 : 3,
                height: i % 3 === 0 ? 5 : 3,
              }}
              animate={{
                y: [-14, 14, -14],
                x: [-8, 8, -8],
                opacity: [0.2, 0.65, 0.2],
              }}
              transition={{
                duration: 5 + (i % 4) * 1.4,
                delay: (i % 5) * 0.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[#E5A93B]/70"
            />
          ))}
        </div>
      )}

      {/* Main Content Stage */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 md:px-14 my-auto py-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left: Kinetic Editorial Typography (No Boxy Card!) */}
        <div className="lg:col-span-6 space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 bg-white/90 backdrop-blur-md border border-[#E6D5BE] px-4 py-1.5 rounded-full shadow-sm"
          >
            <motion.span
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C84B24]" />
            </motion.span>
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#C84B24] font-bold">
              Gorakhpur · Est. 2018 · Luxury Indian Dining
            </span>
          </motion.div>

          {/* Staggered Masked Line-by-Line Reveal */}
          <h1 className="font-display text-5xl sm:text-6xl xl:text-[4.5rem] font-semibold leading-[1.1] text-[#1E1510]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                Where Indian
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                Heritage Meets
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2 pr-2">
              <motion.span
                className="block italic font-normal bg-gradient-to-r from-[#C84B24] via-[#D97724] to-[#1F6B52] bg-clip-text text-transparent"
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                Sculptural Dining
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32 }}
            className="text-sm sm:text-base md:text-lg text-[#3D2B20] leading-relaxed max-w-xl"
          >
            Curved bamboo dining pods at Rangrezza 3.0, sunlit lunches, Ruhani Rooftop evenings, and 500-guest celebrations crafted with warmth.
          </motion.p>

          {/* Animated CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4 }}
            className="flex flex-wrap items-center gap-3.5 pt-1"
          >
            <MagneticButton
              onClick={onOpenReservation}
              className="relative overflow-hidden inline-flex items-center gap-2.5 bg-gradient-to-r from-[#C84B24] via-[#D96B27] to-[#E5A93B] text-white px-7 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-bold shadow-[0_14px_34px_rgba(200,75,36,0.32)] cursor-pointer"
            >
              <Calendar className="w-4 h-4 relative z-10" />
              <span className="relative z-10">Reserve Your Table</span>
            </MagneticButton>

            <Link
              to="/menu"
              className="inline-flex items-center gap-2 bg-white/95 hover:bg-[#1E1510] hover:text-white text-[#1E1510] border border-[#DECBB3] px-7 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-bold shadow-md transition-colors"
            >
              <span>Explore Menu</span>
              <ArrowRight className="w-4 h-4 text-[#C84B24]" />
            </Link>
          </motion.div>

          {/* Contact & Hours Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-wrap items-center gap-5 pt-2 text-xs uppercase tracking-[0.18em] text-[#4E3D31] font-semibold"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C84B24]" />
              {activeScene.location}
            </span>
            <a
              href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 text-[#1F6B52] hover:underline font-bold"
            >
              <Phone className="w-3.5 h-3.5" />
              {BRAND_INFO.phone}
            </a>
          </motion.div>
        </div>

        {/* Right: Curved 3D Orbiting Gallery Arc (Scroll & Cursor Reactive) */}
        <motion.div
          style={
            prefersReducedMotion
              ? { perspective: 1800 }
              : {
                  y: deckScrollY,
                  scale: deckScrollScale,
                  rotateX: deckScrollRotateX,
                  perspective: 1800,
                }
          }
          className="lg:col-span-6 relative h-[390px] sm:h-[450px] flex items-center justify-center"
        >
          {/* Peeking Left 3D Wing Card */}
          <motion.button
            type="button"
            onClick={() => setActiveIdx(prevIdx)}
            aria-label={`View ${HERO_SCENES[prevIdx].name}`}
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [-6, 6, -6], rotateZ: -9, rotateY: 16 }
            }
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.04, x: -12 }}
            className="hidden sm:block absolute left-2 xl:left-4 w-[210px] h-[290px] rounded-2xl overflow-hidden border-2 border-white/90 shadow-2xl cursor-pointer opacity-85 hover:opacity-100 origin-bottom-right"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <img
              src={HERO_SCENES[prevIdx].image}
              alt={HERO_SCENES[prevIdx].name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.2em] text-[#E5A93B] font-bold">
              {HERO_SCENES[prevIdx].code} · {HERO_SCENES[prevIdx].name}
            </span>
          </motion.button>

          {/* Peeking Right 3D Wing Card */}
          <motion.button
            type="button"
            onClick={() => setActiveIdx(nextIdx)}
            aria-label={`View ${HERO_SCENES[nextIdx].name}`}
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [6, -6, 6], rotateZ: 9, rotateY: -16 }
            }
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.04, x: 12 }}
            className="hidden sm:block absolute right-2 xl:right-4 w-[210px] h-[290px] rounded-2xl overflow-hidden border-2 border-white/90 shadow-2xl cursor-pointer opacity-85 hover:opacity-100 origin-bottom-left"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <img
              src={HERO_SCENES[nextIdx].image}
              alt={HERO_SCENES[nextIdx].name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.2em] text-[#E5A93B] font-bold">
              {HERO_SCENES[nextIdx].code} · {HERO_SCENES[nextIdx].name}
            </span>
          </motion.button>

          {/* Center Front 3D Interactive Spotlight Folio */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }
            }
            className="relative z-20 w-[280px] sm:w-[330px] h-[360px] sm:h-[420px] rounded-r-3xl rounded-l-md shadow-[0_32px_75px_rgba(30,21,16,0.34)] border-2 border-white bg-[#FFFDF8]"
          >
            {/* Colored Book/Folio Spine */}
            <div
              style={{ backgroundColor: activeScene.spine }}
              className="absolute inset-y-0 left-0 w-3 rounded-l-md"
            />

            <div className="relative h-full pl-3 flex flex-col justify-between overflow-hidden rounded-r-3xl">
              <div className="relative flex-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeScene.image}
                    src={activeScene.image}
                    alt={activeScene.title}
                    decoding="sync"
                    initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                    exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/92 backdrop-blur-md text-[10px] uppercase tracking-[0.2em] text-[#C84B24] font-bold shadow">
                  {activeScene.code} · {activeScene.name}
                </span>
              </div>

              <div className="p-4 sm:p-5 bg-[#FFFDF8] flex items-center justify-between gap-3 border-t border-[#EFE3D2]">
                <div className="min-w-0">
                  <p className="font-display text-lg sm:text-xl font-semibold text-[#1E1510] truncate">
                    {activeScene.title}
                  </p>
                  <p className="text-xs text-[#5C4436] truncate mt-0.5">{activeScene.subtitle}</p>
                </div>

                <Link
                  to={activeScene.route}
                  aria-label={`Open ${activeScene.name}`}
                  className="w-10 h-10 rounded-full bg-[#1E1510] hover:bg-[#C84B24] text-white flex items-center justify-center shrink-0 transition-colors shadow"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Interactive Navigation & Wing Switcher Bar */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 md:px-14 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 bg-white/88 backdrop-blur-md p-1.5 rounded-full border border-[#E4D5C1] shadow-md">
          {HERO_SCENES.map((scene, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={scene.code}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative px-3.5 py-1.5 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                  isActive ? 'text-white' : 'text-[#4E3D31] hover:text-[#1E1510]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="hero-wing-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#1E1510]"
                  />
                )}
                <span className="relative z-10">
                  {scene.code} · {scene.name}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveIdx(prevIdx)}
            aria-label="Previous featured wing"
            className="w-9 h-9 rounded-full bg-white/90 hover:bg-[#C84B24] hover:text-white text-[#1E1510] border border-[#E4D5C1] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setActiveIdx(nextIdx)}
            aria-label="Next featured wing"
            className="w-9 h-9 rounded-full bg-white/90 hover:bg-[#C84B24] hover:text-white text-[#1E1510] border border-[#E4D5C1] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
