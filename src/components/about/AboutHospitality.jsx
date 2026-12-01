import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AboutHospitality() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.hosp-parallax-slow', {
        y: -45,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hosp-parallax-fast', {
        y: 35,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-28 md:py-36 bg-[#F4ECE1] text-[#1B120E] overflow-hidden"
    >
      <div className="absolute inset-0 bg-fluted-light opacity-70 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-[#C95B2B] font-semibold">
            Section 03 · The Art of Hospitality
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl mt-3 leading-[1.05]">
            Spaces Crafted for{' '}
            <span className="italic text-[#163A2E] font-normal">Unhurried Warmth</span>
          </h2>
          <p className="mt-5 text-[#1B120E]/75 text-base leading-relaxed">
            Backlit travertine niches, curved bamboo canopies, and attentive service that feels
            effortlessly personal.
          </p>
        </motion.div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Tall Left Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 hosp-parallax-slow group"
          >
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border border-[#1B120E]/10">
              <img
                src="/images/rangrezza-niches-real.jpg"
                alt="Backlit Travertine Dining Niches"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[#163A2E] font-semibold">
              01 · Sculpted Travertine Niches
            </p>
          </motion.div>

          {/* Center-Right Offset Pair */}
          <div className="md:col-span-7 flex flex-col gap-8 md:mt-16">
            <motion.div
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <div className="aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl border border-[#1B120E]/10">
                <img
                  src="/images/rangrezza-dining-real.jpg"
                  alt="Rangrezza Main Dining Hall"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[#C95B2B] font-semibold">
                02 · The Grand Dining Room
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 hosp-parallax-fast">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="group"
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-[#1B120E]/10">
                  <img
                    src="/images/rangrezza-lounge-1.jpg"
                    alt="Intimate Lounge Seating"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="group"
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-[#1B120E]/10">
                  <img
                    src="/images/rangrezza-lounge-2.jpg"
                    alt="Warm Ambient Lighting"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
