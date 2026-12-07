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
import { ArrowRight, BookOpen, Compass, Layers } from 'lucide-react';

const FOLIO_CHAPTERS = [
  {
    id: 'folio-pods',
    vol: 'Vol. I',
    eyebrow: 'Chapter 01 · Rangrezza 3.0',
    title: 'Sculptural Bamboo Dining Pods',
    excerpt:
      'Curved hand-bent timber booths and sunlit travertine arches at Arbit 30 — designed for unhurried couple dinners and warm family gatherings.',
    image: '/images/bright-hero.jpg',
    route: '/dining-pods',
    cta: 'Open Dining Pods',
    spineColor: '#B84A24',
    coverTint: '#2E1A12',
    accentText: '#E5A93B',
  },
  {
    id: 'folio-kitchen',
    vol: 'Vol. II',
    eyebrow: 'Chapter 02 · World Kitchen',
    title: 'Copper-Handi Awadhi Craft',
    excerpt:
      'Slow-sealed saffron dum biryani, clay-oven charcoal kebabs, and velvet gravies plated with heritage recipes from our Civil Lines & Arbit 30 kitchens.',
    image: '/images/dish-biryani.jpg',
    route: '/menu',
    cta: 'Browse Full Menu',
    spineColor: '#1F5F4A',
    coverTint: '#162922',
    accentText: '#F2C572',
  },
  {
    id: 'folio-rooftop',
    vol: 'Vol. III',
    eyebrow: 'Chapter 03 · Sky & Celebrations',
    title: 'Ruhani Terrace & Grand Banquet',
    excerpt:
      'Open-air twilight dining beneath brass lanterns on Park Road, paired with a 500-guest banquet hall for weddings, anniversaries, and milestones.',
    image: '/images/ambience-rooftop.jpg',
    route: '/rooftop',
    cta: 'Explore Rooftop',
    spineColor: '#8E2944',
    coverTint: '#2A131A',
    accentText: '#F5C496',
  },
];

function ThreeDFolioVolume({
  chapter,
  index,
  scrollYProgress,
  isSelected,
  onSelect,
  pointerX,
  pointerY,
  reducedMotion,
}) {
  // Scroll-driven 3D orbit: each folio smoothly rotates & glides as user scrolls
  const centerPoint = index === 0 ? 0.16 : index === 1 ? 0.5 : 0.84;

  const scrollRotateY = useTransform(
    scrollYProgress,
    [0, centerPoint, 1],
    index === 0 ? [-8, -2, 18] : index === 1 ? [22, 0, -22] : [-18, 2, 8]
  );
  const scrollTranslateY = useTransform(
    scrollYProgress,
    [0, centerPoint, 1],
    index === 0 ? [12, -16, 20] : index === 1 ? [28, -22, 28] : [20, -16, 12]
  );
  const scrollScale = useTransform(
    scrollYProgress,
    [0, Math.max(0.05, centerPoint - 0.25), centerPoint, Math.min(0.95, centerPoint + 0.25), 1],
    [0.92, 0.96, 1.05, 0.96, 0.92]
  );

  const mouseTiltY = useTransform(pointerX, [-0.5, 0.5], [-8, 8]);
  const mouseTiltX = useTransform(pointerY, [-0.5, 0.5], [6, -6]);

  if (reducedMotion) {
    return (
      <Link
        to={chapter.route}
        className="group block rounded-2xl overflow-hidden bg-white border border-[#E2D4C0] shadow-lg transition-transform hover:-translate-y-1"
      >
        <div className="aspect-[4/5] overflow-hidden">
          <img src={chapter.image} alt={chapter.title} className="w-full h-full object-cover" />
        </div>
        <div className="p-4">
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#B84A24]">
            {chapter.vol}
          </span>
          <h3 className="font-display text-lg font-semibold text-[#1E1510] mt-0.5">
            {chapter.title}
          </h3>
        </div>
      </Link>
    );
  }

  return (
    <motion.div
      style={{
        y: scrollTranslateY,
        scale: scrollScale,
        perspective: 1600,
      }}
      className="relative flex flex-col items-center"
    >
      <motion.div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(index)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onSelect(index);
        }}
        style={{
          rotateY: isSelected ? mouseTiltY : scrollRotateY,
          rotateX: isSelected ? mouseTiltX : 5,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ y: -12, scale: 1.03 }}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
        aria-label={`Inspect ${chapter.title}`}
        className="group relative w-[220px] sm:w-[248px] md:w-[260px] h-[310px] sm:h-[345px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84A24] rounded-r-2xl"
      >
        {/* Front Hardcover Face */}
        <div
          style={{
            transform: 'translateZ(18px)',
            backfaceVisibility: 'hidden',
            backgroundColor: chapter.coverTint,
          }}
          className={`absolute inset-0 rounded-r-2xl rounded-l-sm overflow-hidden border transition-shadow duration-300 flex flex-col justify-between p-3.5 ${
            isSelected
              ? 'border-[#E5A93B] shadow-[0_28px_60px_rgba(30,21,16,0.34)]'
              : 'border-white/25 shadow-[0_20px_45px_rgba(30,21,16,0.22)]'
          }`}
        >
          {/* Spine Crease Groove */}
          <div className="pointer-events-none absolute left-2.5 inset-y-0 w-[2px] bg-black/35 shadow-[1px_0_0_rgba(255,255,255,0.18)]" />

          {/* Top Volume Foil */}
          <div className="relative z-10 flex items-center justify-between pl-2">
            <span
              style={{ color: chapter.accentText }}
              className="text-[10px] uppercase tracking-[0.24em] font-bold"
            >
              {chapter.vol}
            </span>
            <BookOpen className="w-3.5 h-3.5 text-white/75" />
          </div>

          {/* Crisp Framed Cover Photograph */}
          <div className="relative z-10 my-2 ml-2 flex-1 rounded-xl overflow-hidden border border-white/20 bg-[#1B120E]">
            <img
              src={chapter.image}
              alt={chapter.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* Bottom Serif Title */}
          <div className="relative z-10 pl-2">
            <p className="font-display text-lg font-semibold text-white leading-tight">
              {chapter.title}
            </p>
            <span className="text-[10px] uppercase tracking-[0.18em] text-white/70 mt-1 inline-flex items-center gap-1">
              <span>Inspect Chapter</span>
              <ArrowRight className="w-3 h-3 text-[#E5A93B]" />
            </span>
          </div>
        </div>

        {/* 3D Left Book Spine Thickness */}
        <div
          style={{
            width: '36px',
            transform: 'rotateY(-90deg) translateZ(18px)',
            backgroundColor: chapter.spineColor,
            backfaceVisibility: 'hidden',
          }}
          className="absolute inset-y-0 left-0 origin-center rounded-l-sm border-y border-white/20 flex items-center justify-center shadow-inner"
        >
          <span className="text-[9px] uppercase tracking-[0.28em] text-[#FFF8EE]/90 font-bold -rotate-90 whitespace-nowrap">
            RANGREZZA · {chapter.vol}
          </span>
        </div>

        {/* 3D Right Cream Paper Page Edges */}
        <div
          style={{
            width: '34px',
            right: '-17px',
            transform: 'rotateY(90deg)',
            background:
              'repeating-linear-gradient(to right, #FBF6EC 0px, #FBF6EC 2px, #E6D8C3 3px, #FBF6EC 4px)',
          }}
          className="absolute inset-y-1.5 rounded-r-sm border-y border-[#D8C5AD]"
        />

        {/* 3D Bottom Cream Paper Page Edges */}
        <div
          style={{
            height: '34px',
            bottom: '-17px',
            transform: 'rotateX(-90deg)',
            background:
              'repeating-linear-gradient(to bottom, #FBF6EC 0px, #FBF6EC 2px, #E6D8C3 3px, #FBF6EC 4px)',
          }}
          className="absolute inset-x-2 rounded-b-sm border-x border-[#D8C5AD]"
        />
      </motion.div>

      {/* Soft Cast Shadow Below Floating Volume */}
      <div className="mt-8 w-44 h-4 rounded-full bg-[#4A3222]/20 blur-md pointer-events-none" />
    </motion.div>
  );
}

export default function Scroll3DFolioShowcase() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [simpleMode, setSimpleMode] = useState(false);

  const ptrX = useMotionValue(0);
  const ptrY = useMotionValue(0);
  const smoothPtrX = useSpring(ptrX, { stiffness: 120, damping: 20 });
  const smoothPtrY = useSpring(ptrY, { stiffness: 120, damping: 20 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  const activeChapter = FOLIO_CHAPTERS[selectedIdx];
  const isFlat = Boolean(prefersReducedMotion || simpleMode);

  const handleMouseMove = (e) => {
    if (isFlat || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    ptrX.set((e.clientX - rect.left) / rect.width - 0.5);
    ptrY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        ptrX.set(0);
        ptrY.set(0);
      }}
      className="relative overflow-hidden bg-gradient-to-b from-[#EDF4FA] via-[#FAF6EE] to-[#FFFDF9] text-[#172338] py-16 md:py-24 border-y border-[#E3D8C8]"
    >
      {/* Soft Illustrated Blue Sky & Cloud Atmospheric Layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 w-[520px] h-[220px] rounded-full bg-white/75 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-10 w-[420px] h-[180px] rounded-full bg-white/70 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14 space-y-12">
        {/* Editorial Chapter Header + Reading Fallback Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#B84A24] font-bold">
              <Compass className="w-3.5 h-3.5 text-[#1F5F4A]" />
              <span>Scroll-Driven 3D Archive · Three Signature Chapters</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#172338] leading-[1.06]">
              Turn Through Our{' '}
              <span className="italic font-normal text-[#B84A24]">Living Chapters</span>
            </h2>
            <p className="text-sm sm:text-base text-[#445063] leading-relaxed">
              Scroll to rotate each 3D hardcover folio in perspective, or select a volume below to inspect its spaces and menus.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSimpleMode((v) => !v)}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-[#D7C9B6] text-xs font-semibold text-[#172338] hover:border-[#B84A24] shadow-sm transition-colors cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[#B84A24]" />
            <span>{isFlat ? 'Enable 3D Depth' : 'Flat Reading View'}</span>
          </button>
        </div>

        {/* 3D Floating Folios Shelf */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 items-center justify-items-center py-4">
          {FOLIO_CHAPTERS.map((chapter, idx) => (
            <ThreeDFolioVolume
              key={chapter.id}
              chapter={chapter}
              index={idx}
              scrollYProgress={smoothScroll}
              isSelected={idx === selectedIdx}
              onSelect={setSelectedIdx}
              pointerX={smoothPtrX}
              pointerY={smoothPtrY}
              reducedMotion={isFlat}
            />
          ))}
        </div>

        {/* Muted Shelf Wood Base Rail + Active Chapter Story Excerpt */}
        <div className="rounded-3xl bg-[#FFFDF9]/95 border border-[#DFD1BE] shadow-[0_18px_50px_rgba(23,35,56,0.08)] overflow-hidden">
          {/* Subtle Warm Shelf Edge Accent */}
          <div className="h-2 w-full bg-gradient-to-r from-[#C69C6D] via-[#B48352] to-[#C69C6D]" />

          <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeChapter.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="max-w-2xl space-y-2"
              >
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#B84A24] font-bold block">
                  {activeChapter.eyebrow}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#172338]">
                  {activeChapter.title}
                </h3>
                <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                  {activeChapter.excerpt}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="inline-flex items-center gap-1.5 bg-[#FAF6EE] p-1 rounded-full border border-[#E3D8C8]">
                {FOLIO_CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                      idx === selectedIdx
                        ? 'bg-[#172338] text-white'
                        : 'text-[#4A5568] hover:text-[#172338]'
                    }`}
                  >
                    {ch.vol}
                  </button>
                ))}
              </div>

              <Link
                to={activeChapter.route}
                className="inline-flex items-center gap-2 bg-[#B84A24] hover:bg-[#993B1A] text-white px-6 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-bold shadow-md transition-colors"
              >
                <span>{activeChapter.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
