import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function AboutExperienceCTA() {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { scale: 1.15 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-[#1B120E] text-[#FAF5EC] py-12 md:py-16 px-6"
    >
      <div ref={imgRef} className="absolute inset-0 w-full h-full will-change-transform">
        <img
          src="/images/bright-rooftop.jpg"
          alt="Experience Rangrezza Rooftop & Dining"
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#1B120E] via-[#1B120E]/65 to-[#1B120E]/75 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-3xl mx-auto text-center"
      >
        <span className="text-xs uppercase tracking-[0.35em] text-[#E5A93B] font-semibold">
          Experience Rangrezza
        </span>
        <h2 className="font-display text-4xl sm:text-6xl md:text-7xl mt-4 leading-[1.05]">
          Your Table <span className="italic text-[#E5A93B] font-normal">Awaits</span>
        </h2>
        <p className="mt-6 text-[#FAF5EC]/80 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          Join us for an unforgettable evening of architectural warmth, artisanal Indian cuisine,
          and heartfelt hospitality.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#C95B2B] hover:bg-[#E5A93B] text-[#FAF5EC] hover:text-[#1B120E] font-semibold text-sm uppercase tracking-[0.2em] transition-all duration-300 shadow-2xl"
          >
            <span>Reserve a Table</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[#FAF5EC]/35 hover:border-[#E5A93B] text-[#FAF5EC] hover:text-[#E5A93B] font-semibold text-sm uppercase tracking-[0.2em] transition-all duration-300 backdrop-blur-sm"
          >
            Explore Menu
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
