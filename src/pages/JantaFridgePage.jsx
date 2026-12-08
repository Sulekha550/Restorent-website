import React, { useState } from 'react';
import { JantaIntroHero } from '../components/janta/JantaSectionsIntro';
import {
  FoundersVisionSection,
  ImpactAndCommunitySection,
  WhatIsJantaFridgeSection,
  WhyWeStartedSection,
} from '../components/janta/JantaStorySections';
import JantaRealImpactGallery from '../components/janta/JantaRealImpactGallery';
import JantaFridge3DShowcase from '../components/janta/JantaFridge3DShowcase';
import EditorialDepthBackdrop from '../components/motion/EditorialDepthBackdrop';
import SectionBackdrop from '../components/motion/SectionBackdrop';

export default function JantaFridgePage() {
  const [selectedInterest, setSelectedInterest] = useState('Contribute Vegetarian Food Items');

  const scrollToParticipate = (interest) => {
    if (interest) {
      setSelectedInterest(interest);
    }
    document.getElementById('janta-participate')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative bg-[#FFFDF9] text-[#1E1510] overflow-x-clip">
      <EditorialDepthBackdrop />
      <JantaIntroHero onJumpParticipate={() => scrollToParticipate('General Janta Fridge Enquiry')} />
      <JantaFridge3DShowcase />
      <div className="relative overflow-hidden">
        <SectionBackdrop variant="heritage" />
        <WhatIsJantaFridgeSection />
      </div>
      <div className="relative overflow-hidden">
        <SectionBackdrop variant="founder" />
        <FoundersVisionSection />
      </div>
      <div className="relative overflow-hidden">
        <SectionBackdrop variant="spices" />
        <WhyWeStartedSection />
      </div>
      <div className="relative overflow-hidden">
        <SectionBackdrop variant="ambience" />
        <JantaRealImpactGallery />
      </div>
      <div className="relative overflow-hidden">
        <SectionBackdrop variant="testimonials" />
        <ImpactAndCommunitySection
          selectedInterest={selectedInterest}
          onSelectInterest={setSelectedInterest}
        />
      </div>
    </div>
  );
}
