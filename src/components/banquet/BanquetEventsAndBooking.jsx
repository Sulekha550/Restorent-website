import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Calendar, CheckCircle2, ChevronLeft, ChevronRight, Crown } from 'lucide-react';
import { BanquetWordReveal } from './BanquetMotionPrimitives';
import RestaurantVibeBackground from '../RestaurantVibeBackground';
import {
  BANQUET_EVENTS,
  BOOKING_STEPS,
  EVENT_CATEGORIES_FILTER,
} from './banquetData';

export function CelebrationEventsSection({ onPlanEvent }) {
  const [groupFilter, setGroupFilter] = useState('All 13 Occasions');
  const [selectedCode, setSelectedCode] = useState(BANQUET_EVENTS[0].code);

  const visibleEvents =
    groupFilter === 'All 13 Occasions'
      ? BANQUET_EVENTS
      : BANQUET_EVENTS.filter((e) => e.group === groupFilter);

  const spotlight =
    visibleEvents.find((e) => e.code === selectedCode) || visibleEvents[0] || BANQUET_EVENTS[0];

  const currentIdx = Math.max(
    0,
    visibleEvents.findIndex((e) => e.code === spotlight.code)
  );

  const stepSpotlight = (dir) => {
    if (!visibleEvents.length) return;
    const nextIdx = (currentIdx + dir + visibleEvents.length) % visibleEvents.length;
    setSelectedCode(visibleEvents[nextIdx].code);
  };

  return (
    <section className="py-12 md:py-16 bg-[#FFFDF9] text-[#1E1510]">
      <RestaurantVibeBackground variant="chronicles" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        {/* Header & Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#8E1C35] font-bold">
              03 · Every Milestone Under One Roof
            </span>
            <BanquetWordReveal
              as="h2"
              text="Which Events Can You Celebrate Here?"
              stagger={0.055}
              className="mt-2.5 font-display text-3xl sm:text-5xl font-semibold text-[#1E1510]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {EVENT_CATEGORIES_FILTER.map((cat) => {
              const active = groupFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setGroupFilter(cat);
                    const nextList =
                      cat === 'All 13 Occasions'
                        ? BANQUET_EVENTS
                        : BANQUET_EVENTS.filter((e) => e.group === cat);
                    if (nextList[0]) setSelectedCode(nextList[0].code);
                  }}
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

        {/* Unified Split Interactive Stage (Zero Gap / Zero Orphan Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left: Featured Event Spotlight */}
          <div className="lg:col-span-7 rounded-[28px] overflow-hidden border border-[#DFD1BE] bg-[#190A0E] text-white shadow-2xl flex flex-col justify-between">
            <div className="relative aspect-[16/10] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={spotlight.image}
                  src={spotlight.image}
                  alt={spotlight.title}
                  initial={{ opacity: 0.4, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.3 }}
                  transition={{ duration: 0.45 }}
                  className="w-full h-full object-cover img-vibrant"
                />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#190A0E] via-[#190A0E]/20 to-transparent" />
              <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#190A0E]/85 border border-[#E5A93B]/45 text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold">
                Event {spotlight.code} · {spotlight.group}
              </span>

              <div className="absolute top-4 right-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepSpotlight(-1)}
                  aria-label="Previous event"
                  className="w-9 h-9 rounded-full bg-[#190A0E]/80 hover:bg-[#E5A93B] hover:text-[#190A0E] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepSpotlight(1)}
                  aria-label="Next event"
                  className="w-9 h-9 rounded-full bg-[#190A0E]/80 hover:bg-[#E5A93B] hover:text-[#190A0E] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={spotlight.code}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#E5A93B] font-semibold">
                    <Crown className="w-3.5 h-3.5" />
                    {spotlight.highlight}
                  </span>
                  <h3 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white">
                    {spotlight.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#EEDCC8]/90 leading-relaxed">
                    {spotlight.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onPlanEvent(spotlight.title)}
                  className="inline-flex items-center gap-2 bg-[#E5A93B] hover:bg-[#D4972A] text-[#190A0E] px-6 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Enquire For {spotlight.title}</span>
                </button>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#EEDCC8]/70 font-semibold">
                  {currentIdx + 1} / {visibleEvents.length} Celebrations
                </span>
              </div>
            </div>
          </div>

          {/* Right: Compact 2-Column Interactive Celebration Selector */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5 content-start">
            {visibleEvents.map((ev) => {
              const isSelected = ev.code === spotlight.code;
              return (
                <button
                  key={ev.code}
                  type="button"
                  onMouseEnter={() => setSelectedCode(ev.code)}
                  onClick={() => setSelectedCode(ev.code)}
                  className={`group text-left p-2.5 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#2A0C14] border-[#2A0C14] text-white shadow-lg'
                      : 'bg-[#FAF6EE] border-[#DFD1BE] text-[#1E1510] hover:border-[#8E1C35]'
                  }`}
                >
                  <img
                    src={ev.image}
                    alt={ev.title}
                    loading="lazy"
                    className="w-14 h-14 rounded-xl object-cover img-vibrant shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <span
                      className={`block text-[10px] font-bold tracking-[0.18em] ${
                        isSelected ? 'text-[#E5A93B]' : 'text-[#8E1C35]'
                      }`}
                    >
                      {ev.code}
                    </span>
                    <span className="block font-display text-base font-semibold leading-tight truncate">
                      {ev.title}
                    </span>
                    <span
                      className={`block text-[11px] truncate mt-0.5 ${
                        isSelected ? 'text-[#EEDCC8]/75' : 'text-[#6B5749]'
                      }`}
                    >
                      {ev.group}
                    </span>
                  </div>
                  <ArrowRight
                    className={`w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                      isSelected ? 'text-[#E5A93B]' : 'text-[#8E1C35]/60'
                    }`}
                  />
                </button>
              );
            })}
          </div>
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
      <RestaurantVibeBackground variant="royal" dark />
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
