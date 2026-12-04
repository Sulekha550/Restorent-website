import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BadgeCheck, Globe, HeartHandshake, Instagram, ShieldCheck, Utensils } from 'lucide-react';
import { WordReveal } from './JantaMotionPrimitives';
import SequentialText from '../motion/SequentialText';
import { PROVIDED_SUPPORT, WHO_IT_HELPS } from './jantaData';
import RestaurantVibeBackground from '../RestaurantVibeBackground';

export function WhoItHelpsSection() {
  return (
    <section className="py-16 md:py-24 bg-[#F4EAE0] text-[#1E1510] border-b border-[#DFD1BE]">
      <RestaurantVibeBackground variant="seva" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#1F5F4A] font-bold">
            03 · Open &amp; Respectful Aid
          </span>
          <WordReveal
            as="h2"
            text="Food Is A Basic Need, Not A Privilege."
            stagger={0.055}
            className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#1E1510]"
          />
          <WordReveal
            as="p"
            text="Anyone going through hunger is welcomed with complete dignity. Janta Fridge exists for people who need a warm meal or essential groceries without hesitation."
            delay={0.25}
            stagger={0.022}
            className="mt-4 text-base sm:text-lg text-[#4E3D31] leading-relaxed"
          />
        </div>

        {/* Arched Human-Centered Visual Pairing + 4 Audience Blocks */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.65 }}
              className="rounded-t-[130px] rounded-b-2xl overflow-hidden border-2 border-white shadow-xl aspect-[3/4]"
            >
              <img
                src="/images/janta-volunteers.jpg"
                alt="Volunteers serving local community families respectfully"
                className="w-full h-full object-cover img-vibrant"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="mt-8 rounded-t-[130px] rounded-b-2xl overflow-hidden border-2 border-white shadow-xl aspect-[3/4]"
            >
              <img
                src="/images/janta-family-warmth.jpg"
                alt="Community volunteer handing food packet respectfully"
                className="w-full h-full object-cover img-vibrant"
              />
            </motion.div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            {WHO_IT_HELPS.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-5 sm:p-6 rounded-2xl bg-[#FFFDF9] border border-[#DFD1BE] shadow-sm flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-[#1F5F4A] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <HeartHandshake className="w-4 h-4 text-[#E5A93B]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#B84A24] font-bold">
                    {item.label}
                  </span>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold text-[#1E1510]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5C493C] leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhatIsProvidedSection() {
  const [selectedId, setSelectedId] = useState(PROVIDED_SUPPORT[0].id);
  const active = PROVIDED_SUPPORT.find((p) => p.id === selectedId) || PROVIDED_SUPPORT[0];

  return (
    <section className="relative py-16 md:py-24 bg-[#142921] text-[#FFFDF9] overflow-hidden">
      <RestaurantVibeBackground variant="seva" dark />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#E5A93B] font-bold">
              03 · Direct Food Support
            </span>
            <WordReveal
              as="h2"
              text="What Does Janta Fridge Provide?"
              stagger={0.055}
              className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-white"
            />
          </div>

          <SequentialText
            as="p"
            text="Every parcel centers on freshly prepared vegetarian meals and useful household food staples made available without barrier."
            className="text-sm sm:text-base text-[#D7E4DE]/90 max-w-md leading-relaxed"
          />
        </div>

        {/* Interactive 3-Tab Food & Essential Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            {PROVIDED_SUPPORT.map((item) => {
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#FFFDF9] text-[#1E1510] border-[#E5A93B] shadow-2xl'
                      : 'bg-white/[0.06] text-white border-white/15 hover:border-[#E5A93B]/60'
                  }`}
                >
                  <span
                    className={`text-[10px] uppercase tracking-[0.22em] font-bold block ${
                      isSelected ? 'text-[#B84A24]' : 'text-[#E5A93B]'
                    }`}
                  >
                    {item.tag}
                  </span>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold">{item.title}</h3>
                  <p
                    className={`mt-1.5 text-xs sm:text-sm leading-relaxed line-clamp-2 ${
                      isSelected ? 'text-[#5C493C]' : 'text-[#D7E4DE]/85'
                    }`}
                  >
                    {item.summary}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#0F1F19] p-3 sm:p-4 rounded-[28px] sm:rounded-[32px] border border-[#E5A93B]/35 shadow-2xl">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] rounded-[20px] sm:rounded-[24px] overflow-hidden bg-[#091410]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active.image}
                    src={active.image}
                    alt={active.title}
                    initial={{ opacity: 0.35, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.6 }}
                    className={`w-full h-full object-cover img-vibrant ${active.imgPosition || 'object-center'}`}
                  />
                </AnimatePresence>
              </div>

              <div className="pt-4 px-2 pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold">
                    <Utensils className="w-3.5 h-3.5" />
                    {active.tag}
                  </span>
                  <p className="font-display text-xl sm:text-2xl font-medium text-white mt-0.5 leading-snug">
                    {active.title}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 sm:justify-end">
                  {active.points.map((pt) => (
                    <span
                      key={pt}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.08] text-[11px] text-[#FFFDF9] border border-white/15"
                    >
                      <ShieldCheck className="w-3 h-3 text-[#E5A93B] shrink-0" />
                      {pt}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BehindJantaSection() {
  return (
    <section className="py-16 md:py-24 bg-[#FFFDF9] text-[#1E1510] border-b border-[#E5D6C3]">
      <RestaurantVibeBackground variant="founder" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Founder Portrait Showcase */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div className="w-64 sm:w-80 bg-[#FAF6EE] p-2.5 rounded-full border border-[#E5A93B]/60 shadow-xl relative">
              <div className="relative aspect-square rounded-full overflow-hidden">
                <img
                  src="/images/E.png"
                  alt="Supriya Dwivedi — Founder Behind Janta Fridge & Rangrezza"
                  className="w-full h-full object-cover origin-[50%_47.4%] scale-[1.16] img-vibrant"
                />
              </div>
              <span className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-[#1F5F4A] text-white flex items-center justify-center border-2 border-white shadow-md">
                <BadgeCheck className="w-4 h-4" />
              </span>
            </div>
          </motion.div>

          {/* Story, Founder & Purpose */}
          <div className="lg:col-span-7">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#8E1C35] font-bold">
              04 · Founders &amp; Organization
            </span>
            <WordReveal
              as="h2"
              text="The People and Purpose Behind The Initiative."
              stagger={0.055}
              className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#1E1510] leading-tight"
            />
            <WordReveal
              as="p"
              text="Janta Fridge was initiated in Gorakhpur by entrepreneur and restaurateur Supriya Dwivedi (@supriya_rangrezza) alongside the team at Rangrezza (@rangrezzarestaurant). Founded with a belief that hospitality means caring beyond dining tables, the effort turns kitchen responsibility and community warmth into everyday food assistance."
              delay={0.25}
              stagger={0.018}
              className="mt-5 text-base sm:text-lg text-[#4E3D31] leading-relaxed"
            />

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {[
                { label: 'Core Value', value: 'Kindness Without Judgment' },
                { label: 'Organization', value: '@rangrezzarestaurant' },
                { label: 'Founder', value: 'Supriya Dwivedi' },
              ].map((tile) => (
                <div
                  key={tile.label}
                  className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#DFD1BE]"
                >
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#B84A24] font-bold block">
                    {tile.label}
                  </span>
                  <p className="font-display text-lg font-semibold text-[#1E1510] mt-1">
                    {tile.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="https://www.instagram.com/jantafridge/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#8E1C35] hover:bg-[#6E1428] text-white px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#E5A93B]" />
                <span>@jantafridge</span>
              </a>

              <a
                href="https://supriyarangrezza.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#FAF6EE] hover:bg-[#F4ECE0] text-[#1E1510] border border-[#DFD1BE] px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
              >
                <Globe className="w-4 h-4 text-[#1F5F4A]" />
                <span>supriyarangrezza.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
