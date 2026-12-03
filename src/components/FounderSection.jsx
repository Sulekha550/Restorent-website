import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BadgeCheck, Globe, Instagram, Sparkles } from 'lucide-react';
import RestaurantVibeBackground from './RestaurantVibeBackground';

const VENTURES = [
  { label: '@rangrezza3.0', to: '/dining-pods' },
  { label: '@rangrezzarestaurant', to: '/menu' },
  { label: '@neuronsrestrobar', to: '/neurons' },
  { label: '@jantafridge', to: '/janta-fridge' },
  { label: '@padma_padmanabham_cafe', to: '/about' },
];

export default function FounderSection() {
  return (
    <section
      id="founder"
      className="relative overflow-hidden bg-[#FFF6EB] text-[#231812] py-12 md:py-16 border-t border-[#EFE0CE]"
    >
      <div className="absolute inset-0 bg-jaipur-lattice animate-bg-drift pointer-events-none" />
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-[#FFE2B8]/55 blur-3xl animate-float-orb pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-[#D8EFE2]/60 blur-3xl animate-float-orb-reverse pointer-events-none" />
      <RestaurantVibeBackground variant="warm" />

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-14">
        <div className="bg-white/95 backdrop-blur-md rounded-[36px] border border-[#EADBC8] p-7 sm:p-10 md:p-14 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Portrait & Verified Badge */}
          <div className="lg:col-span-4 flex flex-col items-center text-center">
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full p-2 bg-gradient-to-br from-[#C95B2B] via-[#E5A93B] to-[#1F5F4A] shadow-2xl animate-image-ud-slow">
              <div className="w-full h-full rounded-full overflow-hidden bg-white">
                <img
                  src="/images/founder-supriya.jpg"
                  alt="Supriya Dwivedi — Restaurateur & Founder of Rangrezza"
                  className="w-full h-full object-cover scale-110"
                />
              </div>
              <span className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-[#1F5F4A] text-white flex items-center justify-center shadow-lg border-2 border-white">
                <BadgeCheck className="w-5 h-5" />
              </span>
            </div>

            <p className="mt-5 font-display text-2xl font-bold text-[#231812]">
              Supriya Dwivedi
            </p>
            <p className="text-xs uppercase tracking-[0.24em] text-[#C95B2B] font-semibold mt-1">
              @supriya_rangrezza
            </p>
          </div>

          {/* Right: Entrepreneur Story, Stats & Ventures */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-8"
          >
            <div className="inline-flex items-center gap-2 bg-[#FFF1D0] border border-[#E5CFA2] px-4 py-1.5 rounded-full text-[10px] uppercase tracking-[0.26em] text-[#C95B2B] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Founder · Restaurateur · Consultant</span>
            </div>

            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold leading-[1.05] text-[#231812]">
              The Visionary Behind{' '}
              <span className="font-semibold text-[#1F5F4A]">Rangrezza Hospitality</span>
            </h2>

            <p className="mt-4 text-base md:text-[17px] leading-[1.8] text-[#4A382C] max-w-2xl">
              Entrepreneur, restaurateur, and restaurant business consultant Supriya Dwivedi
              leads Gorakhpur’s most celebrated culinary and community brands — uniting fine
              dining, restrobar culture, and social impact under one hospitality group.
            </p>

            {/* Official Stats */}
            <div className="mt-7 grid grid-cols-3 gap-4 bg-[#FFF9F0] rounded-2xl p-4 border border-[#EFE0CE] max-w-xl">
              <div>
                <p className="font-display text-3xl font-bold text-[#C95B2B]">748</p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B5444]">Posts</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-[#1F5F4A]">35.5K</p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B5444]">Followers</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-[#D9822B]">05</p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B5444]">Ventures</p>
              </div>
            </div>

            {/* Ventures Tags */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {VENTURES.map((v) => (
                <Link
                  key={v.label}
                  to={v.to}
                  className="px-4 py-1.5 rounded-full bg-[#FAF5EB] hover:bg-[#1F5F4A] hover:text-white border border-[#E5D3BF] text-xs font-semibold text-[#3B2C22] transition-colors"
                >
                  {v.label}
                </Link>
              ))}
            </div>

            {/* Links */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="https://www.instagram.com/supriya_rangrezza/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#C95B2B] hover:bg-[#B0491E] text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.22em] font-semibold shadow-lg transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Follow @supriya_rangrezza</span>
              </a>

              <a
                href="https://supriyarangrezza.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#FFF5E8] text-[#231812] border border-[#D9C4B0] px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.22em] font-semibold shadow-sm transition-colors"
              >
                <Globe className="w-4 h-4 text-[#1F5F4A]" />
                <span>supriyarangrezza.com</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
