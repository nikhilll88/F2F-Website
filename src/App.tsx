import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import type { BookingPrefill, ClassCategory } from './types/site';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { WhySection } from './sections/WhySection';
import { FacilitiesSection } from './sections/FacilitiesSection';
import { ClassesSection } from './sections/ClassesSection';
import { TrainersSection } from './sections/TrainersSection';
import { PricingSection } from './sections/PricingSection';
import { AiCoachSection } from './sections/AiCoachSection';
import { ToolsSection } from './sections/ToolsSection';
import { TransformationsSection } from './sections/TransformationsSection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { GallerySection } from './sections/GallerySection';
import { FaqSection } from './sections/FaqSection';
import { ContactLocationSection } from './sections/ContactLocationSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { TimetableModal } from './components/TimetableModal';
import { StickyActionBars } from './components/StickyActionBars';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [modalPrefill, setModalPrefill] = useState<BookingPrefill | undefined>(undefined);

  const [timetableModalOpen, setTimetableModalOpen] = useState(false);
  const [timetableFilter, setTimetableFilter] = useState<ClassCategory | 'All'>('All');

  const openBookingModal = (prefill?: BookingPrefill) => {
    setModalPrefill(prefill);
    setBookingModalOpen(true);
  };

  const openTimetableModal = (category?: ClassCategory) => {
    setTimetableFilter(category ?? 'All');
    setTimetableModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0B0D] text-[#F5F1EA] flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#C8A45C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B0B0D]"
        >
          Skip to main content
        </a>

        <AnnouncementBar onBookTrial={() => openBookingModal({ source: 'announcement_bar' })} />
        <Navbar onBookTrial={() => openBookingModal({ source: 'navbar' })} />

        <main id="main-content" className="flex-1">
          <HeroSection onBookTrial={() => openBookingModal({ source: 'hero' })} />
          <WhySection />
          <FacilitiesSection />
          <ClassesSection onOpenTimetable={openTimetableModal} />
          <TrainersSection onBookTrainer={(prefill) => openBookingModal(prefill)} />
          <PricingSection onSelectPlan={(prefill) => openBookingModal(prefill)} />
          <AiCoachSection onBookTrainer={(prefill) => openBookingModal(prefill)} />
          <ToolsSection />
          <TransformationsSection />
          <TestimonialsSection />
          <GallerySection />
          <FaqSection />
          <ContactLocationSection />
        </main>

        <Footer onOpenTimetable={() => openTimetableModal()} />

        <TimetableModal
          open={timetableModalOpen}
          selectedCategory={timetableFilter}
          onCategoryChange={setTimetableFilter}
          onClose={() => setTimetableModalOpen(false)}
          onReserveSpot={(prefill) => openBookingModal(prefill)}
        />

        <BookingModal
          open={bookingModalOpen}
          prefill={modalPrefill}
          onClose={() => setBookingModalOpen(false)}
        />

        <StickyActionBars onBookTrial={() => openBookingModal({ source: 'sticky_mobile_bar' })} />
      </div>
    </MotionConfig>
  );
}
