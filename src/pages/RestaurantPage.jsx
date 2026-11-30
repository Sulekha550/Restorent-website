import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Sparkles } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import SignatureDishesSection from '../components/SignatureDishesSection';
import ChefSpecialSection from '../components/ChefSpecialSection';
import { CELEBRATIONS, FULL_MENU_CATEGORIES, MENU_PDF_URL } from '../data/restaurantData';

const MENU_GROUPS = ['All', 'Drinks & Shakes', 'Quick Bites & World', 'Tandoor & Kebabs', 'Chinese', 'Indian Mains', 'Breads, Biryani & Sweets'];

export default function RestaurantPage() {
  const navigate = useNavigate();
  const [group, setGroup] = useState('All');

  const visibleCats =
    group === 'All'
      ? FULL_MENU_CATEGORIES
      : FULL_MENU_CATEGORIES.filter((c) => c.group === group);

  return (
    <>
      <PageBanner
        eyebrow="Fine Dining & World Kitchen"
        title="Rangrezza"
        highlight="Menu"
        subtitle="From Mocktails, Shakes, Soups, Pizzas & Sizzlers to Tandoor, Chinese Platters, Royal Curries, Biryanis & Desserts."
        image="/images/bright-feast.jpg"
        secondaryImage="/images/dish-biryani.jpg"
        bgClass="bg-[#FFEFC7]"
        patternClass="bg-spice-diamonds"
      />

      <SignatureDishesSection />

      {/* Compact Tabbed Full Menu & Celebrations Strip */}
      <section className="relative overflow-hidden bg-[#FFF9EE] text-[#231812] py-20 md:py-28 border-t border-[#EFE0C4]">
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E7D4B0]">
            <div>
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#C95B2B] font-semibold">
                Complete Restaurant Menu
              </span>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold">
                Explore Every Category
              </h2>
            </div>

            <a
              href={MENU_PDF_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#C95B2B] hover:bg-[#B0491E] text-white px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold shadow-md transition-colors self-start"
            >
              <Download className="w-4 h-4" />
              <span>Download Restaurant Menu (PDF)</span>
            </a>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {MENU_GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  group === g
                    ? 'bg-[#1F5F4A] text-white shadow-sm'
                    : 'bg-white text-[#3B2C22] border border-[#E7D4B0] hover:bg-[#FFF1D0]'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCats.map((cat) => (
              <div key={cat.title} className="bg-white rounded-2xl p-6 border border-[#EFE0C4] shadow-sm">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#C95B2B] font-bold">
                  {cat.group}
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#1F5F4A] mt-1 mb-4">
                  {cat.title}
                </h3>
                <ul className="space-y-2.5">
                  {cat.items.map((item) => (
                    <li key={item.name} className="border-b border-[#F3E5CE] pb-2 last:border-0 text-sm text-[#3B2C22] leading-relaxed">
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Rangrezza Celebrations Bar */}
          <div className="mt-14 bg-[#FFF1D0] rounded-3xl p-6 sm:p-8 border border-[#E5CFA2] flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-[#C95B2B] shrink-0" />
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[#C95B2B] font-bold">
                  Rangrezza Celebrations
                </p>
                <p className="font-display text-2xl font-semibold text-[#231812]">
                  Special Festive Gatherings
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {CELEBRATIONS.map((c) => (
                <span
                  key={c}
                  className="bg-white px-4 py-2 rounded-full text-xs font-semibold text-[#1F5F4A] border border-[#E5CFA2]"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ChefSpecialSection onOpenReservation={() => navigate('/contact')} />
    </>
  );
}
