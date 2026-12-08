import React, { useRef, useState } from 'react';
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
  ArrowDown,
  ArrowRight,
  Calendar,
  Flame,
  Layers,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import MagneticButton from './motion/MagneticButton';
import { BRAND_INFO } from '../data/restaurantData';

const DISH_LAYERS = [
  {
    code: '01',
    name: 'Ceramic Plate',
    caption: 'Hand-glazed stoneware plinth with recessed copper bezel.',
  },
  {
    code: '02',
    name: 'Signature Dish',
    caption: 'Slow-finished saffron & charcoal-kissed Awadhi delicacy.',
  },
  {
    code: '03',
    name: 'Floating Herbs',
    caption: 'Fresh mint, coriander sprigs & whole roasted spices in orbit.',
  },
  {
    code: '04',
    name: 'Spice & Steam',
    caption: 'Warm rising aroma wisps and golden saffron motes.',
  },
  {
    code: '05',
    name: 'Ambient Light',
    caption: 'Controlled copper-amber keylight sweep across the table.',
  },
];

const HERB_ORBITS = [
  { id: 'h1', label: 'Saffron', top: '12%', left: '14%', delay: 0, dur: 6.2 },
  { id: 'h2', label: 'Cardamom', top: '18%', right: '10%', delay: 0.8, dur: 7.1 },
  { id: 'h3', label: 'Fresh Mint', bottom: '16%', left: '10%', delay: 0.4, dur: 6.8 },
  { id: 'h4', label: 'Star Anise', bottom: '14%', right: '14%', delay: 1.1, dur: 7.5 },
];

const SPICE_MOTES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${10 + ((i * 6.5) % 80)}%`,
  top: `${15 + ((i * 9) % 70)}%`,
  size: i % 3 === 0 ? 4.5 : 2.5,
  dur: 5 + (i % 4) * 1.4,
  delay: (i % 5) * 0.45,
}));

export default function HeroSection({ onOpenReservation }) {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeLayer, setActiveLayer] = useState(1);
  const [wireframe, setWireframe] = useState(false);

  const ptrX = useMotionValue(0);
  const ptrY = useMotionValue(0);
  const smoothPtrX = useSpring(ptrX, { stiffness: 90, damping: 20 });
  const smoothPtrY = useSpring(ptrY, { stiffness: 90, damping: 20 });

  const tiltY = useTransform(smoothPtrX, [-0.5, 0.5], [-12, 12]);
  const tiltX = useTransform(smoothPtrY, [-0.5, 0.5], [10, -10]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 85, damping: 22 });

  // Scroll-driven 3D layer separation & camera approach
  const cameraScale = useTransform(smoothScroll, [0, 0.55, 1], [1, 1.08, 0.94]);
  const plateY = useTransform(smoothScroll, [0, 1], [0, 42]);
  const dishY = useTransform(smoothScroll, [0, 1], [0, -18]);
  const herbsY = useTransform(smoothScroll, [0, 1], [0, -56]);
  const ringRotateZ = useTransform(smoothScroll, [0, 1], [0, 45]);
  const bgGridY = useTransform(smoothScroll, [0, 1], [0, 64]);
  const horizonY = useTransform(smoothScroll, [0, 1], [0, -36]);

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
      onMouseLeave={() => {
        ptrX.set(0);
        ptrY.set(0);
      }}
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#2A1C14] text-[#F6F1E7] pt-24 sm:pt-28 pb-6"
    >
      {/* 3D Translucent Orbital, Copper-Gold & Moving Perspective Grid Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.img
          src="/images/gal-interiors-4.jpg"
          alt=""
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1, 1.07, 1], x: [-12, 12, -12] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 22, repeat: Infinity, ease: 'easeInOut' }
          }
          className="w-full h-full object-cover opacity-60 brightness-125 saturate-115"
        />

        {/* Transparent Warm Burnt-Copper & Golden-Amber Volumetric Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_44%,rgba(229,169,59,0.24)_0%,rgba(201,91,43,0.14)_34%,rgba(42,28,20,0.36)_78%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(229,169,59,0.22)_0%,transparent_55%)]" />

        {/* Continuously Drifting Golden Light Sweep */}
        {!prefersReducedMotion && (
          <motion.div
            animate={{ x: ['-25%', '25%', '-25%'], opacity: [0.3, 0.65, 0.3] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -inset-y-24 -left-1/4 w-[150%] bg-[radial-gradient(ellipse_at_center,rgba(245,196,94,0.26)_0%,rgba(201,91,43,0.12)_35%,transparent_68%)]"
          />
        )}

        {/* Precision Dot-Matrix & Circuit-Trace Overlay (BotBlox-Inspired) */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: 'radial-gradient(rgba(246,241,231,0.35) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        {!prefersReducedMotion && (
          <div className="absolute inset-0 overflow-hidden opacity-45">
            <motion.div
              animate={{ x: ['-100%', '120%'] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: 'linear' }}
              className="absolute top-[28%] left-0 w-56 h-[1.5px] bg-gradient-to-r from-transparent via-[#E04F33] to-[#F5C45E] shadow-[0_0_12px_rgba(224,79,51,0.85)]"
            />
            <motion.div
              animate={{ x: ['120%', '-100%'] }}
              transition={{ duration: 9.5, repeat: Infinity, ease: 'linear', delay: 1.4 }}
              className="absolute top-[66%] left-0 w-72 h-[1.5px] bg-gradient-to-r from-transparent via-[#F5C45E] to-[#E04F33] shadow-[0_0_12px_rgba(245,196,94,0.8)]"
            />
            <motion.div
              animate={{ y: ['-100%', '120%'] }}
              transition={{ duration: 8.5, repeat: Infinity, ease: 'linear', delay: 0.8 }}
              className="absolute left-[22%] top-0 h-48 w-[1.5px] bg-gradient-to-b from-transparent via-[#E04F33] to-transparent shadow-[0_0_10px_rgba(224,79,51,0.8)]"
            />
          </div>
        )}

        {/* 3D Perspective Moving Floor Grid */}
        <div
          className="absolute inset-x-0 bottom-0 h-[55%] overflow-hidden opacity-30"
          style={{ perspective: '850px' }}
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { backgroundPositionY: ['0px', '64px'] }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 3.5, repeat: Infinity, ease: 'linear' }
            }
            className="w-full h-[180%] origin-bottom"
            style={{
              transform: 'rotateX(68deg)',
              backgroundImage:
                'linear-gradient(to right, rgba(245,196,94,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,196,94,0.5) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
          />
        </div>

        {/* Floating 3D Tilted Translucent Glass Rings */}
        {!prefersReducedMotion && (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ perspective: '1100px' }}
          >
            <motion.div
              animate={{
                rotateX: [62, 68, 62],
                rotateY: [-18, 18, -18],
                rotateZ: [0, 360],
              }}
              transition={{
                rotateX: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
                rotateY: { duration: 14, repeat: Infinity, ease: 'easeInOut' },
                rotateZ: { duration: 28, repeat: Infinity, ease: 'linear' },
              }}
              className="w-[62vw] max-w-[780px] aspect-square rounded-full border border-[#F5C45E]/40 bg-[#F5C45E]/[0.03] backdrop-blur-[1px] shadow-[0_0_60px_rgba(245,196,94,0.14)]"
            />
            <motion.div
              animate={{
                rotateX: [70, 58, 70],
                rotateY: [22, -22, 22],
                rotateZ: [360, 0],
              }}
              transition={{
                rotateX: { duration: 12, repeat: Infinity, ease: 'easeInOut' },
                rotateY: { duration: 16, repeat: Infinity, ease: 'easeInOut' },
                rotateZ: { duration: 22, repeat: Infinity, ease: 'linear' },
              }}
              className="absolute w-[44vw] max-w-[540px] aspect-square rounded-full border border-dashed border-[#F6F1E7]/35 bg-[#C95B2B]/[0.03]"
            />
          </div>
        )}

        {/* Luminous Orbital Horizon Curvature & Atmospheric Rim Glow */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: horizonY }}
          className="absolute -bottom-[56%] left-1/2 -translate-x-1/2 w-[150vw] max-w-[1900px] aspect-square rounded-full border border-[#F5C45E]/55 bg-[radial-gradient(circle_at_50%_0%,rgba(245,196,94,0.34)_0%,rgba(201,91,43,0.18)_18%,rgba(42,28,20,0.60)_48%)] shadow-[0_-32px_150px_rgba(245,196,94,0.36)]"
        />

        {/* Continuously Rotating Concentric Orbital Rings with Glowing Nodes */}
        <motion.div
          style={prefersReducedMotion ? undefined : { rotate: ringRotateZ }}
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={prefersReducedMotion ? undefined : { duration: 48, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 right-[-12%] -translate-y-1/2 w-[72vw] max-w-[920px] aspect-square rounded-full border border-dashed border-[#F5C45E]/38"
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#F5C45E] shadow-[0_0_16px_rgba(245,196,94,0.9)]" />
          <span className="absolute bottom-[14%] left-[14%] w-2 h-2 rounded-full bg-[#F6F1E7]/85 shadow-[0_0_12px_rgba(246,241,231,0.8)]" />
        </motion.div>
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: -360 }}
          transition={prefersReducedMotion ? undefined : { duration: 34, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 right-[-4%] -translate-y-1/2 w-[54vw] max-w-[680px] aspect-square rounded-full border border-[#F6F1E7]/20"
        >
          <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#E5A93B] shadow-[0_0_14px_rgba(229,169,59,0.9)]" />
        </motion.div>

        {/* Technical Measurement Ticks & Hairline Rules */}
        <div className="hidden md:block absolute top-24 left-8 right-8 h-px bg-gradient-to-r from-[#D4AF37]/30 via-[#F6F1E7]/10 to-[#D4AF37]/30" />
        <div className="hidden md:flex absolute top-26 left-8 right-8 justify-between text-[9px] font-mono uppercase tracking-[0.28em] text-[#D4AF37]/60">
          <span>26.8467° N · 80.9462° E // LUCKNOW</span>
          <span>SYS.ORBITAL // RANGREZZA-01</span>
        </div>
        <div className="hidden md:flex absolute bottom-14 left-8 right-8 justify-between text-[9px] font-mono uppercase tracking-[0.26em] text-[#F6F1E7]/35">
          <span>+ 00.00 / ELEVATION</span>
          <span>GRID // 72PX · GOLD-CHARCOAL</span>
        </div>
      </div>

      {/* Natural Steam & Fine Floating Spice/Dust Motes */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
          {SPICE_MOTES.map((mote) => (
            <motion.span
              key={mote.id}
              style={{
                left: mote.left,
                top: mote.top,
                width: mote.size,
                height: mote.size,
              }}
              animate={{
                y: [18, -32, 18],
                x: [-6, 8, -6],
                opacity: [0.15, 0.7, 0.15],
              }}
              transition={{
                duration: mote.dur,
                delay: mote.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[#E5A93B]/75"
            />
          ))}
        </div>
      )}

      {/* Main Split Editorial & 3D Culinary Centerpiece Stage */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 md:px-14 my-auto py-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Oversized Editorial Typography + Utility Labels + CTAs */}
        <div className="lg:col-span-6 space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 bg-white/[0.06] backdrop-blur-md border border-[#E5A93B]/35 px-4 py-1.5 rounded-full"
          >
            <span className="w-2 h-2 bg-[#C95B2B] inline-block" />
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#E5A93B] font-bold">
              Rangrezza 3.0 · Gorakhpur · Est. 2018
            </span>
          </motion.div>

          <h1 className="font-display text-5xl sm:text-6xl xl:text-[4.6rem] font-semibold leading-[1.08] text-[#F6F1E7]">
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
                className="block italic font-normal text-[#E5A93B]"
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                Sculptural Dining
              </motion.span>
            </span>
          </h1>

          <div className="h-[1px] w-24 bg-gradient-to-r from-[#C95B2B] to-transparent" />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="text-sm sm:text-base md:text-lg text-[#EEDCC8]/85 leading-relaxed max-w-xl"
          >
            Slow-finished copper-handi cuisine, sculptural bamboo dining pods at Arbit 30, and open-air evenings at Ruhani Rooftop.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4 }}
            className="flex flex-wrap items-center gap-3.5 pt-1"
          >
            <MagneticButton
              onClick={onOpenReservation}
              className="inline-flex items-center gap-2.5 bg-[#C95B2B] hover:bg-[#B0491E] text-white px-7 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-bold shadow-[0_14px_34px_rgba(201,91,43,0.35)] transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#E5A93B]" />
              <span>Book a Table</span>
            </MagneticButton>

            <Link
              to="/menu"
              className="inline-flex items-center gap-2 bg-white/[0.07] hover:bg-[#E5A93B] hover:text-[#120C09] text-[#F6F1E7] border border-white/20 px-7 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-bold transition-colors"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Utility Info */}
          <div className="flex flex-wrap items-center gap-5 pt-2 text-[11px] uppercase tracking-[0.2em] text-[#EEDCC8]/70">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#E5A93B]" />
              {BRAND_INFO.locations[0].shortAddress}
            </span>
            <a
              href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 text-[#E5A93B] hover:underline font-semibold"
            >
              <Phone className="w-3.5 h-3.5" />
              {BRAND_INFO.phone}
            </a>
          </div>
        </div>

        {/* Right: Dimensional 5-Layer 3D Ceramic Plate & Gourmet Dish Centerpiece */}
        <motion.div
          style={
            prefersReducedMotion
              ? { perspective: 1800 }
              : { scale: cameraScale, perspective: 1800 }
          }
          className="lg:col-span-6 relative h-[390px] sm:h-[470px] flex flex-col items-center justify-center"
        >
          {/* Floating Steam Behind Centerpiece */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              animate={{ y: [0, -22, 0], opacity: [0.22, 0.45, 0.22], scale: [0.95, 1.08, 0.95] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute top-4 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(246,241,231,0.18)_0%,transparent_70%)] blur-2xl"
            />
          )}

          {/* 3D Interactive Centerpiece Stage */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }
            }
            className="relative w-[290px] sm:w-[370px] h-[290px] sm:h-[370px] flex items-center justify-center"
          >
            {/* Layer 05: Outer Concentric Orbital Copper Rail */}
            <motion.div
              style={prefersReducedMotion ? undefined : { rotateZ: ringRotateZ }}
              className="pointer-events-none absolute -inset-5 rounded-full border border-dashed border-[#E5A93B]/35"
            />
            <motion.div
              animate={prefersReducedMotion ? undefined : { rotateZ: [360, 0] }}
              transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute -inset-1 rounded-full border border-[#C95B2B]/40"
            />

            {/* Layer 01: 3D Ceramic Stoneware Plate Rim */}
            <motion.div
              style={prefersReducedMotion ? undefined : { y: plateY, transform: 'translateZ(-18px)' }}
              className={`absolute inset-0 rounded-full transition-all duration-500 ${wireframe
                  ? 'border-2 border-[#E5A93B]/70 bg-transparent'
                  : 'bg-gradient-to-br from-[#F4EDE2] via-[#DDD0BE] to-[#B7A28A] p-4 shadow-[0_35px_80px_rgba(0,0,0,0.75)] border border-white/60'
                }`}
            >
              {/* Recessed Inner Copper Ring */}
              <div
                className={`w-full h-full rounded-full ${wireframe
                    ? 'border border-dashed border-[#C95B2B]'
                    : 'bg-[#1F140E] border-2 border-[#C95B2B]/65 shadow-inner'
                  }`}
              />
            </motion.div>

            {/* Layer 02: Signature Plated Gourmet Dish (Unique Image: chef-special.jpg) */}
            <motion.div
              style={prefersReducedMotion ? undefined : { y: dishY, transform: 'translateZ(20px)' }}
              className={`relative w-[78%] h-[78%] rounded-full overflow-hidden shadow-2xl border-2 ${wireframe ? 'border-[#E5A93B] bg-[#120C09]/80' : 'border-[#E5A93B]/70'
                }`}
            >
              <img
                src="/images/chef-special.jpg"
                alt="Rangrezza Signature Copper-Handi Delicacy"
                decoding="sync"
                fetchPriority="high"
                className={`w-full h-full object-cover transition-opacity duration-500 ${wireframe ? 'opacity-25 grayscale' : 'opacity-100'
                  }`}
              />

              {/* Warm Cinematic Light Sweep Across Dish */}
              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  animate={{ x: ['-120%', '220%'] }}
                  transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 3.2, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#E5A93B]/30 to-transparent -skew-x-12"
                />
              )}
            </motion.div>

            {/* Layer 03: Floating Fresh Herbs & Spices Orbiting in 3D Depth */}
            {HERB_ORBITS.map((herb) => (
              <motion.div
                key={herb.id}
                style={{
                  top: herb.top,
                  bottom: herb.bottom,
                  left: herb.left,
                  right: herb.right,
                  y: prefersReducedMotion ? 0 : herbsY,
                  transform: 'translateZ(48px)',
                }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [-6, 6, -6], rotateZ: [-4, 4, -4] }
                }
                transition={{
                  duration: herb.dur,
                  delay: herb.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="hidden sm:flex items-center gap-1.5 absolute px-3 py-1 rounded-full bg-[#1C120D]/90 backdrop-blur-md border border-[#E5A93B]/45 text-[10px] uppercase tracking-[0.16em] text-[#F6F1E7] font-semibold shadow-xl"
              >
                <Sparkles className="w-3 h-3 text-[#E5A93B]" />
                <span>{herb.label}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Interactive Layer Caption & Wireframe Switcher */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
            {DISH_LAYERS.map((layer, idx) => {
              const isActive = idx === activeLayer;
              return (
                <button
                  key={layer.code}
                  type="button"
                  onClick={() => setActiveLayer(idx)}
                  className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.16em] font-bold border transition-colors cursor-pointer ${isActive
                      ? 'bg-[#E5A93B] border-[#E5A93B] text-[#120C09]'
                      : 'bg-white/5 border-white/15 text-[#EEDCC8]/75 hover:border-[#E5A93B]'
                    }`}
                >
                  {layer.code} · {layer.name}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setWireframe((w) => !w)}
              aria-label="Toggle 3D wireframe inspection"
              className="px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.16em] font-bold border border-[#C95B2B]/60 text-[#E5A93B] hover:bg-[#C95B2B] hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1"
            >
              <Layers className="w-3 h-3" />
              <span>{wireframe ? 'Solid' : 'Wire'}</span>
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={DISH_LAYERS[activeLayer].code}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="mt-2.5 text-xs text-[#EEDCC8]/75 text-center max-w-sm"
            >
              <Flame className="w-3 h-3 text-[#C95B2B] inline mr-1.5" />
              {DISH_LAYERS[activeLayer].caption}
            </motion.p>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Bottom Animated Scroll Indicator */}
      <div className="relative z-10 flex justify-center pt-2">
        <button
          type="button"
          onClick={() =>
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-[#EEDCC8]/75 hover:text-[#E5A93B] transition-colors cursor-pointer"
        >
          <span>Scroll To Separate Layers</span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-3.5 h-3.5 text-[#E5A93B]" />
          </motion.span>
        </button>
      </div>
    </section>
  );
}
