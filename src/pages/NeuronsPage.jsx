import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Instagram, MapPin, Phone, Sparkles, Wine } from 'lucide-react';
import ChefSpecialSection from '../components/ChefSpecialSection';
import RestaurantVibeBackground from '../components/RestaurantVibeBackground';
import UniqueBackgroundArt from '../components/motion/UniqueBackgroundArt';
import AnimatedImage from '../components/motion/AnimatedImage';
import MagneticButton from '../components/motion/MagneticButton';
import { NEURONS_INFO } from '../data/restaurantData';

const NEURONS_SIGNATURES = [
  {
    name: 'Smoked Saffron Elixir',
    tag: 'Signature Craft',
    price: '₹285',
    desc: 'Kashmiri saffron, dehydrated blood orange & aromatic rosemary smoke.',
    image: '/images/experience-cocktail.jpg',
    gradient: 'from-[#C95B2B] to-[#F59E0B]',
  },
  {
    name: 'Crispy Honey Chilly',
    tag: 'Bar Favorite',
    price: '₹290',
    desc: 'Lotus-crisp batons glazed in wildflower honey, sesame & scallions.',
    image: '/images/rangrezza-crispy-real.jpg',
    gradient: 'from-[#1F5F4A] to-[#10B981]',
  },
  {
    name: 'Tandoori Paneer Pizza',
    tag: 'Wood-Fired',
    price: '₹395',
    desc: 'Smoky marinated paneer tikka, charred peppers & melted mozzarella.',
    image: '/images/rangrezza-pizza-real.jpg',
    gradient: 'from-[#9333EA] to-[#EC4899]',
  },
  {
    name: 'Sharing Party Platter',
    tag: 'Group Feast',
    price: '₹790',
    desc: 'Grand restrobar assortment of kebabs, rolls, dips & crisp bites.',
    image: '/images/rangrezza-platter-real.jpg',
    gradient: 'from-[#2563EB] to-[#38BDF8]',
  },
];

export default function NeuronsPage() {
  const navigate = useNavigate();
  const trackRef = useRef(null);

  const scrollTrack = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <>
      {/* 1. Custom Neurons RestroBar Split-Editorial Opening Stage */}
      <section className="relative min-h-[88vh] overflow-hidden bg-gradient-to-br from-[#FFE8DE] via-[#FFDAD0] to-[#FFF1E4] text-[#231812] pt-32 pb-20 flex items-center">
        <div className="absolute inset-0 bg-terrazzo-light animate-bg-drift pointer-events-none" />
        <UniqueBackgroundArt mode="arches" />
        <RestaurantVibeBackground variant="warm" />

        <div className="relative z-10 max-w-[1380px] mx-auto px-6 md:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Typography & Official Stats */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2.5 bg-white/95 border border-[#F3CFC3] px-4 py-1.5 rounded-full shadow-sm">
              <Wine className="w-3.5 h-3.5 text-[#C95B2B]" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#C95B2B] font-bold">
                {NEURONS_INFO.handle} · Arbit 2, Park Road
              </span>
            </div>

            <h1 className="mt-5 font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-[0.98] text-[#231812]">
              Neurons <br />
              <span className="font-semibold text-[#C95B2B]">RestroBar</span>
            </h1>

            <p className="mt-5 text-base md:text-lg leading-[1.78] text-[#4A3228] max-w-lg font-medium">
              {NEURONS_INFO.tagline} {NEURONS_INFO.subTagline}
            </p>

            {/* Vibrant Stats Pills */}
            <div className="mt-7 grid grid-cols-3 gap-3.5 max-w-md">
              <div className="bg-white/95 rounded-2xl p-4 border border-[#F3CFC3] shadow-sm">
                <p className="font-display text-3xl font-bold text-[#C95B2B]">{NEURONS_INFO.posts}</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B5444] font-semibold">Posts</p>
              </div>
              <div className="bg-white/95 rounded-2xl p-4 border border-[#F3CFC3] shadow-sm">
                <p className="font-display text-3xl font-bold text-[#1F5F4A]">{NEURONS_INFO.followers}</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B5444] font-semibold">Followers</p>
              </div>
              <div className="bg-white/95 rounded-2xl p-4 border border-[#F3CFC3] shadow-sm">
                <p className="font-display text-3xl font-bold text-[#D9822B]">{NEURONS_INFO.following}</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B5444] font-semibold">Following</p>
              </div>
            </div>

            {/* Address & Booking */}
            <div className="mt-6 space-y-2 text-sm text-[#3D2E24]">
              <p className="flex items-center gap-2 font-semibold">
                <MapPin className="w-4 h-4 text-[#C95B2B] shrink-0" />
                <span>{NEURONS_INFO.address}</span>
              </p>
              <a
                href={`tel:+91${NEURONS_INFO.phone}`}
                className="inline-flex items-center gap-2 font-bold text-[#1F5F4A] hover:text-[#C95B2B] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C95B2B] shrink-0" />
                <span>Call {NEURONS_INFO.phone} for bookings</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2.5 bg-[#C95B2B] hover:bg-[#B0491E] text-white px-8 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-bold shadow-xl transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Book RestroBar Table</span>
              </MagneticButton>

              <a
                href={NEURONS_INFO.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#FFF5EE] text-[#231812] border border-[#E5C9BC] px-7 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-bold shadow-sm transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#C95B2B]" />
                <span>Follow {NEURONS_INFO.handle}</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Overlapping Kinetic Dual-Photo Composition */}
          <div className="lg:col-span-6 relative pb-10 sm:pb-12">
            <div className="w-full sm:w-[88%] ml-auto bg-white p-3 rounded-[32px] shadow-2xl border border-white animate-image-lr">
              <AnimatedImage
                src="/images/experience-cocktail.jpg"
                alt="Neurons RestroBar Rangrezza artisanal elixirs"
                aspectClass="aspect-[4/3]"
                containerClass="rounded-[24px]"
                reveal="curtain"
                priority
              />
            </div>

            <div className="relative sm:absolute sm:bottom-0 sm:left-0 mt-4 sm:mt-0 w-full sm:w-[48%] bg-white p-2.5 rounded-3xl shadow-2xl border border-white animate-image-ud">
              <AnimatedImage
                src="/images/rangrezza-platter-real.jpg"
                alt="Flavoursome foods & drinks at Neurons"
                aspectClass="aspect-[4/3]"
                containerClass="rounded-2xl"
                reveal="circle"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Vibrant Saffron-Gold Mixology & Bar Bites Carousel */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F6AA28] via-[#F29C22] to-[#E8851E] text-[#231812] py-20 md:py-28">
        <div className="absolute inset-0 bg-spice-diamonds opacity-30 animate-bg-drift pointer-events-none" />
        <UniqueBackgroundArt mode="ribbons" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <span className="inline-block bg-white/95 text-[#9E1F14] px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.26em] font-bold shadow-sm">
              Bar &amp; Kitchen
            </span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold leading-[1.02] text-[#9E1F14]">
              Flavoursome <br />
              <span className="text-[#231812] font-semibold">Foods &amp; Drinks</span>
            </h2>
            <p className="mt-4 text-base text-[#3B2314] font-medium">
              Smoked botanical elixirs paired with wood-fired pizzas, platters, and crisp bar bites.
            </p>

            <div className="mt-7 hidden sm:flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollTrack(-1)}
                aria-label="Scroll left"
                className="w-11 h-11 rounded-full bg-white text-[#231812] hover:bg-[#231812] hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(1)}
                aria-label="Scroll right"
                className="w-11 h-11 rounded-full bg-white text-[#231812] hover:bg-[#231812] hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div
              ref={trackRef}
              className="flex flex-col sm:flex-row gap-5 sm:overflow-x-auto pb-6 pt-3 px-1 sm:snap-x sm:snap-mandatory scroll-smooth"
              style={{ scrollbarWidth: 'none' }}
            >
              {NEURONS_SIGNATURES.map((item, idx) => (
                <motion.div
                  key={item.name}
                  whileHover={{ y: -8 }}
                  className={`w-full sm:w-[300px] lg:w-[calc((100%-2.5rem)/3)] sm:shrink-0 sm:snap-start bg-white rounded-[28px] overflow-hidden shadow-2xl border-2 border-white ${
                    idx % 2 === 0 ? 'animate-image-ud' : 'animate-image-ud-slow'
                  }`}
                  style={{ animationDelay: `${idx * 0.5}s` }}
                >
                  <div className={`p-3 bg-gradient-to-br ${item.gradient}`}>
                    <div className="flex items-center justify-between mb-2 px-1 text-white">
                      <span className="bg-white/25 px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold">
                        {item.tag}
                      </span>
                      <span className="font-display text-xl font-bold">{item.price}</span>
                    </div>
                    <div className="sm:aspect-[4/3] overflow-hidden rounded-2xl bg-white">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="block w-full h-auto sm:h-full sm:object-cover img-vibrant"
                      />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-2xl font-bold text-[#231812]">{item.name}</h3>
                    <p className="mt-1.5 text-xs text-[#5C4636] leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ChefSpecialSection onOpenReservation={() => navigate('/contact')} />
    </>
  );
}
