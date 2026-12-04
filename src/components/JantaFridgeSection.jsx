import React from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake, Instagram, Newspaper, Sparkles } from 'lucide-react';
import RestaurantVibeBackground from './RestaurantVibeBackground';
import AnimatedImage from './motion/AnimatedImage';
import SequentialText from './motion/SequentialText';

const PRESS_ITEMS = [
  'Building Stronger Community Bonds',
  'Eliminating Food Wastage in Gorakhpur',
  '91+ Community Drives & Counting',
  'Led by @rangrezzarestaurant & @supriya_rangrezza',
];

export default function JantaFridgeSection() {
  return (
    <section
      id="janta-fridge"
      className="relative overflow-hidden bg-[#E4F6F4] text-[#112A28] py-12 md:py-16"
    >
      {/* Aqua Wave Pattern + Floating Orbs + Restaurant Vibes */}
      <div className="absolute inset-0 bg-aqua-waves animate-bg-wave pointer-events-none" />
      <div className="absolute top-12 left-12 w-80 h-80 rounded-full bg-[#0D9488]/15 blur-3xl animate-float-orb pointer-events-none" />
      <div className="absolute bottom-12 right-12 w-80 h-80 rounded-full bg-[#C95B2B]/12 blur-3xl animate-float-orb-reverse pointer-events-none" />
      <RestaurantVibeBackground variant="emerald" />

      <div className="relative z-10 max-w-[1380px] mx-auto px-6 md:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Visual Collage with Curtain & Circle Reveals */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
            <div className="bg-white p-2.5 rounded-3xl shadow-xl border border-[#C6ECE7] animate-image-ud">
              <AnimatedImage
                src="/images/bright-feast.jpg"
                alt="Janta Fridge community food sharing at Rangrezza"
                aspectClass="aspect-[4/3]"
                containerClass="rounded-2xl"
                reveal="curtain"
                flip="none"
              />
            </div>
            <div className="bg-white p-2.5 rounded-3xl shadow-xl border border-[#C6ECE7] sm:mt-8 animate-image-ud-slow">
              <AnimatedImage
                src="/images/rangrezza-platter-real.jpg"
                alt="Rangrezza community meals and festive platters"
                aspectClass="aspect-[4/3]"
                containerClass="rounded-2xl"
                imgClass="object-center"
                reveal="curtain"
                delay={0.15}
                flip="none"
              />
            </div>
          </div>

          {/* Right: Authentic Janta Fridge Story, Stats & Instagram Link */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 bg-[#0D9488] text-white px-4 py-1.5 rounded-full text-[10px] uppercase tracking-[0.26em] font-semibold shadow-sm">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>Community Organization · @jantafridge</span>
            </div>

            <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-[54px] font-semibold leading-[1.05]">
              Janta Fridge <span className="font-semibold text-[#0D9488]">Gorakhpur</span>
            </h2>

            <SequentialText
              as="p"
              text="A community fridge in Gorakhpur by @rangrezzarestaurant & @supriya_rangrezza — building stronger community bonds & eliminating food wastage."
              cursorClassName="bg-[#0D9488]"
              className="mt-4 text-base md:text-lg leading-[1.78] text-[#224743]"
            />

            {/* Authentic Community Stats */}
            <div className="mt-7 grid grid-cols-3 gap-4 bg-white/85 rounded-2xl p-4 border border-[#C6ECE7] shadow-sm">
              <div>
                <p className="font-display text-3xl font-bold text-[#0D9488]">91</p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#355E59]">Posts</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-[#C95B2B]">581</p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#355E59]">Followers</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-[#1F5F4A]">02</p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#355E59]">Founders</p>
              </div>
            </div>

            {/* Mission & Highlights */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {PRESS_ITEMS.map((item) => (
                <div
                  key={item}
                  className="bg-white/90 rounded-2xl p-4 border border-[#C6ECE7] shadow-sm flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-full bg-[#E4F6F4] text-[#0D9488] flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#112A28]">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href="https://www.instagram.com/jantafridge/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#0D9488] hover:bg-[#0B7A70] text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.22em] font-semibold shadow-lg transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Follow @jantafridge</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
