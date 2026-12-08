import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Distinct per-section animated 3D/depth background presets so every section
 * on Home and About has its own unique moving visual atmosphere.
 */
export default function SectionBackdrop({ variant = 'heritage' }) {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  if (variant === 'heritage') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden" style={{ perspective: '1000px' }}>
        <motion.div
          animate={{ x: ['-6%', '8%', '-6%'], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-20 left-[10%] w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(229,169,59,0.16)_0%,transparent_70%)] blur-2xl"
        />
        <motion.div
          animate={{ rotateY: [-12, 12, -12], y: [-12, 12, -12] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block absolute top-16 right-[6%] w-52 h-72 rounded-t-full border border-[#B4622F]/20 bg-gradient-to-b from-[#E5A93B]/[0.06] to-transparent"
        />
        <motion.div
          animate={{ rotateY: [14, -14, 14], y: [10, -10, 10] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block absolute bottom-12 left-[5%] w-40 h-56 rounded-t-full border border-[#1E523A]/20 bg-gradient-to-b from-[#1E523A]/[0.05] to-transparent"
        />
      </div>
    );
  }

  if (variant === 'spices') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden" style={{ perspective: '1000px' }}>
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-28 -right-24 w-[420px] h-[420px] border border-[#D4AF37]/25 rotate-45"
        />
        <motion.div
          animate={{ rotate: [360, 0] }}
          transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-24 -left-20 w-[340px] h-[340px] border border-dashed border-[#B4622F]/25 rotate-12"
        />
        <motion.div
          animate={{ x: ['-15%', '15%', '-15%'] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 inset-x-0 h-48 bg-[radial-gradient(ellipse_at_center,rgba(201,91,43,0.10)_0%,transparent_70%)]"
        />
      </div>
    );
  }

  if (variant === 'ambience') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: ['-20%', '20%', '-20%'], opacity: [0.25, 0.55, 0.25] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-20 left-1/4 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(30,82,58,0.12)_0%,rgba(229,169,59,0.08)_45%,transparent_72%)] blur-2xl"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.18, 0.38, 0.18] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 right-[12%] w-[460px] h-[460px] rounded-full border border-[#B4622F]/20"
        />
      </div>
    );
  }

  if (variant === 'founder') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden" style={{ perspective: '1000px' }}>
        <motion.div
          animate={{ rotateX: [8, -8, 8], rotateY: [-10, 10, -10], y: [-10, 10, -10] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block absolute top-14 left-[7%] w-44 h-56 rounded-2xl border border-[#D4AF37]/25 bg-[#FFFDF9]/30 backdrop-blur-[1px]"
        />
        <motion.div
          animate={{ rotateX: [-8, 8, -8], rotateY: [12, -12, 12], y: [12, -12, 12] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block absolute bottom-14 right-[7%] w-52 h-40 rounded-2xl border border-[#B4622F]/20 bg-[#E5A93B]/[0.05]"
        />
      </div>
    );
  }

  if (variant === 'testimonials') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-center">
        {[0, 1, 2].map((ring) => (
          <motion.div
            key={ring}
            animate={{ scale: [0.75, 1.45], opacity: [0.32, 0] }}
            transition={{ duration: 7, delay: ring * 2.2, repeat: Infinity, ease: 'easeOut' }}
            className="absolute w-[380px] h-[380px] rounded-full border border-[#B4622F]/30"
          />
        ))}
      </div>
    );
  }

  // 'reservation'
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={{ y: [20, -30, 20], opacity: [0.3, 0.65, 0.3] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[720px] h-[340px] rounded-full bg-[radial-gradient(circle,rgba(229,169,59,0.22)_0%,rgba(201,91,43,0.10)_45%,transparent_72%)] blur-2xl"
      />
    </div>
  );
}
