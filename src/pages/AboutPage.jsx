import React from 'react';
import PageBanner from '../components/PageBanner';
import AboutSection from '../components/AboutSection';
import FounderSection from '../components/FounderSection';
import TestimonialsSection from '../components/TestimonialsSection';

export default function AboutPage() {
  return (
    <>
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
      <FounderSection />
      <TestimonialsSection />
    </>
  );
}
