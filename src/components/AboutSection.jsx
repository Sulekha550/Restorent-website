import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import RestaurantVibeBackground from './RestaurantVibeBackground';
import UniqueBackgroundArt from './motion/UniqueBackgroundArt';

gsap.registerPlugin(ScrollTrigger);

const STORY_CARDS = [
  {
    src: '/images/rangrezza-story-main.jpg',
    alt: 'Rangrezza signature Indian main course',
    label: 'Culinary Artistry',
  },
  {
    src: '/images/rangrezza-story-inset.jpg',
    alt: 'Rangrezza 3.0 curved bamboo dining pods',
    label: '3.0 Dining Pods',
  },
  {
    src: '/images/rangrezza-art-dining.jpg',
    alt: 'Rangrezza sunlit dining room',
    label: 'Sunlit Sanctuary',
  },
  {
    src: '/images/rangrezza-banquet-real.jpg',
    alt: 'Rangrezza Grand Banquet Hall',
    label: 'Grand Celebrations',
  },
];

export default function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-3d-card', {
        rotateY: 180,
        rotateX: 18,
        scale: 0.8,
        duration: 1.0,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.about-3d-grid',
          start: 'top 88%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F6EFE4] text-[#231812] py-20 md:py-28"
    >
      <div className="absolute inset-0 bg-jaipur-lattice animate-bg-drift pointer-events-none" />
      <div className="absolute inset-0 bg-grain-light pointer-events-none" />
      <RestaurantVibeBackground variant="warm" />
      <UniqueBackgroundArt mode="blueprint" />

      <div className="relative z-10 max-w-[1380px] mx-auto px-6 md:px-14">
        {/* Centered Editorial Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block text-[11px] uppercase tracking-[0.32em] text-[#C95B2B] font-semibold">
            Chapter I · Since 2018
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.04] text-[#231812]">
            Born in Gorakhpur,{' '}
            <span className="text-[#1F5F4A]">Crafted for Celebration</span>
          </h2>
          <p className="mt-5 text-base md:text-lg leading-[1.75] text-[#3D2E24]">
            Opened in 2018, Rangrezza evolved into <strong className="font-semibold">Rangrezza 3.0</strong> — uniting sculptural timber dining pods, copper-handi dum biryanis, live-fire tandoors, and a sunlit open-air terrace.
          </p>
        </div>

        {/* Full-Width 3D Perspective Animated Image Strip */}
        <div
          className="about-3d-grid mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          style={{ perspective: '1400px' }}
        >
          {STORY_CARDS.map((card, idx) => (
            <motion.div
              key={card.label}
              whileHover={{ rotateY: idx % 2 === 0 ? 12 : -12, rotateX: 6, y: -10, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 200, damping: 18 }}
              className={`about-3d-card group relative bg-white p-2.5 rounded-3xl shadow-xl border border-[#E7D4BC] ${
                idx % 2 === 0 ? 'animate-image-ud' : 'animate-image-ud-slow'
              }`}
            >
              <div className="aspect-[3/4] overflow-hidden rounded-2xl">
                <img
                  src={card.src}
                  alt={card.alt}
                  loading="lazy"
                  className="w-full h-full object-cover img-vibrant transition-transform duration-700 group-hover:scale-108"
                />
              </div>
              <div className="pt-3 pb-1 px-2 text-center">
                <span className="text-xs uppercase tracking-[0.22em] text-[#1F5F4A] font-bold">
                  {card.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats Bar */}
        <div className="mt-12 pt-8 border-t border-[#DFCCB4] grid grid-cols-3 gap-6 max-w-2xl mx-auto text-center">
          {[
            { val: '2018', label: 'Established', color: 'text-[#C95B2B]' },
            { val: '04', label: 'Dining Worlds', color: 'text-[#1F5F4A]' },
            { val: '80+', label: 'Signature Dishes', color: 'text-[#D9822B]' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className={`font-display text-3xl sm:text-4xl font-bold ${stat.color}`}>{stat.val}</p>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#5C4636] mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
