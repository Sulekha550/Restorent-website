import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, MapPin, Phone, CalendarDays } from 'lucide-react';
import { BRAND_INFO } from '../data/restaurantData';
import RestaurantVibeBackground from './RestaurantVibeBackground';
import AnimatedImage from './motion/AnimatedImage';
import MagneticButton from './motion/MagneticButton';

const DINING_SPACES = [
  '02 Guests · Pod',
  '04 Guests · Table',
  'Ruhani Rooftop',
  'Neurons Restrobar',
  'Private Banquet',
];

export default function ReservationSection() {
  const [space, setSpace] = useState(DINING_SPACES[0]);
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    date: '',
    time: '20:00',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.mobile.trim() || !form.date) return;
    setSubmitted(true);
  };

  return (
    <section
      id="reservation"
      className="relative overflow-hidden bg-[#FAF5EB] text-[#231812] py-20 md:py-32"
    >
      {/* Animated Concentric Arcs + Rotating Hospitality Compass + Restaurant Vibes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-br from-[#FFFDF9] via-[#FAF2E4] to-[#F5E4CA]"
      />
      <div className="absolute inset-0 bg-concentric-arcs animate-bg-drift pointer-events-none" />
      <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-[#FFE2B8]/65 blur-3xl animate-float-orb pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-[#DCEEE3]/70 blur-3xl animate-float-orb-reverse pointer-events-none" />
      <svg
        aria-hidden="true"
        className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] text-[#C95B2B]/15 animate-spin-gentle pointer-events-none"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
      >
        <circle cx="100" cy="100" r="92" strokeDasharray="6 6" />
        <circle cx="100" cy="100" r="68" strokeDasharray="3 7" />
        <path d="M100 8L106 94L192 100L106 106L100 192L94 106L8 100L94 94Z" />
      </svg>
      <RestaurantVibeBackground variant="warm" />
      <div className="relative z-10 max-w-[1380px] mx-auto px-6 md:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Sunlit Dining Visual + Concierge Badges */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-3 rounded-3xl shadow-xl border border-[#EADBC8]">
              <div className="relative overflow-hidden rounded-2xl">
                <AnimatedImage
                  src="/images/rangrezza-dining-real.jpg"
                  alt="Rangrezza 3.0 Dining Room at 2nd Floor Arbit 30"
                  aspectClass="aspect-[4/3]"
                  reveal="zoom-out"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 font-semibold text-[#1F5F4A]">
                      <Clock className="w-3.5 h-3.5" />
                      {BRAND_INFO.hours.dining}
                    </span>
                    <a
                      href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                      className="flex items-center gap-1.5 font-semibold text-[#C95B2B]"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {BRAND_INFO.phone}
                    </a>
                  </div>
                  <a
                    href={BRAND_INFO.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 text-[11px] text-[#5C4636] hover:text-[#C95B2B] flex items-start gap-1.5 transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#C95B2B] shrink-0 mt-0.5" />
                    <span>{BRAND_INFO.locations[0].address} · Open in Maps →</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Animated Luxury Booking Card */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 bg-white rounded-3xl border border-[#EADBC8] p-7 sm:p-10 md:p-12 shadow-xl"
          >
            <span className="text-[11px] uppercase tracking-[0.32em] text-[#C95B2B] font-semibold">
              Table Reservations
            </span>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#231812]">
              Book Your <span className="font-semibold text-[#1F5F4A]">Table</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5C4636] leading-relaxed max-w-lg">
              Reserve an intimate timber pod, open-air terrace table, or grand banquet
              celebration — our concierge prepares every detail.
            </p>

            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#1F5F4A] mx-auto" />
                <h3 className="font-display text-3xl font-semibold">
                  Reservation Requested
                </h3>
                <p className="text-sm text-[#5C4636] max-w-md mx-auto">
                  Thank you, <strong className="text-[#231812]">{form.name}</strong>. We look
                  forward to welcoming you to <strong>{space}</strong> on{' '}
                  <strong>{form.date}</strong> at <strong>{form.time}</strong>.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-6 py-2.5 rounded-full border border-[#C95B2B] text-xs uppercase tracking-[0.2em] font-semibold text-[#C95B2B] hover:bg-[#C95B2B] hover:text-white transition-colors cursor-pointer"
                >
                  Book Another Table
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-6">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.22em] text-[#5C4636] font-semibold mb-3">
                    Choose Dining Space
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {DINING_SPACES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setSpace(item)}
                        className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border ${space === item
                          ? 'bg-[#1F5F4A] text-white border-[#1F5F4A] shadow-sm'
                          : 'bg-[#FAF7F2] text-[#3B2C22] border-[#E5D6C4] hover:border-[#1F5F4A]'
                          }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-[#6B5444] mb-1.5 font-medium">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full bg-[#FAF7F2] border border-[#E5D6C4] rounded-xl px-4 py-3 text-sm text-[#231812] focus:outline-none focus:border-[#C95B2B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-[#6B5444] mb-1.5 font-medium">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full bg-[#FAF7F2] border border-[#E5D6C4] rounded-xl px-4 py-3 text-sm text-[#231812] focus:outline-none focus:border-[#C95B2B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-[#6B5444] mb-1.5 font-medium">
                      Email
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="guest@domain.com"
                      className="w-full bg-[#FAF7F2] border border-[#E5D6C4] rounded-xl px-4 py-3 text-sm text-[#231812] focus:outline-none focus:border-[#C95B2B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-[#6B5444] mb-1.5 font-medium">
                      Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full bg-[#FAF7F2] border border-[#E5D6C4] rounded-xl px-4 py-3 text-sm text-[#231812] focus:outline-none focus:border-[#C95B2B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-[#6B5444] mb-1.5 font-medium">
                      Time *
                    </label>
                    <input
                      type="time"
                      required
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      className="w-full bg-[#FAF7F2] border border-[#E5D6C4] rounded-xl px-4 py-3 text-sm text-[#231812] focus:outline-none focus:border-[#C95B2B]"
                    />
                  </div>
                </div>

                <MagneticButton
                  type="submit"
                  className="w-full py-4 bg-[#C95B2B] hover:bg-[#B0491E] text-white rounded-full text-xs uppercase tracking-[0.25em] font-semibold flex items-center justify-center gap-2.5 shadow-lg shadow-[#C95B2B]/20 transition-colors cursor-pointer"
                >
                  <CalendarDays className="w-4 h-4" />
                  <span>Confirm Reservation</span>
                </MagneticButton>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
