/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CortesSection } from './components/CortesSection';
import { VisagismoSection } from './components/VisagismoSection';
import { GallerySection } from './components/GallerySection';
import { LocationExperience } from './components/LocationExperience';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BookingModal } from './components/BookingModal';
import { MobileStickyBooking } from './components/MobileStickyBooking';
import { Footer } from './components/Footer';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  const handleOpenBooking = (serviceId?: string) => {
    setPreselectedService(serviceId);
    setBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingModalOpen(false);
  };

  const scrollToCortes = () => {
    const el = document.getElementById('cortes');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col selection:bg-[#d4af37] selection:text-black">
      {/* Top Navbar */}
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      {/* Main Page Content */}
      <main className="flex-1">
        {/* Hero Section: Impactful Phrase & Easy Booking Button */}
        <Hero
          onOpenBooking={() => handleOpenBooking()}
          onExploreCuts={scrollToCortes}
        />

        {/* Cortes & Barba Section: Complete Names, Photos & Pricing */}
        <CortesSection onSelectService={(serviceId) => handleOpenBooking(serviceId)} />

        {/* Visagismo & Concept Section (Refine Concept inspired) */}
        <VisagismoSection onOpenBooking={() => handleOpenBooking()} />

        {/* Barbershop Atmosphere & Gallery */}
        <GallerySection />

        {/* Santana de Parnaíba Location, Amenities & Directions */}
        <LocationExperience onOpenBooking={() => handleOpenBooking()} />

        {/* Customer Reviews & Social Proof */}
        <TestimonialsSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Persistent Mobile Bottom Bar for Easy 1-Tap Booking */}
      <MobileStickyBooking onOpenBooking={() => handleOpenBooking()} />

      {/* Interactive Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={handleCloseBooking}
        preselectedServiceId={preselectedService}
      />
    </div>
  );
}
