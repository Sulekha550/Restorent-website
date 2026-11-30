import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import RestaurantVibeBackground from './RestaurantVibeBackground';
import AnimatedImage from './motion/AnimatedImage';
import UniqueBackgroundArt from './motion/UniqueBackgroundArt';

export default function AboutSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const watermarkX = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F6EFE4] text-[#231812] py-24 md:py-36"
    >
      {/* Jaipur Geometric Lattice + Paper Grain + Oversized Moving Watermark */}
      <div className="absolute inset-0 bg-jaipur-lattice animate-bg-drift pointer-events-none" />
      <div className="absolute inset-0 bg-grain-light pointer-events-none" />
      <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#FFD9BA]/55 blur-3xl animate-float-orb pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#CDEEE0]/60 blur-3xl animate-float-orb-reverse pointer-events-none" />
      <RestaurantVibeBackground variant="warm" />
      <UniqueBackgroundArt mode="blueprint" />

      <motion.div
        aria-hidden="true"
        style={{ x: watermarkX }}
        className="pointer-events-none select-none absolute top-10 left-1/2 -translate-x-1/2 font-display text-[90px] sm:text-[150px] md:text-[210px] tracking-[0.14em] text-[#C95B2B]/[0.05] whitespace-nowrap"
      >
        HERITAGE
      </motion.div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left: Curtain Reveal Real Rangrezza Dish + Clip-Left Interior Inset */}
          <div className="lg:col-span-6 relative pb-12 sm:pb-16">
            <div className="w-[88%] bg-white p-3 rounded-[30px] shadow-2xl border border-[#E7D4BC] animate-image-ud-slow">
              <AnimatedImage
                src="/images/rangrezza-story-main.jpg"
                alt="Rangrezza signature Indian main course"
                aspectClass="aspect-[3/4]"
                containerClass="rounded-[22px]"
                imgClass="object-center"
                reveal="curtain"
              />
            </div>

            <div className="absolute -bottom-2 right-0 sm:right-4 w-[54%] bg-white p-2.5 rounded-3xl shadow-2xl border border-[#E7D4BC] animate-image-lr">
              <AnimatedImage
                src="/images/rangrezza-story-inset.jpg"
                alt="Rangrezza 3.0 curved bamboo dining pods"
                aspectClass="aspect-[4/3]"
                containerClass="rounded-2xl"
                reveal="clip-left"
                delay={0.2}
              />
            </div>
          </div>

          {/* Right: Opposite-Direction Sliding Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <span className="inline-block text-[11px] uppercase tracking-[0.32em] text-[#C95B2B] font-semibold">
              Chapter I · Since 2018
            </span>

            <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-[58px] font-semibold leading-[1.04] text-[#231812]">
              Born in Gorakhpur, <br />
              <span className="font-semibold text-[#1F5F4A]">Crafted for Celebration</span>
            </h2>

            <div className="mt-7 space-y-5 text-base md:text-[17px] leading-[1.82] text-[#3D2E24]">
              <p>
                Opened in 2018, Rangrezza began as an intimate culinary dream — a warm refuge
                where families gathered, glasses clinked, and life’s finest milestones were
                celebrated over unforgettable meals.
              </p>
              <p>
                Today, <strong className="font-semibold text-[#231812]">Rangrezza 3.0</strong>{' '}
                evolves that legacy with sculptural timber dining pods, copper-handi dum
                biryanis, live-fire tandoors, and a sunlit open-air terrace.
              </p>
            </div>

            <blockquote className="mt-8 pl-6 border-l-4 border-[#C95B2B] font-display text-2xl md:text-[28px] leading-snug text-[#231812]">
              “Not merely a restaurant, but a sunlit canvas where warmth, hospitality, and
              culinary artistry meet.”
            </blockquote>

            <div className="mt-10 pt-8 border-t border-[#DFCCB4] grid grid-cols-3 gap-6">
              {[
                { val: '2018', label: 'Established', color: 'text-[#C95B2B]' },
                { val: '04', label: 'Dining Worlds', color: 'text-[#1F5F4A]' },
                { val: '80+', label: 'Signature Dishes', color: 'text-[#D9822B]' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className={`font-display text-4xl font-bold ${stat.color}`}>{stat.val}</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#5C4636] mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
