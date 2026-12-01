import React, { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AboutHero from '../components/about/AboutHero';
import AboutJourney from '../components/about/AboutJourney';
import AboutCulinaryArt from '../components/about/AboutCulinaryArt';
import AboutHospitality from '../components/about/AboutHospitality';
import AboutCulinaryCraft from '../components/about/AboutCulinaryCraft';
import AboutCelebrations from '../components/about/AboutCelebrations';
import AboutPhilosophy from '../components/about/AboutPhilosophy';
import AboutExperienceCTA from '../components/about/AboutExperienceCTA';

export default function AboutPage() {
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative bg-[#1B120E] overflow-x-clip">
      <AboutHero />
      <AboutJourney />
      <AboutCulinaryArt />
      <AboutHospitality />
      <AboutCulinaryCraft />
      <AboutCelebrations />
      <AboutPhilosophy />
      <AboutExperienceCTA />
    </div>
  );
}
