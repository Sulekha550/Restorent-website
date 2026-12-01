import React, { useRef } from 'react';
import usePageAnimations from '../hooks/usePageAnimations';
import FallingVegetablesCanvas from '../components/motion/FallingVegetablesCanvas';
import PageBanner from '../components/PageBanner';
import CinematicImageSlider from '../components/motion/CinematicImageSlider';
import AboutSection from '../components/AboutSection';
import FounderSection from '../components/FounderSection';
import TestimonialsSection from '../components/TestimonialsSection';

export default function AboutPage() {
  const pageRef = useRef(null);
  usePageAnimations(pageRef);

  return (
    <div ref={pageRef} className="relative overflow-hidden">
      <FallingVegetablesCanvas count={8} />
      <PageBanner
        eyebrow="Est. 2018 · Gorakhpur"
        title="Our Culinary"
        highlight="Story"
        subtitle="From a warm neighborhood dining room in 2018 to Gorakhpur's signature architectural hospitality destination."
        image="/images/rangrezza-dining-real.jpg"
        secondaryImage="/images/rangrezza-reception.jpg"
        bgClass="bg-[#FFF6EB]"
        patternClass="bg-jaipur-lattice"
      />
      <AboutSection />
      <CinematicImageSlider
        effect="clip-reveal"
        slides={[
          { eyebrow: 'Chapter I · Since 2018', title: 'Warmth, Hospitality & Artistry', subtitle: 'From Civil Lines Heritage to Rangrezza 3.0 on Medical College Road.', image: '/images/rangrezza-art-dining.jpg' },
          { eyebrow: 'Architectural Craft', title: 'Backlit Travertine & Curved Bamboo', subtitle: 'Every corner designed for unhurried family celebrations.', image: '/images/rangrezza-niches-real.jpg' },
          { eyebrow: 'Grand Celebrations', title: 'Banquet Hall & Private Gatherings', subtitle: '400+ guest celebrations with bespoke multi-cuisine catering.', image: '/images/rangrezza-banquet-real.jpg' },
        ]}
      />
      <FounderSection />
      <TestimonialsSection />
    </div>
  );
}
