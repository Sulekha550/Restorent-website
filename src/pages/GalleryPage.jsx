import React from 'react';
import PageBanner from '../components/PageBanner';
import AmbienceSection from '../components/AmbienceSection';

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        eyebrow="Visual Tour · Spaces & Plates"
        title="Rangrezza"
        highlight="Gallery"
        image="/images/ambience-rooftop.jpg"
        bgClass="bg-[#E5F1FB]"
        patternClass="bg-fluted-light"
      />
      <AmbienceSection />
    </>
  );
}
