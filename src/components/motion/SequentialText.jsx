import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

/**
 * Character-by-character sequential writing reveal for subheadings & descriptions.
 * Reserves exact word-wrapped geometry (CLS = 0) and writes smoothly into view.
 */
export default function SequentialText({
  text = '',
  as: Tag = 'p',
  className = '',
  immediate = false,
  delay = 0.08,
  speedMs,
  showCursor = true,
  cursorClassName = 'bg-[#E5A93B]',
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.08 });
  const shouldStart = immediate || inView;

  const chars = useMemo(() => Array.from(String(text || '')), [text]);
  const total = chars.length;

  const [revealed, setRevealed] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return total;
    }
    return 0;
  });

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(total);
      return undefined;
    }

    setRevealed(0);
    if (!shouldStart || total === 0) return undefined;

    // Auto-calibrate pace so short subheadings feel crisp (~18ms/char) and longer copy stays brisk (<1.8s)
    const tickMs =
      speedMs || Math.max(9, Math.min(22, Math.round(1150 / Math.max(total, 1))));
    const stepSize = total > 130 ? 2 : 1;

    let timerId;
    const delayTimer = setTimeout(() => {
      timerId = setInterval(() => {
        setRevealed((prev) => {
          const next = Math.min(total, prev + stepSize);
          if (next >= total && timerId) {
            clearInterval(timerId);
          }
          return next;
        });
      }, tickMs);
    }, Math.max(0, Math.round(delay * 1000)));

    return () => {
      clearTimeout(delayTimer);
      if (timerId) clearInterval(timerId);
    };
  }, [shouldStart, text, total, speedMs, delay]);

  // Precompute word/space groups with stable global character offsets so words never break mid-word
  const tokenGroups = useMemo(() => {
    const parts = String(text || '').split(/(\s+)/);
    const groups = [];
    let offset = 0;
    for (const part of parts) {
      if (!part) continue;
      const letters = Array.from(part).map((ch, idx) => ({
        ch,
        globalIdx: offset + idx,
      }));
      groups.push({
        isSpace: /^\s+$/.test(part),
        letters,
        key: `${offset}-${part.slice(0, 8)}`,
      });
      offset += Array.from(part).length;
    }
    return groups;
  }, [text]);

  const isTyping = shouldStart && revealed > 0 && revealed < total;

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {tokenGroups.map((group) =>
          group.isSpace ? (
            <React.Fragment key={group.key}>
              {group.letters.map((item) => (
                <span
                  key={item.globalIdx}
                  className={item.globalIdx < revealed ? 'opacity-100' : 'opacity-0'}
                >
                  {item.ch}
                </span>
              ))}
            </React.Fragment>
          ) : (
            <span key={group.key} className="inline-block whitespace-nowrap">
              {group.letters.map((item) => {
                const visible = item.globalIdx < revealed;
                const isCaretAnchor = isTyping && item.globalIdx === revealed - 1;
                return (
                  <React.Fragment key={item.globalIdx}>
                    <span className={visible ? 'opacity-100' : 'opacity-0'}>{item.ch}</span>
                    {showCursor && isCaretAnchor && (
                      <span
                        className={`inline-block w-[2px] h-[0.9em] align-middle ml-[1px] animate-pulse ${cursorClassName}`}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </span>
          )
        )}
      </span>
    </Tag>
  );
}
