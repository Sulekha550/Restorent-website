import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, HeartHandshake, Sparkles, X } from 'lucide-react';

const JANTA_REAL_MOMENTS = [
  {
    id: 'i1',
    code: '01',
    category: 'Meal & Ration Seva',
    title: 'Fresh Kitchen Parcels Hand-Delivered',
    caption:
      'Rangrezza chefs step straight outside the kitchen to hand fresh, foil-packed hot meals directly to neighbors.',
    image: '/images/I1.jpeg',
    objectPos: 'object-top',
  },
  {
    id: 'i2',
    code: '02',
    category: 'Meal & Ration Seva',
    title: 'Serving Elders With Warmth & Respect',
    caption:
      'Every meal at the Janta Fridge station is handed over personally with both hands, dignity, and care.',
    image: '/images/i2.jpeg',
    objectPos: 'object-top',
  },
  {
    id: 'i3',
    code: '03',
    category: 'Meal & Ration Seva',
    title: 'At The Illuminated Janta Fridge Unit',
    caption:
      'Supriya Dwivedi greeting visitors at the open Janta Fridge cabinet stocked with fresh, sealed food packets.',
    image: '/images/i3.jpeg',
    objectPos: 'object-top',
  },
  {
    id: 'i4',
    code: '04',
    category: 'Meal & Ration Seva',
    title: 'Community Ration & Food Packet Drive',
    caption:
      'Volunteers organizing and distributing dry ration bags and snack packets to working families across Gorakhpur.',
    image: '/images/i4.jpeg',
    objectPos: 'object-top',
  },
  {
    id: 'i5',
    code: '05',
    category: 'Children & Community',
    title: 'Hosting Children Inside Rangrezza',
    caption:
      'Inviting neighborhood children to sit together at our dining hall tables for warm, unhurried freshly cooked meals.',
    image: '/images/i5.jpeg',
    objectPos: 'object-center',
  },
  {
    id: 'i6',
    code: '06',
    category: 'Children & Community',
    title: 'Personal Care & Affection',
    caption:
      'Founder Supriya Dwivedi personally feeding young children during a community nutrition outreach.',
    image: '/images/i6.jpeg',
    objectPos: 'object-top',
  },
  {
    id: 'i7',
    code: '07',
    category: 'Children & Community',
    title: 'Smiles Outside Our Doors',
    caption:
      'Neighborhood kids and volunteers gathered together in joy after a daytime food and water distribution.',
    image: '/images/i7.jpeg',
    objectPos: 'object-top',
  },
  {
    id: 'i8',
    code: '08',
    category: 'City Honors',
    title: 'Indian Red Cross Society Recognition',
    caption:
      'Honored in Gorakhpur at the Mahila Sashaktikaran & Pratibha Samman Samaroh for sustained community service.',
    image: '/images/i8.jpeg',
    objectPos: 'object-top',
  },
  {
    id: 'i9',
    code: '09',
    category: 'City Honors',
    title: 'Gorakhpur Traffic Police Samman Samaroh',
    caption:
      'Rangrezza Restaurant, Banquet Hall & Janta Fridge honoring Gorakhpur Traffic Police personnel for serving the city.',
    image: '/images/i9.jpeg',
    objectPos: 'object-center',
  },
];

const FILTERS = ['All 9 Moments', 'Meal & Ration Seva', 'Children & Community', 'City Honors'];

export default function JantaRealImpactGallery() {
  const [activeFilter, setActiveFilter] = useState('All 9 Moments');
  const [lightboxItem, setLightboxItem] = useState(null);

  const visibleMoments = useMemo(() => {
    if (activeFilter === 'All 9 Moments') return JANTA_REAL_MOMENTS;
    return JANTA_REAL_MOMENTS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <section className="relative overflow-hidden bg-[#FAF6EE] text-[#1E1510] py-16 md:py-24 border-t border-[#E5D6C3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-14 space-y-10">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#1F5F4A] font-bold">
              <HeartHandshake className="w-3.5 h-3.5 text-[#B84A24]" />
              <span>Real Ground Work · Janta Fridge In Gorakhpur</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#1E1510] leading-[1.06]">
              How We Serve Our{' '}
              <span className="italic font-normal text-[#B84A24]">Community Every Day</span>
            </h2>
            <p className="text-sm sm:text-base text-[#4E3D31] leading-relaxed">
              Real photographs showing how Janta Fridge works on the ground — from chefs handing out fresh hot meals and hosting children inside Rangrezza to community ration drives and civic honors.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1F5F4A] border-[#1F5F4A] text-white shadow-md'
                      : 'bg-white border-[#DFD1BE] text-[#4E3D31] hover:border-[#1F5F4A]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Crisp HD Photographic Grid (380px-410px tiles for tack-sharp clarity) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleMoments.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              whileHover={{ y: -5 }}
              className="group text-left rounded-[26px] overflow-hidden bg-white border border-[#E5D6C3] shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col"
            >
              <div className="relative h-48 w-full overflow-hidden bg-[#EFE7DA]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="sync"
                  className={`w-full h-full object-cover ${item.objectPos} transition-transform duration-500 group-hover:scale-105`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70" />

                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 text-[10px] uppercase tracking-[0.2em] font-bold text-[#1F5F4A] shadow">
                  {item.code} · {item.category}
                </span>

                <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#1E1510] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow">
                  <Camera className="w-4 h-4 text-[#B84A24]" />
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#1E1510] group-hover:text-[#B84A24] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#4E3D31] leading-relaxed">
                    {item.caption}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#1F5F4A] font-bold pt-2">
                  <Sparkles className="w-3 h-3 text-[#E5A93B]" />
                  <span>Click to View Full Photo</span>
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Crisp Lightbox Preview */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-3xl overflow-hidden bg-white border border-[#E5D6C3] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close photo preview"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#1E1510]/85 hover:bg-[#B84A24] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="bg-[#16100C] flex items-center justify-center max-h-[70vh] overflow-hidden">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="w-full max-h-[70vh] object-contain"
                />
              </div>

              <div className="p-5 sm:p-6 bg-white">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#1F5F4A] font-bold">
                  {lightboxItem.code} · {lightboxItem.category}
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#1E1510] mt-0.5">
                  {lightboxItem.title}
                </h3>
                <p className="text-sm text-[#4E3D31] mt-1 leading-relaxed">
                  {lightboxItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
