import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import usePageAnimations from '../hooks/usePageAnimations';
import HeroSection from '../components/HeroSection';
import EditorialTicker from '../components/EditorialTicker';
import AboutSection from '../components/AboutSection';
import SignatureDishesSection from '../components/SignatureDishesSection';
import CulinaryPocketShowcase from '../components/motion/CulinaryPocketShowcase';
import Scroll3DFolioShowcase from '../components/motion/Scroll3DFolioShowcase';
import ExperienceSection from '../components/ExperienceSection';
import FounderSection from '../components/FounderSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ReservationSection from '../components/ReservationSection';

export default function HomePage() {
  const navigate = useNavigate();
  const pageRef = useRef(null);
  usePageAnimations(pageRef);

  return (
    <div ref={pageRef}>
      <HeroSection onOpenReservation={() => navigate('/contact')} />
      <EditorialTicker />
      <AboutSection />
      <Scroll3DFolioShowcase />
      <SignatureDishesSection />
      <CulinaryPocketShowcase />
      <ExperienceSection onOpenReservation={() => navigate('/contact')} />
      <FounderSection />
      <TestimonialsSection />
      <ReservationSection />
    </div>
  );
}
