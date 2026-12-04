import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDown, Calendar, MapPin, Phone } from 'lucide-react';
import DiningPodsShowcase from '../components/DiningPodsShowcase';
import SignatureDishesSection from '../components/SignatureDishesSection';
import ReservationSection from '../components/ReservationSection';
import MagneticButton from '../components/motion/MagneticButton';
import NeuronNetworkCanvas from '../components/motion/NeuronNetworkCanvas';
import SequentialText from '../components/motion/SequentialText';
import { BRAND_INFO } from '../data/restaurantData';

const POD_HERO_FRAMES = [
  {
    src: '/images/rangrezza-pods-2.jpg',
    label: 'Curved Bamboo Cocoons',
    meta: '2–6 Guests · Woven Cane Vaults',
    alt: 'Handcrafted curved bamboo dining pods at Rangrezza 3.0',
  },
  {
    src: '/images/rangrezza-pods-real.jpg',
    label: 'Private Couple Alcoves',
    meta: '2 Guests · Intimate Corner Booths',
    alt: 'Intimate wooden dining alcove for private lunches and dinners',
  },
  {
    src: '/images/bright-hero.jpg',
    label: 'Sunlit Travertine Hall',
    meta: '4–8 Guests · Sculpted Stone Arches',
    alt: 'Warm travertine arches and sculptural timber pods at Rangrezza 3.0',
  },
];

const MOVEMENT_REEL_IMAGES = [
  '/images/rangrezza-pods-2.jpg',
  '/images/rangrezza-pods-real.jpg',
  '/images/bright-hero.jpg',
  '/images/rangrezza-niches-real.jpg',
  '/images/rangrezza-art-dining.jpg',
  '/images/gal-interiors-6.jpg',
];

const MARQUEE_TAGS = [
  'Sculptural Bamboo Dining Pods',
  'Intimate Acoustic Privacy',
  'Sunlit Travertine Arches',
  '2–8 Guests Per Pod',
  'Arbit 30 · Medical College Road',
  'Open Daily 11:30 AM – 11:30 PM',
];

export default function Rangrezza3Page() {
  const navigate = useNavigate();
  const [activeFrameIdx, setActiveFrameIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedDiningSpace, setSelectedDiningSpace] = useState('');

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxX = useSpring(mouseX, { stiffness: 55, damping: 20 });
  const parallaxY = useSpring(mouseY, { stiffness: 55, damping: 20 });

  const activeFrame = POD_HERO_FRAMES[activeFrameIdx];

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveFrameIdx((prev) => (prev + 1) % POD_HERO_FRAMES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    mouseX.set((e.clientX / innerWidth - 0.5) * -20);
    mouseY.set((e.clientY / innerHeight - 0.5) * -14);
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToShowcase = () => {
    const el = document.getElementById('pods-showcase');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#FFFDF9] text-[#1E1510] overflow-x-clip">
      {/* 1. Full-Bleed Architectural Dining Pods Opening (Neurons Layout + Layered Movement Designs) */}
      <section
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={handleMouseLeave}
        className="relative min-h-screen overflow-hidden bg-[#24160F] text-white pt-32 pb-0 flex flex-col justify-between"
      >
        {/* Layer 1: Mouse-Reactive Ken-Burns Full-Bleed Pod Scene */}
        <motion.div
          style={{ x: parallaxX, y: parallaxY }}
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -inset-4"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={activeFrame.src}
              src={activeFrame.src}
              alt={activeFrame.alt}
              initial={{ scale: 1.08, opacity: 0.45 }}
              animate={{ scale: 1, opacity: 0.85 }}
              exit={{ opacity: 0.35 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover img-vibrant"
            />
          </AnimatePresence>
        </motion.div>

        {/* Layer 2: Warm Roasted Espresso Scrim (preserves bamboo wood radiance + readable crisp white text) */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#24160F]/72 via-[#2F1C12]/38 to-[#1C110B]/90" />

        {/* Layer 3: Counter-Gliding Architectural Bamboo Pod Filmstrips (Translucent Depth Movement) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col gap-5 opacity-[0.13] select-none overflow-hidden"
        >
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            className="flex gap-5 w-max"
          >
            {[...MOVEMENT_REEL_IMAGES, ...MOVEMENT_REEL_IMAGES].map((src, i) => (
              <div
                key={`reel-top-${i}`}
                className="w-56 sm:w-64 h-36 rounded-t-full rounded-b-xl overflow-hidden border border-[#E5A93B]/35 shrink-0"
              >
                <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </motion.div>

          <motion.div
            animate={{ x: ['-50%', '0%'] }}
            transition={{ duration: 44, repeat: Infinity, ease: 'linear' }}
            className="flex gap-5 w-max"
          >
            {[...MOVEMENT_REEL_IMAGES, ...MOVEMENT_REEL_IMAGES].map((src, i) => (
              <div
                key={`reel-bot-${i}`}
                className="w-52 sm:w-60 h-32 rounded-t-full rounded-b-xl overflow-hidden border border-[#E5A93B]/25 shrink-0"
              >
                <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Layer 4: Living Golden Synapse / Ember Network */}
        <div className="pointer-events-none absolute inset-0 z-[1] opacity-85">
          <NeuronNetworkCanvas
            density={0.000095}
            maxNodes={72}
            linkDistance={155}
            palette={['#E5A93B', '#F6C56A', '#D97736']}
            nodeOpacity={0.85}
            linkOpacity={0.26}
          />
        </div>

        {/* Layer 5: Floating Kinetic Bamboo Arch Contour Waves */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 1440 420"
          fill="none"
          animate={{ x: ['-3%', '3%', '-3%'], y: ['0%', '-1.8%', '0%'] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-10 inset-x-0 w-[108%] -left-[4%] h-72 sm:h-96 opacity-30 z-[1]"
        >
          <path
            d="M-40 360 C 260 120, 520 120, 760 360 C 1000 120, 1260 120, 1520 360"
            stroke="#E5A93B"
            strokeWidth="1.25"
            strokeDasharray="6 6"
          />
          <path
            d="M-80 390 C 210 175, 490 175, 740 390 C 990 175, 1250 175, 1520 390"
            stroke="#F6C56A"
            strokeWidth="0.9"
          />
        </motion.svg>

        {/* Layer 6: Sweeping Golden Light Beam Across Viewport */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-100%', '220%'] }}
          transition={{ duration: 5, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#E5A93B]/18 to-transparent -skew-x-12 z-[2]"
        />

        {/* Centered Neurons-Style Editorial Copy */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-14 text-center pt-6 my-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-[#E5A93B]/45 px-4 py-1.5 rounded-full shadow-lg"
          >
            <MapPin className="w-3.5 h-3.5 text-[#E5A93B]" />
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#E5A93B] font-bold">
              Rangrezza 3.0 · Arbit 30, Medical College Road
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-6 font-display text-5xl sm:text-7xl md:text-8xl font-semibold leading-[0.98] text-white"
          >
            Dining <span className="italic font-normal text-[#E5A93B]">Pods</span>
          </motion.h1>

          <SequentialText
            as="p"
            immediate
            delay={0.28}
            text="Cozy curved wooden seats made for quiet couple dinners, happy family meals, and comfortable group gatherings in Gorakhpur."
            className="mt-5 text-base md:text-lg leading-relaxed text-[#EEDCC8]/95 max-w-2xl mx-auto"
          />

          {/* Booking + Scroll CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.45 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton
              onClick={() => navigate('/contact#reservation')}
              className="inline-flex items-center gap-2.5 bg-[#E5A93B] hover:bg-[#D4972A] text-[#1E1510] px-8 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-bold shadow-xl transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Reserve a Dining Pod</span>
            </MagneticButton>

            <button
              type="button"
              onClick={scrollToShowcase}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/25 px-7 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-bold transition-colors cursor-pointer"
            >
              <span>Explore Pod Spaces</span>
              <ArrowDown className="w-4 h-4 text-[#E5A93B]" />
            </button>
          </motion.div>

          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-[0.2em] text-[#EEDCC8]/85">
            <span>
              <strong className="text-[#E5A93B] font-bold">2–8</strong> Guests per Pod
            </span>
            <span>·</span>
            <span>
              <strong className="text-[#E5A93B] font-bold">{BRAND_INFO.hours.dining}</strong>
            </span>
            <span>·</span>
            <a
              href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 text-[#E5A93B] hover:underline"
            >
              <Phone className="w-3.5 h-3.5" />
              {BRAND_INFO.phone}
            </a>
          </div>
        </div>

        {/* Bottom 3-Frame Interactive Pod Strip (Neurons Layout + Animated Active Progress Bar) */}
        <div className="relative z-10 max-w-[1200px] w-full mx-auto px-6 md:px-14 mt-10 mb-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {POD_HERO_FRAMES.map((item, idx) => {
            const isActive = activeFrameIdx === idx;
            return (
              <motion.button
                key={item.label}
                type="button"
                onClick={() => setActiveFrameIdx(idx)}
                initial={{ opacity: 0, y: 24 }}
                animate={{
                  opacity: 1,
                  y: isActive ? -4 : 0,
                }}
                whileHover={{ y: -8, scale: 1.03 }}
                transition={{ duration: 0.6, delay: 0.4 + idx * 0.08 }}
                className={`relative aspect-[16/9] rounded-2xl overflow-hidden border shadow-2xl group text-left cursor-pointer ${
                  isActive ? 'border-[#E5A93B] ring-1 ring-[#E5A93B]/60' : 'border-[#E5A93B]/35'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.label}
                  className={`w-full h-full object-cover img-vibrant transition-transform duration-700 group-hover:scale-105 ${
                    idx % 2 === 0 ? 'rotate-180-lr' : ''
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="block text-[9px] uppercase tracking-[0.2em] text-[#EEDCC8]/80 font-medium mb-0.5">
                    {item.meta}
                  </span>
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-[#E5A93B] font-bold">
                    {item.label}
                  </span>
                </div>

                {/* Live Animated Progress Track on Active Pod Frame */}
                {isActive && (
                  <motion.span
                    key={`progress-${activeFrameIdx}-${isPaused ? 'paused' : 'live'}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isPaused ? 0.35 : 1 }}
                    transition={{ duration: isPaused ? 0.3 : 5.2, ease: 'linear' }}
                    style={{ transformOrigin: 'left' }}
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-[#E5A93B]"
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Continuous Horizontal Typographic Movement Marquee at Base Edge */}
        <div className="relative z-10 w-full border-t border-[#E5A93B]/25 bg-[#190F09]/80 backdrop-blur-sm py-3 overflow-hidden">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            className="flex items-center gap-8 w-max text-[11px] uppercase tracking-[0.26em] text-[#EEDCC8]/85 font-semibold"
          >
            {[...MARQUEE_TAGS, ...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, idx) => (
              <React.Fragment key={`${tag}-${idx}`}>
                <span>{tag}</span>
                <span className="text-[#E5A93B]">◆</span>
              </React.Fragment>
            ))}
          </motion.div>
        </div>
      </section>

      <div id="pods-showcase">
        <DiningPodsShowcase onSelectSpace={setSelectedDiningSpace} />
      </div>
      <SignatureDishesSection />
      <ReservationSection tightTop preselectedSpace={selectedDiningSpace} />
    </div>
  );
}
