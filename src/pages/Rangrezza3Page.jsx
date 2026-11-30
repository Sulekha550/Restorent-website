import React from 'react';
import { useNavigate } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import ExperienceSection from '../components/ExperienceSection';
import AmbienceSection from '../components/AmbienceSection';

export default function Rangrezza3Page() {
  const navigate = useNavigate();

  return (
    <>
      <PageBanner
        eyebrow="Sculptural Dining Pods"
        title="Rangrezza"
        highlight="3.0"
        image="/images/bright-hero.jpg"
        bgClass="bg-[#E3F3E8]"
        patternClass="bg-botanical-grid"
      />
      <ExperienceSection onOpenReservation={() => navigate('/contact#reservation')} />
      <AmbienceSection />
    </>
  );
}
