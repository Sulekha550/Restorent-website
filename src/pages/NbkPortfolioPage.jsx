import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { NBK_PORTFOLIO_CONFIG } from '../data/nbkPortfolioConfig';
import NbkThreeStage from '../components/nbk/NbkThreeStage';

export default function NbkPortfolioPage() {
  const prefersReducedMotion = useReducedMotion();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('intro');
  const [activeWorkIdx, setActiveWorkIdx] = useState(0);
  const [motionPaused, setMotionPaused] = useState(false);

  const { brand, navItems, heroGalleryCards, approach, works, about } =
    NBK_PORTFOLIO_CONFIG;

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? window.scrollY / docHeight : 0;
      setScrollProgress(Math.min(Math.max(progress, 0), 1));

      for (const item of [...navItems].reverse()) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          setActiveSection(item.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [navItems]);

  const activeWork = works[activeWorkIdx] || works[0];

  return (
    <div className="relative min-h-screen bg-[#050508] text-zinc-100 selection:bg-cyan-400/30 selection:text-cyan-200">
      <NbkThreeStage
        cards={heroGalleryCards}
        scrollProgress={scrollProgress}
        paused={motionPaused}
        reducedMotion={Boolean(prefersReducedMotion)}
      />

      {/* Sticky Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050508]/75 backdrop-blur-md">
        <nav
          aria-label="Primary Portfolio Navigation"
          className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
        >
          <a
            href="#intro"
            className="text-sm font-bold tracking-[0.28em] text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            {brand.mark}
          </a>

          <ul className="flex items-center gap-5 sm:gap-8">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`text-xs uppercase tracking-[0.2em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isActive
                        ? 'text-cyan-300 font-semibold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={() => setMotionPaused((p) => !p)}
            aria-label={motionPaused ? 'Resume 3D motion' : 'Pause 3D motion'}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] uppercase tracking-wider text-zinc-300 transition hover:border-cyan-400/50 hover:text-cyan-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            {motionPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            <span className="hidden sm:inline">{motionPaused ? 'Play' : 'Pause'}</span>
          </button>
        </nav>
      </header>

      <main className="relative z-10">
        {/* Intro / Hero */}
        <section
          id="intro"
          className="flex min-h-[92vh] flex-col items-center justify-center px-6 text-center"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-cyan-300">
              {brand.name} • {brand.location}
            </p>
            <h1 className="text-5xl font-black tracking-tighter text-white sm:text-7xl md:text-8xl">
              {brand.headline}
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              {brand.subheadline}
            </p>
          </motion.div>
        </section>

        {/* Approach */}
        <section
          id="approach"
          className="flex min-h-[75vh] items-center justify-center px-6 py-24"
        >
          <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-[#0B0B12]/80 p-8 text-center shadow-[0_0_80px_rgba(168,85,247,0.12)] backdrop-blur-md sm:p-14">
            <p className="text-xs uppercase tracking-[0.3em] text-violet-300">
              {approach.eyebrow}
            </p>
            <h2 className="mt-4 text-2xl font-bold leading-snug text-white sm:text-4xl">
              “{approach.quote}”
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {approach.body}
            </p>
          </div>
        </section>

        {/* Works */}
        <section id="works" className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
                Selected Works
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Case Studies
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Case studies">
              {works.map((work, idx) => (
                <button
                  key={work.id}
                  type="button"
                  role="tab"
                  aria-selected={activeWorkIdx === idx}
                  onClick={() => setActiveWorkIdx(idx)}
                  className={`rounded-full px-4 py-2 text-xs uppercase tracking-wider transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    activeWorkIdx === idx
                      ? 'bg-cyan-400 text-[#050508] font-semibold'
                      : 'border border-white/15 bg-white/5 text-zinc-300 hover:border-cyan-400/40'
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-8 rounded-3xl border border-white/10 bg-[#0B0B12]/85 p-6 backdrop-blur-md md:grid-cols-12 md:p-10">
            <div className="flex flex-col justify-between md:col-span-5">
              <div>
                <span className="text-xs uppercase tracking-[0.22em] text-violet-300">
                  {activeWork.category} • {activeWork.year}
                </span>
                <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                  {activeWork.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  {activeWork.description}
                </p>
              </div>
              <div className="mt-8 text-xs uppercase tracking-widest text-zinc-500">
                Slot: {activeWork.id}
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10 md:col-span-7">
              <img
                src={activeWork.image}
                alt={activeWork.title}
                loading="lazy"
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>
          </div>
        </section>

        {/* About & Narrative Ending */}
        <section id="about" className="mx-auto max-w-5xl px-6 py-24">
          <div className="grid items-center gap-10 rounded-3xl border border-white/10 bg-[#0B0B12]/85 p-8 backdrop-blur-md md:grid-cols-12 md:p-12">
            <div className="md:col-span-4">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-white/15">
                <img
                  src={about.portraitImage}
                  alt={brand.name}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale"
                />
              </div>
            </div>
            <div className="md:col-span-8">
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
                {about.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                {brand.name}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {about.bio}
              </p>
              <a
                href={about.ctaHref}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#050508] transition hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {about.ctaLabel}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
