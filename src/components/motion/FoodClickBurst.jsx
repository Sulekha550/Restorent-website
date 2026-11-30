import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FOOD_PARTICLES = [
  { label: 'Biryani', emoji: '🍛', img: '/images/dish-biryani.jpg' },
  { label: 'Tandoor', emoji: '🍢', img: '/images/dish-tandoor.jpg' },
  { label: 'Jalebi', emoji: '🥨', img: '/images/dish-jalebi.jpg' },
  { label: 'Pizza', emoji: '🍕', img: '/images/rangrezza-pizza-real.jpg' },
  { label: 'Chilli', emoji: '🌶️' },
  { label: 'Lemon', emoji: '🍋' },
  { label: 'Herbs', emoji: '🌿' },
  { label: 'Elixir', emoji: '🍹', img: '/images/experience-cocktail.jpg' },
];

export default function FoodClickBurst() {
  const [bursts, setBursts] = useState([]);

  const handleClick = useCallback((e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (e.target && e.target.closest('input, textarea, select')) return;

    const id = Date.now() + Math.random();
    const count = 5;
    const particles = Array.from({ length: count }).map((_, idx) => {
      const item = FOOD_PARTICLES[Math.floor(Math.random() * FOOD_PARTICLES.length)];
      const angle = (Math.PI * 2 * idx) / count + (Math.random() - 0.5) * 0.6;
      const distance = 55 + Math.random() * 65;
      return {
        pid: `${id}-${idx}`,
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance - 25,
        rot: (Math.random() - 0.5) * 50,
        item,
        isPhoto: Boolean(item.img) && idx === 0,
      };
    });

    setBursts((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY, particles }]);

    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 1000);
  }, []);

  useEffect(() => {
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [handleClick]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[95] pointer-events-none overflow-hidden"
    >
      <AnimatePresence>
        {bursts.map((burst) =>
          burst.particles.map((p) => (
            <motion.div
              key={p.pid}
              initial={{
                x: burst.x - 24,
                y: burst.y - 24,
                scale: 0.25,
                opacity: 1,
                rotate: 0,
              }}
              animate={{
                x: burst.x - 24 + p.dx,
                y: burst.y - 24 + p.dy,
                scale: p.isPhoto ? 1.05 : 1.15,
                opacity: 0,
                rotate: p.rot,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-0 left-0"
            >
              {p.isPhoto ? (
                <div className="w-14 h-14 rounded-full p-1 bg-white shadow-xl border-2 border-[#C95B2B] overflow-hidden">
                  <img
                    src={p.item.img}
                    alt=""
                    className="w-full h-full rounded-full object-cover img-vibrant"
                  />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-full bg-white/95 shadow-lg border border-[#E7D4BC] flex items-center justify-center text-xl">
                  {p.item.emoji}
                </div>
              )}
            </motion.div>
          ))
        )}
      </AnimatePresence>
    </div>
  );
}
