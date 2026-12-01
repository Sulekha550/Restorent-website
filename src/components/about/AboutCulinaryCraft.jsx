import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CRAFT_ITEMS = [
  {
    tag: '01 · Master Chefs',
    title: 'Precision & Passion',
    desc: 'Every plate is finished by hand before leaving the pass.',
    image: '/images/about-chef.jpg',
  },
  {
    tag: '02 · Live Fire',
    title: 'Clay Tandoor Mastery',
    desc: 'Charcoal-kissed marinades infused with whole roasted spices.',
    image: '/images/rangrezza-tandoor-real.jpg',
  },
  {
    tag: '03 · Chef’s Table',
    title: 'Seasonal Tasting',
    desc: 'Curated creations celebrating regional Indian heritage.',
    image: '/images/chef-special.jpg',
  },
  {
    tag: '04 · Artisanal Breads',
    title: 'Blistered & Buttered',
    desc: 'Hand-stretched naans & flaky warqi parathas.',
    image: '/images/gal-breads.jpg',
  },
  {
    tag: '05 · Royal Platters',
    title: 'Feast for the Senses',
    desc: 'Abundant, vibrant, and crafted for shared joy.',
    image: '/images/rangrezza-platter-real.jpg',
  },
];

export default function AboutCulinaryCraft() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const container = containerRef.current;
      if (!track || !container) return;

      const totalScroll = track.scrollWidth - window.innerWidth + 120;

      gsap.to(track, {
        x: -totalScroll,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: 1,
          end: () => `+=${totalScroll}`,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative bg-[#1B120E] text-[#FAF5EC] overflow-hidden py-24 lg:py-0 lg:h-screen flex flex-col justify-center"
    >
      {/* Ambient Saffron & Burnt Orange Glow */}
      <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full bg-[#C95B2B]/12 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full px-6 mb-10 lg:mb-12">
        <span className="text-xs uppercase tracking-[0.3em] text-[#E5A93B] font-semibold">
          Section 04 · Our Culinary Craft
        </span>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-3">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05]">
            Inside the{' '}
            <span className="italic text-[#E5A93B] font-normal">Atelier Kitchen</span>
          </h2>
          <p className="text-xs uppercase tracking-[0.25em] text-[#FAF5EC]/55">
            Scroll to glide through our craft →
          </p>
        </div>
      </div>

      {/* Horizontal Track */}
      <div
        ref={trackRef}
        className="flex gap-6 sm:gap-8 px-6 lg:px-16 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scrollbar-none"
      >
        {CRAFT_ITEMS.map((item) => (
          <div
            key={item.tag}
            className="snap-center shrink-0 w-[82vw] sm:w-[60vw] lg:w-[34vw] group"
          >
            <div className="relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/4] rounded-3xl overflow-hidden border border-[#E5A93B]/20 shadow-2xl bg-[#122E24]">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B120E] via-[#1B120E]/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[11px] uppercase tracking-[0.26em] text-[#E5A93B] font-semibold">
                  {item.tag}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#FAF5EC] mt-1">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#FAF5EC]/75 mt-2">{item.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
