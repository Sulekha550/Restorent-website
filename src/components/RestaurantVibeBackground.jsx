import React from 'react';

const PALETTES = {
  warm: { primary: '#C95B2B', secondary: '#E5A93B', accent: '#1F5F4A' },
  saffron: { primary: '#D97706', secondary: '#C95B2B', accent: '#1F5F4A' },
  emerald: { primary: '#1F5F4A', secondary: '#C95B2B', accent: '#E5A93B' },
  lavender: { primary: '#6D38E8', secondary: '#C95B2B', accent: '#E5A93B' },
  sky: { primary: '#245682', secondary: '#C95B2B', accent: '#1F5F4A' },
};

const SPARKLES = [
  { left: '8%', top: '75%', size: 10, delay: '0s' },
  { left: '22%', top: '82%', size: 14, delay: '1.4s' },
  { left: '42%', top: '78%', size: 8, delay: '2.6s' },
  { left: '64%', top: '85%', size: 12, delay: '0.8s' },
  { left: '80%', top: '74%', size: 10, delay: '2.1s' },
  { left: '92%', top: '80%', size: 14, delay: '3.2s' },
];

export default function RestaurantVibeBackground({ variant = 'warm' }) {
  const colors = PALETTES[variant] || PALETTES.warm;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
    >
      {/* Rotating Decorative Culinary Mandala Ring (Top Left) */}
      <svg
        className="absolute -top-16 -left-16 w-64 h-64 opacity-25 animate-spin-gentle"
        style={{ color: colors.primary }}
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <circle cx="100" cy="100" r="88" strokeDasharray="8 6" />
        <circle cx="100" cy="100" r="64" strokeDasharray="4 8" />
        <path d="M100 12L108 88L188 100L108 112L100 188L92 112L12 100L92 88Z" />
      </svg>

      {/* Floating Fork & Knife Crest (Top Left) */}
      <svg
        className="absolute top-14 left-[7%] w-24 h-24 opacity-32 animate-culinary-float"
        style={{ color: colors.primary }}
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 10v16a5 5 0 0 0 5 5v23M16 10v12M24 10v12M29 10v12" />
        <path d="M44 10v44M44 10c4 4 6 11 4 19h-4" />
      </svg>

      {/* Rising Aroma Steam Ribbons (Top Right) */}
      <svg
        className="absolute top-12 right-[7%] w-28 h-32 opacity-40 animate-steam-rise"
        style={{ color: colors.secondary }}
        viewBox="0 0 80 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <path d="M24 88 C 14 68, 34 52, 22 30 C 16 18, 24 10, 28 6" />
        <path d="M44 92 C 34 72, 54 54, 42 32 C 36 20, 44 12, 48 8" />
        <path d="M62 86 C 54 68, 70 52, 60 34" />
      </svg>

      {/* Floating Cloche / Serving Dome (Bottom Left) */}
      <svg
        className="hidden sm:block absolute bottom-14 left-[9%] w-28 h-28 opacity-28 animate-culinary-sway"
        style={{ color: colors.accent }}
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <path d="M10 44h44" />
        <path d="M14 44a18 18 0 0 1 36 0" />
        <circle cx="32" cy="22" r="3" />
        <path d="M8 48h48" />
      </svg>

      {/* Floating Coupe / Mocktail Glass (Bottom Right) */}
      <svg
        className="absolute bottom-14 right-[8%] w-24 h-24 opacity-32 animate-culinary-float"
        style={{ color: colors.primary, animationDelay: '2s' }}
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 16h32l-4 14a12 12 0 0 1-24 0l-4-14z" />
        <path d="M32 30v20M22 50h20" />
        <circle cx="44" cy="14" r="4" />
      </svg>

      {/* Star Anise / Spice Blossom (Center-Right) */}
      <svg
        className="hidden md:block absolute top-1/2 right-[20%] w-20 h-20 opacity-28 animate-spin-gentle"
        style={{ color: colors.secondary }}
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M32 6L37 24L56 20L42 32L56 44L37 40L32 58L27 40L8 44L22 32L8 20L27 24Z" />
        <circle cx="32" cy="32" r="4" />
      </svg>

      {/* Rising Golden & Terracotta Sparkles / Aroma Bubbles */}
      {SPARKLES.map((sp, i) => (
        <span
          key={i}
          className="absolute rounded-full animate-sparkle-rise"
          style={{
            left: sp.left,
            top: sp.top,
            width: `${sp.size}px`,
            height: `${sp.size}px`,
            animationDelay: sp.delay,
            backgroundColor: i % 2 === 0 ? colors.secondary : colors.primary,
            opacity: 0.55,
          }}
        />
      ))}

      {/* Subtle Floating Culinary Emoji Accents Across Every Page Background */}
      <span className="hidden md:block absolute top-[22%] left-[26%] text-2xl opacity-30 animate-culinary-float">
        🌶️
      </span>
      <span
        className="hidden md:block absolute bottom-[24%] right-[24%] text-2xl opacity-30 animate-culinary-sway"
        style={{ animationDelay: '1.5s' }}
      >
        🍋
      </span>
      <span
        className="hidden lg:block absolute top-[62%] left-[44%] text-xl opacity-25 animate-culinary-float"
        style={{ animationDelay: '2.8s' }}
      >
        🌿
      </span>
    </div>
  );
}
