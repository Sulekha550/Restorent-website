import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, Eye, Lamp, Layers, ShieldCheck, Sparkles, Users, X } from 'lucide-react';
import MagneticButton from '../motion/MagneticButton';

export default function DiningExperienceModal({ item, onClose, onBook }) {
  const [photoIdx, setPhotoIdx] = useState(0);

  useEffect(() => {
    setPhotoIdx(0);
  }, [item]);

  if (!item) return null;

  const photos = [
    { src: item.primaryImage, label: 'Main Seating View' },
    { src: item.secondaryImage, label: 'Close-Up & Lights' },
    ...(item.tertiaryImage ? [{ src: item.tertiaryImage, label: 'Room View' }] : []),
  ];

  const activePhoto = photos[photoIdx] || photos[0];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[120] bg-[#0E0907]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl rounded-[32px] bg-[#160F0B] border border-[#E5A93B]/35 text-[#FAF5EB] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.75)] my-auto"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close seating details"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#241913]/90 hover:bg-[#E5A93B] text-[#E5A93B] hover:text-[#160F0B] border border-[#E5A93B]/35 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Photo Switcher */}
            <div className="lg:col-span-6 bg-[#100A07] p-5 flex flex-col justify-between">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#E5A93B]/25">
                <img
                  src={activePhoto.src}
                  alt={`${item.name} — ${activePhoto.label}`}
                  className="w-full h-full object-cover img-vibrant"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3.5 text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold">
                  {activePhoto.label}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {photos.map((p, idx) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setPhotoIdx(idx)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                      idx === photoIdx
                        ? 'bg-[#E5A93B] border-[#E5A93B] text-[#160F0B]'
                        : 'bg-white/5 border-white/15 text-[#EEDCC8] hover:border-[#E5A93B]/50'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{p.label}</span>
                  </button>
                ))}
              </div>

              <div className="mt-4 rounded-2xl bg-[#1F1510] border border-[#E5A93B]/20 p-4">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold block">
                  In Simple Words
                </span>
                <p className="mt-1 text-xs sm:text-sm text-[#FAF5EB]/90 leading-relaxed">
                  {item.simpleExplanation}
                </p>
              </div>
            </div>

            {/* Right Clear Visitor Guide */}
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div>
                <span className="text-[11px] uppercase tracking-[0.26em] text-[#E5A93B] font-bold block">
                  Space {item.code} · Easy Guide
                </span>
                <h3 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm italic text-[#E5A93B]/90">{item.subtitle}</p>

                <div className="mt-5 space-y-3.5 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <Users className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#E5A93B] font-bold block">
                        Type Of Seat
                      </span>
                      <p className="text-[#EEDCC8]/90">{item.seatingStyle}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Layers className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#E5A93B] font-bold block">
                        How It Looks Inside
                      </span>
                      <p className="text-[#EEDCC8]/90 leading-relaxed">{item.interiorDetails}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Lamp className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#E5A93B] font-bold block">
                        Lights &amp; Mood
                      </span>
                      <p className="text-[#EEDCC8]/90 leading-relaxed">{item.ambienceLighting}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Sparkles className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#E5A93B] font-bold block">
                        Best For
                      </span>
                      <p className="text-[#EEDCC8]/90 leading-relaxed">{item.suitableOccasions}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#E5A93B] font-bold block">
                        Privacy &amp; Comfort
                      </span>
                      <p className="text-[#EEDCC8]/90 leading-relaxed">{item.privacyExperience}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                <MagneticButton
                  onClick={() => onBook(item)}
                  className="inline-flex items-center gap-2 bg-[#E5A93B] hover:bg-[#D4972A] text-[#160F0B] px-6 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-bold shadow-xl transition-colors cursor-pointer"
                >
                  <CalendarDays className="w-4 h-4" />
                  <span>Book This Dining Space</span>
                </MagneticButton>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-3 rounded-full border border-white/20 text-xs uppercase tracking-[0.18em] font-semibold text-[#EEDCC8] hover:border-[#E5A93B] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
