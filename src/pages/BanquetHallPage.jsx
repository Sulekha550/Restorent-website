import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  BanquetHero,
  ExploreVenueSpacesSection,
  WhatIsBanquetSection,
} from '../components/banquet/BanquetIntroAndVenue';
import {
  BookingJourneySection,
  CelebrationEventsSection,
} from '../components/banquet/BanquetEventsAndBooking';
import {
  BanquetEnquirySection,
  BanquetFinalBanner,
  BanquetLocationSection,
  BanquetMasonryGallerySection,
  DecorExperienceSection,
  WhyChooseBanquetSection,
} from '../components/banquet/BanquetDecorGalleryAndEnquiry';

export default function BanquetHallPage() {
  const [selectedEventType, setSelectedEventType] = useState('Marriage & Wedding');

  const scrollToEnquiry = (eventTitle) => {
    if (eventTitle) {
      setSelectedEventType(eventTitle);
    }
    document.getElementById('banquet-enquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#120A07] text-[#FAF5EB] overflow-x-clip">
        <BanquetHero onPlanClick={() => scrollToEnquiry('Marriage & Wedding')} />
        <WhatIsBanquetSection />
        <ExploreVenueSpacesSection />
        <CelebrationEventsSection onPlanEvent={scrollToEnquiry} />
        <BookingJourneySection />
        <DecorExperienceSection />
        <WhyChooseBanquetSection />
        <BanquetMasonryGallerySection />
        <BanquetLocationSection />
        <BanquetEnquirySection preselectedEvent={selectedEventType} />
        <BanquetFinalBanner onEnquireClick={() => scrollToEnquiry()} />
      </div>
    </MotionConfig>
  );
}
