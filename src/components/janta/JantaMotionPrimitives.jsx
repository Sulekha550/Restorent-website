import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import SequentialText from '../motion/SequentialText';

/**
 * Character-by-character animated reveal for subheadings & paragraphs,
 * with word-by-word reveal for display headlines.
 */
export function WordReveal({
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
 * Smooth animated counter triggered when scrolled into view.
 */
export function AnimatedCounter({ target, padTwo = false, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    let rafId;
    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  const formatted = padTwo && val < 10 ? `0${val}` : String(val);

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}
