import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CalendarDays, Compass, Lamp, ShieldCheck, Sparkles, Users } from 'lucide-react';
import SequentialText from '../motion/SequentialText';
import MagneticButton from '../motion/MagneticButton';

/* Full-Width Luxury Featured Spread (12 Columns — Clean Parallax & Calm Floating Panel) */
export function FeaturedDiningSpread({ item, onExplore, onBook }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <motion.article
      ref={ref}
      id={item.id}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-[36px] overflow-hidden bg-[#140D09] text-[#FAF5EB] border border-[#E5A93B]/30 shadow-[0_24px_70px_-20px_rgba(20,13,9,0.45)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Large Panoramic Photograph with Subtle Parallax & Hover Zoom */}
        <div className="lg:col-span-7 relative min-h-[320px] sm:min-h-[430px] overflow-hidden">
          <motion.div style={{ y: bgY }} className="absolute -inset-8">
            <img
              src={item.primaryImage}
              alt={item.name}
              loading="lazy"
              className="w-full h-full object-cover img-vibrant transition-transform duration-1000 group-hover:scale-105"
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140D09]/80 via-transparent to-black/15 lg:bg-gradient-to-r lg:from-transparent lg:to-[#140D09]/40"
          />

          {/* Top Left Code Pill */}
          <span className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-[#140D09]/80 backdrop-blur-md border border-[#E5A93B]/45 text-[10px] uppercase tracking-[0.24em] text-[#E5A93B] font-bold">
            {item.code} · {item.seatingStyle}
          </span>

          {/* Floating Close-Up Preview */}
          <div className="hidden sm:block absolute bottom-6 right-6 w-44 rounded-2xl bg-[#140D09]/90 backdrop-blur-md p-2 border border-[#E5A93B]/35 shadow-2xl">
            <div className="aspect-[16/10] rounded-xl overflow-hidden">
              <img
                src={item.secondaryImage}
                alt={item.detailCaption}
                loading="lazy"
                className="w-full h-full object-cover img-vibrant transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mt-1.5 px-1 text-[10px] text-[#EEDCC8]/85 leading-snug line-clamp-2">
              {item.detailCaption}
            </p>
          </div>
        </div>

        {/* Calm Editorial Copy Side */}
        <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#E5A93B] font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              {item.subtitle}
            </span>
            <h3 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-white leading-[1.06]">
              {item.name}
            </h3>

            <SequentialText
              as="p"
              text={item.simpleExplanation}
              className="mt-4 text-sm sm:text-base text-[#FAF5EB]/90 leading-relaxed"
            />

            <p className="mt-3 text-xs sm:text-sm text-[#EEDCC8]/75 leading-relaxed">
              {item.interiorDetails}
            </p>

            {/* Clean Hover-Revealed Quick Specs */}
            <div className="mt-6 pt-5 border-t border-white/10 space-y-2.5 text-xs text-[#EEDCC8]/85">
              <p className="flex items-start gap-2.5">
                <Lamp className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
                <span>{item.ambienceLighting}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Users className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
                <span>{item.suitableOccasions}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
                <span>{item.privacyExperience}</span>
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton
              onClick={() => onBook(item)}
              className="inline-flex items-center gap-2 bg-[#E5A93B] hover:bg-[#D4972A] text-[#140D09] px-6 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-bold shadow-xl transition-colors cursor-pointer"
            >
              <CalendarDays className="w-4 h-4" />
              <span>Book This Dining Space</span>
            </MagneticButton>
            <button
              type="button"
              onClick={() => onExplore(item)}
              className="inline-flex items-center gap-2 border border-white/20 hover:border-[#E5A93B] text-white hover:text-[#E5A93B] px-5 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer"
            >
              <Compass className="w-4 h-4 text-[#E5A93B]" />
              <span>Explore Dining Experience</span>
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* Asymmetric Magazine Showcase Tile (Alternating 5-col Arched & 7-col Wide Frames with Hover Detail Drawer) */
export function AsymmetricDiningTile({ item, variant = 'wide', dark = false, revealFrom = 'bottom', onExplore, onBook }) {
  const isArched = variant === 'arched';
  const isFull = variant === 'full';
  const spanClass = isFull ? 'lg:col-span-12' : isArched ? 'lg:col-span-5' : 'lg:col-span-7';
  const initialMotion =
    revealFrom === 'left'
      ? { opacity: 0, x: -36 }
      : revealFrom === 'right'
        ? { opacity: 0, x: 36 }
        : { opacity: 0, y: 36 };

  return (
    <motion.article
      id={item.id}
      initial={initialMotion}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`${spanClass} group relative overflow-hidden transition-all duration-500 flex flex-col justify-between ${
        isArched ? 'rounded-t-[200px] rounded-b-[32px]' : 'rounded-[32px]'
      } ${
        dark
          ? 'bg-[#170E0A] text-[#FAF5EB] border border-[#E5A93B]/30 hover:border-[#E5A93B] shadow-2xl'
          : 'bg-[#FFFDF9] text-[#1E1510] border border-[#E2D2BC] hover:border-[#C95B2B] shadow-[0_18px_50px_-20px_rgba(30,21,16,0.16)]'
      }`}
    >
      {/* Image Canvas with Smooth Zoom + Hover Reveal Inset */}
      <div className={`relative overflow-hidden ${isFull ? 'aspect-[16/8]' : isArched ? 'aspect-[4/3.6]' : 'aspect-[16/10]'}`}>
        <img
          src={item.primaryImage}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover img-vibrant transition-transform duration-1000 group-hover:scale-105"
        />

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            dark
              ? 'bg-gradient-to-t from-[#170E0A] via-[#170E0A]/20 to-black/15'
              : 'bg-gradient-to-t from-black/75 via-transparent to-black/15'
          }`}
        />

        {/* Subtle Secondary Interior Inset Appearing Smoothly on Hover */}
        <div
          className={`hidden sm:block absolute bottom-4 right-4 w-36 rounded-2xl p-1.5 border shadow-2xl transition-all duration-500 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 ${
            dark ? 'bg-[#170E0A]/90 border-[#E5A93B]/45' : 'bg-[#FFFDF9]/95 border-[#DFD1BE]'
          }`}
        >
          <img
            src={item.secondaryImage}
            alt={item.detailCaption}
            loading="lazy"
            className="w-full aspect-[16/10] object-cover rounded-xl img-vibrant"
          />
        </div>

        {/* Clean Title Overlay */}
        <div className="absolute bottom-5 left-6 right-6 text-white">
          <span className="text-[10px] uppercase tracking-[0.24em] text-[#E5A93B] font-bold block">
            {item.code} · {item.seatingStyle}
          </span>
          <h3 className="mt-1 font-display text-2xl sm:text-4xl font-semibold leading-tight">
            {item.name}
          </h3>
        </div>
      </div>

      {/* Crisp Luxury Copy & Interactive Actions */}
      <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
        <div>
          <p className={`text-sm sm:text-base leading-relaxed ${dark ? 'text-[#FAF5EB]/90' : 'text-[#3D2E24]'}`}>
            {item.simpleExplanation}
          </p>

          <div
            className={`mt-4 pt-4 border-t grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs ${
              dark ? 'border-white/10 text-[#EEDCC8]/80' : 'border-[#F0E3D1] text-[#5C4636]'
            }`}
          >
            <div>
              <span className={`block text-[10px] uppercase tracking-[0.18em] font-bold ${dark ? 'text-[#E5A93B]' : 'text-[#B84A24]'}`}>
                Lights &amp; Mood
              </span>
              <p className="mt-1 leading-relaxed line-clamp-2">{item.ambienceLighting}</p>
            </div>
            <div>
              <span className={`block text-[10px] uppercase tracking-[0.18em] font-bold ${dark ? 'text-[#E5A93B]' : 'text-[#B84A24]'}`}>
                Best For
              </span>
              <p className="mt-1 leading-relaxed line-clamp-2">{item.suitableOccasions}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <MagneticButton
            onClick={() => onBook(item)}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[11px] uppercase tracking-[0.18em] font-bold transition-colors cursor-pointer ${
              dark
                ? 'bg-[#E5A93B] hover:bg-[#D4972A] text-[#170E0A]'
                : 'bg-[#1B120E] hover:bg-[#C95B2B] text-white'
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5" />
            <span>Book This Dining Space</span>
          </MagneticButton>
          <button
            type="button"
            onClick={() => onExplore(item)}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold border transition-colors cursor-pointer ${
              dark
                ? 'border-white/20 text-[#EEDCC8] hover:border-[#E5A93B] hover:text-[#E5A93B]'
                : 'border-[#DFD1BE] text-[#4E3D31] hover:border-[#B84A24] hover:text-[#B84A24]'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Explore Dining Experience</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
