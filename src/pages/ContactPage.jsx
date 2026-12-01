import React, { useRef } from 'react';
import usePageAnimations from '../hooks/usePageAnimations';
import FallingVegetablesCanvas from '../components/motion/FallingVegetablesCanvas';
import PageBanner from '../components/PageBanner';
import CinematicImageSlider from '../components/motion/CinematicImageSlider';
import ReservationSection from '../components/ReservationSection';

export default function ContactPage() {
  const pageRef = useRef(null);
  usePageAnimations(pageRef);

  return (
    <div ref={pageRef} className="relative overflow-hidden">
      <FallingVegetablesCanvas count={8} />
      <PageBanner
        eyebrow="2nd Floor, Arbit 30 · Medical College Rd"
        title="Visit &"
        highlight="Reserve"
        subtitle="Book a sculptural dining pod, plan a grand banquet celebration, or connect with our Gorakhpur concierge."
        image="/images/rangrezza-lounge-1.jpg"
        secondaryImage="/images/rangrezza-lounge-2.jpg"
        bgClass="bg-[#FAF0F5]"
        patternClass="bg-concentric-arcs"
      />
      <CinematicImageSlider
        effect="zoom-fade"
        heightClass="h-[340px] sm:h-[440px]"
        slides={[
          { eyebrow: 'Arbit 30 · Medical College Rd', title: 'Reserve Your Dining Pod', subtitle: 'Open daily 11:30 AM – 11:30 PM.', image: '/images/rangrezza-lounge-1.jpg' },
          { eyebrow: 'Ruhani Rooftop', title: 'Evening Terrace Tables', subtitle: 'Open 5:00 PM – 12:00 AM beneath the stars.', image: '/images/bright-rooftop.jpg' },
        ]}
      />
      <ReservationSection />
    </div>
  );
}











