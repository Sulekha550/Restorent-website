import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Scroll-driven 3D editorial depth backdrop (Ruth Heasman-inspired tactile paper,
 * floating 3D frames, drifting clouds/mist, and rotating orbital rings).
 */
export default function EditorialDepthBackdrop() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 70, damping: 24 });

  const layerOneY = useTransform(smoothScroll, [0, 1], [0, -140]);
  const layerTwoY = useTransform(smoothScroll, [0, 1], [0, 120]);
  const cardRotate = useTransform(smoothScroll, [0, 1], [-8, 14]);
  const cardTwoRotate = useTransform(smoothScroll, [0, 1], [10, -12]);
  const domeRotateY = useTransform(smoothScroll, [0, 1], [-18, 22]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
      style={{ perspective: '1200px' }}
    >
      {/* Colorful Drifting Aurora & Volumetric Glows */}
      <motion.div
        animate={{ x: ['-12%', '14%', '-12%'], y: ['-8%', '12%', '-8%'], scale: [1, 1.18, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 -left-20 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(245,196,94,0.30)_0%,rgba(224,79,51,0.14)_46%,transparent_72%)] blur-2xl"
      />
      <motion.div
        animate={{ x: ['12%', '-14%', '12%'], y: ['10%', '-12%', '10%'], scale: [1.08, 0.94, 1.08] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[36%] -right-28 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(30,122,86,0.22)_0%,rgba(229,169,59,0.14)_48%,transparent_72%)] blur-2xl"
      />
      <motion.div
        animate={{ x: ['-8%', '10%', '-8%'], y: ['8%', '-8%', '8%'], scale: [0.95, 1.12, 0.95] }}
        transition={{ duration: 21, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[6%] left-[22%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(217,107,67,0.22)_0%,rgba(245,196,94,0.12)_48%,transparent_72%)] blur-2xl"
      />

      {/* Perspective-Curved 3D Dome Photo-Tile Arc (Scroll-Linked) */}
      <motion.div
        style={{ rotateY: domeRotateY, y: layerOneY }}
        className="hidden lg:flex items-center justify-between absolute top-[22%] inset-x-[3%] pointer-events-none"
      >
        {[
          { src: '/images/dish-biryani.jpg', rotY: 28, rotZ: -6 },
          { src: '/images/ambience-rooftop.jpg', rotY: -28, rotZ: 6 },
        ].map((tile, i) => (
          <motion.div
            key={i}
            animate={{ y: i === 0 ? [-10, 12, -10] : [12, -10, 12] }}
            transition={{ duration: 9 + i * 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transform: `rotateY(${tile.rotY}deg) rotateZ(${tile.rotZ}deg)` }}
            className="w-28 h-36 rounded-2xl overflow-hidden border border-[#D4AF37]/30 shadow-[0_18px_40px_rgba(35,24,18,0.12)] opacity-25"
          >
            <img src={tile.src} alt="" className="w-full h-full object-cover" />
          </motion.div>
        ))}
      </motion.div>

      {/* Counter-Rotating Hairline Orbital Rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 52, repeat: Infinity, ease: 'linear' }}
        className="absolute top-[14%] right-[6%] w-[420px] h-[420px] rounded-full border border-dashed border-[#B4622F]/22"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-[10%] left-[4%] w-[340px] h-[340px] rounded-full border border-[#D4AF37]/22"
      />

      {/* Floating Golden Spice & Paper-Dust Motes */}
      {[
        { left: '14%', top: '26%', size: 6, dur: 9, delay: 0 },
        { left: '30%', top: '74%', size: 5, dur: 11, delay: 1.2 },
        { left: '54%', top: '40%', size: 7, dur: 10, delay: 0.6 },
        { left: '78%', top: '66%', size: 5, dur: 12, delay: 1.8 },
        { left: '86%', top: '22%', size: 6, dur: 9.5, delay: 0.9 },
      ].map((mote, idx) => (
        <motion.span
          key={idx}
          style={{ left: mote.left, top: mote.top, width: mote.size, height: mote.size }}
          animate={{ y: [24, -48, 24], x: [-12, 12, -12], opacity: [0.25, 0.75, 0.25] }}
          transition={{ duration: mote.dur, delay: mote.delay, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute rounded-full bg-[#D4AF37]/70 shadow-[0_0_10px_rgba(212,175,55,0.5)]"
        />
      ))}
    </div>
  );
}
