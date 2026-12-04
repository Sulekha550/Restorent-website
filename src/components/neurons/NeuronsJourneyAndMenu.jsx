import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  ShieldCheck,
  Utensils,
  Wine,
} from 'lucide-react';
import { MENU_PDF_URL } from '../../data/restaurantData';
import SequentialText from '../motion/SequentialText';
import RestaurantVibeBackground from '../RestaurantVibeBackground';
import {
  BEVERAGE_CATEGORIES,
  FOOD_EXPERIENCE_ITEMS,
  VISITOR_JOURNEY_STEPS,
} from './neuronsData';

export function ExploreExperienceSection() {
  const [stepIdx, setStepIdx] = useState(0);
  const railRef = useRef(null);

  const activeStep = VISITOR_JOURNEY_STEPS[stepIdx];

  const handleSelectStep = (idx) => {
    setStepIdx(idx);
    const el = railRef.current?.children?.[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  return (
    <section
      id="neurons-experience"
      className="relative py-16 md:py-24 bg-[#1E0F12] text-white overflow-hidden border-y border-[#E5A93B]/20"
    >
      <RestaurantVibeBackground variant="burgundy" dark />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-bold">
              03 · Step-by-Step Visitor Journey
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-white">
              Explore The{' '}
              <span className="italic font-normal text-[#E5A93B]">Neurons Experience</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleSelectStep((stepIdx - 1 + VISITOR_JOURNEY_STEPS.length) % VISITOR_JOURNEY_STEPS.length)}
              aria-label="Previous step"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#E5A93B] hover:text-[#1B080B] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => handleSelectStep((stepIdx + 1) % VISITOR_JOURNEY_STEPS.length)}
              aria-label="Next step"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#E5A93B] hover:text-[#1B080B] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Interactive Step Track */}
        <div
          ref={railRef}
          className="flex gap-3.5 overflow-x-auto pb-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none' }}
        >
          {VISITOR_JOURNEY_STEPS.map((item, idx) => {
            const isActive = idx === stepIdx;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => handleSelectStep(idx)}
                className={`min-w-[215px] flex-1 snap-start text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#2C1319] border-[#E5A93B] shadow-xl'
                    : 'bg-white/[0.04] border-white/15 hover:border-[#E5A93B]/50'
                }`}
              >
                <span className="block text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold">
                  {item.step}
                </span>
                <p className="font-display text-lg font-medium text-white mt-1 truncate">
                  {item.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Synchronized Storytelling Display Stage */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#14080B] rounded-[32px] p-4 sm:p-7 border border-[#E5A93B]/25 shadow-2xl">
          <div className="lg:col-span-7 relative aspect-[16/10] rounded-2xl overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeStep.image}
                src={activeStep.image}
                alt={activeStep.title}
                initial={{ opacity: 0.35, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0.25, x: -24 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full object-cover img-vibrant"
              />
            </AnimatePresence>
            <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#14080B]/85 border border-[#E5A93B]/45 text-[11px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold">
              {activeStep.step} of 0{VISITOR_JOURNEY_STEPS.length}
            </span>
          </div>

          <div className="lg:col-span-5 px-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.step}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45 }}
              >
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#E5A93B] font-semibold">
                  {activeStep.title}
                </span>
                <h3 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
                  {activeStep.headline}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-[#EEDCC8]/90 leading-relaxed">
                  {activeStep.story}
                </p>
                <div className="mt-6 pt-5 border-t border-white/15">
                  <span className="text-xs text-[#E5A93B] font-medium block">
                    Good to know: {activeStep.tip}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FoodAndBeverageSections() {
  const [foodIdx, setFoodIdx] = useState(0);
  const currentFood = FOOD_EXPERIENCE_ITEMS[foodIdx];

  return (
    <>
      {/* 5A. FOOD EXPERIENCE SECTION (Sunlit Parchment Contrast) */}
      <section className="relative py-16 md:py-24 bg-[#FAF6EE] text-[#1E1510]">
        <RestaurantVibeBackground variant="culinary" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Large Food Photography Stage + Floating Detail */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6 relative"
            >
              <div className="bg-[#FFFDF9] p-3 sm:p-4 rounded-[32px] border border-[#DFD1BE] shadow-2xl">
                <div className="relative aspect-[4/3.6] rounded-[24px] overflow-hidden bg-[#1E1510]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentFood.image}
                      src={currentFood.image}
                      alt={currentFood.name}
                      initial={{ opacity: 0.35, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.25 }}
                      transition={{ duration: 0.6 }}
                      className="w-full h-full object-cover img-vibrant"
                    />
                  </AnimatePresence>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#E5A93B] font-bold">
                      {currentFood.category}
                    </span>
                    <p className="font-display text-2xl font-medium mt-0.5">{currentFood.name}</p>
                  </div>
                </div>
              </div>

              {/* Floating secondary dish highlight */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex items-center gap-3 absolute -bottom-5 -right-4 bg-[#FFFDF9] p-2.5 pr-4 rounded-2xl border border-[#DFD1BE] shadow-xl max-w-[250px]"
              >
                <img
                  src="/images/rangrezza-sizzler-real.jpg"
                  alt="Kitchen sizzlers"
                  className="w-14 h-12 rounded-xl object-cover img-vibrant shrink-0"
                />
                <div>
                  <span className="text-[9px] uppercase tracking-[0.18em] text-[#B84A24] font-bold block">
                    Fresh From Kitchen
                  </span>
                  <p className="text-xs font-semibold text-[#1E1510]">
                    Starters, Platters &amp; Curries
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Right: Clear Explanation & Interactive Food Menu Preview */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6"
            >
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#8E1C35] font-bold">
                04A · Food At Neurons
              </span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#1E1510] leading-tight">
                Delicious Plates For{' '}
                <span className="italic font-normal text-[#B84A24]">Every Craving</span>
              </h2>
              <SequentialText
                as="p"
                text="From finger-friendly pizzas, loaded snacks, and sharing platters to smoky clay-oven kebabs, Indo-Chinese bowls, and copper-handi Indian meals — order light bites or a complete dinner."
                cursorClassName="bg-[#B84A24]"
                className="mt-4 text-sm sm:text-base text-[#4E3D31] leading-relaxed"
              />

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {FOOD_EXPERIENCE_ITEMS.map((item, idx) => {
                  const isActive = idx === foodIdx;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setFoodIdx(idx)}
                      className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#2A0C14] border-[#2A0C14] text-white shadow-md'
                          : 'bg-[#FFFDF9] border-[#DFD1BE] text-[#1E1510] hover:border-[#B84A24]'
                      }`}
                    >
                      <span
                        className={`block text-[10px] uppercase tracking-[0.18em] font-bold ${
                          isActive ? 'text-[#E5A93B]' : 'text-[#B84A24]'
                        }`}
                      >
                        {item.category}
                      </span>
                      <p className="text-xs sm:text-sm font-semibold mt-0.5 truncate">{item.name}</p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 bg-[#B84A24] hover:bg-[#9E3D1B] text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold shadow-md transition-colors"
                >
                  <Utensils className="w-4 h-4" />
                  <span>Explore Full Menu</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={MENU_PDF_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#FFFDF9] hover:bg-[#F4ECE0] text-[#1E1510] border border-[#DFD1BE] px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
                >
                  <Download className="w-4 h-4 text-[#B84A24]" />
                  <span>Menu PDF</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5B. BEVERAGE EXPERIENCE SECTION (Moody Burgundy Bar Counter) */}
      <section className="relative py-16 md:py-24 bg-[#19080C] text-white overflow-hidden">
        <RestaurantVibeBackground variant="burgundy" dark />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(229,169,59,0.14),transparent_52%)]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
          <div className="max-w-3xl mb-10">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-bold">
              04B · Beverages &amp; Refreshments
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-white">
              Craft Mocktails, Shakes{' '}
              <span className="italic font-normal text-[#E5A93B]">&amp; Bar Pours</span>
            </h2>
            <SequentialText
              as="p"
              text="Pair your food with colourful fruit mocktails, thick shakes, cold brew coffees, or in-house beverage selections served according to our venue menu and applicable age regulations."
              className="mt-4 text-sm sm:text-base text-[#EEDCC8]/90 leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BEVERAGE_CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.65, delay: idx * 0.12 }}
                className="group rounded-[28px] overflow-hidden bg-[#240C12] border border-[#E5A93B]/30 shadow-2xl grid grid-cols-1 sm:grid-cols-12"
              >
                <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    loading="lazy"
                    className={`w-full h-full object-cover img-vibrant group-hover:scale-105 transition-transform duration-700 ${
                      idx % 2 === 0 ? 'rotate-180-lr' : ''
                    }`}
                  />
                </div>
                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <Wine className="w-5 h-5 text-[#E5A93B] mb-3" />
                    <h3 className="font-display text-2xl font-semibold text-white">{cat.title}</h3>
                    <p className="mt-2.5 text-xs uppercase tracking-[0.16em] text-[#E5A93B]/90 leading-relaxed">
                      {cat.examples}
                    </p>
                    <p className="mt-3 text-sm text-[#EEDCC8]/85 leading-relaxed">{cat.note}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white/[0.06] border border-[#E5A93B]/25 px-5 py-4">
            <div className="flex items-start sm:items-center gap-3 text-xs sm:text-sm text-[#EEDCC8]/90">
              <ShieldCheck className="w-5 h-5 text-[#E5A93B] shrink-0" />
              <span>
                All beverage offerings and bar pours are subject to the current in-house menu and
                applicable legal age restrictions.
              </span>
            </div>

            <Link
              to="/menu"
              className="inline-flex items-center gap-2 bg-[#E5A93B] hover:bg-[#D4972A] text-[#1B080B] px-6 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-bold shrink-0 self-start sm:self-auto transition-colors"
            >
              <span>View Drink Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
