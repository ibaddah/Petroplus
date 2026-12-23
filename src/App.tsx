import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { FleetSection } from './components/FleetSection';
import { SectorsSection } from './components/SectorsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { ZonesSection } from './components/ZonesSection';
import { Footer } from './components/Footer';
import { FloatingActionBar } from './components/FloatingActionBar';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F9] text-slate-900 selection:bg-emerald-100 selection:text-slate-900">
      {/* Sticky Header */}
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* Sectors Grid */}
        <SectorsSection />

        {/* Interactive Fleet Explorer */}
        <FleetSection />

        {/* About Bento, Editorial Overview & Particuliers */}
        <AboutSection />

        {/* FAQ Section for Users & SEO */}
        <FaqSection />

        {/* Dispatch & Order Hub */}
        <ContactSection />

        {/* Zones de livraison */}
        <ZonesSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating 1-tap WhatsApp and Phone Bar for Mobile */}
      <FloatingActionBar />
    </div>
  );
}
