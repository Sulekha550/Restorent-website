import React from 'react';

export default function UniqueBackgroundArt({ mode = 'arches' }) {
  if (mode === 'arches') {
    return (
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* Morphing Liquid Watercolor Blobs */}
        <div className="absolute -top-24 -left-24 w-[420px] h-[420px] bg-gradient-to-br from-[#FCD9B8]/70 to-[#F6B885]/45 animate-blob-morph blur-2xl" />
        <div
          className="absolute -bottom-28 right-[8%] w-[380px] h-[380px] bg-gradient-to-tr from-[#CBEAD8]/70 to-[#9ED8B8]/40 animate-blob-morph blur-2xl"
          style={{ animationDelay: '4s' }}
        />

        {/* Architectural Scalloped Palace Arches */}
        <svg
          className="absolute right-0 top-0 h-full w-auto text-[#C95B2B]/12"
          viewBox="0 0 420 700"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M60 700V240C60 150 130 80 220 80C310 80 380 150 380 240V700" />
          <path d="M95 700V248C95 178 150 120 220 120C290 120 345 178 345 248V700" strokeDasharray="8 6" className="animate-dash-flow" />
          <path d="M130 700V256C130 206 170 164 220 164C270 164 310 206 310 256V700" />
          <circle cx="220" cy="80" r="10" fill="currentColor" fillOpacity="0.25" />
        </svg>
      </div>
    );
  }

  if (mode === 'blueprint') {
    return (
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* Animated Culinary Plate & Botanical Blueprint Line-Art */}
        <svg
          className="absolute -right-16 top-10 w-[500px] h-[500px] text-[#C95B2B]/14"
          viewBox="0 0 300 300"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
        >
          <circle cx="150" cy="150" r="130" strokeDasharray="10 6" className="animate-dash-flow" />
          <circle cx="150" cy="150" r="96" />
          <circle cx="150" cy="150" r="54" strokeDasharray="4 6" className="animate-dash-flow" />
          <path d="M150 20V280M20 150H280" strokeOpacity="0.45" />
          <path d="M58 58L242 242M242 58L58 242" strokeOpacity="0.3" />
        </svg>
        <div className="absolute bottom-10 -left-20 w-80 h-80 bg-gradient-to-tr from-[#FFD9BA]/60 to-[#F8B48A]/35 animate-blob-morph blur-2xl" />
      </div>
    );
  }

  if (mode === 'ribbons') {
    return (
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* Flowing Multi-Layered Silk Wave Ribbons */}
        <svg
          className="absolute top-0 inset-x-0 w-full h-44 text-[#9E1F14]/10"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M0 80 C 320 150, 620 10, 960 80 C 1200 130, 1340 40, 1440 70" strokeDasharray="14 8" className="animate-dash-flow" />
          <path d="M0 110 C 360 30, 720 150, 1080 60 C 1280 15, 1380 90, 1440 100" strokeOpacity="0.6" />
        </svg>
        <svg
          className="absolute bottom-0 inset-x-0 w-full h-44 text-[#FFFFFF]/25"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0 120 C 360 40, 720 160, 1080 90 C 1280 50, 1380 110, 1440 120 L1440 160 L0 160 Z" />
        </svg>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {/* Overlapping Geometric Rings & Liquid Blob */}
      <div className="absolute top-12 right-12 w-96 h-96 bg-gradient-to-bl from-[#A7DFC1]/50 to-[#E5A93B]/25 animate-blob-morph blur-2xl" />
      <svg
        className="absolute -left-24 bottom-0 w-[440px] h-[440px] text-[#1F5F4A]/12"
        viewBox="0 0 300 300"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <circle cx="150" cy="150" r="135" strokeDasharray="12 8" className="animate-dash-flow" />
        <polygon points="150,25 260,215 40,215" strokeOpacity="0.55" />
        <polygon points="150,275 260,85 40,85" strokeOpacity="0.35" />
      </svg>
    </div>
  );
}
