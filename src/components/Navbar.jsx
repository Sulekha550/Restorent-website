import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, CalendarDays, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/restaurantData';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Dining Pods', to: '/dining-pods' },
  { label: 'Banquet Hall', to: '/banquet-hall' },
  { label: 'Neurons', to: '/neurons' },
  { label: 'Janta Fridge', to: '/janta-fridge' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-[80] transition-all duration-300 ${
          scrolled
            ? 'bg-[#FFFDF9]/96 backdrop-blur-xl border-b border-[#E6D6C5] py-3 shadow-[0_8px_30px_rgba(35,24,18,0.08)]'
            : 'bg-[#FFFDF9]/90 backdrop-blur-md border-b border-[#E6D6C5]/40 py-4'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 flex items-center justify-between gap-4">
          {/* Brand Crest & Wordmark */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-3 shrink-0"
          >
            <div className="w-12 h-12 rounded-full bg-white p-0.5 shadow-md border border-[#E7D4BC] overflow-hidden transition-transform duration-500 group-hover:scale-105">
              <img
                src="/images/r.jpg"
                alt="Rangrezza Restaurant Logo"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl tracking-[0.16em] font-bold text-[#231812]">
                  {BRAND_INFO.name}
                </span>
                <span className="text-[10px] tracking-[0.2em] uppercase bg-[#1F5F4A] text-white px-2 py-0.5 rounded-full font-medium">
                  {BRAND_INFO.edition}
                </span>
              </div>
              <span className="text-[9px] uppercase tracking-[0.28em] text-[#7A5E4B] hidden sm:block">
                Gorakhpur · Est. {BRAND_INFO.established}
              </span>
            </div>
          </Link>

          {/* Desktop Links (Visible on >=1024px) */}
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `group relative py-1.5 text-[11px] uppercase tracking-[0.12em] font-medium transition-colors whitespace-nowrap ${
                    isActive ? 'text-[#C95B2B] font-semibold' : 'text-[#3B2C22] hover:text-[#C95B2B]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute left-0 bottom-0 h-[2px] bg-[#C95B2B] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Reservation CTA & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                navigate('/contact');
              }}
              className="hidden sm:inline-flex items-center gap-2 bg-[#C95B2B] hover:bg-[#B0491E] text-white px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.18em] font-semibold shadow-sm transition-all duration-300 hover:shadow-md cursor-pointer"
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>Reserve</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 text-[#231812] hover:text-[#C95B2B] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer (portaled to body so overflow/transform containers never clip it) */}
      {mobileOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 z-[120] bg-[#FFF8F0] lg:hidden overflow-y-auto flex flex-col justify-between px-6 sm:px-8 pt-5 pb-10">
            <div>
              <div className="flex items-center justify-between pb-5 mb-5 border-b border-[#E6D6C5]">
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#C95B2B] font-bold">
                  Rangrezza 3.0 · Menu
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close Menu"
                  className="w-10 h-10 rounded-full bg-[#FFFDF9] border border-[#DFD1BE] text-[#231812] hover:bg-[#C95B2B] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
                {NAV_LINKS.map((item, idx) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `font-display text-2xl sm:text-3xl py-1 transition-colors flex items-baseline gap-4 ${
                        isActive ? 'text-[#C95B2B] font-semibold' : 'text-[#231812] hover:text-[#C95B2B]'
                      }`
                    }
                  >
                    <span className="text-xs font-sans-clean text-[#1F5F4A] font-semibold">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="border-t border-[#E6D6C5] pt-6 mt-6 flex flex-col gap-3.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate('/contact');
                }}
                className="w-full py-3.5 bg-[#C95B2B] text-white rounded-full text-xs uppercase tracking-[0.22em] font-semibold cursor-pointer shadow-md"
              >
                Book Your Table
              </button>
              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-center gap-2 text-xs tracking-[0.18em] text-[#5C4636]"
              >
                <Phone className="w-3.5 h-3.5 text-[#1F5F4A]" />
                {BRAND_INFO.phone}
              </a>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
