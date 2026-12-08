import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

const FIVE_LAYERS = [
  {
    code: '01',
    label: 'Foundation',
    title: 'Travertine Stone Plinth',
    detail: 'Sunlit natural stone flooring and carved arches anchoring Rangrezza 3.0 at Arbit 30.',
    image: '/images/rangrezza-dining-real.jpg',
  },
  {
    code: '02',
    label: 'Structure',
    title: 'Hand-Bent Bamboo Pods',
    detail: 'Curved timber ribs creating intimate acoustic privacy for 2 to 8 guests per table.',
    image: '/images/hero-interior.jpg',
  },
  {
    code: '03',
    label: 'Core',
    title: 'Copper-Handi Culinary Heart',
    detail: 'Slow-sealed Awadhi dum biryani, live clay-oven kebabs, and fresh daily vegetarian fare.',
    image: '/images/dish-tandoor.jpg',
  },
  {
    code: '04',
    label: 'Atmosphere',
    title: 'Warm Lantern & Brass Wash',
    detail: 'Soft golden cove lighting transitioning effortlessly from bright lunches to evening dinners.',
    image: '/images/banquet-ceiling.jpg',
  },
  {
    code: '05',
    label: 'Canopy',
    title: 'Ruhani Open-Air Terrace',
    detail: 'Evening sky views, botanical pergola decks, and unhurried Gorakhpur hospitality.',
    image: '/images/ambience-rooftop.jpg',
  },
];

export default function Ballast3DArchitectureSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeLayer, setActiveLayer] = useState(2);
  const [wireframeMode, setWireframeMode] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  // Scroll-driven 5-layer separation (decomposes at center, recombines at edges)
  const spread = useTransform(smoothScroll, [0.1, 0.5, 0.9], [0, 1, 0.15]);
  const vesselRotateY = useTransform(smoothScroll, [0, 0.5, 1], [-18, 0, 18]);

  const current = FIVE_LAYERS[activeLayer];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#14110F] text-[#F6F1E7] py-12 md:py-16 border-y border-white/10"
    >
      {/* Subtle Hairline Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #F6F1E7 1px, transparent 1px), linear-gradient(to bottom, #F6F1E7 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14 space-y-10">
        {/* Top Utility Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[#E87A48] font-bold">
              <span className="w-2 h-2 bg-[#C95B2B] inline-block" />
              <span>Architectural Anatomy · 5-Layer Decomposition</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#F6F1E7] leading-[1.05]">
              Inside The <span className="italic font-normal text-[#E87A48]">Rangrezza</span> Vessel
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setWireframeMode((w) => !w)}
            className="self-start md:self-auto px-4 py-2 rounded-full border border-white/20 hover:border-[#C95B2B] text-[11px] uppercase tracking-[0.2em] font-semibold text-[#F6F1E7] transition-colors cursor-pointer"
          >
            {wireframeMode ? 'Solid View' : 'Wireframe View'}
          </button>
        </div>

        {/* Center: 5-Layer Decomposing 3D Stack + Asymmetric Specification Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left (7 cols): 3D Decomposing Vessel Over Concentric Metallic Rails */}
          <div
            style={{ perspective: 1600 }}
            className="lg:col-span-7 relative h-[360px] sm:h-[420px] flex items-center justify-center"
          >
            {/* Concentric Metallic Rails at Base */}
            <div
              aria-hidden="true"
              style={{ transform: 'rotateX(74deg)' }}
              className="pointer-events-none absolute bottom-6 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] rounded-full border border-white/15 flex items-center justify-center"
            >
              <div className="w-[76%] h-[76%] rounded-full border border-[#C95B2B]/35 flex items-center justify-center">
                <div className="w-[52%] h-[52%] rounded-full border border-dashed border-white/20" />
              </div>
            </div>

            {/* 5-Layer Decomposing 3D Plates */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotateY: vesselRotateY, transformStyle: 'preserve-3d' }
              }
              className="relative w-[220px] sm:w-[270px] h-[250px] flex items-center justify-center"
            >
              {FIVE_LAYERS.map((layer, idx) => {
                const offsetFromCenter = idx - 2; // -2, -1, 0, 1, 2
                const yOffset = useTransform(spread, [0, 1], [offsetFromCenter * 10, offsetFromCenter * 46]);
                const isSelected = idx === activeLayer;

                return (
                  <motion.button
                    key={layer.code}
                    type="button"
                    onClick={() => setActiveLayer(idx)}
                    style={{
                      y: prefersReducedMotion ? offsetFromCenter * 24 : yOffset,
                      rotateX: 58,
                      rotateZ: -24,
                      zIndex: 10 + (5 - idx),
                    }}
                    whileHover={{ scale: 1.05 }}
                    aria-label={`Inspect Layer ${layer.code}: ${layer.title}`}
                    className={`absolute w-full h-36 sm:h-40 rounded-2xl border transition-colors cursor-pointer overflow-hidden ${
                      wireframeMode
                        ? isSelected
                          ? 'bg-[#C95B2B]/15 border-[#E87A48] shadow-[0_0_28px_rgba(201,91,43,0.35)]'
                          : 'bg-transparent border-white/25 hover:border-white/60'
                        : isSelected
                        ? 'bg-[#251E19] border-[#E87A48] shadow-[0_20px_50px_rgba(201,91,43,0.35)]'
                        : 'bg-[#1D1815]/90 border-white/20 hover:border-[#C95B2B]/70'
                    }`}
                  >
                    {!wireframeMode && (
                      <img
                        src={layer.image}
                        alt={layer.title}
                        loading="lazy"
                        className="w-full h-full object-cover opacity-55"
                      />
                    )}
                    <div className="absolute inset-0 flex items-center justify-between px-4 bg-gradient-to-r from-[#14110F]/80 via-transparent to-[#14110F]/60">
                      <span className="text-[10px] font-mono tracking-[0.2em] text-[#E87A48] font-bold">
                        {layer.code}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#F6F1E7] font-semibold">
                        {layer.label}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          </div>

          {/* Right (5 cols): Asymmetric Warm Ecru & Copper Information Panel */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-[#F6F1E7] text-[#14110F] p-6 sm:p-8 border border-[#E2D6C3] shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-[#14110F]/10 pb-3">
                <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#C95B2B] font-bold">
                  <span className="w-2 h-2 bg-[#C95B2B]" />
                  <span>Layer {current.code} · {current.label}</span>
                </span>
                <span className="text-xs font-mono text-[#14110F]/60">0{activeLayer + 1} / 05</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.code}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#14110F]">
                    <img
                      src={current.image}
                      alt={current.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#14110F]">
                    {current.title}
                  </h3>
                  <p className="text-sm text-[#4E3D31] leading-relaxed">{current.detail}</p>
                </motion.div>
              </AnimatePresence>

              {/* 5-Layer Selector Pills */}
              <div className="pt-2 flex flex-wrap gap-1.5">
                {FIVE_LAYERS.map((layer, idx) => (
                  <button
                    key={layer.code}
                    type="button"
                    onClick={() => setActiveLayer(idx)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                      idx === activeLayer
                        ? 'bg-[#14110F] text-[#F6F1E7]'
                        : 'bg-white border border-[#DFD1BE] text-[#4E3D31] hover:border-[#C95B2B]'
                    }`}
                  >
                    {layer.code} · {layer.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
