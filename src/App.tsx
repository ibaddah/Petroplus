import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { FleetSection } from './components/FleetSection';
import { SectorsSection } from './components/SectorsSection';
import { ContactSection } from './components/ContactSection';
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

        {/* Interactive Fleet Explorer */}
        <FleetSection />

        {/* About Bento */}
        <AboutSection />

        {/* Sectors Grid */}
        <SectorsSection />

        {/* Dispatch & Order Hub */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating 1-tap WhatsApp and Phone Bar for Mobile */}
      <FloatingActionBar />
    </div>
  );
}
