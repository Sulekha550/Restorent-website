import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const VARIANTS = {
  curtain: {
    initial: { clipPath: 'inset(0% 0% 18% 0%)', scale: 1.06 },
    animate: { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 },
  },
  circle: {
    initial: { scale: 0.92 },
    animate: { scale: 1 },
  },
  'clip-left': {
    initial: { clipPath: 'inset(0% 18% 0% 0%)', scale: 1.05 },
    animate: { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 },
  },
  'clip-up': {
    initial: { clipPath: 'inset(18% 0% 0% 0%)', scale: 1.05 },
    animate: { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 },
  },
  'zoom-out': {
    initial: { scale: 1.12 },
    animate: { scale: 1 },
  },
  'perspective-3d': {
    initial: { rotateX: 8, scale: 0.96 },
    animate: { rotateX: 0, scale: 1 },
  },
};

export default function AnimatedImage({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  containerClass = '',
  imgClass = 'object-center',
  reveal = 'curtain',
  delay = 0,
  priority = false,
  fallbackSrc = '/images/bright-hero.jpg',
  flip = 'lr', // 'lr' | 'ud' | 'none'
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const preset = VARIANTS[reveal] || VARIANTS.curtain;

  useEffect(() => {
    setCurrentSrc(src);
  }, [src]);

  const flipClass =
    flip === 'lr' ? 'rotate-180-lr' : flip === 'ud' ? 'rotate-180-ud' : '';

  return (
    <div
      className={`relative overflow-hidden bg-[#F3E7D8] ${aspectClass} ${containerClass}`}
      style={{ perspective: '1200px' }}
    >
      <motion.img
        src={currentSrc}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="sync"
        onError={() => {
          if (currentSrc !== fallbackSrc) {
            setCurrentSrc(fallbackSrc);
          }
        }}
        initial={preset.initial}
        whileInView={preset.animate}
        viewport={{ once: true, amount: 0.01 }}
        transition={{
          duration: 0.75,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`w-full h-full object-cover img-vibrant ${flipClass} ${imgClass}`}
      />
    </div>
  );
}
