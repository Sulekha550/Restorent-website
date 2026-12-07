import React, { useState } from 'react';
import { JantaIntroHero } from '../components/janta/JantaSectionsIntro';
import {
  FoundersVisionSection,
  ImpactAndCommunitySection,
  WhatIsJantaFridgeSection,
  WhyWeStartedSection,
} from '../components/janta/JantaStorySections';
import JantaRealImpactGallery from '../components/janta/JantaRealImpactGallery';

export default function JantaFridgePage() {
  const [selectedInterest, setSelectedInterest] = useState('Contribute Vegetarian Food Items');

  const scrollToParticipate = (interest) => {
    if (interest) {
      setSelectedInterest(interest);
    }
    document.getElementById('janta-participate')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-[#FFFDF9] text-[#1E1510] overflow-x-clip">
      <JantaIntroHero onJumpParticipate={() => scrollToParticipate('General Janta Fridge Enquiry')} />
      <WhatIsJantaFridgeSection />
      <FoundersVisionSection />
      <WhyWeStartedSection />
      <JantaRealImpactGallery />
      <ImpactAndCommunitySection
        selectedInterest={selectedInterest}
        onSelectInterest={setSelectedInterest}
      />
    </div>
  );
}
