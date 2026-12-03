import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Search, Sparkles } from 'lucide-react';

const POD_ITEMS = [
  {
    id: 'timber-pods',
    category: 'Sculptural Dining Pods',
    filterGroup: 'Dining Pods',
    eyebrow: 'MEDICAL COLLEGE ROAD · ARBIT 30',
    title: 'Curved Bamboo Timber Pods',
    badge: '2–8 Guests',
    description:
      'Private sculptural curved timber pods framed by backlit travertine niches — crafted for intimate family dinners and celebrations.',
    pairing: 'Copper Handi Dum Biryani & Botanical Mocktails',
    image: '/images/bright-hero.jpg',
  },
  {
    id: 'heritage-sanctuary',
    category: 'Sculptural Dining Pods',
    filterGroup: 'Dining Pods',
    eyebrow: 'ARCHITECTURAL DINING HALL',
    title: 'Sunlit Travertine Dining Room',
    badge: 'Family Dining',
    description:
      'Sunlit arches, plush velvet booth seating, and warm brass pendant lights designed for unhurried weekend feasts.',
    pairing: 'Velvet Murgh Makhani & Garlic Naan',
    image: '/images/rangrezza-dining-real.jpg',
  },
  {
    id: 'ruhani-terrace',
    category: 'Ruhani Rooftop',
    filterGroup: 'Rooftop & Lounge',
    eyebrow: 'OPEN-AIR TWILIGHT TERRACE',
    title: 'Ruhani Rooftop Dining',
    badge: '5 PM – 12 AM',
    description:
      'Candlelit linen tables beneath Gorakhpur’s evening sky, lush bougainvillea, and live charcoal grills.',
    pairing: 'Tandoori Paneer ke Sholay & Craft Elixirs',
    image: '/images/bright-rooftop.jpg',
  },
  {
    id: 'twilight-sky',
    category: 'Ruhani Rooftop',
    filterGroup: 'Rooftop & Lounge',
    eyebrow: 'EVENING LANTERN LOUNGE',
    title: 'Bougainvillea Canopy Tables',
    badge: 'Al Fresco',
    description:
      'Breezy open-air rooftop seating with warm pendant lanterns and acoustic weekend evenings.',
    pairing: 'Sizzling Platters & Smoked Saffron Mocktails',
    image: '/images/ambience-rooftop.jpg',
  },
  {
    id: 'grand-banquet',
    category: 'Grand Banquet',
    filterGroup: 'Celebrations',
    eyebrow: 'WEDDINGS & MILESTONES',
    title: 'Rangrezza Grand Banquet Hall',
    badge: '300+ Guests',
    description:
      'Chandeliered celebration halls with bespoke multi-cuisine catering for weddings, receptions, and corporate galas.',
    pairing: 'Royal Indian Thali & Live Chaat Counters',
    image: '/images/hero-interior.jpg',
  },
  {
    id: 'chef-tasting',
    category: 'Signature Platters',
    filterGroup: 'Chef Signatures',
    eyebrow: 'CHEF DEVENDRA PRATAP',
    title: 'Rangrezza Special Dum Biryani',
    badge: 'Signature',
    description:
      'Aged long-grain basmati layered with saffron-steeped succulent chicken and whole spices sealed in a copper handi.',
    pairing: 'Burani Raita & Crisp Masala Papad',
    image: '/images/dish-biryani.jpg',
  },
  {
    id: 'tandoor-platter',
    category: 'Signature Platters',
    filterGroup: 'Chef Signatures',
    eyebrow: 'LIVE CHARCOAL TANDOOR',
    title: 'Tandoori Paneer ke Sholay',
    badge: 'Pure Veg',
    description:
      'Artisanal cottage cheese stuffed with cheddar and fresh herbs, kissed by live charcoal and served with emerald mint chutney.',
    pairing: 'Dal Makhani & Butter Laccha Paratha',
    image: '/images/dish-tandoor.jpg',
  },
  {
    id: 'royal-feast',
    category: 'Signature Platters',
    filterGroup: 'Chef Signatures',
    eyebrow: 'WORLD KITCHEN SPREAD',
    title: 'Grand Rangrezza Celebration Feast',
    badge: 'Most Loved',
    description:
      'Curated multi-course spreads combining Awadhi curries, live tandoor starters, and warm saffron desserts.',
    pairing: 'Kesari Jalebi with Cardamom Rabri',
    image: '/images/bright-feast.jpg',
  },
];

const CATEGORIES = [
  'All Experiences',
  'Sculptural Dining Pods',
  'Ruhani Rooftop',
  'Grand Banquet',
  'Signature Platters',
];

const FILTER_CHIPS = [
  'All 8 Experiences',
  'Dining Pods',
  'Rooftop & Lounge',
  'Chef Signatures',
];

export default function DiningPodsShowcase() {
  const [selectedCat, setSelectedCat] = useState('All Experiences');
  const [chip, setChip] = useState('All 8 Experiences');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return POD_ITEMS.filter((item) => {
      const matchCat = selectedCat === 'All Experiences' || item.category === selectedCat;
      const matchChip = chip === 'All 8 Experiences' || item.filterGroup === chip;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchChip && matchQuery;
    });
  }, [selectedCat, chip, query]);

  return (
    <section className="bg-[#FAF5EB] text-[#231812] py-16 md:py-24 border-t border-[#E7D4B0]">
      <div className="max-w-[1380px] mx-auto px-6 md:px-12">
        {/* Top Search & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-[#E7D4B0]">
          <div className="relative w-full lg:w-96">
            <Search className="w-4 h-4 text-[#7A5E4B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dining pods, spaces, dishes..."
              aria-label="Search dining pods and experiences"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#E2D0B8] text-sm text-[#231812] placeholder:text-[#9A8472] focus:outline-none focus:border-[#C95B2B] shadow-xs"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTER_CHIPS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setChip(c)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                  chip === c
                    ? 'bg-[#C95B2B] border-[#C95B2B] text-white shadow-sm'
                    : 'bg-white border-[#E2D0B8] text-[#4A382C] hover:bg-[#FFF5E8]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Main Sidebar + 2-Column Showcase Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Sidebar */}
          <aside className="lg:col-span-3 bg-white rounded-3xl p-5 border border-[#E7D4B0] shadow-sm lg:sticky lg:top-28">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#F2E5D0]">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#C95B2B] font-bold">
                Explore Categories
              </span>
              <span className="text-[11px] text-[#7A5E4B] font-medium">
                {POD_ITEMS.length} Spaces
              </span>
            </div>

            <div className="space-y-1.5">
              {CATEGORIES.map((cat) => {
                const count =
                  cat === 'All Experiences'
                    ? POD_ITEMS.length
                    : POD_ITEMS.filter((i) => i.category === cat).length;
                const active = selectedCat === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCat(cat)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#FFF1E2] text-[#C95B2B] border border-[#E5B893]'
                        : 'text-[#3B2C22] hover:bg-[#FAF5EB]'
                    }`}
                  >
                    <span className="truncate">{cat}</span>
                    <span className="text-[11px] opacity-75">({count})</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-[#F2E5D0]">
              <p className="text-xs font-semibold text-[#1F5F4A] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#C95B2B]" />
                Private Pod Reservations
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#6B5444]">
                Sculptural dining pods for 2–8 guests at 2nd Floor, Arbit 30, Medical College Road.
              </p>
              <Link
                to="/contact"
                className="mt-4 w-full inline-flex items-center justify-center bg-[#C95B2B] hover:bg-[#B0491E] text-white py-2.5 rounded-full text-[11px] uppercase tracking-[0.2em] font-bold transition-colors shadow-sm"
              >
                Table Reservation
              </Link>
            </div>
          </aside>

          {/* Right 2-Column Rich HD Cards */}
          <div className="lg:col-span-9">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#C95B2B] font-bold">
                  RANGREZZA 3.0 ARCHITECTURE
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#231812]">
                  {selectedCat}
                </h2>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#E7D4B0] text-xs font-semibold text-[#5C4636]">
                {filtered.length} Experiences
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="group bg-white rounded-3xl overflow-hidden border border-[#E7D4B0] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#1B120E]">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className={`w-full h-full object-cover img-vibrant transition-transform duration-700 group-hover:scale-105 ${
                          idx % 2 === 0 ? 'rotate-180-lr' : 'rotate-180-ud'
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <span className="absolute top-3.5 right-3.5 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.16em] font-semibold border border-white/15">
                        {item.badge}
                      </span>
                      <div className="absolute bottom-3.5 left-4 right-4">
                        <span className="text-[10px] uppercase tracking-[0.22em] text-[#E5A93B] font-bold block">
                          {item.eyebrow}
                        </span>
                        <h3 className="font-display text-2xl text-white font-semibold leading-snug mt-0.5">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <div className="p-5">
                      <p className="text-sm text-[#4A382C] leading-relaxed">
                        {item.description}
                      </p>
                      <p className="mt-3 text-xs text-[#6B5444]">
                        Pairing:{' '}
                        <span className="font-semibold text-[#C95B2B]">{item.pairing}</span>
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-[#F4E8D4] flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#7A5E4B] font-semibold">
                      Dine In &amp; Celebration
                    </span>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1 bg-[#FFF1E2] hover:bg-[#C95B2B] text-[#C95B2B] hover:text-white px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.16em] font-bold transition-colors"
                    >
                      <span>Reserve Pod</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
