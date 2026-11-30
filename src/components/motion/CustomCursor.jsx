import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target;
      if (target && target.closest('a, button, [role="button"]')) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[90] pointer-events-none rounded-full border border-[#C95B2B]/60 mix-blend-multiply"
      animate={{
        x: pos.x - (hovered ? 22 : 12),
        y: pos.y - (hovered ? 22 : 12),
        width: hovered ? 44 : 24,
        height: hovered ? 44 : 24,
        backgroundColor: hovered ? 'rgba(201, 91, 43, 0.12)' : 'rgba(201, 91, 43, 0)',
      }}
      transition={{ type: 'spring', stiffness: 450, damping: 30, mass: 0.4 }}
    />
  );
}
