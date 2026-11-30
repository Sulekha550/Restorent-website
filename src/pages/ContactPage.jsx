import React from 'react';
import PageBanner from '../components/PageBanner';
import ReservationSection from '../components/ReservationSection';

export default function ContactPage() {
  return (
    <>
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
      <ReservationSection />
    </>
  );
}
