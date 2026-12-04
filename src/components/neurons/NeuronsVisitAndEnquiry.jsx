import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import MagneticButton from '../motion/MagneticButton';
import SequentialText from '../motion/SequentialText';
import RestaurantVibeBackground from '../RestaurantVibeBackground';
import { BRAND_INFO, NEURONS_INFO } from '../../data/restaurantData';

const GUEST_OPTIONS = ['2 Guests', '4 Guests', '6–8 Guests', '10+ Group Celebration'];
const PURPOSE_OPTIONS = [
  'Casual Dining & Drinks',
  'Birthday Celebration',
  'Friends Get-Together',
  'Family Dinner',
  'Group Gathering',
];

export function LocationAndVisitSection() {
  return (
    <section className="py-16 md:py-24 bg-[#FAF6EE] text-[#1E1510]">
      <RestaurantVibeBackground variant="concierge" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Clear Directions, Address & Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-5 bg-[#FFFDF9] p-7 sm:p-9 rounded-[28px] border border-[#DFD1BE] shadow-lg flex flex-col justify-between"
        >
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#8E1C35] font-bold">
              09 · Visit Us Easily
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#1E1510]">
              Where Is <span className="italic font-normal text-[#B84A24]">Neurons?</span>
            </h2>
            <SequentialText
              as="p"
              text="Located centrally at Park Road in Gorakhpur, Neurons is easy to reach for evening dinners, birthday gatherings, and meetups with friends."
              cursorClassName="bg-[#8E1C35]"
              className="mt-3 text-sm text-[#5C493C] leading-relaxed"
            />

            <div className="mt-6 space-y-4 text-sm">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF6EE] border border-[#EDE0CE]">
                <MapPin className="w-5 h-5 text-[#8E1C35] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#B84A24] font-bold">
                    Venue Address
                  </span>
                  <p className="font-semibold text-[#1E1510] mt-0.5">
                    Neurons RestroBar by Rangrezza — {NEURONS_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF6EE] border border-[#EDE0CE]">
                <Phone className="w-5 h-5 text-[#8E1C35] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#B84A24] font-bold">
                    Reservation &amp; Enquiry Helpline
                  </span>
                  <a
                    href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                    className="font-semibold text-[#1E1510] hover:text-[#8E1C35] transition-colors block mt-0.5"
                  >
                    {BRAND_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF6EE] border border-[#EDE0CE]">
                <Clock className="w-5 h-5 text-[#8E1C35] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#B84A24] font-bold">
                    Timings &amp; Table Availability
                  </span>
                  <p className="text-xs sm:text-sm text-[#4E3D31] mt-0.5 leading-relaxed">
                    Call our concierge desk or submit the enquiry form below to confirm current
                    daily seating hours and reserve your table.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#EDE0CE] flex flex-wrap items-center gap-3">
            <a
              href="https://maps.google.com/?q=Arbit+2+Park+Road+Gorakhpur"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#2A0C14] hover:bg-[#8E1C35] text-white px-5 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
            >
              <span>Open Park Road Map</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#E5A93B]" />
            </a>

            <a
              href={NEURONS_INFO.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#FAF6EE] hover:bg-[#EFE6D8] text-[#1E1510] border border-[#DFD1BE] px-5 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#8E1C35]" />
              <span>{NEURONS_INFO.handle}</span>
            </a>
          </div>
        </motion.div>

        {/* Right: Park Road Embedded Map + Visual Landmark Plaque */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-7 bg-[#FFFDF9] p-3 rounded-[28px] border border-[#DFD1BE] shadow-lg flex flex-col"
        >
          <div className="relative flex-1 min-h-[340px] rounded-[20px] overflow-hidden border border-[#EDE0CE] bg-[#F4ECE0]">
            <iframe
              title="Neurons RestroBar Park Road Gorakhpur Map"
              src="https://www.google.com/maps?q=Park+Road,+Gorakhpur,+Uttar+Pradesh&output=embed"
              className="w-full h-full min-h-[340px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C493C]">
            <span className="font-semibold text-[#1E1510]">
              Landmark: Arbit 2 · Park Road Corridor, Civil Lines Area, Gorakhpur
            </span>
            <span>Flagship Rangrezza 3.0 is separately at Arbit 30, Medical College Rd.</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function NeuronsEnquirySection({ preselectedPurpose = PURPOSE_OPTIONS[0] }) {
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
    visitDate: '',
    guests: GUEST_OPTIONS[1],
    purpose: preselectedPurpose,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedPurpose) {
      setForm((prev) => ({ ...prev, purpose: preselectedPurpose }));
      setSubmitted(false);
    }
  }, [preselectedPurpose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.mobile.trim() || !form.visitDate) return;
    setSubmitted(true);
  };

  return (
    <section id="neurons-enquiry" className="py-16 md:py-24 bg-[#16070B] text-white">
      <RestaurantVibeBackground variant="burgundy" dark />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[32px] overflow-hidden border border-[#E5A93B]/30 bg-[#FFFDF9] text-[#1E1510] shadow-2xl">
          {/* Left Burgundy Hospitality Summary */}
          <div className="lg:col-span-5 bg-[#240B11] text-[#FAF5EB] flex flex-col justify-between">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src="/images/rangrezza-lounge-1.jpg"
                alt="Neurons RestroBar table enquiry"
                className="w-full h-full object-cover img-vibrant"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240B11] via-transparent to-transparent" />
            </div>

            <div className="p-7 sm:p-9 space-y-5 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-[0.26em] text-[#E5A93B] font-bold">
                  10 · Book Your Experience
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
                  Plan Your Table Or Party At{' '}
                  <span className="italic font-normal text-[#E5A93B]">Neurons</span>
                </h2>
                <p className="mt-3 text-sm text-[#EEDCC8]/85 leading-relaxed">
                  Share your visit date, group size, or birthday enquiry below and our team will
                  coordinate seating for you at Arbit 2, Park Road.
                </p>
              </div>

              <div className="pt-5 border-t border-white/15 space-y-2.5 text-xs sm:text-sm text-[#EEDCC8]">
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#E5A93B] shrink-0" />
                  <span>{NEURONS_INFO.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#E5A93B] shrink-0" />
                  <a href={`tel:+91${NEURONS_INFO.phone}`} className="hover:text-[#E5A93B]">
                    {BRAND_INFO.phone}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Right Complete 7-Field Interactive Enquiry Form */}
          <div className="lg:col-span-7 p-7 sm:p-10 md:p-12">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#1F5F4A]" />
                <h3 className="font-display text-3xl font-semibold text-[#1E1510]">
                  Enquiry Received
                </h3>
                <p className="text-sm text-[#5C493C] max-w-md leading-relaxed">
                  Thank you, <strong className="text-[#1E1510]">{form.fullName}</strong>. We have
                  noted your request for <strong>{form.guests}</strong> (
                  <strong>{form.purpose}</strong>) on <strong>{form.visitDate}</strong>. Our
                  Park Road desk will reach out on <strong>{form.mobile}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-6 py-2.5 rounded-full border border-[#8E1C35] text-xs uppercase tracking-[0.2em] font-semibold text-[#8E1C35] hover:bg-[#8E1C35] hover:text-white transition-colors cursor-pointer"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.26em] text-[#8E1C35] font-bold">
                    Reservation &amp; Group Enquiry
                  </span>
                  <h3 className="mt-1 font-display text-3xl font-semibold text-[#1E1510]">
                    Send Us Your Details
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="neurons-full-name"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#5C493C] mb-1.5 font-semibold"
                    >
                      Full Name *
                    </label>
                    <input
                      id="neurons-full-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Your full name"
                      className="w-full bg-[#FAF6EE] border border-[#DFD1BE] rounded-xl px-4 py-3 text-sm text-[#1E1510] focus:outline-none focus:border-[#8E1C35]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="neurons-mobile"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#5C493C] mb-1.5 font-semibold"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="neurons-mobile"
                      type="tel"
                      required
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full bg-[#FAF6EE] border border-[#DFD1BE] rounded-xl px-4 py-3 text-sm text-[#1E1510] focus:outline-none focus:border-[#8E1C35]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="neurons-email"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#5C493C] mb-1.5 font-semibold"
                    >
                      Email
                    </label>
                    <input
                      id="neurons-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@domain.com"
                      className="w-full bg-[#FAF6EE] border border-[#DFD1BE] rounded-xl px-4 py-3 text-sm text-[#1E1510] focus:outline-none focus:border-[#8E1C35]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="neurons-date"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#5C493C] mb-1.5 font-semibold"
                    >
                      Visit Date *
                    </label>
                    <input
                      id="neurons-date"
                      type="date"
                      required
                      value={form.visitDate}
                      onChange={(e) => setForm({ ...form, visitDate: e.target.value })}
                      className="w-full bg-[#FAF6EE] border border-[#DFD1BE] rounded-xl px-4 py-3 text-sm text-[#1E1510] focus:outline-none focus:border-[#8E1C35]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="neurons-guests"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#5C493C] mb-1.5 font-semibold"
                    >
                      Number of Guests
                    </label>
                    <select
                      id="neurons-guests"
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      className="w-full bg-[#FAF6EE] border border-[#DFD1BE] rounded-xl px-3.5 py-3 text-sm text-[#1E1510] focus:outline-none focus:border-[#8E1C35]"
                    >
                      {GUEST_OPTIONS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="neurons-purpose"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#5C493C] mb-1.5 font-semibold"
                  >
                    Purpose of Visit
                  </label>
                  <select
                    id="neurons-purpose"
                    value={form.purpose}
                    onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                    className="w-full bg-[#FAF6EE] border border-[#DFD1BE] rounded-xl px-4 py-3 text-sm text-[#1E1510] focus:outline-none focus:border-[#8E1C35]"
                  >
                    {PURPOSE_OPTIONS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="neurons-message"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#5C493C] mb-1.5 font-semibold"
                  >
                    Message
                  </label>
                  <textarea
                    id="neurons-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share seating preference, birthday notes, or arrival time..."
                    className="w-full bg-[#FAF6EE] border border-[#DFD1BE] rounded-xl px-4 py-3 text-sm text-[#1E1510] focus:outline-none focus:border-[#8E1C35]"
                  />
                </div>

                <MagneticButton
                  type="submit"
                  className="w-full py-4 bg-[#8E1C35] hover:bg-[#6E1428] text-white rounded-full text-xs uppercase tracking-[0.24em] font-bold flex items-center justify-center gap-2.5 shadow-xl transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#E5A93B]" />
                  <span>Submit Enquiry</span>
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
