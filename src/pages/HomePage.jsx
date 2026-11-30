import React from 'react';
import { useNavigate } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import EditorialTicker from '../components/EditorialTicker';
import AboutSection from '../components/AboutSection';
import SignatureDishesSection from '../components/SignatureDishesSection';
import ExperienceSection from '../components/ExperienceSection';
import FounderSection from '../components/FounderSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ReservationSection from '../components/ReservationSection';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <>
      <HeroSection onOpenReservation={() => navigate('/contact')} />
      <EditorialTicker />
      <AboutSection />
      <SignatureDishesSection />
      <ExperienceSection onOpenReservation={() => navigate('/contact')} />
      <FounderSection />
      <TestimonialsSection />
      <ReservationSection />
    </>
  );
}
