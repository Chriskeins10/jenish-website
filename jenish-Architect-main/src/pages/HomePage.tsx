import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { PhilosophySection } from '../components/home/PhilosophySection';
import { ServicesGrid } from '../components/home/ServicesGrid';
import { FeaturedProjects } from '../components/home/FeaturedProjects';
import { DifferentiatorsSection } from '../components/home/DifferentiatorsSection';
import { OngoingTrackerSection } from '../components/home/OngoingTrackerSection';
import { ProcessSection } from '../components/home/ProcessSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { ContactCtaSection } from '../components/home/ContactCtaSection';

interface HomePageProps {
  onOpenConsultationModal: (service?: string) => void;
  onOpenLightbox: (images: string[], index: number, title: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenConsultationModal,
  onOpenLightbox
}) => {
  return (
    <div>
      <HeroSection onOpenConsultationModal={() => onOpenConsultationModal()} />
      <PhilosophySection />
      <ServicesGrid onSelectServiceForConsultation={(service) => onOpenConsultationModal(service)} />
      <FeaturedProjects onOpenLightbox={onOpenLightbox} />
      <DifferentiatorsSection />
      <OngoingTrackerSection />
      <ProcessSection />
      <TestimonialsSection />
      <ContactCtaSection onOpenConsultationModal={() => onOpenConsultationModal()} />
    </div>
  );
};
