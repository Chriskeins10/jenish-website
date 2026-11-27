import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { ConsultationModal } from './components/common/ConsultationModal';
import { LightboxModal } from './components/common/LightboxModal';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { OngoingProjectsPage } from './pages/OngoingProjectsPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Helper component to scroll window to top whenever route changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  // Global Consultation Modal State
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [consultationInitialService, setConsultationInitialService] = useState<string | undefined>(undefined);

  // Global Lightbox Modal State
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    images: string[];
    currentIndex: number;
    title: string;
  }>({
    isOpen: false,
    images: [],
    currentIndex: 0,
    title: ''
  });

  const handleOpenConsultationModal = (service?: string) => {
    setConsultationInitialService(service);
    setConsultationModalOpen(true);
  };

  const handleCloseConsultationModal = () => {
    setConsultationModalOpen(false);
    setConsultationInitialService(undefined);
  };

  const handleOpenLightbox = (images: string[], index: number = 0, title: string = '') => {
    setLightboxState({
      isOpen: true,
      images,
      currentIndex: index,
      title
    });
  };

  const handleCloseLightbox = () => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
  };

  const handleSelectLightboxIndex = (index: number) => {
    setLightboxState((prev) => ({ ...prev, currentIndex: index }));
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#0A0B0E] text-[#F3F4F6] selection:bg-[#E5A910] selection:text-black">
        {/* Strict 3-Zone Header */}
        <Header onOpenConsultationModal={() => handleOpenConsultationModal()} />

        {/* Dynamic Route Pages */}
        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onOpenConsultationModal={handleOpenConsultationModal}
                  onOpenLightbox={handleOpenLightbox}
                />
              }
            />
            <Route
              path="/about"
              element={<AboutPage onOpenConsultationModal={() => handleOpenConsultationModal()} />}
            />
            <Route
              path="/services"
              element={<ServicesPage onOpenConsultationModal={handleOpenConsultationModal} />}
            />
            <Route
              path="/projects"
              element={<ProjectsPage onOpenLightbox={handleOpenLightbox} />}
            />
            <Route
              path="/projects/:slug"
              element={
                <ProjectDetailPage
                  onOpenConsultationModal={handleOpenConsultationModal}
                  onOpenLightbox={handleOpenLightbox}
                />
              }
            />
            <Route
              path="/ongoing"
              element={
                <OngoingProjectsPage
                  onOpenConsultationModal={handleOpenConsultationModal}
                  onOpenLightbox={handleOpenLightbox}
                />
              }
            />
            <Route
              path="/testimonials"
              element={<TestimonialsPage onOpenConsultationModal={() => handleOpenConsultationModal()} />}
            />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        {/* Global Quiet Architectural Footer */}
        <Footer />

        {/* Interactive Modals */}
        <ConsultationModal
          isOpen={consultationModalOpen}
          onClose={handleCloseConsultationModal}
          initialService={consultationInitialService}
        />

        <LightboxModal
          isOpen={lightboxState.isOpen}
          onClose={handleCloseLightbox}
          images={lightboxState.images}
          currentIndex={lightboxState.currentIndex}
          onSelectIndex={handleSelectLightboxIndex}
          title={lightboxState.title}
        />
      </div>
    </BrowserRouter>
  );
}
