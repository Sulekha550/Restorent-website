import React from 'react';
import PageBanner from '../components/PageBanner';
import JantaFridgeSection from '../components/JantaFridgeSection';

export default function JantaFridgePage() {
  return (
    <>
      <PageBanner
        eyebrow="Share a Meal · Spread a Smile"
        title="Janta"
        highlight="Fridge"
        image="/images/bright-feast.jpg"
        bgClass="bg-[#E4F6F4]"
        patternClass="bg-aqua-waves"
      />
      <JantaFridgeSection />
    </>
  );
}
