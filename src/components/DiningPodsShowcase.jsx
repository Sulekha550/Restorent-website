import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import SequentialText from './motion/SequentialText';
import DiningExperienceModal from './dining/DiningExperienceModal';
import { DINING_POD_EXPERIENCES, POD_FILTER_GROUPS } from './dining/diningPodsData';
import { AsymmetricDiningTile, FeaturedDiningSpread } from './dining/DiningExperienceBlocks';
import RestaurantVibeBackground from './RestaurantVibeBackground';

export default function DiningPodsShowcase({ onSelectSpace }) {
  const [filterGroup, setFilterGroup] = useState('All 7 Seating Spaces');
  const [exploredItem, setExploredItem] = useState(null);

  const visibleItems = useMemo(() => {
    if (filterGroup === 'All 7 Seating Spaces') return DINING_POD_EXPERIENCES;
    return DINING_POD_EXPERIENCES.filter((item) => item.filterGroup === filterGroup);
  }, [filterGroup]);

  const featuredItem = useMemo(() => {
    if (filterGroup === 'All 7 Seating Spaces') {
      return visibleItems.find((i) => i.id === 'premium-private') || visibleItems[0];
    }
    return visibleItems[0];
  }, [filterGroup, visibleItems]);

  const galleryItems = useMemo(() => {
    return visibleItems.filter((item) => item.id !== featuredItem?.id);
  }, [visibleItems, featuredItem]);

  // Group gallery items in clean alternating editorial rows (5/7 and 7/5 pairs)
  const editorialPairs = useMemo(() => {
    const pairs = [];
    for (let i = 0; i < galleryItems.length; i += 2) {
      pairs.push(galleryItems.slice(i, i + 2));
    }
    return pairs;
  }, [galleryItems]);

  const handleBookSpace = (item) => {
    setExploredItem(null);
    if (onSelectSpace) {
      onSelectSpace(`${item.name} (${item.seatingStyle})`);
    }
    document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF6EE] text-[#1E1510] py-16 md:py-24 border-t border-[#E5D6C3]">
      <RestaurantVibeBackground variant="botanical" />
      {/* Subtle Ambient Warm Golden Auras */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.12, 0.24, 0.12] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-[#E5A93B]/18 blur-[130px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-1/4 right-0 w-[460px] h-[460px] rounded-full bg-[#C95B2B]/12 blur-[130px]"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-6 md:px-12">
        {/* Clean Editorial Header & Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#B84A24] font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#E5A93B]" />
              <span>Rangrezza 3.0 Seating Guide · Medical College Road</span>
            </span>

            <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-[54px] font-semibold text-[#1E1510] leading-[1.04]">
              Pick A Comfortable Seat{' '}
              <span className="italic font-normal text-[#B84A24]">For Your Meal</span>
            </h2>

            <SequentialText
              as="p"
              text="See every seating option clearly before visiting — from private couple corners and round family pods to wooden domes, soft sofas, and wall benches."
              cursorClassName="bg-[#B84A24]"
              className="mt-3.5 text-sm sm:text-base text-[#4E3D31] leading-relaxed"
            />
          </motion.div>

          <div className="flex flex-wrap gap-2">
            {POD_FILTER_GROUPS.map((group) => {
              const active = filterGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setFilterGroup(group)}
                  className={`px-4 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#140D09] border-[#140D09] text-[#E5A93B] shadow-md'
                      : 'bg-white border-[#DFD1BE] text-[#4E3D31] hover:border-[#B84A24] hover:text-[#B84A24]'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Asymmetric Luxury Showcase Layout (No Repetitive Duplicate Sections) */}
        <div className="space-y-8 md:space-y-10">
          {featuredItem && (
            <FeaturedDiningSpread
              item={featuredItem}
              onExplore={setExploredItem}
              onBook={handleBookSpace}
            />
          )}

          {editorialPairs.map((pair, pairIdx) => (
            <div key={pair.map((p) => p.id).join('-')} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {pair.map((item, innerIdx) => {
                // Alternate arched vs wide panels & warm ivory vs deep espresso across rows cleanly
                const isSingle = pair.length === 1;
                const isArched =
                  !isSingle && ((pairIdx % 2 === 0 && innerIdx === 0) || (pairIdx % 2 === 1 && innerIdx === 1));
                const isDark = (pairIdx + innerIdx) % 2 === 1;
                const revealFrom = innerIdx === 0 ? 'left' : 'right';

                return (
                  <AsymmetricDiningTile
                    key={item.id}
                    item={item}
                    variant={isSingle ? 'full' : isArched ? 'arched' : 'wide'}
                    dark={isDark}
                    revealFrom={revealFrom}
                    onExplore={setExploredItem}
                    onBook={handleBookSpace}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Explore Dining Experience Modal */}
      <DiningExperienceModal
        item={exploredItem}
        onClose={() => setExploredItem(null)}
        onBook={handleBookSpace}
      />
    </section>
  );
}
