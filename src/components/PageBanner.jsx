import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import SequentialText from './motion/SequentialText';

const STRIP_ITEMS = [
  'Rangrezza 3.0 · Arbit 30',
  'Sculptural Dining Pods',
  'Awadhi Copper-Handi',
  'Ruhani Open-Air Terrace',
  'Grand Banquet Celebrations',
];

export default function PageBanner({
  eyebrow,
  title,
  highlight,
  subtitle,
  image,
  secondaryImage,
}) {
  const bannerRef = useRef(null);
  const key = `${title} ${highlight}`.toLowerCase();
  const isPods = key.includes('3.0') || key.includes('rangrezza');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.banner-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        delay: 0.1,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, bannerRef);

    return () => ctx.revert();
  }, [title]);

  return (
    <section
      ref={bannerRef}
      className="relative overflow-hidden min-h-screen flex flex-col justify-between bg-[#FAF6EE] text-[#1E1510] pt-24 pb-0 border-b border-[#E3D5C3]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grain-light opacity-75" />
      <div aria-hidden="true" className="hidden lg:block pointer-events-none absolute inset-y-0 left-[50%] w-px bg-[#E3D5C3]" />

      {/* Main Asymmetric Split Layout */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-14 my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Crisp Solid Ink Editorial Typography */}
        <div className="lg:col-span-6 space-y-6">
          <div className="banner-stagger flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#7A5E4B] font-semibold">
            <span className="w-8 h-px bg-[#B84A24]" />
            <span>{eyebrow}</span>
          </div>

          <h1 className="banner-stagger font-display text-5xl sm:text-6xl lg:text-7xl font-medium leading-[0.98] tracking-[-0.02em] text-[#1E1510]">
            {title}{' '}
            <span className="italic font-normal text-[#B84A24]">{highlight}</span>
          </h1>

          {subtitle && (
            <SequentialText
              as="p"
              immediate
              delay={0.25}
              text={subtitle}
              cursorClassName="bg-[#B84A24]"
              className="banner-stagger text-base md:text-lg leading-[1.7] text-[#4E3D31] max-w-xl"
            />
          )}

          <div className="banner-stagger pt-2 flex flex-wrap items-center gap-5 text-xs uppercase tracking-[0.22em] font-semibold text-[#1E1510]">
            <span>2nd Floor, Arbit 30 · Gorakhpur</span>
            <span className="inline-flex items-center gap-2 text-[#B84A24]">
              <span>Explore Below</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Right: Clean Museum-Framed Photograph with Gentle Ken-Burns Motion */}
        <div className="lg:col-span-6 relative">
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className={`relative overflow-hidden border border-[#DFD1BE] shadow-xl bg-[#1E1510] ${
              isPods ? 'rounded-t-[200px] rounded-b-2xl aspect-[4/4.2] max-w-[480px] mx-auto' : 'rounded-2xl aspect-[16/11]'
            }`}
          >
            <motion.img
              src={image}
              alt={`${title} ${highlight}`}
              animate={{ scale: [1, 1.06, 1], x: ['0%', '-1%', '0%'] }}
              transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full object-cover img-vibrant"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1510]/55 via-transparent to-transparent" />
            <span className="absolute bottom-5 left-6 text-[11px] uppercase tracking-[0.24em] text-[#FBE8D3] font-semibold">
              {title} · {highlight}
            </span>
          </motion.div>

          {secondaryImage && (
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute -bottom-6 -left-5 w-48 bg-[#FFFDF9] p-1.5 rounded-xl border border-[#DFD1BE] shadow-xl z-20"
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden">
                <img src={secondaryImage} alt="" className="w-full h-full object-cover img-vibrant" />
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Continuous Horizontal Typographic Marquee */}
      <div className="relative z-10 w-full border-t border-[#E3D5C3] bg-[#F4ECE0] py-3 overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          className="flex items-center gap-8 w-max"
        >
          {[...STRIP_ITEMS, ...STRIP_ITEMS, ...STRIP_ITEMS].map((item, idx) => (
            <div key={item + idx} className="flex items-center gap-6 shrink-0">
              <span className="text-[11px] uppercase tracking-[0.26em] font-medium text-[#4E3D31] whitespace-nowrap">
                {item}
              </span>
              <span className="text-[#B84A24] text-xs">/</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
