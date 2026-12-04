import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { AMBIENCE_GALLERY } from '../data/restaurantData';
import FoodPhysicsCanvas from './motion/FoodPhysicsCanvas';
import RestaurantVibeBackground from './RestaurantVibeBackground';

export default function AmbienceSection() {
  const stageRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const [burstSignal, setBurstSignal] = useState(0);
  const [clickPoint, setClickPoint] = useState(null);

  const handleStageClick = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    setClickPoint({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setBurstSignal((s) => s + 1);
  };

  return (
    <section
      id="ambience"
      className="relative overflow-hidden bg-[#FFF9F0] text-[#231812] py-12 md:py-16"
    >
      <RestaurantVibeBackground variant="royal" />
      {/* Warm dark ambient glows */}
      <div className="absolute top-0 left-0 w-[600px] h-[400px] rounded-full bg-[#C95B2B]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[350px] rounded-full bg-[#D4AF37]/8 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-[#1F5F4A]/6 blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-14">

        {/* Dedicated Interactive Square Food Stage (Not in background) */}
        <div
          ref={stageRef}
          onClick={handleStageClick}
          className="relative h-[480px] sm:h-[600px] w-full rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-br from-[#1A130D] via-[#120D09] to-[#1D1510] shadow-2xl mb-14 cursor-pointer"
        >
          <FoodPhysicsCanvas
            mode="unified"
            burstSignal={burstSignal}
            clickPoint={clickPoint}
          />
          <div className="absolute bottom-4 left-5 z-20 pointer-events-none inline-flex items-center gap-2 rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#EEDCC8]">
            <span>Interactive Dish Stage · Click to Converge</span>
          </div>
        </div>

        {/* Clean 3-Column Image-Only Grid (Explore Every Category style) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AMBIENCE_GALLERY.map((item, idx) => (
            <motion.button
              key={item.title}
              type="button"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: (idx % 6) * 0.06 }}
              onClick={() => setSelected(item)}
              className="group overflow-hidden rounded-2xl border border-white/15 bg-[#15100C] shadow-lg aspect-[4/3] cursor-pointer block w-full"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover img-vibrant contrast-[1.12] saturate-[1.22] brightness-[1.04] transition-transform duration-500 group-hover:scale-105"
              />
            </motion.button>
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
