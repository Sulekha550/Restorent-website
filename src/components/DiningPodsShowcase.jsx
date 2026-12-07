import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  LampFloor,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import SequentialText from './motion/SequentialText';
import DiningExperienceModal from './dining/DiningExperienceModal';
import { DINING_POD_EXPERIENCES, POD_FILTER_GROUPS } from './dining/diningPodsData';
import RestaurantVibeBackground from './RestaurantVibeBackground';

const CRAFT_PILLARS = [
  {
    code: '01 · Architecture',
    title: 'Hand-Bent Timber Ribs',
    desc: 'Curved bamboo slats wrap each private booth so conversation stays intimate while daylight filters warmly inside.',
    icon: Compass,
    motif: 'arch',
  },
  {
    code: '02 · Lighting',
    title: 'Soft Golden Wall Wash',
    desc: 'Backlit travertine arches and warm ceiling coves transition effortlessly from sunlit family lunches to evening dinners.',
    icon: LampFloor,
    motif: 'lamp',
  },
  {
    code: '03 · Comfort',
    title: 'Unhurried Seating Design',
    desc: 'Deep-cushioned sofas, wide round family bays, and supportive wall banquettes crafted for every age.',
    icon: ShieldCheck,
    motif: 'sofa',
  },
];

function BlueprintMotif({ type }) {
  if (type === 'arch') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className="w-11 h-11 text-[#E5A93B]">
        <motion.path
          d="M10 54 V30 C10 15 20 8 32 8 C44 8 54 15 54 30 V54"
          stroke="currentColor"
          strokeWidth="1.6"
          initial={{ pathLength: 0.25 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M18 54 V33 C18 22 24 16 32 16 C40 16 46 22 46 33 V54"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeOpacity="0.65"
          initial={{ pathLength: 0.25 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.35, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
        <line x1="6" y1="54" x2="58" y2="54" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.45" />
      </svg>
    );
  }
  if (type === 'lamp') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className="w-11 h-11 text-[#E5A93B]">
        <line x1="32" y1="6" x2="32" y2="20" stroke="currentColor" strokeWidth="1.5" />
        <motion.path
          d="M18 34 C18 24 24 20 32 20 C40 20 46 24 46 34 Z"
          stroke="currentColor"
          strokeWidth="1.6"
          initial={{ pathLength: 0.3 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
        />
        <motion.circle
          cx="32"
          cy="41"
          r="9"
          fill="currentColor"
          animate={{ opacity: [0.18, 0.48, 0.18], scale: [0.92, 1.08, 0.92] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" fill="none" className="w-11 h-11 text-[#E5A93B]">
      <motion.path
        d="M12 36 C12 25 20 19 32 19 C44 19 52 25 52 36"
        stroke="currentColor"
        strokeWidth="1.5"
        initial={{ pathLength: 0.25 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      />
      <rect x="10" y="36" width="44" height="12" rx="6" stroke="currentColor" strokeWidth="1.6" />
      <line x1="16" y1="48" x2="16" y2="54" stroke="currentColor" strokeWidth="1.5" />
      <line x1="48" y1="48" x2="48" y2="54" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function DiningPodsShowcase({ onSelectSpace }) {
  const [filterGroup, setFilterGroup] = useState('All 7 Seating Spaces');
  const [selectedId, setSelectedId] = useState(DINING_POD_EXPERIENCES[0].id);
  const [photoAngle, setPhotoAngle] = useState('primary');
  const [exploredItem, setExploredItem] = useState(null);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHoveringStage, setIsHoveringStage] = useState(false);

  const stageRef = useRef(null);
  const ptrX = useMotionValue(0.5);
  const ptrY = useMotionValue(0.5);
  const smoothX = useSpring(ptrX, { stiffness: 140, damping: 22 });
  const smoothY = useSpring(ptrY, { stiffness: 140, damping: 22 });

  const sheenX = useTransform(smoothX, [0, 1], ['10%', '90%']);
  const sheenY = useTransform(smoothY, [0, 1], ['10%', '90%']);
  const lanternSheen = useMotionTemplate`radial-gradient(420px circle at ${sheenX} ${sheenY}, rgba(229,169,59,0.22), transparent 65%)`;

  const visibleItems = useMemo(() => {
    if (filterGroup === 'All 7 Seating Spaces') return DINING_POD_EXPERIENCES;
    return DINING_POD_EXPERIENCES.filter((item) => item.filterGroup === filterGroup);
  }, [filterGroup]);

  const activeItem = useMemo(() => {
    return visibleItems.find((i) => i.id === selectedId) || visibleItems[0] || DINING_POD_EXPERIENCES[0];
  }, [visibleItems, selectedId]);

  const activeIdx = Math.max(
    0,
    visibleItems.findIndex((i) => i.id === activeItem.id)
  );

  useEffect(() => {
    if (!autoPlay || isHoveringStage || visibleItems.length <= 1) return undefined;
    const timer = setInterval(() => {
      const next = visibleItems[(activeIdx + 1) % visibleItems.length];
      if (next) {
        setSelectedId(next.id);
        setPhotoAngle('primary');
      }
    }, 5500);
    return () => clearInterval(timer);
  }, [autoPlay, isHoveringStage, visibleItems, activeIdx]);

  const currentPhoto =
    photoAngle === 'secondary' && activeItem.secondaryImage
      ? activeItem.secondaryImage
      : activeItem.primaryImage;

  const secondaryThumb =
    photoAngle === 'secondary' ? activeItem.primaryImage : activeItem.secondaryImage;

  const stepItem = (dir) => {
    if (!visibleItems.length) return;
    const next = visibleItems[(activeIdx + dir + visibleItems.length) % visibleItems.length];
    if (next) {
      setSelectedId(next.id);
      setPhotoAngle('primary');
    }
  };

  const handleStageMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    ptrX.set(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)));
    ptrY.set(Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)));
  };

  const handleStageLeave = () => {
    setIsHoveringStage(false);
    ptrX.set(0.5);
    ptrY.set(0.5);
  };

  const handleBookSpace = (item) => {
    setExploredItem(null);
    if (onSelectSpace) {
      onSelectSpace(`${item.name} (${item.seatingStyle})`);
    }
    document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF6EE] text-[#1E1510] py-16 md:py-24 border-t border-[#E5D6C3]">
      <RestaurantVibeBackground variant="botanical" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14 space-y-10">
        {/* Header + Spring-Sliding Filter Dock */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#B84A24] font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#E5A93B]" />
              <span>Rangrezza 3.0 Seating Guide · Medical College Road</span>
            </span>

            <h2 className="mt-2.5 font-display text-3xl sm:text-5xl font-semibold text-[#1E1510] leading-[1.06]">
              Pick A Comfortable Seat{' '}
              <span className="italic font-normal text-[#B84A24]">For Your Meal</span>
            </h2>

            <SequentialText
              as="p"
              text="Browse every seating style — from quiet curved bamboo couple corners and round family pods to wooden domes, cushioned sofas, and wall banquettes."
              cursorClassName="bg-[#B84A24]"
              className="mt-3 text-sm sm:text-base text-[#4E3D31] leading-relaxed"
            />
          </motion.div>

          <div className="flex flex-wrap items-center gap-2">
            {POD_FILTER_GROUPS.map((group) => {
              const active = filterGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => {
                    setFilterGroup(group);
                    const nextList =
                      group === 'All 7 Seating Spaces'
                        ? DINING_POD_EXPERIENCES
                        : DINING_POD_EXPERIENCES.filter((i) => i.filterGroup === group);
                    if (nextList[0]) {
                      setSelectedId(nextList[0].id);
                      setPhotoAngle('primary');
                    }
                  }}
                  className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer border ${
                    active
                      ? 'text-[#E5A93B] border-[#1E1510]'
                      : 'bg-[#FFFDF9]/90 border-[#DFD1BE] text-[#4E3D31] hover:border-[#B84A24]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pod-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#1E1510] shadow-md"
                    />
                  )}
                  <span className="relative z-10">{group}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              aria-label={autoPlay ? 'Pause pod showcase tour' : 'Play pod showcase tour'}
              className="w-9 h-9 rounded-full bg-[#FFFDF9] border border-[#DFD1BE] hover:border-[#B84A24] text-[#1E1510] flex items-center justify-center transition-colors cursor-pointer"
              title={autoPlay ? 'Pause Tour' : 'Auto Tour'}
            >
              {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* 1. Tack-Sharp HD Cinema Stage + Dark Espresso Architectural Dossier */}
        <div
          ref={stageRef}
          onMouseEnter={() => setIsHoveringStage(true)}
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
          className="grid grid-cols-1 lg:grid-cols-12 rounded-[34px] overflow-hidden border border-[#D8C5AD] bg-[#1A100B] shadow-[0_32px_90px_rgba(30,21,16,0.22)]"
        >
          {/* Left/Center: Tack-Sharp HD Viewport with Shutter Curtain Wipe & Golden Lantern Sheen */}
          <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[440px] lg:min-h-[520px] bg-[#120B08] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPhoto}
                initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                exit={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.55 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <img
                  src={currentPhoto}
                  alt={activeItem.name}
                  decoding="sync"
                  fetchPriority="high"
                  className="w-full h-full object-cover img-vibrant"
                />
              </motion.div>
            </AnimatePresence>

            {/* Warm Lantern Mouse-Tracking Sheen */}
            <motion.div
              aria-hidden="true"
              style={{ background: lanternSheen }}
              className="pointer-events-none absolute inset-0"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140C08]/90 via-transparent to-[#140C08]/45" />

            {/* Subtle Architectural Arch Hairline Inside Frame */}
            <div className="pointer-events-none absolute inset-4 rounded-t-[180px] rounded-b-2xl border border-[#E5A93B]/25" />

            {/* Top Controls: Tag & Sliding Angle Tabs */}
            <div className="relative z-10 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-3">
              <span className="px-3.5 py-1.5 rounded-full bg-[#140C08]/80 backdrop-blur-md border border-[#E5A93B]/45 text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold">
                Pod {activeItem.code} · {activeItem.filterGroup}
              </span>

              {activeItem.secondaryImage && (
                <div className="inline-flex items-center p-1 rounded-full bg-[#140C08]/85 backdrop-blur-md border border-white/15">
                  {[
                    { key: 'primary', label: '01 · Main View' },
                    { key: 'secondary', label: '02 · Alternate' },
                  ].map((tab) => {
                    const isActiveTab = photoAngle === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setPhotoAngle(tab.key)}
                        className={`relative px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.16em] font-bold transition-colors cursor-pointer ${
                          isActiveTab ? 'text-[#1E1510]' : 'text-[#EEDCC8]/80 hover:text-white'
                        }`}
                      >
                        {isActiveTab && (
                          <motion.span
                            layoutId="angle-tab-pill"
                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-[#E5A93B]"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Bottom Overlay: Floating Secondary Preview + Title */}
            <div className="absolute bottom-6 inset-x-5 sm:inset-x-7 z-10 flex items-end justify-between gap-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="text-white"
                >
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#E5A93B] font-bold">
                    {activeItem.seatingStyle}
                  </p>
                  <h3 className="font-display text-2xl sm:text-4xl font-semibold leading-tight mt-0.5">
                    {activeItem.name}
                  </h3>
                </motion.div>
              </AnimatePresence>

              {secondaryThumb && (
                <motion.button
                  type="button"
                  onClick={() => setPhotoAngle((a) => (a === 'primary' ? 'secondary' : 'primary'))}
                  whileHover={{ scale: 1.06, y: -3 }}
                  whileTap={{ scale: 0.96 }}
                  className="hidden sm:flex items-center gap-2.5 bg-[#FFFDF9]/95 backdrop-blur-md p-1.5 pr-3.5 rounded-2xl border border-[#E5A93B]/60 shadow-2xl cursor-pointer text-left shrink-0"
                >
                  <img
                    src={secondaryThumb}
                    alt="Alternate seating angle"
                    className="w-12 h-11 rounded-xl object-cover img-vibrant"
                  />
                  <div>
                    <span className="block text-[9px] uppercase tracking-[0.18em] text-[#B84A24] font-bold">
                      {photoAngle === 'primary' ? 'Angle 02' : 'Angle 01'}
                    </span>
                    <span className="block text-[11px] font-semibold text-[#1E1510]">
                      Flip View
                    </span>
                  </div>
                </motion.button>
              )}
            </div>

            {/* Live Tour Progress Bar */}
            {autoPlay && !isHoveringStage && visibleItems.length > 1 && (
              <motion.div
                key={`progress-${activeItem.id}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 5.5, ease: 'linear' }}
                className="origin-left absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#E5A93B] via-[#F4C465] to-[#B84A24] z-20"
              />
            )}
          </div>

          {/* Right: Warm Sunlit Colorful Architectural Dossier */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-6 bg-gradient-to-br from-[#FFFDF8] via-[#FFF6E9] to-[#FCEBD2] text-[#1E1510] border-t lg:border-t-0 lg:border-l border-[#E5D6C3]">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#C84B24] font-bold">
                Space Dossier · 0{activeIdx + 1} / 0{visibleItems.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepItem(-1)}
                  aria-label="Previous seating space"
                  className="w-9 h-9 rounded-full bg-white hover:bg-[#C84B24] hover:text-white text-[#1E1510] border border-[#DFD1BE] flex items-center justify-center transition-colors cursor-pointer shadow-sm"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepItem(1)}
                  aria-label="Next seating space"
                  className="w-9 h-9 rounded-full bg-white hover:bg-[#C84B24] hover:text-white text-[#1E1510] border border-[#DFD1BE] flex items-center justify-center transition-colors cursor-pointer shadow-sm"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <p className="text-sm sm:text-base text-[#3D2B20] leading-relaxed">
                  {activeItem.simpleExplanation}
                </p>

                <div className="space-y-2.5">
                  {[
                    {
                      icon: LampFloor,
                      label: 'Lighting',
                      text: activeItem.ambienceLighting,
                      accent: 'text-[#C84B24]',
                      bg: 'bg-[#FFF3E0]/85 border-[#F2C68D]',
                    },
                    {
                      icon: Users,
                      label: 'Best For',
                      text: activeItem.suitableOccasions,
                      accent: 'text-[#1F6B52]',
                      bg: 'bg-[#EEF9F3]/90 border-[#B7E1CC]',
                    },
                    {
                      icon: ShieldCheck,
                      label: 'Privacy',
                      text: activeItem.privacyExperience,
                      accent: 'text-[#9E2A4B]',
                      bg: 'bg-[#FDF0F4]/90 border-[#EDC2D0]',
                    },
                  ].map((spec, sIdx) => {
                    const SpecIcon = spec.icon;
                    return (
                      <motion.div
                        key={spec.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: sIdx * 0.06 }}
                        className={`rounded-2xl border p-3.5 ${spec.bg}`}
                      >
                        <span
                          className={`inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-bold ${spec.accent}`}
                        >
                          <SpecIcon className="w-3.5 h-3.5" />
                          {spec.label}
                        </span>
                        <p className="mt-1 text-xs text-[#3B2C22] leading-relaxed line-clamp-2">
                          {spec.text}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pt-4 border-t border-[#E5D6C3] flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleBookSpace(activeItem)}
                className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#C84B24] via-[#D96B27] to-[#E5A93B] hover:brightness-110 text-white px-5 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-bold shadow-lg transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve This Space</span>
              </motion.button>

              <button
                type="button"
                onClick={() => setExploredItem(activeItem)}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#1E1510] hover:text-white text-[#1E1510] border border-[#DFD1BE] px-5 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-bold transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4 text-[#C84B24]" />
                <span>Full Details</span>
              </button>
            </div>
          </div>
        </div>

        {/* 2. Architectural Archway Deck (7 Curved Dome Silhouettes) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 pt-1">
          {visibleItems.map((item, idx) => {
            const isSelected = item.id === activeItem.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                animate={{ y: isSelected ? -6 : 0 }}
                whileHover={{ y: -6 }}
                onClick={() => {
                  setSelectedId(item.id);
                  setPhotoAngle('primary');
                }}
                className={`group relative text-left p-2.5 rounded-t-[84px] rounded-b-2xl border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#1E1510] border-[#E5A93B] text-white shadow-xl'
                    : 'bg-[#FFFDF9] border-[#DFD1BE] text-[#1E1510] hover:border-[#B84A24]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="active-arch-ring"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="pointer-events-none absolute -inset-[2px] rounded-t-[86px] rounded-b-[18px] border-2 border-[#E5A93B]"
                  />
                )}

                <div className="relative aspect-[4/5] rounded-t-[74px] rounded-b-xl overflow-hidden bg-[#190F0B]">
                  <img
                    src={item.primaryImage}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover img-vibrant transition-transform duration-500 group-hover:scale-108"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <span
                    className={`absolute top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-[9px] font-bold tracking-[0.18em] ${
                      isSelected
                        ? 'bg-[#E5A93B] text-[#1E1510]'
                        : 'bg-[#1E1510]/75 text-[#EEDCC8]'
                    }`}
                  >
                    {item.code}
                  </span>
                </div>

                <div className="pt-2.5 px-1 flex items-center justify-between gap-1">
                  <div className="min-w-0">
                    <h4 className="font-display text-sm font-semibold truncate">{item.name}</h4>
                    <p
                      className={`text-[10px] truncate ${
                        isSelected ? 'text-[#E5A93B]' : 'text-[#6B5749]'
                      }`}
                    >
                      {item.seatingStyle}
                    </p>
                  </div>
                  <ArrowUpRight
                    className={`w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isSelected ? 'text-[#E5A93B]' : 'text-[#B84A24]/60'
                    }`}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* 3. Warm Colorful Architectural Blueprint Craft Trio */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {CRAFT_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className="rounded-2xl bg-[#FFFDF9] text-[#1E1510] border border-[#E5D6C3] p-5 shadow-md flex items-start gap-4"
            >
              <div className="w-13 h-13 rounded-2xl bg-[#FFF3DF] border border-[#F2C68D] flex items-center justify-center shrink-0">
                <BlueprintMotif type={pillar.motif} />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#C84B24] font-bold block">
                  {pillar.code}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#1E1510] mt-0.5">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-xs text-[#5C493C] leading-relaxed">{pillar.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Explore Dining Experience Modal */}
      <DiningExperienceModal
        item={exploredItem}
        onClose={() => setExploredItem(null)}
        onBook={handleBookSpace}
      />
    </section>
  );
}
