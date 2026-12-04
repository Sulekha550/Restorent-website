import React from 'react';

const PALETTES = {
  light: {
    rule: '#C5AE91',
    brass: '#B88940',
    accent: '#9E4B2B',
    inkSoft: 'rgba(138, 102, 66, 0.085)',
    vignette: 'rgba(198, 174, 142, 0.14)',
  },
  dark: {
    rule: '#D4B06A',
    brass: '#E5A93B',
    accent: '#C97B4B',
    inkSoft: 'rgba(229, 169, 59, 0.09)',
    vignette: 'rgba(0, 0, 0, 0.28)',
  },
  lavender: {
    rule: '#B7A4D6',
    brass: '#B88940',
    accent: '#6D38E8',
    inkSoft: 'rgba(109, 56, 232, 0.075)',
    vignette: 'rgba(109, 56, 232, 0.08)',
  },
};

const VARIANT_LABELS = {
  heritage: 'RANGREZZA · EST. 2018',
  culinary: 'WORLD KITCHEN · TANDOOR & HANDI',
  botanical: 'SCULPTED TIMBER PODS',
  founder: 'HOUSE OF RANGREZZA',
  chronicles: 'GUEST CHRONICLES · GORAKHPUR',
  concierge: 'TABLE CONCIERGE · ARBIT 30',
  royal: 'GRAND CELEBRATION HALL',
  lavender: 'CELEBRATIONS & TERRACE',
  burgundy: 'NEURONS RESTROBAR · PARK ROAD',
  seva: 'JANTA FRIDGE · HUMANITY FIRST',
  emerald: 'HUMANITY FIRST · SEVA',
  warm: 'CHEF’S SIGNATURE TABLE',
};

function BrassCornerBracket({ className, stroke, brass }) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      className={`pointer-events-none absolute w-14 h-14 sm:w-20 sm:h-20 ${className}`}
    >
      <path d="M4 72 V4 H72" stroke={stroke} strokeWidth="1" strokeOpacity="0.45" />
      <path d="M12 54 V12 H54" stroke={brass} strokeWidth="0.75" strokeOpacity="0.4" />
      <rect x="9" y="9" width="5" height="5" stroke={brass} strokeWidth="0.9" strokeOpacity="0.55" />
    </svg>
  );
}

/**
 * Clean architectural stationery backdrop for content sections:
 * Matte editorial edge vignette, fluted side pilasters, crisp mitered brass corner
 * brackets, and understated variant archival framing without AI/neural tropes.
 */
export default function RestaurantVibeBackground({ variant = 'heritage', dark = false }) {
  const pal = variant === 'lavender' ? PALETTES.lavender : dark ? PALETTES.dark : PALETTES.light;
  const caption = VARIANT_LABELS[variant] || VARIANT_LABELS.heritage;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden -z-[1]"
    >
      {/* Subtle Matte Architectural Top/Bottom Daylight Shading */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, ${pal.vignette} 0%, transparent 16%, transparent 84%, ${pal.vignette} 100%)`,
        }}
      />

      {/* Classic Editorial Inset Side Border Rails */}
      <div
        className="hidden md:flex absolute inset-y-6 left-5 gap-1.5"
      >
        <span className="w-px h-full" style={{ backgroundColor: pal.rule, opacity: 0.35 }} />
        <span className="w-px h-full" style={{ backgroundColor: pal.brass, opacity: 0.18 }} />
      </div>
      <div
        className="hidden md:flex absolute inset-y-6 right-5 gap-1.5"
      >
        <span className="w-px h-full" style={{ backgroundColor: pal.brass, opacity: 0.18 }} />
        <span className="w-px h-full" style={{ backgroundColor: pal.rule, opacity: 0.35 }} />
      </div>

      {/* Mitered Architectural Brass Corner Brackets */}
      <BrassCornerBracket className="top-3 left-3 sm:top-4 sm:left-4" stroke={pal.rule} brass={pal.brass} />
      <BrassCornerBracket className="top-3 right-3 sm:top-4 sm:right-4 -scale-x-100" stroke={pal.rule} brass={pal.brass} />
      <BrassCornerBracket className="bottom-3 left-3 sm:bottom-4 sm:left-4 -scale-y-100" stroke={pal.rule} brass={pal.brass} />
      <BrassCornerBracket className="bottom-3 right-3 sm:bottom-4 sm:right-4 -scale-x-100 -scale-y-100" stroke={pal.rule} brass={pal.brass} />

      {/* Subtle Classical Arch Keyline Behind Upper Horizon (Variant accent) */}
      {(variant === 'chronicles' || variant === 'concierge' || variant === 'founder' || variant === 'royal') && (
        <svg
          viewBox="0 0 1200 260"
          fill="none"
          className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-[90%] max-w-[1100px] h-auto"
        >
          <path
            d="M120 260 V135 C120 68 330 22 600 22 C870 22 1080 68 1080 135 V260"
            stroke={pal.rule}
            strokeWidth="1"
            strokeOpacity="0.24"
          />
          <path
            d="M160 260 V142 C160 84 352 42 600 42 C848 42 1040 84 1040 142 V260"
            stroke={pal.brass}
            strokeWidth="0.75"
            strokeOpacity="0.2"
          />
        </svg>
      )}

      {/* Clean Architectural Crosshatch Framing Corners for Botanical / Heritage / Culinary */}
      {(variant === 'heritage' || variant === 'culinary' || variant === 'warm' || variant === 'botanical' || variant === 'seva' || variant === 'burgundy') && (
        <div
          className="hidden lg:block absolute inset-x-14 top-7 h-px"
          style={{
            background: `linear-gradient(90deg, transparent, ${pal.rule}66 20%, ${pal.brass}66 50%, ${pal.rule}66 80%, transparent)`,
          }}
        />
      )}

      {/* Discreet Archival Typography Margin Stamp (Desktop Top-Right Rail) */}
      <span
        className="hidden xl:block absolute top-4 right-14 font-serif-editorial text-[10px] tracking-[0.34em] uppercase"
        style={{ color: pal.inkSoft }}
      >
        {caption}
      </span>
    </div>
  );
}
