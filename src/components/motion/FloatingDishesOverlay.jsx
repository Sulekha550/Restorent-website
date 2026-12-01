import React from 'react';
import { motion } from 'framer-motion';

const FALLING_DISHES = [
  { src: '/images/dish-biryani.jpg', left: '8%', size: 46, duration: 18, delay: 0, blur: 'blur-[0.5px]' },
  { src: '/images/dish-jalebi.jpg', left: '24%', size: 38, duration: 22, delay: 4, blur: 'blur-[1px]' },
  { src: '/images/dish-tandoor.jpg', left: '48%', size: 42, duration: 20, delay: 8, blur: 'blur-[0.5px]' },
  { src: '/images/dish-butter-chicken.jpg', left: '72%', size: 40, duration: 24, delay: 2, blur: 'blur-[1px]' },
  { src: '/images/rangrezza-kheer-real.jpg', left: '88%', size: 44, duration: 19, delay: 6, blur: 'blur-[0.5px]' },
];

export default function FloatingDishesOverlay() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden"
    >
      {FALLING_DISHES.map((item, idx) => (
        <motion.div
          key={idx}
          style={{ left: item.left, width: item.size, height: item.size }}
          initial={{ y: '-12vh', opacity: 0, rotate: 0 }}
          animate={{
            y: ['-12vh', '112vh'],
            x: [0, idx % 2 === 0 ? 28 : -28, 0],
            opacity: [0, 0.55, 0.55, 0],
            rotate: [0, idx % 2 === 0 ? 180 : -180],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          className={`absolute top-0 rounded-full overflow-hidden border border-[#E5A93B]/45 shadow-[0_8px_24px_rgba(27,18,14,0.25)] ${item.blur}`}
        >
          <img
            src={item.src}
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </motion.div>
      ))}
    </div>
  );
}
