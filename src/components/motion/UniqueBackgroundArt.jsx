import React from 'react';
import { motion } from 'framer-motion';

const BACKDROP_FRAMES = [
  '/images/hero-interior.jpg',
  '/images/bright-hero.jpg',
  '/images/rangrezza-pods-2.jpg',
  '/images/ambience-rooftop.jpg',
  '/images/rangrezza-dining-real.jpg',
];

const SECONDARY_FRAMES = [
  '/images/rangrezza-pods-real.jpg',
  '/images/dish-biryani.jpg',
  '/images/bright-rooftop.jpg',
  '/images/rangrezza-niches-real.jpg',
  '/images/rangrezza-platter-real.jpg',
];

/**
 * Understated architectural movement rails & flowing bamboo contour waves
 * tuned for the sunlit cream Home Hero.
 */
export default function UniqueBackgroundArt({ mode = 'arches' }) {
  if (mode === 'arches') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden z-[2]"
      >
        {/* Slow continuous architectural filmstrip drifting calmly behind paper veil */}
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="absolute top-16 left-0 flex gap-8 w-max opacity-[0.075]"
        >
          {[...BACKDROP_FRAMES, ...BACKDROP_FRAMES].map((src, idx) => (
            <div key={src + idx} className="w-80 sm:w-[420px] aspect-[16/10] rounded-t-full overflow-hidden">
              <img src={src} alt="" className="w-full h-full object-cover grayscale contrast-125" />
            </div>
          ))}
        </motion.div>

        {/* Lower subtle counter-gliding architectural filmstrip */}
        <motion.div
          animate={{ x: ['-50%', '0%'] }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          className="hidden sm:flex absolute bottom-20 left-0 gap-8 w-max opacity-[0.055]"
        >
          {[...SECONDARY_FRAMES, ...SECONDARY_FRAMES].map((src, idx) => (
            <div key={src + idx} className="w-72 sm:w-88 aspect-[16/10] rounded-2xl overflow-hidden">
              <img src={src} alt="" className="w-full h-full object-cover grayscale contrast-125" />
            </div>
          ))}
        </motion.div>

        {/* Delicate drifting champagne bamboo contour waves */}
        <motion.svg
          viewBox="0 0 1440 320"
          fill="none"
          animate={{ x: ['-3%', '3%', '-3%'] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-8 -left-[4%] w-[108%] h-48 opacity-45"
        >
          <path
            d="M0 240 C 320 120, 640 280, 960 150 C 1200 60, 1340 190, 1480 140"
            stroke="#C9A27A"
            strokeWidth="1"
            strokeDasharray="6 6"
          />
          <path
            d="M0 270 C 340 170, 680 310, 1020 185 C 1260 100, 1380 220, 1480 180"
            stroke="#DFD2C0"
            strokeWidth="1"
          />
        </motion.svg>

        {/* Quiet architectural hairline framing */}
        <div className="hidden lg:block absolute inset-y-0 left-[48%] w-px bg-[#DFD2C0]/70" />
        <div className="hidden lg:block absolute inset-x-0 top-24 h-px bg-[#DFD2C0]/55" />
      </div>
    );
  }

  return null;
}
