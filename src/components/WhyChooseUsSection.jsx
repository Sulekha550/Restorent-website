import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flame, Sparkles, Trees, HeartHandshake } from 'lucide-react';
import RestaurantVibeBackground from './RestaurantVibeBackground';
import SequentialText from './motion/SequentialText';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    icon: Sparkles,
    number: '01',
    title: 'Sculptural 3.0 Dining Pods',
    description:
      'Curved timber pods framed by backlit travertine niches — crafted for intimate family dinners and celebratory evenings.',
    accent: 'bg-[#FFF0E2] text-[#C95B2B]',
  },
  {
    icon: Flame,
    number: '02',
    title: 'Copper-Handi & World Kitchen',
    description:
      'From slow-sealed Awadhi Dum Biryanis and live-charcoal tandoors to wood-fired pizzas, Chinese wok specials, and mocktails.',
    accent: 'bg-[#E3F3EA] text-[#1F5F4A]',
  },
  {
    icon: Trees,
    number: '03',
    title: 'Ruhani Rooftop & Banquet',
    description:
      'Open-air twilight dining beneath brass pendant lanterns plus a 400+ guest Grand Banquet Hall for milestone celebrations.',
    accent: 'bg-[#F5E6F0] text-[#9E2A6B]',
  },
  {
    icon: HeartHandshake,
    number: '04',
    title: 'Janta Fridge Community Spirit',
    description:
      'Home to Gorakhpur’s heartfelt Janta Fridge initiative — sharing fresh, dignified meals with anyone in need every day.',
    accent: 'bg-[#FFF5D6] text-[#B86A0B]',
  },
];

export default function WhyChooseUsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.why-header', {
        opacity: 0,
        y: 32,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.why-card', {
        opacity: 0,
        y: 40,
        scale: 0.96,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.why-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FFFDF9] text-[#231812] py-12 md:py-16 border-t border-[#EFE0C4]"
    >
      <div className="absolute inset-0 bg-grain-light pointer-events-none" />
      <RestaurantVibeBackground variant="warm" />

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-14">
        <div className="why-header max-w-2xl">
          <span className="inline-block text-[11px] uppercase tracking-[0.3em] text-[#C95B2B] font-bold">
            Why Choose Rangrezza
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold leading-[1.05]">
            Crafted for <span className="text-[#1F5F4A]">Taste, Architecture</span> & Warmth
          </h2>
          <SequentialText
            as="p"
            text="Since 2018, Rangrezza has set the benchmark for luxury dining in Gorakhpur across three iconic destinations."
            cursorClassName="bg-[#C95B2B]"
            className="mt-4 text-base text-[#4A382C] leading-relaxed"
          />
        </div>

        <div className="why-grid mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.number}
                className="why-card group bg-white rounded-3xl p-7 border border-[#EFE0C4] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-2xl ${item.accent} flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-display text-2xl font-semibold text-[#DFCCB4]">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold text-[#231812] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C4636]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
