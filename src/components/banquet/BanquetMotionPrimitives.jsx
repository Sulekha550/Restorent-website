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
  return null;
}
