import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ChevronLeft, ChevronRight, Download, X } from 'lucide-react';
import { SIGNATURE_DISHES, MARQUEE_DISHES, FULL_MENU_CATEGORIES, MENU_PDF_URL } from '../data/restaurantData';
import MagneticButton from './motion/MagneticButton';
import UniqueBackgroundArt from './motion/UniqueBackgroundArt';
import FloatingFoodLayer from './motion/FloatingFoodLayer';

const CARD_ACCENTS = [
  'from-[#D9422B] to-[#F27D3B]',
  'from-[#1F5F4A] to-[#349C77]',
  'from-[#2563EB] to-[#38BDF8]',
  'from-[#9333EA] to-[#EC4899]',
  'from-[#C95B2B] to-[#E5A93B]',
  'from-[#0D9488] to-[#10B981]',
];

const CATEGORIES = ['All', 'Biryani', 'Tandoor', 'Mains', 'Desserts'];

export default function SignatureDishesSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const trackRef = useRef(null);

  const filteredDishes =
    activeCategory === 'All'
      ? SIGNATURE_DISHES
      : SIGNATURE_DISHES.filter((d) => d.category === activeCategory);

  const scrollTrack = (dir) => {
    if (!trackRef.current) return;
    const cardWidth = 340;
    trackRef.current.scrollBy({ left: dir * cardWidth, behavior: 'smooth' });
    setActiveSlide((prev) =>
      (prev + dir + filteredDishes.length) % filteredDishes.length
    );
  };

  return (
    <section
      id="signature"
      className="relative overflow-hidden bg-gradient-to-br from-[#F6AA28] via-[#F29C22] to-[#E8851E] text-[#231812] py-20 md:py-28"
    >
      {/* Animated Spice Pattern & Floating Light Orbs */}
      <div className="absolute inset-0 bg-spice-diamonds opacity-35 animate-bg-drift pointer-events-none" />
      <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-[#FFE28A]/45 blur-3xl animate-float-orb pointer-events-none" />
      <div className="absolute -bottom-24 right-10 w-96 h-96 rounded-full bg-[#D9422B]/25 blur-3xl animate-float-orb-reverse pointer-events-none" />
      <UniqueBackgroundArt mode="ribbons" />
      <FloatingFoodLayer />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-14">
        {/* Bold Split Showcase: Left Typography + Right Horizontal Gliding Dish Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Sticky Editorial Column (4 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <span className="inline-block bg-white/95 text-[#C93B2B] px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.26em] font-bold shadow-sm">
              Signature Menu
            </span>

            <h2 className="mt-5 font-display text-5xl sm:text-6xl font-bold leading-[0.98] text-[#9E1F14]">
              Flavor <br />
              <span className="text-[#231812] font-semibold">in Every</span> <br />
              <span className="text-[#231812]">Bite</span>
            </h2>

            <p className="mt-5 text-base leading-[1.7] text-[#3B2314] font-medium max-w-sm">
              Copper-handi dum biryanis, live-charcoal kebabs, and saffron-kissed desserts
              crafted fresh for every table.
            </p>

            {/* Category Filter Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setActiveSlide(0);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.16em] font-bold transition-all cursor-pointer ${activeCategory === cat
                    ? 'bg-[#9E1F14] text-white shadow-md scale-105'
                    : 'bg-white/85 text-[#231812] hover:bg-white'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Action CTA + Carousel Controls */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={() => setMenuOpen(true)}
                className="inline-flex items-center gap-2.5 bg-[#B91C1C] hover:bg-[#991B1B] text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-bold shadow-xl transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Full Menu</span>
              </MagneticButton>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollTrack(-1)}
                  aria-label="Scroll dishes left"
                  className="w-10 h-10 rounded-full bg-white/95 text-[#231812] hover:bg-[#231812] hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack(1)}
                  aria-label="Scroll dishes right"
                  className="w-10 h-10 rounded-full bg-white/95 text-[#231812] hover:bg-[#231812] hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Dot Indicators */}
            <div className="mt-6 flex items-center gap-2">
              {filteredDishes.map((d, i) => (
                <span
                  key={d.id}
                  className={`h-2 rounded-full transition-all duration-300 ${i === activeSlide ? 'w-7 bg-[#9E1F14]' : 'w-2 bg-white/70'
                    }`}
                />
              ))}
            </div>
          </motion.div>

          {/* Right Horizontal Colorful Dish Card Carousel (8 cols, 3 Complete Cards Visible) */}
          <div className="lg:col-span-8">
            <div
              ref={trackRef}
              className="flex gap-5 overflow-x-auto pb-6 pt-3 px-1 snap-x snap-mandatory scroll-smooth no-scrollbar"
              style={{ scrollbarWidth: 'none' }}
            >
              {filteredDishes.map((dish, idx) => (
                <motion.article
                  key={dish.id}
                  initial={{ opacity: 0, y: 28, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  whileHover={{ y: -10, rotate: idx % 2 === 0 ? -1 : 1 }}
                  className={`w-[280px] sm:w-[300px] lg:w-[calc((100%-2.5rem)/3)] shrink-0 snap-start bg-white rounded-[28px] overflow-hidden shadow-2xl border-2 border-white flex flex-col justify-between group ${idx % 2 === 0 ? 'animate-image-ud' : 'animate-image-ud-slow'
                    }`}
                  style={{ animationDelay: `${idx * 0.5}s` }}
                >
                  {/* Colorful Top Gradient Header + Food Photo */}
                  <div
                    className={`relative p-3 bg-gradient-to-br ${CARD_ACCENTS[idx % CARD_ACCENTS.length]
                      }`}
                  >
                    <div className="flex items-center justify-between mb-2.5 px-1">
                      <span className="bg-white/25 backdrop-blur-sm text-white px-3 py-0.5 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold">
                        {dish.tag}
                      </span>
                      <span className="font-display text-xl font-bold text-white">
                        {dish.price}
                      </span>
                    </div>

                    <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-inner">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-center img-vibrant transition-transform duration-700 group-hover:scale-108"
                      />
                    </div>
                  </div>

                  {/* Clean White Info Footer */}
                  <div className="p-5 bg-white">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#C95B2B] font-bold">
                      {dish.category}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#231812] leading-snug">
                      {dish.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5C4636] line-clamp-2">
                      {dish.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Kinetic World-Kitchen Strip (Unique Dishes) */}
        <div className="mt-14 pt-10 border-t border-[#231812]/12">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {MARQUEE_DISHES.map((dish, idx) => (
              <motion.div
                key={dish.id}
                whileHover={{ scale: 1.05, y: -4 }}
                className={`group relative overflow-hidden rounded-2xl bg-white p-1.5 shadow-lg ${idx % 2 === 0 ? 'animate-image-ud' : 'animate-image-lr'
                  }`}
                style={{ animationDelay: `${idx * 0.4}s` }}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                    className="w-full h-full object-cover img-vibrant"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#231812]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-end justify-between gap-1">
                    <p className="font-display text-base text-white font-semibold leading-tight">
                      {dish.name}
                    </p>
                    <span className="bg-[#C95B2B] text-white px-2 py-0.5 rounded-full text-xs font-bold shrink-0">
                      {dish.price}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Complete Menu Modal */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#231812]/65 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-5xl max-h-[88vh] overflow-y-auto bg-[#FFFDF9] rounded-3xl border border-[#E7D4B0] p-6 md:p-12 text-[#231812] shadow-2xl"
            >
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close Full Menu"
                className="sticky top-0 float-right p-2.5 rounded-full bg-[#FFF4DC] text-[#C95B2B] hover:bg-[#C95B2B] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.3em] text-[#C95B2B] font-semibold">
                    Rangrezza 3.0 · Complete Menu
                  </span>
                  <h3 className="mt-2 font-display text-4xl md:text-5xl font-semibold">
                    Culinary Archive
                  </h3>
                </div>
                <a
                  href={MENU_PDF_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1F5F4A] hover:bg-[#174838] text-white px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.18em] font-semibold shadow-sm transition-colors self-start"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF Menu</span>
                </a>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {FULL_MENU_CATEGORIES.map((cat) => (
                  <div key={cat.title} className="bg-[#FFF8EC] rounded-2xl p-5 border border-[#F0DEC0]">
                    <span className="text-[9px] uppercase tracking-[0.22em] text-[#C95B2B] font-bold">
                      {cat.group}
                    </span>
                    <h4 className="font-display text-xl font-semibold text-[#1F5F4A] mt-0.5 mb-3">
                      {cat.title}
                    </h4>
                    <ul className="space-y-2.5">
                      {cat.items.map((item) => (
                        <li key={item.name} className="border-b border-[#EBD8BA]/60 pb-2 last:border-0 text-xs font-medium text-[#231812] leading-relaxed">
                          {item.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
