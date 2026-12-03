import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { AMBIENCE_GALLERY } from '../data/restaurantData';
import FoodPhysicsCanvas from './motion/FoodPhysicsCanvas';

const FILTERS = ['All', 'Interiors', 'Culinary'];

// Masonry column layout: assign each item a visual "size" for variety
const SIZES = ['tall', 'wide', 'normal', 'tall', 'normal', 'wide', 'normal', 'tall', 'normal', 'normal', 'wide', 'normal', 'tall', 'normal', 'normal', 'normal'];

export default function AmbienceSection() {
  const stageRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('All');
  const [hovered, setHovered] = useState(null);
  const [burstSignal, setBurstSignal] = useState(0);
  const [clickPoint, setClickPoint] = useState(null);
  const [stageMode, setStageMode] = useState('unified');

  const handleStageClick = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    setClickPoint({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setBurstSignal((s) => s + 1);
  };

  const filtered =
    filter === 'All'
      ? AMBIENCE_GALLERY
      : AMBIENCE_GALLERY.filter((item) => item.category === filter);

  // Split into 3 columns for masonry
  const cols = [[], [], []];
  filtered.forEach((item, i) => { cols[i % 3].push({ ...item, size: SIZES[i] || 'normal' }); });

  return (
    <section
      id="ambience"
      className="relative overflow-hidden bg-[#0D0A07] text-white py-12 md:py-16"
    >
      {/* Warm dark ambient glows */}
      <div className="absolute top-0 left-0 w-[600px] h-[400px] rounded-full bg-[#C95B2B]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[350px] rounded-full bg-[#D4AF37]/8 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-[#1F5F4A]/6 blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-14">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 md:mb-20 max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 text-[#D4AF37] text-[11px] uppercase tracking-[0.35em] font-bold mb-5">
            <span className="w-8 h-px bg-[#D4AF37]" />
            Visual Journey · {AMBIENCE_GALLERY.length} Photographs
          </span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-[0.95] text-white">
            The World<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C95B2B] via-[#E8832A] to-[#D4AF37]">
              of Rangrezza
            </span>
          </h2>
          <p className="mt-5 text-[#9B8E7E] text-lg leading-relaxed max-w-xl">
            Step inside. Curved bamboo pods, sunlit Arbit 30 halls, craft mocktails
            and culinary masterpieces — all in one frame.
          </p>
        </motion.div>

        {/* Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-14"
        >
          {FILTERS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-6 py-2.5 text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 cursor-pointer border ${filter === tab
                ? 'bg-[#C95B2B] border-[#C95B2B] text-white shadow-lg shadow-[#C95B2B]/30'
                : 'bg-transparent border-white/20 text-white/60 hover:border-white/50 hover:text-white'
                }`}
            >
              {tab}
            </button>
          ))}
        </motion.div>

        {/* Dedicated Interactive Square Food Stage (Not in background) */}
        <div
          ref={stageRef}
          onClick={(e) => {
            if (e.target.closest('button')) return;
            handleStageClick(e);
          }}
          className="relative h-[480px] sm:h-[600px] w-full rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-br from-[#1A130D] via-[#120D09] to-[#1D1510] shadow-2xl mb-14 cursor-pointer"
        >
          <FoodPhysicsCanvas
            mode={stageMode}
            burstSignal={burstSignal}
            clickPoint={clickPoint}
          />
          <div className="absolute bottom-4 left-5 right-5 z-20 flex flex-wrap items-center justify-between gap-3">
            <div className="pointer-events-none inline-flex items-center gap-2 rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#EEDCC8]">
              <span>Interactive Dish Stage · Click to Converge</span>
            </div>

            <div className="flex items-center gap-2 bg-black/55 backdrop-blur-md p-1 rounded-full border border-white/15">
              {[
                { id: 'unified', label: 'Center Burst' },
                { id: 'falling', label: 'Falling Rain' },
                { id: 'collision', label: 'Free Collision' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setStageMode(m.id)}
                  className={`px-3.5 py-1 rounded-full text-[10px] uppercase tracking-[0.16em] font-semibold transition-all cursor-pointer ${
                    stageMode === m.id
                      ? 'bg-[#C95B2B] text-white shadow-sm'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Masonry Grid — 3 Columns, full-bleed images, NO white borders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {cols.map((column, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-3 md:gap-4">
              {column.map((item, rowIdx) => {
                const isHovered = hovered === item.title;
                const aspectClass =
                  item.size === 'tall'
                    ? 'sm:aspect-[3/4]'
                    : item.size === 'wide'
                      ? 'sm:aspect-[4/3]'
                      : 'sm:aspect-square';

                return (
                  <motion.button
                    key={item.title}
                    type="button"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.7,
                      delay: colIdx * 0.12 + rowIdx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => setSelected(item)}
                    onMouseEnter={() => setHovered(item.title)}
                    onMouseLeave={() => setHovered(null)}
                    className={`relative overflow-hidden block w-full cursor-pointer text-left ${aspectClass}`}
                  >
                    {/* Full-bleed image (natural aspect ratio on mobile so nothing is cut) */}
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className={`block w-full h-auto sm:absolute sm:inset-0 sm:w-full sm:h-full sm:object-cover transition-transform duration-700 ease-out ${isHovered ? 'scale-110' : 'scale-100'
                        }`}
                    />

                    {/* Base dark vignette always visible */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                    {/* Hover overlay */}
                    <div
                      className={`absolute inset-0 bg-[#C95B2B]/20 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'
                        }`}
                    />

                    {/* Zoom icon on hover */}
                    <div
                      className={`absolute top-4 right-4 w-10 h-10 bg-white/15 backdrop-blur-sm flex items-center justify-center transition-all duration-300 ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                        }`}
                    >
                      <ZoomIn className="w-5 h-5 text-white" />
                    </div>

                    {/* Bottom label */}
                    <div
                      className={`absolute bottom-0 left-0 right-0 p-5 transition-transform duration-500 ${isHovered ? 'translate-y-0' : 'translate-y-1'
                        }`}
                    >
                      <span className="text-[#D4AF37] text-[9px] uppercase tracking-[0.3em] font-bold block mb-1">
                        {item.space}
                      </span>
                      <h3 className="font-display text-xl text-white font-semibold leading-tight">
                        {item.title}
                      </h3>
                    </div>

                    {/* Left accent line on hover */}
                    <div
                      className={`absolute left-0 top-0 bottom-0 w-1 bg-[#C95B2B] transition-all duration-500 origin-bottom ${isHovered ? 'scale-y-100' : 'scale-y-0'
                        }`}
                    />
                  </motion.button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Bottom editorial strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <p className="text-[#9B8E7E] text-sm uppercase tracking-[0.2em] font-semibold">
            2nd Floor, Arbit 30 · Medical College Road · Gorakhpur
          </p>
          <div className="flex items-center gap-6">
            <span className="text-white/30 text-xs uppercase tracking-[0.2em]">Follow us</span>
            <a
              href="https://instagram.com/rangrezza3.0"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4AF37] text-sm font-bold uppercase tracking-[0.2em] hover:text-white transition-colors"
            >
              @rangrezza3.0
            </a>
          </div>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[200] bg-black/92 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 30 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full"
            >
              {/* Close */}
              <button
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="absolute top-3 right-3 sm:-top-5 sm:-right-5 w-11 h-11 bg-[#C95B2B] text-white flex items-center justify-center hover:bg-[#E8832A] transition-colors cursor-pointer z-10 shadow-xl rounded-full sm:rounded-none"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Full image, no padding, no white box */}
              <div className="overflow-hidden">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="w-full max-h-[80vh] object-contain"
                />
              </div>

              <div className="mt-5 flex items-center gap-4">
                <span className="w-8 h-px bg-[#D4AF37]" />
                <div>
                  <span className="text-[#D4AF37] text-[9px] uppercase tracking-[0.3em] font-bold">
                    {selected.space}
                  </span>
                  <p className="font-display text-2xl text-white font-semibold mt-0.5">
                    {selected.title}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
