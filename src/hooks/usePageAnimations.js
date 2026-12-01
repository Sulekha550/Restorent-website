import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Applies varied GSAP ScrollTrigger animations across all sections of a page:
 * - Section fade/lift
 * - Heading skew-up reveal
 * - Image subtle zoom-in reveal
 */
export default function usePageAnimations(containerRef) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef?.current) return;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('section:not(#hero)');
      sections.forEach((sec, idx) => {
        const fromX = idx % 3 === 1 ? -24 : idx % 3 === 2 ? 24 : 0;
        gsap.from(sec, {
          y: 28,    
          x: fromX,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sec,
            start: 'top 95%',
            once: true,
          },
        });

        const headings = sec.querySelectorAll('h2');
        if (headings.length) {
          gsap.from(headings, {
            y: 22,
            skewY: 1.8,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power4.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: sec,
              start: 'top 95%',
              once: true,
            },
          });
        }

        const imgs = sec.querySelectorAll('img');
        if (imgs.length && sec.id !== 'testimonials') {
          imgs.forEach((img, imgIdx) => {
            gsap.set(img.parentElement || img, { transformPerspective: 1200 });
            gsap.fromTo(
              img,
              { rotateY: imgIdx % 2 === 0 ? 180 : -180, rotateX: 16, scale: 0.82 },
              {
                rotateY: 0,
                rotateX: 0,
                scale: 1,
                duration: 0.95,
                delay: imgIdx * 0.06,
                ease: 'power3.out',
                clearProps: 'transform',
                scrollTrigger: {
                  trigger: sec,
                  start: 'top 95%',
                  once: true,
                },
              }
            );
          });
        }
      });

      const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 200);
      return () => clearTimeout(refreshTimer);
    }, containerRef);

    return () => ctx.revert();
  }, [containerRef]);
}
