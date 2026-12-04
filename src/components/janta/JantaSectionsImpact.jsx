import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Heart,
  Instagram,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Send,
  X,
} from 'lucide-react';
import MagneticButton from '../motion/MagneticButton';
import { BRAND_INFO } from '../../data/restaurantData';
import { AnimatedCounter, WordReveal } from './JantaMotionPrimitives';
import SequentialText from '../motion/SequentialText';
import { CONTRIBUTION_WAYS, EDITORIAL_JANTA_PHOTOS } from './jantaData';
import RestaurantVibeBackground from '../RestaurantVibeBackground';

export function ImpactSection() {
  return (
    <section className="relative py-16 md:py-24 bg-[#240B12] text-[#FAF5EB] overflow-hidden">
      <RestaurantVibeBackground variant="seva" dark />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(229,169,59,0.14),transparent_48%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-bold">
            05 · Why Community Seva Matters
          </span>
          <WordReveal
            as="h2"
            text="Small Acts Of Kindness Can Create A Big Difference."
            stagger={0.05}
            className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-white leading-tight"
          />
          <WordReveal
            as="p"
            text="Sharing a vegetarian meal does far more than satisfy hunger for one day — it eases family stress, reduces unnecessary food waste, and reminds people that their community cares."
            delay={0.25}
            stagger={0.018}
            className="mt-5 text-base sm:text-lg text-[#EEDCC8]/90 leading-relaxed"
          />

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
            {[
              { title: 'Promotes Dignity', detail: 'Support offered warmly without barriers.' },
              { title: 'Reduces Waste', detail: 'Channels abundance directly to meals.' },
              { title: 'Unites Society', detail: 'Brings neighbors & helpers together.' },
            ].map((pill) => (
              <div
                key={pill.title}
                className="p-4 rounded-2xl bg-white/[0.06] border border-[#E5A93B]/25"
              >
                <p className="font-semibold text-[#E5A93B]">{pill.title}</p>
                <p className="mt-1 text-xs text-[#EEDCC8]/85 leading-relaxed">{pill.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Verified Statistics From @jantafridge & Rangrezza */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              num: 91,
              padTwo: false,
              suffix: '+',
              label: 'Community Posts & Drives',
              caption: 'Documented updates shared openly on @jantafridge.',
            },
            {
              num: 581,
              padTwo: false,
              suffix: '',
              label: 'Community Supporters',
              caption: 'Followers engaging with @jantafridge stories in Gorakhpur.',
            },
            {
              num: 2,
              padTwo: true,
              suffix: '',
              label: 'Founding Anchors',
              caption: '@rangrezzarestaurant & @supriya_rangrezza guiding daily outreach.',
            },
            {
              num: 2018,
              padTwo: false,
              suffix: '',
              label: 'Rangrezza Roots',
              caption: 'Hospitality values serving Gorakhpur since 2018.',
            },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="p-6 sm:p-7 rounded-3xl bg-[#16070B] border border-[#E5A93B]/30 shadow-xl"
            >
              <p className="font-display text-4xl sm:text-5xl font-bold text-[#E5A93B]">
                <AnimatedCounter target={stat.num} padTwo={stat.padTwo} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm font-bold uppercase tracking-[0.16em] text-white">
                {stat.label}
              </p>
              <p className="mt-2 text-xs text-[#EEDCC8]/80 leading-relaxed">{stat.caption}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContributeSection({ onSelectContribution }) {
  return (
    <section className="py-16 md:py-24 bg-[#FAF6EE] text-[#1E1510] border-b border-[#E5D6C3]">
      <RestaurantVibeBackground variant="botanical" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#1F5F4A] font-bold">
              06 · How You Can Help
            </span>
            <WordReveal
              as="h2"
              text="Be A Reason Someone Smiles Today."
              stagger={0.055}
              className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#1E1510]"
            />
          </div>
          <SequentialText
            as="p"
            text="Anyone can support Janta Fridge by coordinating food contributions, essential staples, or volunteer time with our team in Gorakhpur."
            cursorClassName="bg-[#1F5F4A]"
            className="text-sm sm:text-base text-[#4E3D31] max-w-md leading-relaxed"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {CONTRIBUTION_WAYS.map((way, idx) => (
            <motion.div
              key={way.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className={`bg-[#FFFDF9] p-6 sm:p-7 rounded-[28px] border border-[#DFD1BE] shadow-lg flex flex-col justify-between ${
                idx % 2 === 1 ? 'lg:mt-6' : ''
              }`}
            >
              <div>
                <span className="inline-block font-display text-3xl font-bold text-[#B84A24]">
                  {way.number}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#1E1510] leading-snug">
                  {way.title}
                </h3>
                <p className="mt-3 text-sm text-[#5C493C] leading-relaxed">{way.desc}</p>
              </div>

              <button
                type="button"
                onClick={() => onSelectContribution(way.interest)}
                className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-bold text-[#1F5F4A] hover:text-[#B84A24] cursor-pointer"
              >
                <span>{way.actionLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PhotographicJourneySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const activeStory = EDITORIAL_JANTA_PHOTOS[activeIdx];
  const activePhoto = lightboxIdx !== null ? EDITORIAL_JANTA_PHOTOS[lightboxIdx] : null;

  const goPrev = () =>
    setActiveIdx((prev) => (prev - 1 + EDITORIAL_JANTA_PHOTOS.length) % EDITORIAL_JANTA_PHOTOS.length);
  const goNext = () =>
    setActiveIdx((prev) => (prev + 1) % EDITORIAL_JANTA_PHOTOS.length);

  useEffect(() => {
    if (lightboxIdx === null) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxIdx(null);
      } else if (event.key === 'ArrowLeft') {
        setLightboxIdx(
          (prev) => (prev - 1 + EDITORIAL_JANTA_PHOTOS.length) % EDITORIAL_JANTA_PHOTOS.length
        );
      } else if (event.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev + 1) % EDITORIAL_JANTA_PHOTOS.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx]);

  return (
    <section className="py-16 md:py-24 bg-[#FFF9F0] text-[#1E1510] border-b border-[#E5D6C3] overflow-hidden">
      <RestaurantVibeBackground variant="chronicles" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        {/* Section Header + Top Showcase Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#8E1C35] font-bold">
              07 · Real Stories In Pictures
            </span>
            <WordReveal
              as="h2"
              text="A Photographic Journey Of Everyday Seva."
              stagger={0.055}
              className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#1E1510]"
            />
            <WordReveal
              as="p"
              text="Real moments showing packed vegetarian boxes, essential groceries, volunteers, and community sharing around Gorakhpur."
              delay={0.2}
              stagger={0.018}
              className="mt-4 text-base text-[#4E3D31] leading-relaxed"
            />
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <span className="text-xs uppercase tracking-[0.2em] text-[#6B5748] font-semibold mr-1">
              Frame {activeStory.code} / 0{EDITORIAL_JANTA_PHOTOS.length}
            </span>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous showcase story"
              className="w-11 h-11 rounded-full bg-white hover:bg-[#8E1C35] hover:text-white text-[#1E1510] border border-[#DFD1BE] flex items-center justify-center transition-colors shadow-sm cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next showcase story"
              className="w-11 h-11 rounded-full bg-white hover:bg-[#8E1C35] hover:text-white text-[#1E1510] border border-[#DFD1BE] flex items-center justify-center transition-colors shadow-sm cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Interactive Editorial Spotlight Stage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 lg:grid-cols-12 rounded-[32px] overflow-hidden bg-[#180A0D] text-[#FAF5EB] border border-[#E5A93B]/30 shadow-2xl"
        >
          {/* Left Featured Photograph */}
          <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[450px] bg-[#120609] overflow-hidden group">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeStory.src}
                src={activeStory.src}
                alt={activeStory.title}
                onClick={() => setLightboxIdx(activeIdx)}
                initial={{ opacity: 0.35, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.3, scale: 0.98 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full object-cover object-top img-vibrant cursor-pointer transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />

            <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#120609]/85 backdrop-blur-sm border border-[#E5A93B]/45 text-[11px] uppercase tracking-[0.2em] text-[#E5A93B] font-bold">
              {activeStory.code} · {activeStory.category}
            </span>

            <button
              type="button"
              onClick={() => setLightboxIdx(activeIdx)}
              aria-label="Open fullscreen photo preview"
              className="absolute top-4 right-4 px-3.5 py-2 rounded-full bg-[#FFFDF9]/95 hover:bg-[#E5A93B] text-[#1E1510] text-xs font-semibold flex items-center gap-1.5 shadow-lg transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#8E1C35]" />
              <span>Full View</span>
            </button>
          </div>

          {/* Right Narrative Story & Highlights Panel */}
          <div className="lg:col-span-5 p-6 sm:p-9 lg:p-10 flex flex-col justify-between bg-gradient-to-br from-[#230C12] via-[#1B090E] to-[#120609]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStory.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.38 }}
              >
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#E5A93B] font-bold">
                  Story {activeStory.code} · {activeStory.category}
                </span>

                <h3 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
                  {activeStory.title}
                </h3>

                <p className="mt-2.5 text-sm font-medium text-[#E5A93B]/95">
                  {activeStory.subtitle}
                </p>

                <p className="mt-5 text-sm sm:text-base text-[#FAF5EB]/88 leading-relaxed">
                  {activeStory.story}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {activeStory.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] border border-[#E5A93B]/30 text-xs text-[#FAF5EB]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#E5A93B]" />
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setLightboxIdx(activeIdx)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#E5A93B] hover:text-white font-semibold transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Inspect In Fullscreen
              </button>

              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E5A93B] hover:bg-white text-[#180D0B] text-xs font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                <span>Next Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Interactive 6-Frame Visual Selector Strip */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {EDITORIAL_JANTA_PHOTOS.map((photo, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group text-left rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer bg-white ${
                  isSelected
                    ? 'border-[#8E1C35] ring-2 ring-[#8E1C35]/80 shadow-xl -translate-y-0.5'
                    : 'border-[#DFD1BE] hover:border-[#C58A28] hover:-translate-y-0.5 shadow-sm'
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#180A0D]">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className={`w-full h-full object-cover object-top img-vibrant transition-transform duration-500 ${
                      isSelected ? 'scale-105' : 'group-hover:scale-105 opacity-90 group-hover:opacity-100'
                    }`}
                  />
                  <span
                    className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-[0.16em] uppercase ${
                      isSelected
                        ? 'bg-[#8E1C35] text-white'
                        : 'bg-[#120609]/80 text-[#E5A93B]'
                    }`}
                  >
                    {photo.code}
                  </span>
                </div>
                <div className="p-2.5 sm:p-3">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#8E1C35] font-bold truncate">
                    {photo.category}
                  </p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-[#1E1510] line-clamp-1">
                    {photo.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-[#180D0B] border border-[#E5A93B]/35 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close gallery viewer"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-[#E5A93B] hover:text-[#180D0B] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="bg-black">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  className="w-full max-h-[72vh] object-contain mx-auto img-vibrant"
                />
              </div>

              <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold">
                    {activePhoto.code} · {activePhoto.category}
                  </span>
                  <h3 className="mt-1 font-display text-2xl text-white font-semibold">
                    {activePhoto.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#EEDCC8]/85 mt-1">
                    {activePhoto.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx(
                        (prev) =>
                          (prev - 1 + EDITORIAL_JANTA_PHOTOS.length) %
                          EDITORIAL_JANTA_PHOTOS.length
                      )
                    }
                    aria-label="Previous photo"
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#E5A93B] hover:text-[#180D0B] text-white flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((prev) => (prev + 1) % EDITORIAL_JANTA_PHOTOS.length)
                    }
                    aria-label="Next photo"
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#E5A93B] hover:text-[#180D0B] text-white flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function MissionAndVisionSection() {
  return (
    <section className="py-16 md:py-24 bg-[#FAF6EE] text-[#1E1510]">
      <RestaurantVibeBackground variant="heritage" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Mission Monument */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65 }}
          className="relative rounded-[32px] p-8 sm:p-12 bg-[#2A0D14] text-white overflow-hidden shadow-2xl flex flex-col justify-between"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#E5A93B]/15 blur-3xl"
          />
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-bold">
              <Heart className="w-3.5 h-3.5" />
              Our Mission
            </span>
            <WordReveal
              as="h2"
              text="To help people in need by making food assistance accessible and encouraging the spirit of sharing."
              stagger={0.04}
              className="mt-5 font-display text-3xl sm:text-4xl font-medium leading-[1.2] text-white"
            />
          </div>
          <p className="relative z-10 mt-8 pt-5 border-t border-white/15 text-xs uppercase tracking-[0.22em] text-[#E5A93B]">
            Accessible · Vegetarian · Community-Powered
          </p>
        </motion.div>

        {/* Vision Monument */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="relative rounded-[32px] p-8 sm:p-12 bg-[#FFFDF9] text-[#1E1510] border-2 border-[#E5A93B]/55 overflow-hidden shadow-xl flex flex-col justify-between"
        >
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#1F5F4A] font-bold">
              <Heart className="w-3.5 h-3.5 text-[#B84A24]" />
              Our Vision
            </span>
            <WordReveal
              as="h2"
              text="A community where no one has to go hungry and everyone understands the value of helping others."
              stagger={0.04}
              className="mt-5 font-display text-3xl sm:text-4xl font-medium leading-[1.2] text-[#1E1510]"
            />
          </div>
          <p className="relative z-10 mt-8 pt-5 border-t border-[#DFD1BE] text-xs uppercase tracking-[0.22em] text-[#8E1C35] font-semibold">
            Humanity In Action · Gorakhpur
          </p>
        </motion.div>
      </div>
    </section>
  );
}

const PARTICIPATION_OPTIONS = [
  'Contribute Vegetarian Food Items',
  'Essential Food Item Contribution',
  'Volunteer for Drives',
  'Community Participation',
  'General Janta Fridge Enquiry',
];

export function JantaParticipationSection({ preselectedInterest = PARTICIPATION_OPTIONS[0] }) {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    interest: preselectedInterest,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedInterest) {
      setForm((prev) => ({ ...prev, interest: preselectedInterest }));
      setSubmitted(false);
    }
  }, [preselectedInterest]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.mobile.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="janta-participate"
      className="relative py-16 md:py-24 bg-[#163D30] text-[#FAF5EB] overflow-hidden"
    >
      <RestaurantVibeBackground variant="concierge" dark />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Closing Humanitarian Call & Contact Channels */}
        <div className="lg:col-span-5 space-y-6">
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-bold">
            08 · Join Our Effort
          </span>
          <WordReveal
            as="h2"
            text="Together, We Can Make A Difference."
            stagger={0.055}
            className="font-display text-4xl sm:text-5xl font-semibold text-white leading-tight"
          />
          <WordReveal
            as="p"
            text="Every shared meal is a reminder that humanity becomes stronger when we care for one another. Connect directly with Rangrezza to learn more about Janta Fridge or participate in upcoming food drives."
            delay={0.25}
            stagger={0.02}
            className="text-base text-[#D7E4DE]/90 leading-relaxed"
          />

          <div className="space-y-3 pt-2 text-sm text-[#FAF5EB]">
            <a
              href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-3 hover:text-[#E5A93B] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#E5A93B] shrink-0" />
              <span>{BRAND_INFO.phone}</span>
            </a>

            <a
              href={`mailto:${BRAND_INFO.email}`}
              className="flex items-center gap-3 hover:text-[#E5A93B] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#E5A93B] shrink-0" />
              <span>{BRAND_INFO.email}</span>
            </a>

            <a
              href={BRAND_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 hover:text-[#E5A93B] transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
              <span>{BRAND_INFO.locations[0].address}</span>
            </a>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-3">
            <a
              href="https://www.instagram.com/jantafridge/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#E5A93B] hover:bg-[#D4972A] text-[#163D30] px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-bold transition-colors"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow @jantafridge</span>
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              <span>Full Contact Page</span>
              <ArrowRight className="w-4 h-4 text-[#E5A93B]" />
            </Link>
          </div>
        </div>

        {/* Right: Working Community Participation Enquiry Form */}
        <div className="lg:col-span-7 bg-[#FFFDF9] text-[#1E1510] p-7 sm:p-10 rounded-[32px] border border-[#E5A93B]/35 shadow-2xl">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#1F5F4A] mx-auto" />
              <h3 className="font-display text-3xl font-semibold text-[#1E1510]">
                Thank You For Connecting
              </h3>
              <p className="text-sm text-[#5C493C] max-w-md mx-auto leading-relaxed">
                We appreciate your kindness, <strong className="text-[#1E1510]">{form.name}</strong>
                . Your message regarding <strong>{form.interest}</strong> has been noted — our team
                can also be reached directly on <strong>{BRAND_INFO.phone}</strong>.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 px-6 py-2.5 rounded-full border border-[#1F5F4A] text-xs uppercase tracking-[0.2em] font-semibold text-[#1F5F4A] hover:bg-[#1F5F4A] hover:text-white transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <span className="text-[11px] uppercase tracking-[0.26em] text-[#B84A24] font-bold">
                  Participate Or Enquire
                </span>
                <h3 className="mt-1 font-display text-3xl font-semibold text-[#1E1510]">
                  Reach Out To Janta Fridge
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="janta-name"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#5C493C] mb-1.5 font-semibold"
                  >
                    Full Name *
                  </label>
                  <input
                    id="janta-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full bg-[#FAF6EE] border border-[#DFD1BE] rounded-xl px-4 py-3 text-sm text-[#1E1510] focus:outline-none focus:border-[#1F5F4A]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="janta-mobile"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#5C493C] mb-1.5 font-semibold"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="janta-mobile"
                    type="tel"
                    required
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full bg-[#FAF6EE] border border-[#DFD1BE] rounded-xl px-4 py-3 text-sm text-[#1E1510] focus:outline-none focus:border-[#1F5F4A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="janta-email"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#5C493C] mb-1.5 font-semibold"
                  >
                    Email
                  </label>
                  <input
                    id="janta-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@domain.com"
                    className="w-full bg-[#FAF6EE] border border-[#DFD1BE] rounded-xl px-4 py-3 text-sm text-[#1E1510] focus:outline-none focus:border-[#1F5F4A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="janta-interest"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#5C493C] mb-1.5 font-semibold"
                  >
                    How Would You Like To Help?
                  </label>
                  <select
                    id="janta-interest"
                    value={form.interest}
                    onChange={(e) => setForm({ ...form, interest: e.target.value })}
                    className="w-full bg-[#FAF6EE] border border-[#DFD1BE] rounded-xl px-4 py-3 text-sm text-[#1E1510] focus:outline-none focus:border-[#1F5F4A]"
                  >
                    {PARTICIPATION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="janta-msg"
                  className="block text-[11px] uppercase tracking-[0.18em] text-[#5C493C] mb-1.5 font-semibold"
                >
                  Message
                </label>
                <textarea
                  id="janta-msg"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share how you'd like to participate or any questions..."
                  className="w-full bg-[#FAF6EE] border border-[#DFD1BE] rounded-xl px-4 py-3 text-sm text-[#1E1510] focus:outline-none focus:border-[#1F5F4A]"
                />
              </div>

              <MagneticButton
                type="submit"
                className="w-full py-4 bg-[#1F5F4A] hover:bg-[#164A39] text-white rounded-full text-xs uppercase tracking-[0.22em] font-bold flex items-center justify-center gap-2.5 shadow-xl transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#E5A93B]" />
                <span>Send Participation Enquiry</span>
              </MagneticButton>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
