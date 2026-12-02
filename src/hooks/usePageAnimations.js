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
      sections.forEach((sec) => {
        gsap.from(sec, {
          y: 22,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sec,
            start: 'top 92%',
            once: true,
          },
        });

        const headings = sec.querySelectorAll('h2');
        if (headings.length) {
          gsap.from(headings, {
            y: 18,
            duration: 0.6,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: sec,
              start: 'top 92%',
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
              { rotateY: -180, scale: 0.94 },
              {
                rotateY: 0,
                scale: 1,
                duration: 0.9,
                delay: Math.min(imgIdx * 0.05, 0.25),
                ease: 'power3.out',
                clearProps: 'transform',
                scrollTrigger: {
                  trigger: sec,
                  start: 'top 92%',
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
