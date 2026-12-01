import React from 'react';
import { motion } from 'framer-motion';

const DISHES = [
  {
    name: 'Awadhi Dum Biryani',
    note: 'Saffron-kissed basmati sealed under flaky purdah',
    image: '/images/dish-biryani.jpg',
  },
  {
    name: 'Charcoal Tandoor',
    note: 'Smoked over glowing tamarind wood & hand-ground spices',
    image: '/images/dish-tandoor.jpg',
  },
  {
    name: 'Velvet Makhani',
    note: 'Slow-simmered heirloom tomatoes & cultured butter',
    image: '/images/dish-butter-chicken.jpg',
  },
  {
    name: 'Saffron Jalebi',
    note: 'Crisp golden spirals steeped in cardamom syrup',
    image: '/images/dish-jalebi.jpg',
  },
];

export default function AboutCulinaryArt() {
  return (
    <section className="relative py-28 md:py-36 bg-[#122E24] text-[#FAF5EC] overflow-hidden">
      {/* Subtle Saffron Radial Glow */}
      <div className="absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-[#E5A93B]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 left-0 w-[460px] h-[460px] rounded-full bg-[#C95B2B]/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Right-to-Left & Left-to-Right Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-[#E5A93B] font-semibold">
              Section 02 · Culinary Art
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl mt-3 leading-[1.05]">
              Edible Poetry on{' '}
              <span className="italic text-[#E5A93B] font-normal">Handcrafted Plates</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 text-[#FAF5EC]/75 text-base leading-relaxed"
          >
            Every dish is composed like a painting—layered aromas, bold regional spices, and
            refined modern plating.
          </motion.p>
        </div>

        {/* Overlapping Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Large Left Feature with Clip-Path Mask Reveal */}
          <motion.div
            initial={{ clipPath: 'inset(12% 0% 12% 0%)', opacity: 0 }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative group"
          >
            <div className="aspect-[4/5] sm:aspect-[16/12] rounded-3xl overflow-hidden border border-[#E5A93B]/25 shadow-2xl">
              <img
                src={DISHES[0].image}
                alt={DISHES[0].name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            {/* Overlapping Floating Caption Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:right-8 bg-[#1B120E]/95 backdrop-blur-md border border-[#E5A93B]/35 rounded-2xl p-6 max-w-xs shadow-2xl"
            >
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#E5A93B]">
                Signature Creation
              </span>
              <h3 className="font-display text-2xl text-[#FAF5EC] mt-1">{DISHES[0].name}</h3>
              <p className="text-xs text-[#FAF5EC]/70 mt-2 leading-relaxed">{DISHES[0].note}</p>
            </motion.div>
          </motion.div>

          {/* Right Overlapping Staggered Stack */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:pl-4 mt-8 lg:mt-0">
            {DISHES.slice(1).map((dish, idx) => (
              <motion.div
                key={dish.name}
                initial={{ opacity: 0, x: 45 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex items-center gap-5 p-4 rounded-2xl bg-[#FAF5EC]/5 hover:bg-[#FAF5EC]/10 border border-[#FAF5EC]/10 hover:border-[#E5A93B]/40 transition-all duration-300"
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h4 className="font-display text-xl sm:text-2xl text-[#FAF5EC] group-hover:text-[#E5A93B] transition-colors">
                    {dish.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#FAF5EC]/70 mt-1.5 leading-relaxed">
                    {dish.note}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
