import React from 'react';
import { motion } from 'framer-motion';
import SequentialText from '../motion/SequentialText';

/**
 * Character-by-character sequential writing reveal for subheadings & paragraphs,
 * with word-by-word animated reveal for banquet display headlines.
 */
export function BanquetWordReveal({
  text,
  className = '',
  delay = 0,
  stagger = 0.045,
  as: Tag = 'h2',
  immediate = false,
}) {
  if (Tag === 'p') {
    return (
      <SequentialText
        as="p"
        text={text}
        className={className}
        delay={delay}
        immediate={immediate}
        cursorClassName="bg-[#E5A93B]"
      />
    );
  }

  const words = text.split(' ');
  const MotionTag = motion[Tag] || motion.h2;
  const viewProps = immediate
    ? { animate: 'visible' }
    : { whileInView: 'visible', viewport: { once: true, amount: 0.05 } };

  return (
    <MotionTag
      initial="hidden"
      {...viewProps}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </MotionTag>
  );
}

/**
 * Subtle animated golden chandelier concentric aura for banquet sections.
 */
export function ChandelierLightBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[1]">
      <motion.div
        animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.2, 0.38, 0.2] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-36 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full border border-dashed border-[#E5A93B]/45"
      />
      <motion.div
        animate={{ scale: [1.05, 0.96, 1.05], opacity: [0.14, 0.28, 0.14] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-52 left-1/2 -translate-x-1/2 w-[820px] h-[820px] rounded-full border border-[#E5A93B]/30"
      />
      {[12, 26, 74, 88].map((leftPct, i) => (
        <motion.div
          key={leftPct}
          animate={{ rotate: i % 2 === 0 ? [-1.2, 1.2, -1.2] : [1.2, -1.2, 1.2] }}
          transition={{ duration: 7 + i, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            left: `${leftPct}%`,
            transformOrigin: 'top center',
            background: 'linear-gradient(to bottom, rgba(229,169,59,0.35), transparent)',
          }}
          className="hidden sm:block absolute top-0 w-px h-[58%]"
        />
      ))}
    </div>
  );
}
