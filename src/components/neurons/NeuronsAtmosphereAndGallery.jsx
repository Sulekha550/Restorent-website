import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Sparkles,
  X,
} from 'lucide-react';
import SequentialText from '../motion/SequentialText';
import RestaurantVibeBackground from '../RestaurantVibeBackground';
import {
  ATMOSPHERE_SCENES,
  CELEBRATION_TYPES,
  EDITORIAL_GALLERY,
  WHY_CHOOSE_REASONS,
} from './neuronsData';

const GALLERY_FILTERS = ['All', 'Interior', 'Food', 'Beverages', 'Celebrations', 'Experiences'];

export function AtmosphereParallaxSection() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  const scene = ATMOSPHERE_SCENES[sceneIdx];

  return (
    <section
      ref={sectionRef}
      className="relative py-16 md:py-24 bg-[#120609] text-white overflow-hidden border-t border-[#E5A93B]/20"
    >
      <RestaurantVibeBackground variant="royal" dark />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-bold">
              05 · The Atmosphere
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-white">
              Show, Don&apos;t{' '}
              <span className="italic font-normal text-[#E5A93B]">Just Tell</span>
            </h2>
          </div>

          <SequentialText
            as="p"
            text="Explore the plush booth seating, deep burgundy architecture, and warm evening lighting inside Neurons."
            className="text-sm sm:text-base text-[#EEDCC8]/85 max-w-md leading-relaxed"
          />
        </div>

        {/* Interactive Atmosphere Zone Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {ATMOSPHERE_SCENES.map((item, idx) => {
            const isActive = idx === sceneIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSceneIdx(idx)}
                className={`px-4 py-2.5 rounded-full text-xs uppercase tracking-[0.18em] font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-[#E5A93B] border-[#E5A93B] text-[#120609] shadow-lg'
                    : 'bg-white/[0.06] border-white/15 text-[#EEDCC8] hover:border-[#E5A93B]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Cinematic Parallax Visual Frame */}
        <div className="relative rounded-[32px] overflow-hidden border border-[#E5A93B]/30 bg-[#1B080B] shadow-2xl min-h-[380px] sm:min-h-[480px] flex items-end">
          <motion.div style={{ y: bgY }} className="pointer-events-none absolute -inset-6">
            <AnimatePresence mode="wait">
              <motion.img
                key={scene.image}
                src={scene.image}
                alt={scene.title}
                initial={{ opacity: 0.35, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.8 }}
                className="w-full h-full object-cover img-vibrant"
              />
            </AnimatePresence>
          </motion.div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120609] via-[#120609]/40 to-transparent"
          />

          <div className="relative z-10 w-full p-6 sm:p-10 md:p-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-block text-[11px] uppercase tracking-[0.26em] text-[#E5A93B] font-bold mb-2">
                {scene.label}
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                {scene.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#EEDCC8]/90 leading-relaxed">
                {scene.description}
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setSceneIdx(
                    (prev) => (prev - 1 + ATMOSPHERE_SCENES.length) % ATMOSPHERE_SCENES.length
                  )
                }
                aria-label="Previous atmosphere scene"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#E5A93B] hover:text-[#120609] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setSceneIdx((prev) => (prev + 1) % ATMOSPHERE_SCENES.length)}
                aria-label="Next atmosphere scene"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#E5A93B] hover:text-[#120609] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CelebrationsSection({ onSelectPurpose }) {
  return (
    <section className="relative py-16 md:py-24 bg-[#F7EFE3] text-[#1E1510] border-b border-[#E5D6C3]">
      <RestaurantVibeBackground variant="chronicles" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#8E1C35] font-bold">
              06 · Celebrations &amp; Special Moments
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#1E1510]">
              Turn Every Gathering Into{' '}
              <span className="italic font-normal text-[#B84A24]">A Celebration</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onSelectPurpose('Birthday Celebration')}
            className="inline-flex items-center gap-2.5 bg-[#2A0C14] hover:bg-[#8E1C35] text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold shadow-md transition-colors self-start cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#E5A93B]" />
            <span>Plan A Celebration</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CELEBRATION_TYPES.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="group bg-[#FFFDF9] rounded-[28px] overflow-hidden border border-[#DFD1BE] shadow-lg flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={`w-full h-full object-cover img-vibrant transition-transform duration-700 group-hover:scale-105 ${
                    idx % 2 === 0 ? 'rotate-180-lr' : 'rotate-180-ud'
                  }`}
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#1E1510]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#5C493C] leading-relaxed">
                    {item.detail}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPurpose(item.purposeValue)}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-bold text-[#8E1C35] hover:text-[#B84A24] cursor-pointer"
                >
                  <span>Send Enquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EditorialGallerySection() {
  const [filter, setFilter] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const visibleItems =
    filter === 'All'
      ? EDITORIAL_GALLERY
      : EDITORIAL_GALLERY.filter((item) => item.category === filter);

  const openItem = lightboxIdx !== null ? visibleItems[lightboxIdx] : null;

  return (
    <section id="neurons-gallery" className="relative py-16 md:py-24 bg-[#16080B] text-white">
      <RestaurantVibeBackground variant="burgundy" dark />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-bold">
              07 · Visual Story Gallery
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-white">
              Moments Inside <span className="italic font-normal text-[#E5A93B]">Neurons</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {GALLERY_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    setLightboxIdx(null);
                  }}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer border ${
                    active
                      ? 'bg-[#E5A93B] border-[#E5A93B] text-[#16080B]'
                      : 'bg-white/[0.06] border-white/15 text-[#EEDCC8] hover:border-[#E5A93B]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical Bento Masonry Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[220px] sm:auto-rows-[240px]"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => (
              <motion.button
                layout
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className={`group relative rounded-2xl overflow-hidden border border-[#E5A93B]/25 hover:border-[#E5A93B] bg-[#240C12] text-left cursor-pointer ${
                  filter === 'All' ? item.span : 'md:col-span-2 md:row-span-1'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={`w-full h-full object-cover img-vibrant transition-transform duration-700 group-hover:scale-105 ${
                    idx % 2 === 0 ? 'rotate-180-ud-delayed' : 'rotate-180-lr-delayed'
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4 text-[#E5A93B]" />
                </div>
                <div className="absolute bottom-3.5 left-4 right-4">
                  <span className="text-[9px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold block">
                    {item.category}
                  </span>
                  <p className="font-display text-base sm:text-lg text-white font-medium truncate">
                    {item.title}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full-Screen Editorial Lightbox */}
      <AnimatePresence>
        {openItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-[#16080B] border border-[#E5A93B]/40 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close viewer"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-[#E5A93B] hover:text-[#16080B] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative bg-black">
                <img
                  src={openItem.image}
                  alt={openItem.title}
                  className="w-full max-h-[72vh] object-contain mx-auto img-vibrant"
                />
              </div>

              <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold">
                    {openItem.category}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {openItem.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#EEDCC8]/85 mt-1">{openItem.caption}</p>
                </div>

                {visibleItems.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx(
                          (prev) => (prev - 1 + visibleItems.length) % visibleItems.length
                        )
                      }
                      aria-label="Previous image"
                      className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#E5A93B] hover:text-[#16080B] text-white flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx((prev) => (prev + 1) % visibleItems.length)}
                      aria-label="Next image"
                      className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#E5A93B] hover:text-[#16080B] text-white flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function WhyChooseNeuronsSection() {
  return (
    <section className="py-16 md:py-24 bg-[#FFFDF9] text-[#1E1510] border-b border-[#DFD1BE]">
      <RestaurantVibeBackground variant="founder" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="max-w-3xl mb-12">
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#8E1C35] font-bold">
            08 · Why Visit Neurons
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#1E1510]">
            Why Guests Love Choosing{' '}
            <span className="italic font-normal text-[#B84A24]">Neurons Restrobar</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {WHY_CHOOSE_REASONS.map((item, idx) => (
            <motion.div
              key={item.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="p-6 rounded-2xl bg-[#FAF6EE] border border-[#DFD1BE] hover:border-[#8E1C35] transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="inline-block font-display text-3xl font-bold text-[#8E1C35]">
                  {item.code}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#1E1510] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-[#5C493C] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
