  import React from 'react';
import { useNavigate } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import BanquetAndRooftopSection from '../components/BanquetAndRooftopSection';
import ReservationSection from '../components/ReservationSection';

export default function BanquetHallPage() {
  const navigate = useNavigate();

  return (
    <>
      <PageBanner
        eyebrow="Weddings & Grand Galas · 300+ Guests"
        title="Grand Banquet"
        highlight="Hall"
        image="/images/hero-interior.jpg"
        bgClass="bg-[#F5EEFF]"
        patternClass="bg-moroccan-stars"
      />
      <BanquetAndRooftopSection onOpenReservation={() => navigate('/contact')} />
      <ReservationSection />
    </>
  );
}
V  