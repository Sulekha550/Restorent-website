import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Calendar, CheckCircle2, ChevronLeft, ChevronRight, Crown } from 'lucide-react';
import { BanquetWordReveal } from './BanquetMotionPrimitives';
import {
  BANQUET_EVENTS,
  BOOKING_STEPS,
  EVENT_CATEGORIES_FILTER,
} from './banquetData';

export function CelebrationEventsSection({ onPlanEvent }) {
  const [groupFilter, setGroupFilter] = useState('All 13 Occasions');
  const [selectedCode, setSelectedCode] = useState(BANQUET_EVENTS[0].code);
  const railRef = useRef(null);

  const visibleEvents =
    groupFilter === 'All 13 Occasions'
      ? BANQUET_EVENTS
      : BANQUET_EVENTS.filter((e) => e.group === groupFilter);

  const spotlight =
    BANQUET_EVENTS.find((e) => e.code === selectedCode) || visibleEvents[0] || BANQUET_EVENTS[0];

  const scrollRail = (dir) => {
    railRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section className="py-16 md:py-24 bg-[#FFFDF9] text-[#1E1510]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        {/* Header & Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#8E1C35] font-bold">
              03 · Every Milestone Under One Roof
            </span>
            <BanquetWordReveal
              as="h2"
              text="Which Events Can You Celebrate Here?"
              stagger={0.055}
              className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#1E1510]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {EVENT_CATEGORIES_FILTER.map((cat) => {
              const active = groupFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGroupFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer border ${
                    active
                      ? 'bg-[#2A0C14] border-[#2A0C14] text-[#E5A93B]'
                      : 'bg-[#FAF6EE] border-[#DFD1BE] text-[#4E3D31] hover:border-[#8E1C35]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Interactive Event Spotlight Viewer */}
        <div className="mb-10 rounded-[32px] overflow-hidden border border-[#DFD1BE] bg-[#190A0E] text-white shadow-2xl grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={spotlight.image}
                src={spotlight.image}
                alt={spotlight.title}
                initial={{ opacity: 0.35, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.65 }}
                className="w-full h-full object-cover img-vibrant"
              />
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#190A0E]/85 via-transparent to-transparent" />
            <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#190A0E]/85 border border-[#E5A93B]/45 text-[11px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold">
              Event {spotlight.code} · {spotlight.group}
            </span>
          </div>

          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={spotlight.code}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#E5A93B] font-semibold">
                  <Crown className="w-3.5 h-3.5" />
                  {spotlight.highlight}
                </span>
                <h3 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white">
                  {spotlight.title}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-[#EEDCC8]/90 leading-relaxed">
                  {spotlight.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onPlanEvent(spotlight.title)}
                className="inline-flex items-center gap-2 bg-[#E5A93B] hover:bg-[#D4972A] text-[#190A0E] px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Enquire For {spotlight.title}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Quick-Discovery Controls */}
        <div className="flex items-center justify-between gap-4 mb-4">
          <span className="text-xs uppercase tracking-[0.22em] font-bold text-[#B84A24]">
            Browse All {visibleEvents.length} Celebrations (Tap to Preview Above)
          </span>
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label="Scroll celebrations left"
              className="w-9 h-9 rounded-full border border-[#DFD1BE] hover:bg-[#2A0C14] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label="Scroll celebrations right"
              className="w-9 h-9 rounded-full border border-[#DFD1BE] hover:bg-[#2A0C14] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Horizontal Discovery Track */}
        <div
          ref={railRef}
          className="flex gap-3.5 overflow-x-auto pb-4 mb-8 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none' }}
        >
          {visibleEvents.map((ev) => {
            const active = ev.code === selectedCode;
            return (
              <button
                key={`pill-${ev.code}`}
                type="button"
                onClick={() => setSelectedCode(ev.code)}
                className={`min-w-[210px] snap-start p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer shrink-0 ${
                  active
                    ? 'bg-[#2A0C14] border-[#2A0C14] text-white shadow-lg'
                    : 'bg-[#FAF6EE] border-[#DFD1BE] text-[#1E1510] hover:border-[#8E1C35]'
                }`}
              >
                <img
                  src={ev.image}
                  alt={ev.title}
                  loading="lazy"
                  className="w-12 h-12 rounded-xl object-cover img-vibrant shrink-0 rotate-180-lr-delayed"
                />
                <div className="min-w-0">
                  <span
                    className={`block text-[10px] font-bold tracking-[0.18em] ${
                      active ? 'text-[#E5A93B]' : 'text-[#B84A24]'
                    }`}
                  >
                    {ev.code}
                  </span>
                  <span className="block font-display text-base font-semibold truncate">
                    {ev.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Varied Asymmetric Editorial Event Showcase Grid (Non-Identical Sizes) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleEvents.map((ev, idx) => {
            const isSelected = ev.code === selectedCode;
            const isTallAccent = idx % 3 === 1;
            return (
              <motion.article
                key={ev.code}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.06 }}
                transition={{ duration: 0.5, delay: (idx % 4) * 0.06 }}
                onMouseEnter={() => setSelectedCode(ev.code)}
                onClick={() => setSelectedCode(ev.code)}
                className={`group relative overflow-hidden border cursor-pointer transition-all flex flex-col justify-between ${
                  ev.cardSpan
                } ${isTallAccent ? 'rounded-t-[72px] rounded-b-3xl' : 'rounded-3xl'} ${
                  isSelected
                    ? 'border-[#8E1C35] bg-[#2A0C14] text-white shadow-2xl'
                    : 'border-[#DFD1BE] bg-[#FAF6EE] text-[#1E1510] hover:border-[#8E1C35]'
                }`}
              >
                <div className="relative h-48 sm:h-52 overflow-hidden">
                  <img
                    src={ev.image}
                    alt={ev.title}
                    loading="lazy"
                    className={`w-full h-full object-cover img-vibrant transition-transform duration-700 group-hover:scale-105 ${
                      idx % 2 === 0 ? 'rotate-180-lr' : 'rotate-180-ud'
                    }`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
                  <span className="absolute top-3.5 left-4 px-3 py-1 rounded-full bg-black/70 border border-[#E5A93B]/45 text-[10px] uppercase tracking-[0.2em] text-[#E5A93B] font-bold">
                    {ev.code} · {ev.group}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{ev.title}</h3>
                    <p
                      className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                        isSelected ? 'text-[#EEDCC8]/90' : 'text-[#5C493C]'
                      }`}
                    >
                      {ev.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onPlanEvent(ev.title);
                    }}
                    className={`mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-bold ${
                      isSelected ? 'text-[#E5A93B]' : 'text-[#8E1C35] hover:text-[#B84A24]'
                    }`}
                  >
                    <span>Enquire About This Event</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function BookingJourneySection() {
  const [stepIdx, setStepIdx] = useState(0);
  const current = BOOKING_STEPS[stepIdx];

  return (
    <section className="relative py-16 md:py-24 bg-[#190A0E] text-white overflow-hidden border-y border-[#E5A93B]/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="max-w-3xl mb-12">
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-bold">
            04 · Simple Booking Process
          </span>
          <BanquetWordReveal
            as="h2"
            text="How Does Event Booking Work?"
            stagger={0.055}
            className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-white"
          />
          <p className="mt-3 text-sm sm:text-base text-[#EEDCC8]/85 leading-relaxed">
            Whether planning a wedding, Mundan ceremony, or milestone birthday, coordinating your venue at Rangrezza follows five straightforward steps.
          </p>
        </div>

        {/* Connected 5-Step Animated Journey Bar */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 mb-8">
          {BOOKING_STEPS.map((st, i) => {
            const active = i === stepIdx;
            return (
              <button
                key={st.step}
                type="button"
                onClick={() => setStepIdx(i)}
                className={`relative text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#2C1018] border-[#E5A93B] shadow-xl'
                    : 'bg-white/[0.04] border-white/15 hover:border-[#E5A93B]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold">
                    {st.step}
                  </span>
                  <CheckCircle2
                    className={`w-4 h-4 ${active ? 'text-[#E5A93B]' : 'text-white/25'}`}
                  />
                </div>
                <p className="font-display text-lg font-semibold text-white leading-snug">
                  {st.title}
                </p>
                {active && (
                  <motion.div
                    layoutId="banquetBookingLine"
                    className="mt-3 h-1 rounded-full bg-[#E5A93B]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Illustrated Step Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#120609] p-5 sm:p-8 rounded-[32px] border border-[#E5A93B]/25 shadow-2xl">
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
              >
                <span className="text-[11px] uppercase tracking-[0.26em] text-[#E5A93B] font-bold">
                  {current.step} of 0{BOOKING_STEPS.length}
                </span>
                <h3 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white">
                  {current.title}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-[#EEDCC8]/90 leading-relaxed">
                  {current.summary}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-6 relative aspect-[16/10] rounded-2xl overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.image}
                src={current.image}
                alt={current.title}
                initial={{ opacity: 0.35, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0.25, x: -24 }}
                transition={{ duration: 0.55 }}
                className="w-full h-full object-cover img-vibrant"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
