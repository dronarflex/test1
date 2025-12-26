import React from 'react';
import Hero from './Hero';
import InfoSection from './InfoSection';
import BeforeAfterSection from './BeforeAfterSection';
import StatsSection from './StatsSection';
import TestimonialsSection from './TestimonialsSection';
import InspectionSection from './InspectionSection';
import ContactFooter from './ContactFooter';

interface HomeProps {
  onNavigate?: (page: 'home' | 'about' | 'inspections' | 'drones' | 'maintenance' | 'contact', sub?: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <InfoSection onNavigate={onNavigate} />
      <BeforeAfterSection />
      <StatsSection />
      <TestimonialsSection />
      <InspectionSection onNavigate={onNavigate} />
      <ContactFooter />
    </>
  );
};

export default Home;