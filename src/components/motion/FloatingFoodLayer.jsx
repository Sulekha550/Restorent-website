import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// MakhPopz-style: 24 scattered food elements across the full screen
// Each has its own float direction, rotation speed, scale, and position
const FOOD_ITEMS = [
  // Top area
  { emoji: '🌶️', x: '5%',  y: '8%',  size: 56, dur: 5.2, delay: 0,    rotDir: 1,  floatAmt: 18, driftX: 0 },
  { emoji: '🍋', x: '20%', y: '5%',  size: 44, dur: 6.8, delay: 0.4,  rotDir: -1, floatAmt: 14, driftX: 6 },
  { emoji: '🌿', x: '38%', y: '3%',  size: 38, dur: 4.9, delay: 0.9,  rotDir: 1,  floatAmt: 20, driftX: -4 },
  { emoji: '🍃', x: '55%', y: '7%',  size: 42, dur: 7.1, delay: 0.2,  rotDir: -1, floatAmt: 16, driftX: 5 },
  { emoji: '🧅', x: '72%', y: '4%',  size: 48, dur: 5.6, delay: 1.1,  rotDir: 1,  floatAmt: 22, driftX: -6 },
  { emoji: '🍅', x: '88%', y: '9%',  size: 54, dur: 6.3, delay: 0.6,  rotDir: -1, floatAmt: 15, driftX: 4 },

  // Upper-mid area
  { emoji: '🧄', x: '2%',  y: '30%', size: 46, dur: 6.0, delay: 1.4,  rotDir: 1,  floatAmt: 24, driftX: 7 },
  { emoji: '🫚', x: '14%', y: '22%', size: 36, dur: 5.4, delay: 0.7,  rotDir: -1, floatAmt: 18, driftX: -5 },
  { emoji: '✨', x: '32%', y: '20%', size: 30, dur: 4.5, delay: 1.8,  rotDir: 1,  floatAmt: 12, driftX: 3 },
  { emoji: '🫙', x: '82%', y: '25%', size: 40, dur: 7.5, delay: 0.3,  rotDir: -1, floatAmt: 20, driftX: -4 },
  { emoji: '🌱', x: '94%', y: '32%', size: 44, dur: 5.8, delay: 1.0,  rotDir: 1,  floatAmt: 16, driftX: 6 },

  // Mid area (sides only - keep center clear for content)
  { emoji: '🫛', x: '1%',  y: '52%', size: 50, dur: 6.5, delay: 0.5,  rotDir: -1, floatAmt: 22, driftX: -7 },
  { emoji: '🍈', x: '91%', y: '48%', size: 52, dur: 5.9, delay: 1.2,  rotDir: 1,  floatAmt: 18, driftX: 5 },
  { emoji: '⭐', x: '8%',  y: '62%', size: 32, dur: 4.8, delay: 2.0,  rotDir: -1, floatAmt: 14, driftX: 4 },
  { emoji: '🫑', x: '87%', y: '65%', size: 46, dur: 7.0, delay: 0.8,  rotDir: 1,  floatAmt: 20, driftX: -6 },

  // Lower-mid area
  { emoji: '🧆', x: '15%', y: '75%', size: 54, dur: 6.2, delay: 1.5,  rotDir: 1,  floatAmt: 24, driftX: 7 },
  { emoji: '🌾', x: '28%', y: '80%', size: 40, dur: 5.3, delay: 0.1,  rotDir: -1, floatAmt: 16, driftX: -5 },
  { emoji: '🍯', x: '62%', y: '78%', size: 48, dur: 6.7, delay: 1.3,  rotDir: 1,  floatAmt: 22, driftX: 4 },
  { emoji: '🥥', x: '78%', y: '76%', size: 56, dur: 5.1, delay: 0.4,  rotDir: -1, floatAmt: 18, driftX: -6 },

  // Bottom area
  { emoji: '🫒', x: '4%',  y: '88%', size: 44, dur: 7.2, delay: 0.6,  rotDir: 1,  floatAmt: 20, driftX: 5 },
  { emoji: '🌰', x: '22%', y: '92%', size: 38, dur: 5.5, delay: 1.7,  rotDir: -1, floatAmt: 14, driftX: -4 },
  { emoji: '🥜', x: '70%', y: '90%', size: 42, dur: 6.1, delay: 0.9,  rotDir: 1,  floatAmt: 18, driftX: 6 },
  { emoji: '🍵', x: '86%', y: '88%', size: 50, dur: 5.7, delay: 1.1,  rotDir: -1, floatAmt: 22, driftX: -7 },
  { emoji: '💫', x: '46%', y: '94%', size: 28, dur: 4.6, delay: 2.2,  rotDir: 1,  floatAmt: 10, driftX: 3 },
];

export default function FloatingFoodLayer() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 20;
      const ny = (e.clientY / window.innerHeight - 0.5) * 20;
      setMouse({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [isMobile]);

  // On mobile, show fewer items
  const items = isMobile ? FOOD_ITEMS.filter((_, i) => i % 3 === 0) : FOOD_ITEMS;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none z-10"
    >
      {items.map((item, idx) => (
        <motion.div
          key={idx}
          initial={{ scale: 0, opacity: 0, rotate: item.rotDir * -30 }}
          animate={{
            scale: 1,
            opacity: 1,
            rotate: 0,
            x: mouse.x * (idx % 3 === 0 ? 1.2 : idx % 3 === 1 ? -0.9 : 0.5),
            y: mouse.y * (idx % 2 === 0 ? 0.8 : -1),
          }}
          transition={{
            scale: { delay: 0.1 + idx * 0.06, type: 'spring', stiffness: 160, damping: 18 },
            opacity: { delay: 0.1 + idx * 0.06, duration: 0.6 },
            rotate: { delay: 0.1 + idx * 0.06, duration: 0.8 },
            x: { type: 'spring', stiffness: 50, damping: 22 },
            y: { type: 'spring', stiffness: 50, damping: 22 },
          }}
          style={{ left: item.x, top: item.y, position: 'absolute' }}
        >
          {/* Individual element: float + spin continuously */}
          <motion.div
            animate={{
              y: [-item.floatAmt / 2, item.floatAmt / 2, -item.floatAmt / 2],
              x: [-item.driftX, item.driftX, -item.driftX],
              rotate: [item.rotDir * -15, item.rotDir * 15, item.rotDir * -15],
            }}
            transition={{
              duration: item.dur,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: item.delay,
            }}
            style={{ width: item.size, height: item.size }}
            className="flex items-center justify-center select-none"
          >
            {/* Drop shadow glow behind each element */}
            <span
              style={{
                fontSize: item.size * 0.68,
                filter: 'drop-shadow(0 4px 12px rgba(201,91,43,0.3)) drop-shadow(0 2px 6px rgba(0,0,0,0.15))',
                display: 'block',
                lineHeight: 1,
              }}
            >
              {item.emoji}
            </span>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
