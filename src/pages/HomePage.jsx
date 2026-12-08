import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import usePageAnimations from '../hooks/usePageAnimations';
import EditorialDepthBackdrop from '../components/motion/EditorialDepthBackdrop';
import SectionBackdrop from '../components/motion/SectionBackdrop';
import HeroSection from '../components/HeroSection';
import EditorialTicker from '../components/EditorialTicker';
import AboutSection from '../components/AboutSection';
import SignatureDishesSection from '../components/SignatureDishesSection';
import CulinaryPocketShowcase from '../components/motion/CulinaryPocketShowcase';
import ExperienceSection from '../components/ExperienceSection';
import FounderSection from '../components/FounderSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ReservationSection from '../components/ReservationSection';
import Footer from '../components/Footer';

export default function HomePage() {
  const navigate = useNavigate();
  const pageRef = useRef(null);
  usePageAnimations(pageRef);

  return (
    <div ref={pageRef} className="relative bg-[#FFFDF9] text-[#231812] overflow-x-clip">
      <EditorialDepthBackdrop />
      <HeroSection onOpenReservation={() => navigate('/contact')} />
      <EditorialTicker />
      <section id="experience" className="relative overflow-hidden">
        <SectionBackdrop variant="heritage" />
        <AboutSection />
      </section>
      <section id="philosophy" className="relative overflow-hidden">
        <CulinaryPocketShowcase />
      </section>
      <section id="signature-dishes" className="relative overflow-hidden">
        <SectionBackdrop variant="spices" />
        <SignatureDishesSection />
      </section>
      <section id="ambience" className="relative overflow-hidden">
        <SectionBackdrop variant="ambience" />
        <ExperienceSection onOpenReservation={() => navigate('/contact')} />
      </section>
      <section id="why" className="relative overflow-hidden">
        <SectionBackdrop variant="founder" />
        <FounderSection />
      </section>
      <section id="testimonials" className="relative overflow-hidden">
        <SectionBackdrop variant="testimonials" />
        <TestimonialsSection />
      </section>
      <section id="reservation" className="relative overflow-hidden">
        <SectionBackdrop variant="reservation" />
        <ReservationSection />
      </section>
      <Footer />
    </div>
  );
}
