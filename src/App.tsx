import React, { useState } from 'react';
import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { HeroSlider } from './components/HeroSlider';
import { NoticeBoard } from './components/NoticeBoard';
import { PrincipalMessage } from './components/PrincipalMessage';
import { KeyStats } from './components/KeyStats';
import { AcademicWings } from './components/AcademicWings';
import { FacilitiesGrid } from './components/FacilitiesGrid';
import { GallerySection } from './components/GallerySection';
import { Testimonials } from './components/Testimonials';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MandatoryDisclosureModal } from './components/MandatoryDisclosureModal';
import { AdmissionModal } from './components/AdmissionModal';
import { FeePaymentModal } from './components/FeePaymentModal';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [activeModal, setActiveModal] = useState<'admission' | 'fee' | 'cbse' | 'contact' | null>(null);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenModal = (modalType: 'admission' | 'fee' | 'cbse' | 'contact') => {
    if (modalType === 'contact') {
      handleNavigate('contact');
      return;
    }
    setActiveModal(modalType);
  };

  const handleCloseModal = () => {
    setActiveModal(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-amber-400 selection:text-blue-950 flex flex-col justify-between">
      <div>
        {/* Top Utility Bar & Scrolling Ticker */}
        <TopBar onOpenModal={handleOpenModal} />

        {/* Sticky Responsive Header Navigation */}
        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onOpenModal={handleOpenModal}
        />

        {/* Main Content Sections */}
        <main>
          {/* Hero Section Banner Carousel */}
          <HeroSlider
            onOpenModal={handleOpenModal}
            onNavigate={handleNavigate}
          />

          {/* Notice Board & Events Section */}
          <NoticeBoard onOpenModal={handleOpenModal} />

          {/* Principal's Desk & Leadership Message */}
          <PrincipalMessage onOpenModal={handleOpenModal} />

          {/* School Key Statistics & Achievements */}
          <KeyStats />

          {/* CBSE Curriculum Wings */}
          <AcademicWings onOpenModal={handleOpenModal} />

          {/* Infrastructure & Facilities Grid */}
          <FacilitiesGrid onOpenModal={handleOpenModal} />

          {/* Photo & Video Gallery */}
          <GallerySection />

          {/* Parent & Alumni Testimonials */}
          <Testimonials />

          {/* Contact Us & Map Section */}
          <ContactSection />
        </main>
      </div>

      {/* Comprehensive Footer */}
      <Footer onNavigate={handleNavigate} onOpenModal={handleOpenModal} />

      {/* Modals Hub */}
      <MandatoryDisclosureModal
        isOpen={activeModal === 'cbse'}
        onClose={handleCloseModal}
      />

      <AdmissionModal
        isOpen={activeModal === 'admission'}
        onClose={handleCloseModal}
      />

      <FeePaymentModal
        isOpen={activeModal === 'fee'}
        onClose={handleCloseModal}
      />
    </div>
  );
}
