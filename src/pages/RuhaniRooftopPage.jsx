import React from 'react';
import { useNavigate } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import BanquetAndRooftopSection from '../components/BanquetAndRooftopSection';
import TestimonialsSection from '../components/TestimonialsSection';

export default function RuhaniRooftopPage() {
  const navigate = useNavigate();

  return (
    <>
      <PageBanner
        eyebrow="Open-Air Bougainvillea Terrace"
        title="Ruhani"
        highlight="Rooftop"
        image="/images/bright-rooftop.jpg"
        bgClass="bg-[#FFF4DC]"
        patternClass="bg-spice-diamonds"
      />
      <BanquetAndRooftopSection onOpenReservation={() => navigate('/contact')} />
      <TestimonialsSection />
    </>
  );
}
