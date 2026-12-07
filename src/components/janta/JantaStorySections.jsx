import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Heart,
  HeartHandshake,
  Instagram,
  Leaf,
  Mail,
  MapPin,
  Package,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  Utensils,
} from 'lucide-react';
import RestaurantVibeBackground from '../RestaurantVibeBackground';
import MagneticButton from '../motion/MagneticButton';
import SequentialText from '../motion/SequentialText';
import { AnimatedCounter, WordReveal } from './JantaMotionPrimitives';
import { BRAND_INFO } from '../../data/restaurantData';
import { CONTRIBUTION_WAYS } from './jantaData';

/* --------------------------------------------------------------------------
   01 · WHAT IS JANTA FRIDGE?
   Simple explanation, who it helps, and what is shared
   Unique images: janta-packets.jpg, rangrezza-indian-main.jpg, janta-grocery-basket.jpg
   -------------------------------------------------------------------------- */
const WHAT_IS_TABS = [
  {
    id: 'fridge',
    badge: 'Community Sharing Station',
    title: 'Open Neighborhood Janta Fridge',
    summary:
      'A clean, accessible community refrigerator right outside Rangrezza — stocked with sealed vegetarian meal parcels and fresh fruit so anyone in need can take a meal respectfully.',
    image: '/images/i14.jpg',
    points: ['Open access for all', 'Zero paperwork or barriers', 'Cleanly maintained daily'],
    icon: Utensils,
  },
  {
    id: 'meals',
    badge: 'Cooked Fresh Daily',
    title: 'Wholesome Vegetarian Nourishment',
    summary:
      'Nutritious, home-style vegetarian meals — steamed rice, dal, seasonal sabzi, and fresh rotis — packed hygienically every day with the same care we serve our guests.',
    image: '/images/i15.jpeg',
    points: ['100% Vegetarian preparation', 'Freshly cooked daily', 'Zero cost or conditions'],
    icon: Leaf,
  },
  {
    id: 'groceries',
    badge: 'Household Essentials',
    title: 'Everyday Grains & Staples',
    summary:
      'Beyond cooked meals, essential dry rations — rice, lentils, flour, and fresh produce — help support families across Gorakhpur through difficult weeks.',
    image: '/images/i16.jpeg',
    points: ['Dal, rice & wheat staples', 'Fresh fruits & vegetables', 'Supports entire households'],
    icon: Package,
  },
];

export function WhatIsJantaFridgeSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const current = WHAT_IS_TABS[activeTab];

  React.useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % WHAT_IS_TABS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="how-it-works"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative py-16 md:py-24 bg-[#FAF6EE] text-[#1E1510] border-b border-[#E5D6C3] overflow-hidden"
    >
      <RestaurantVibeBackground variant="seva" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        {/* Top Narrative Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#1F5F4A] font-bold">
              <Utensils className="w-3.5 h-3.5 text-[#B84A24]" />
              <span>01 · What Is Janta Fridge?</span>
            </span>
            <WordReveal
              as="h2"
              text="A Simple Promise: Anyone Hungry Can Eat With Dignity."
              stagger={0.045}
              className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#1E1510] leading-[1.08]"
            />
          </div>

          <div className="lg:col-span-5">
            <SequentialText
              as="p"
              text="Janta Fridge works like a warm neighborhood sharing station — stocked daily with freshly cooked vegetarian meal boxes and essential groceries so anyone facing a tough day can take food freely, without hesitation or paperwork."
              cursorClassName="bg-[#1F5F4A]"
              className="text-sm sm:text-base text-[#4E3D31] leading-relaxed"
            />
          </div>
        </div>

        {/* Interactive Concept Explorer + Overlapping Photography Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: 3 Interactive Concept Cards */}
          <div className="lg:col-span-5 space-y-3.5">
            {WHAT_IS_TABS.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeTab;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  whileHover={{ x: 4 }}
                  className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#1F5F4A] text-white border-[#1F5F4A] shadow-xl'
                      : 'bg-[#FFFDF9] text-[#1E1510] border-[#DFD1BE] hover:border-[#1F5F4A]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] font-bold ${
                        isSelected ? 'text-[#E5A93B]' : 'text-[#B84A24]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {item.badge}
                    </span>
                    <span
                      className={`text-xs font-mono ${
                        isSelected ? 'text-white/75' : 'text-[#7A6352]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold">{item.title}</h3>
                  <p
                    className={`mt-1.5 text-xs sm:text-sm leading-relaxed ${
                      isSelected ? 'text-[#E5F0EB]' : 'text-[#5C493C]'
                    }`}
                  >
                    {item.summary}
                  </p>

                  {/* Mobile Inline Visual Preview (all 3 visible one by one) */}
                  <div className="lg:hidden mt-4 space-y-2.5">
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#190F0B] border border-white/15">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover object-center img-vibrant"
                      />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {item.points.map((pt) => (
                        <span
                          key={pt}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-medium ${
                            isSelected
                              ? 'bg-white/15 text-[#FAF6EE]'
                              : 'bg-[#FAF6EE] border border-[#DFD1BE] text-[#3B2C22]'
                          }`}
                        >
                          <ShieldCheck
                            className={`w-3 h-3 ${isSelected ? 'text-[#E5A93B]' : 'text-[#1F5F4A]'}`}
                          />
                          {pt}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.button>
              );
            })}

            {/* Who Can Use It Strip */}
            <div className="pt-3 grid grid-cols-3 gap-2.5 text-center">
              {[
                { title: 'Daily Earners', sub: 'Warm daily meals' },
                { title: 'Families', sub: 'Household rations' },
                { title: 'Anyone In Need', sub: 'Zero barriers' },
              ].map((pill) => (
                <div
                  key={pill.title}
                  className="rounded-xl bg-[#FFFDF9] border border-[#E5D6C3] px-3 py-2.5"
                >
                  <p className="text-xs font-semibold text-[#1E1510]">{pill.title}</p>
                  <p className="text-[10px] text-[#6B5749] mt-0.5">{pill.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Desktop Editorial Overlapping Visual Frame */}
          <div className="hidden lg:block lg:col-span-7 relative">
            <div className="bg-[#FFFDF9] p-3 sm:p-4 rounded-[32px] border border-[#DFD1BE] shadow-xl">
              <div className="relative aspect-[16/11] rounded-[24px] overflow-hidden bg-[#190F0B]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.image}
                    src={current.image}
                    alt={current.title}
                    initial={{ opacity: 0.35, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.55 }}
                    className="w-full h-full object-cover object-center img-vibrant"
                  />
                </AnimatePresence>
              </div>

              <div className="pt-4 px-2 pb-1 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#B84A24] font-bold block">
                    {current.badge}
                  </span>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-[#1E1510]">
                    {current.title}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {current.points.map((pt) => (
                    <span
                      key={pt}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#DFD1BE] text-[11px] text-[#3B2C22] font-medium"
                    >
                      <ShieldCheck className="w-3 h-3 text-[#1F5F4A]" />
                      {pt}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Subtle Floating Culinary Stamp */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-2.5 absolute -bottom-5 -left-3 bg-[#240B12] text-[#FAF5EB] px-4 py-2.5 rounded-2xl border border-[#E5A93B]/40 shadow-xl"
            >
              <HeartHandshake className="w-4 h-4 text-[#E5A93B]" />
              <span className="text-xs font-semibold tracking-wide">
                Free · Vegetarian · Dignified
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   02 · FOUNDER'S VISION
   Editorial founder story, motivation, and vision
   Unique images: about-chef.jpg, rangrezza-wall-logo.jpg
   -------------------------------------------------------------------------- */
export function FoundersVisionSection() {
  return (
    <section className="relative py-16 md:py-24 bg-[#142921] text-[#FFFDF9] overflow-hidden">
      <RestaurantVibeBackground variant="founder" dark />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14 space-y-12">
        {/* Top Vision Quote & Inspiration/Motivation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-bold">
              <BadgeCheck className="w-4 h-4" />
              <span>02 · Founder&apos;s Vision &amp; Leadership</span>
            </div>

            <WordReveal
              as="h2"
              text="“Good food should reach everyone — not only those who can afford a restaurant table.”"
              stagger={0.04}
              className="font-display text-3xl sm:text-5xl font-medium leading-[1.12] text-white"
            />
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
            <div className="rounded-2xl bg-white/[0.06] border border-white/15 p-4">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold block">
                The Inspiration
              </span>
              <p className="mt-1 text-xs sm:text-sm text-[#FAF5EB]/90 leading-relaxed">
                Turning everyday kitchen care and community generosity into steady, respectful nourishment across Gorakhpur.
              </p>
            </div>
            <div className="rounded-2xl bg-white/[0.06] border border-white/15 p-4">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold block">
                The Motivation
              </span>
              <p className="mt-1 text-xs sm:text-sm text-[#FAF5EB]/90 leading-relaxed">
                Serving with warmth, zero judgment, and complete dignity so receiving a meal never feels uncomfortable.
              </p>
            </div>
          </div>
        </div>

        {/* Dual Founder Cards: Supriya Dwivedi & Ashwani */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Founder 1: Supriya Dwivedi */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.6 }}
            className="rounded-[28px] bg-[#FAF6EE] text-[#1E1510] border border-[#DFD1BE] p-6 sm:p-8 shadow-2xl flex flex-col sm:flex-row items-center gap-6"
          >
            <div className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-full p-2 bg-gradient-to-br from-[#C95B2B]/40 via-[#E5A93B]/45 to-[#DFD1BE] shadow-lg shrink-0">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#FFF9F0]">
                <img
                  src="/images/E.png"
                  alt="Supriya Dwivedi — Founder & Restaurateur"
                  className="w-full h-full object-cover origin-[50%_47.4%] scale-[1.16] img-vibrant"
                />
              </div>
              <span className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-[#1F5F4A] text-white flex items-center justify-center border-2 border-[#FAF6EE] shadow">
                <BadgeCheck className="w-4 h-4" />
              </span>
            </div>

            <div className="text-center sm:text-left space-y-2.5 flex-1">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#B84A24] font-bold block">
                Founder &amp; Restaurateur
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1510]">
                Supriya Dwivedi
              </h3>
              <p className="text-xs sm:text-sm text-[#5C493C] leading-relaxed">
                Entrepreneur and founder uniting Rangrezza&apos;s kitchens and Janta Fridge so every dining table connects back to community warmth.
              </p>
              <div className="pt-1 flex flex-wrap justify-center sm:justify-start gap-2">
                <a
                  href="https://www.instagram.com/supriya_rangrezza/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#C95B2B] hover:bg-[#B0491E] text-white px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.16em] font-bold transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>@supriya_rangrezza</span>
                </a>
                <a
                  href="https://www.instagram.com/jantafridge/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#142921]/10 hover:bg-[#142921] hover:text-white text-[#142921] px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.16em] font-bold transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>@jantafridge</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Founder 2: Ashwani */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-[28px] bg-[#1B120E] text-[#FAF5EC] border border-[#E5A93B]/35 p-6 sm:p-8 shadow-2xl flex flex-col sm:flex-row items-center gap-6"
          >
            <div className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-full p-2 bg-gradient-to-br from-[#E5A93B]/65 via-[#FAF5EC]/20 to-[#E5A93B]/35 shadow-lg shrink-0">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#120D0A]">
                <img
                  src="/images/A.png"
                  alt="Ashwani — Owner, Rangrezza Restaurant | Founder & MD"
                  className="w-full h-full object-cover object-center img-vibrant"
                />
              </div>
              <span className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-[#1F5F4A] text-white flex items-center justify-center border-2 border-[#1B120E] shadow">
                <BadgeCheck className="w-4 h-4" />
              </span>
            </div>

            <div className="text-center sm:text-left space-y-2.5 flex-1">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#E5A93B] font-bold block">
                Owner · Rangrezza Restaurant | Founder &amp; MD
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Ashwani
              </h3>
              <p className="text-xs sm:text-sm text-[#EEDCC8]/85 leading-relaxed">
                Bringing executive discipline from his tenure as Ex-Sr. BM @ HDFC Bank into Gorakhpur&apos;s dining rooms and Janta Fridge community initiatives.
              </p>
              <div className="pt-1 flex flex-wrap items-center justify-center sm:justify-start gap-2.5 text-[11px] text-[#EEDCC8]/80">
                <a
                  href="https://www.instagram.com/ashwani_rangrezza/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#E5A93B] hover:bg-[#F5B94E] text-[#1B120E] px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.16em] font-bold transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>@ashwani_rangrezza</span>
                </a>
                <span className="px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/15">
                  197 Posts · 3,226 Followers
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   03 · WHY WE STARTED
   Food wastage, hunger, and bridging the gap between surplus & need
   Unique images: bright-feast.jpg, rangrezza-soups-real.jpg, gal-sandwiches.jpg
   -------------------------------------------------------------------------- */
const PROBLEM_PILLARS = [
  {
    code: '01 · SHARING OUTSIDE',
    title: 'Direct Community Tables At Rangrezza',
    desc: 'Instead of letting good resources sit idle, Supriya Dwivedi and our team organize open distribution tables right outside Rangrezza with freshly packed meals, festive treats, and everyday essentials for neighbors in need.',
    image: '/images/i11.jpg',
    pos: 'object-[50%_62%]',
  },
  {
    code: '02 · YOUNG SMILES',
    title: 'Nourishing Care For Every Child',
    desc: 'No child or young family should ever feel left behind on a difficult day; every snack pack and wholesome meal shared at Janta Fridge brings comfort, nutrition, and a genuine smile to young faces.',
    image: '/images/i12.jpg',
    pos: 'object-[50%_45%]',
  },
  {
    code: '03 · ELDER DIGNITY',
    title: 'Respectful Support For Hardworking Elders',
    desc: 'Elders, daily-wage earners, and visiting families are welcomed with folded hands and quiet dignity — turning community care from our kitchen into reliable, everyday nourishment across Gorakhpur.',
    image: '/images/i13.jpg',
    pos: 'object-[50%_28%]',
  },
];

export function WhyWeStartedSection() {
  return (
    <section className="relative py-16 md:py-24 bg-[#F4EAE0] text-[#1E1510] border-b border-[#DFD1BE] overflow-hidden">
      <RestaurantVibeBackground variant="heritage" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Sticky Problem Story */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#8E1C35] font-bold">
            <Leaf className="w-3.5 h-3.5 text-[#1F5F4A]" />
            <span>03 · Why We Started</span>
          </span>

          <WordReveal
            as="h2"
            text="Bridging The Gap Between Surplus &amp; Empty Plates."
            stagger={0.045}
            className="font-display text-4xl sm:text-5xl font-semibold text-[#1E1510] leading-[1.08]"
          />

          <p className="text-sm sm:text-base text-[#4E3D31] leading-relaxed">
            Every restaurant sees two realities up close: abundant kitchens on one side, and hardworking neighbors outside who cannot always afford a warm meal on the other.
          </p>

          <p className="text-sm sm:text-base text-[#4E3D31] leading-relaxed">
            Janta Fridge was created to connect those two worlds — reducing unnecessary food wastage while turning community care into reliable vegetarian meal boxes.
          </p>

          <div className="pt-2 space-y-2.5">
            {[
              'Prevents food wastage through purposeful sharing',
              'Reaches daily earners, elders & families directly',
              'Built on equality — food is a basic human need',
            ].map((line) => (
              <div key={line} className="flex items-center gap-2.5 text-sm font-medium text-[#2D1F17]">
                <CheckCircle2 className="w-4 h-4 text-[#1F5F4A] shrink-0" />
                <span>{line}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Asymmetrical Visual Storytelling Stack */}
        <div className="lg:col-span-7 space-y-6">
          {PROBLEM_PILLARS.map((item, idx) => (
            <motion.article
              key={item.code}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className={`bg-[#FFFDF9] rounded-[28px] border border-[#DFD1BE] shadow-lg overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-center ${
                idx === 1 ? 'sm:ml-8' : ''
              }`}
            >
              <div className="sm:col-span-3 m-3 rounded-2xl overflow-hidden bg-[#F4EAE0]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={`w-full h-40 sm:h-44 object-cover ${item.pos} img-vibrant block`}
                />
              </div>
              <div className="sm:col-span-9 p-5 sm:p-6">
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#B84A24] font-bold block">
                  {item.code}
                </span>
                <h3 className="mt-1.5 font-display text-2xl sm:text-[1.65rem] font-semibold text-[#1E1510]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] text-[#5C493C] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   04 · JANTA FRIDGE IN ACTION
   Interactive step-by-step live gallery: prep, donations, volunteers & sharing
   Unique images: janta-volunteers.jpg, rangrezza-platter-real.jpg,
                  dish-biryani.jpg, rangrezza-rolls-real.jpg
   -------------------------------------------------------------------------- */
const ACTION_STAGES = [
  {
    code: '01',
    stage: 'Volunteers & Kitchen Prep',
    title: 'Community Volunteers Packing Fresh Meals Together',
    caption:
      'Volunteers in clean aprons pack warm chapatis, yellow dal, and steamed rice side by side before every Gorakhpur drive.',
    image: '/images/janta-community-seva.jpg',
    tag: 'Teamwork In Action',
  },
  {
    code: '02',
    stage: 'Freshly Cooked Batches',
    title: 'Wholesome Vegetarian Cooking In Every Drive',
    caption:
      'Fresh, aromatic vegetarian dishes are cooked cleanly in large kitchen batches so every neighbor receives comforting food.',
    image: '/images/dish-biryani.jpg',
    tag: 'Warm Kitchen Care',
  },
  {
    code: '03',
    stage: 'Organized Ration Tables',
    title: 'Produce Baskets, Grain Pouches & Meal Parcels',
    caption:
      'Woven baskets of fresh vegetables, linen grain pouches, and neatly stacked food boxes keep distribution calm and organized.',
    image: '/images/janta-zero-waste.jpg',
    tag: 'Zero-Waste Setup',
  },
  {
    code: '04',
    stage: 'Ready To Share',
    title: 'Balanced Vegetarian Thalis & Staple Pouches',
    caption:
      'Complete vegetarian meal packets and weighed dal pouches are handed directly with warmth and complete human dignity.',
    image: '/images/janta-packets.jpg',
    tag: 'Open Access For All',
  },
];

export function JantaInActionSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = ACTION_STAGES[activeIdx];

  const stepBy = (delta) =>
    setActiveIdx((prev) => (prev + delta + ACTION_STAGES.length) % ACTION_STAGES.length);

  return (
    <section className="relative py-16 md:py-24 bg-[#FFF9F0] text-[#1E1510] border-b border-[#E5D6C3] overflow-hidden">
      <RestaurantVibeBackground variant="chronicles" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#B84A24] font-bold">
              <Users className="w-3.5 h-3.5 text-[#1F5F4A]" />
              <span>04 · Janta Fridge In Action</span>
            </span>
            <WordReveal
              as="h2"
              text="From Kitchen Preparation To Smiling Hands."
              stagger={0.045}
              className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#1E1510]"
            />
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => stepBy(-1)}
              aria-label="Previous action step"
              className="w-11 h-11 rounded-full bg-[#FFFDF9] border border-[#DFD1BE] hover:bg-[#1E1510] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => stepBy(1)}
              aria-label="Next action step"
              className="w-11 h-11 rounded-full bg-[#FFFDF9] border border-[#DFD1BE] hover:bg-[#1E1510] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Interactive Spotlight Stage */}
        <div className="bg-[#FFFDF9] rounded-[32px] border border-[#DFD1BE] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 relative aspect-[16/10] bg-[#190F0B] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.image}
                src={current.image}
                alt={current.title}
                initial={{ opacity: 0.35, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.55 }}
                className="w-full h-full object-cover object-center img-vibrant"
              />
            </AnimatePresence>
            <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#190F0B]/85 border border-[#E5A93B]/45 text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold">
              Step {current.code} · {current.tag}
            </span>
          </div>

          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.code}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#1F5F4A] font-bold">
                  {current.stage}
                </span>
                <h3 className="mt-2 font-display text-3xl font-semibold text-[#1E1510] leading-snug">
                  {current.title}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-[#4E3D31] leading-relaxed">
                  {current.caption}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 pt-6 border-t border-[#E5D6C3] flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#8E1C35] font-bold">
              <span>Step {activeIdx + 1} of {ACTION_STAGES.length}</span>
              <button
                type="button"
                onClick={() =>
                  document.getElementById('janta-participate')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="inline-flex items-center gap-1.5 hover:text-[#1F5F4A] transition-colors cursor-pointer"
              >
                <span>Join Next Drive</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 4-Card Thumbnail Story Switcher */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ACTION_STAGES.map((item, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group text-left rounded-2xl overflow-hidden border transition-all cursor-pointer flex flex-col ${
                  isSelected
                    ? 'bg-[#240B12] text-white border-[#240B12] shadow-xl -translate-y-1'
                    : 'bg-[#FFFDF9] text-[#1E1510] border-[#DFD1BE] hover:border-[#B84A24]'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.stage}
                    loading="lazy"
                    className="w-full h-full object-cover img-vibrant transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <span
                    className={`text-[10px] uppercase tracking-[0.2em] font-bold block ${
                      isSelected ? 'text-[#E5A93B]' : 'text-[#B84A24]'
                    }`}
                  >
                    {item.code} · {item.stage}
                  </span>
                  <p className="mt-1 font-display text-lg font-semibold leading-snug line-clamp-2">
                    {item.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   05 · OUR IMPACT & COMMUNITY
   Factual impact metrics, food-sharing awareness, mission/vision + Participate CTA
   Unique images: dish-jalebi.jpg, rangrezza-story-inset.jpg
   -------------------------------------------------------------------------- */
const PARTICIPATION_OPTIONS = [
  'Contribute Vegetarian Food Items',
  'Essential Food Item Contribution',
  'Volunteer for Drives',
  'Community Participation',
  'General Janta Fridge Enquiry',
];

export function ImpactAndCommunitySection({ selectedInterest, onSelectInterest }) {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    interest: selectedInterest || PARTICIPATION_OPTIONS[0],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChooseWay = (interest) => {
    if (onSelectInterest) onSelectInterest(interest);
    setForm((prev) => ({ ...prev, interest }));
    setSubmitted(false);
    document.getElementById('janta-participate-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.mobile.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="janta-participate"
      className="relative py-16 md:py-24 bg-[#1B090E] text-[#FAF5EB] overflow-hidden"
    >
      <RestaurantVibeBackground variant="concierge" dark />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14 space-y-12">
        {/* Part B: 4 Contribution Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CONTRIBUTION_WAYS.map((way) => (
            <div
              key={way.number}
              className="rounded-2xl bg-white/[0.06] border border-white/15 p-5 flex flex-col justify-between hover:border-[#E5A93B]/60 transition-colors"
            >
              <div>
                <span className="text-[10px] font-bold tracking-[0.22em] text-[#E5A93B]">
                  {way.number}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
                  {way.title}
                </h3>
                <p className="mt-2 text-xs text-[#EEDCC8]/80 leading-relaxed">{way.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => handleChooseWay(way.interest)}
                className="mt-5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-bold text-[#E5A93B] hover:underline cursor-pointer self-start"
              >
                <span>{way.actionLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Part C: Closing Call-To-Action & Participation Form */}
        <div
          id="janta-participate-form"
          className="grid grid-cols-1 lg:grid-cols-12 rounded-[32px] overflow-hidden border border-[#E5A93B]/35 bg-[#FFFDF9] text-[#1E1510] shadow-2xl"
        >
          <div className="lg:col-span-5 bg-[#142921] text-[#FAF5EB] p-7 sm:p-10 flex flex-col justify-between space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.26em] text-[#E5A93B] font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Together We Make A Difference</span>
              </span>
              <h3 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white leading-snug">
                Join Hands With Janta Fridge
              </h3>
              <p className="mt-3 text-sm text-[#D7E4DE]/90 leading-relaxed">
                Reach out to donate vegetarian meals, contribute staples, or volunteer alongside our Gorakhpur team.
              </p>
            </div>

            <div className="space-y-3 text-xs sm:text-sm pt-4 border-t border-white/15">
              <div className="flex items-start gap-2.5 text-[#D7E4DE]">
                <MapPin className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
                <span>{BRAND_INFO.locations[0].address}</span>
              </div>
              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 text-[#E5A93B] font-semibold hover:underline"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>{BRAND_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="flex items-center gap-2.5 text-[#D7E4DE] hover:text-white"
              >
                <Mail className="w-4 h-4 text-[#E5A93B] shrink-0" />
                <span>{BRAND_INFO.email}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 p-7 sm:p-10">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#1F5F4A] mx-auto" />
                <h4 className="font-display text-3xl font-semibold text-[#1E1510]">
                  Thank You, {form.name}
                </h4>
                <p className="text-sm text-[#5C493C] max-w-md mx-auto">
                  Your interest in <strong>{form.interest}</strong> is noted. Our Gorakhpur Janta Fridge team will connect with you on {form.mobile}.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs uppercase tracking-[0.2em] font-bold text-[#8E1C35] underline cursor-pointer"
                >
                  Send Another Response
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] font-bold text-[#5C493C] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#DFD1BE] text-sm focus:outline-none focus:border-[#1F5F4A]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] font-bold text-[#5C493C] mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      placeholder="+91 ..."
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#DFD1BE] text-sm focus:outline-none focus:border-[#1F5F4A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] font-bold text-[#5C493C] mb-1.5">
                      How Would You Like To Help?
                    </label>
                    <select
                      value={form.interest}
                      onChange={(e) => setForm({ ...form, interest: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#DFD1BE] text-sm focus:outline-none focus:border-[#1F5F4A]"
                    >
                      {PARTICIPATION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] font-bold text-[#5C493C] mb-1.5">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#DFD1BE] text-sm focus:outline-none focus:border-[#1F5F4A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] font-bold text-[#5C493C] mb-1.5">
                    Message / Details
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share how you'd like to contribute or volunteer..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE] border border-[#DFD1BE] text-sm focus:outline-none focus:border-[#1F5F4A]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <MagneticButton
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#1F5F4A] hover:bg-[#164737] text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-bold shadow-lg transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Connect With Janta Fridge</span>
                  </MagneticButton>

                  <Link
                    to="/contact"
                    className="text-xs uppercase tracking-[0.18em] font-bold text-[#8E1C35] hover:underline"
                  >
                    Visit Rangrezza Gorakhpur →
                  </Link>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
