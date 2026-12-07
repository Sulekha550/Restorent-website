import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { BookOpen, Flame, HeartHandshake, Sparkles } from 'lucide-react';

const STORY_VIGNETTES = [
  {
    id: 'vignette-01',
    chapter: 'Chapter I · The Quiet Evening',
    title: 'A Cold Night Outside Busy Streets',
    excerpt:
      'While restaurants glow with warmth inside, many daily-wage workers, elders, and families walk past the streets of Gorakhpur wishing for one clean, respectful meal.',
    image: '/images/janta-family-warmth.jpg',
    caption: 'Respectful food sharing directly with neighbors and elders',
  },
  {
    id: 'vignette-02',
    chapter: 'Chapter II · The Spark of Care',
    title: 'Lighting A Warm Kitchen Flame',
    excerpt:
      'Instead of letting good vegetarian food go to waste, Supriya Dwivedi and Rangrezza’s kitchen decided to pack fresh, wholesome meals every day with zero paperwork.',
    image: '/images/janta-kitchen-prep.jpg',
    caption: 'Hygienic morning preparation of 100% vegetarian meal parcels',
  },
  {
    id: 'vignette-03',
    chapter: 'Chapter III · The Illuminated Fridge',
    title: 'Open Doors, Warm Amber Light',
    excerpt:
      'The illuminated Janta Fridge cabinet stands outside — stocked with fresh food packets so anyone in genuine need can take a meal with complete dignity.',
    image: '/images/i3.jpeg',
    caption: 'Supriya Dwivedi greeting community members at the Janta Fridge unit',
  },
  {
    id: 'vignette-04',
    chapter: 'Chapter IV · Shared Smiles',
    title: 'Every Table Shares The Same Warmth',
    excerpt:
      'From neighborhood children invited inside Rangrezza to elders served with both hands, small acts of kindness turn a city street into a shared home.',
    image: '/images/i5.jpeg',
    caption: 'Children seated together enjoying warm meals inside Rangrezza',
  },
];

// Restrained cut-paper ember/snowfall motes (capped at 14 for smooth 60fps)
const AMBIENT_MOTES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${6 + ((i * 7) % 88)}%`,
  delay: (i % 5) * 0.9,
  duration: 7 + (i % 4) * 1.8,
  size: i % 3 === 0 ? 4 : 2.5,
}));

export default function JantaStorybookScrollSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeVignette, setActiveVignette] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  // Scroll-driven camera travel, cut-paper silhouette parallax & warm matchlight bloom
  const skylineBackX = useTransform(smoothProgress, [0, 1], ['-3%', '3%']);
  const skylineMidX = useTransform(smoothProgress, [0, 1], ['3%', '-3%']);
  const bookRotateY = useTransform(smoothProgress, [0, 0.5, 1], [-12, 0, 12]);
  const bookRotateX = useTransform(smoothProgress, [0, 0.5, 1], [6, 0, -4]);
  const matchlightScale = useTransform(smoothProgress, [0, 0.5, 1], [0.85, 1.2, 0.95]);
  const progressBarWidth = useTransform(smoothProgress, [0.1, 0.9], ['0%', '100%']);

  const current = STORY_VIGNETTES[activeVignette];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#121116] text-[#F5EFE4] py-20 md:py-28 border-y border-white/10"
    >
      {/* Layer 1: Soft Restrained Amber Matchlight Bloom (Scroll-Linked) */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { scale: matchlightScale }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(244,162,54,0.22)_0%,rgba(196,90,36,0.08)_42%,transparent_72%)] blur-2xl"
      />

      {/* Layer 2: Drifting Ambient Snow / Matchlight Motes (Capped Particle Density) */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {AMBIENT_MOTES.map((mote) => (
            <motion.span
              key={mote.id}
              style={{ left: mote.left, width: mote.size, height: mote.size }}
              initial={{ y: '-10%', opacity: 0 }}
              animate={{ y: '110vh', opacity: [0, 0.65, 0.25, 0] }}
              transition={{
                duration: mote.duration,
                delay: mote.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute top-0 rounded-full bg-[#F7E6C4]/70"
            />
          ))}
        </div>
      )}

      {/* Layer 3: Layered Cut-Paper Silhouettes at Base Edge */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 1440 200"
        fill="none"
        style={prefersReducedMotion ? undefined : { x: skylineBackX }}
        className="pointer-events-none absolute bottom-10 -left-[5%] w-[110%] opacity-35"
      >
        <path
          d="M0 200 V135 L90 135 V95 L165 72 L235 95 V145 L340 145 V82 L420 58 L500 82 V140 L630 140 V105 L720 75 L810 105 V142 L940 142 V78 L1035 52 L1130 78 V138 L1270 138 V92 L1360 66 L1440 92 V200 Z"
          fill="#1D1C24"
        />
      </motion.svg>

      <motion.svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        fill="none"
        style={prefersReducedMotion ? undefined : { x: skylineMidX }}
        className="pointer-events-none absolute bottom-0 -left-[5%] w-[110%] opacity-75"
      >
        <path
          d="M0 160 V115 Q 240 85 480 115 T 960 112 T 1440 118 V160 Z"
          fill="#0B0A0E"
        />
      </motion.svg>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14 space-y-12">
        {/* Top Literary Storybook Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#F4A236] font-bold">
              <Flame className="w-3.5 h-3.5" />
              <span>Scroll-Driven 3D Storybook · Janta Fridge</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-white leading-[1.06]">
              From A Quiet Street To{' '}
              <span className="italic font-normal text-[#F4A236]">Shared Warmth</span>
            </h2>
            <p className="text-sm sm:text-base text-[#D6D2DC] leading-relaxed">
              Scroll slowly through the four chapters of our winter &amp; evening care story — turning each cream paper page from quiet hunger to shared dignity.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setActiveVignette((v) => (v + 1) % STORY_VIGNETTES.length)}
            className="self-start md:self-auto inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#FAF6EE] hover:bg-[#F4A236] text-[#121116] text-xs uppercase tracking-[0.2em] font-bold shadow-xl transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>Turn Page ({activeVignette + 1} / {STORY_VIGNETTES.length})</span>
          </button>
        </div>

        {/* Center: 3D Perspective Storybook Stage + Cream Paper Story Card */}
        <div
          style={{ perspective: 1800 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
          {/* Left (7 cols): 3D Hardcover Storybook Frame Rotating With Scroll */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { rotateY: bookRotateY, rotateX: bookRotateX, transformStyle: 'preserve-3d' }
            }
            className="lg:col-span-7 relative mx-auto w-full max-w-[620px]"
          >
            <div className="relative rounded-r-3xl rounded-l-md overflow-hidden bg-[#1B1A22] border border-white/15 shadow-[0_34px_90px_rgba(0,0,0,0.7)]">
              {/* Left 3D Book Spine */}
              <div className="absolute inset-y-0 left-0 w-4 bg-gradient-to-b from-[#9A6324] via-[#7A4B18] to-[#5E3810] border-r border-black/40 z-20" />

              <div className="pl-4 relative aspect-[16/10] bg-[#0E0D12] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.image}
                    src={current.image}
                    alt={current.title}
                    decoding="sync"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0.25, clipPath: 'inset(0% 100% 0% 0%)' }
                    }
                    animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-cover object-top"
                  />
                </AnimatePresence>

                {/* Restrained Warm Amber Vignette */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121116]/85 via-transparent to-black/25" />

                {/* Floating Cream Page Badge */}
                <span className="absolute top-4 left-7 px-3.5 py-1 rounded-full bg-[#FAF6EE]/95 text-[#121116] text-[10px] uppercase tracking-[0.22em] font-bold shadow-lg">
                  {current.chapter}
                </span>

                <p className="absolute bottom-4 left-7 right-5 text-xs sm:text-sm text-[#FAF6EE]/90 font-medium">
                  {current.caption}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right (5 cols): Tactile Cream Paper Story Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[28px] bg-[#FAF6EE] text-[#1E1510] p-7 sm:p-9 border border-[#E2D4C0] shadow-[0_28px_70px_rgba(0,0,0,0.45)] space-y-6">
              {/* Warm Amber Matchlight Corner Accent */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-[#B84A24] font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-[#D48A1D]" />
                  <span>Story Excerpt</span>
                </span>
                <span className="text-[11px] font-bold tracking-[0.2em] text-[#6B5749]">
                  0{activeVignette + 1} / 0{STORY_VIGNETTES.length}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-3"
                >
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1510] leading-tight">
                    {current.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4E3D31] leading-relaxed">
                    {current.excerpt}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Interactive Vignette Selector Pills */}
              <div className="pt-4 border-t border-[#E5D6C3] space-y-4">
                <div className="grid grid-cols-4 gap-2">
                  {STORY_VIGNETTES.map((vig, idx) => {
                    const isActive = idx === activeVignette;
                    return (
                      <button
                        key={vig.id}
                        type="button"
                        onClick={() => setActiveVignette(idx)}
                        className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                          isActive
                            ? 'bg-[#121116] border-[#121116] text-[#F4A236] shadow'
                            : 'bg-white border-[#DFD1BE] text-[#4E3D31] hover:border-[#B84A24]'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between text-xs text-[#6B5749]">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <HeartHandshake className="w-3.5 h-3.5 text-[#1F5F4A]" />
                    Scroll or select a page above
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Progress Track */}
        <div className="max-w-3xl mx-auto pt-2">
          <div className="h-[2px] w-full bg-white/15 rounded-full overflow-hidden">
            <motion.div
              style={prefersReducedMotion ? { width: '100%' } : { width: progressBarWidth }}
              className="h-full bg-gradient-to-r from-[#F4A236] via-[#FAF6EE] to-[#F4A236]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
