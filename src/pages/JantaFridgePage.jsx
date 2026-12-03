import React, { useState } from 'react';
import {
  HowItWorksSection,
  JantaIntroHero,
  WhyStartedSection,
} from '../components/janta/JantaSectionsIntro';
import {
  BehindJantaSection,
  WhatIsProvidedSection,
  WhoItHelpsSection,
} from '../components/janta/JantaSectionsMiddle';
import {
  ContributeSection,
  ImpactSection,
  JantaParticipationSection,
  MissionAndVisionSection,
  PhotographicJourneySection,
} from '../components/janta/JantaSectionsImpact';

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
      <WhyStartedSection />
      <HowItWorksSection />
      <WhoItHelpsSection />
      <WhatIsProvidedSection />
      <BehindJantaSection />
      <ImpactSection />
      <ContributeSection onSelectContribution={scrollToParticipate} />
      <PhotographicJourneySection />
      <MissionAndVisionSection />
      <JantaParticipationSection preselectedInterest={selectedInterest} />
    </div>
  );
}
