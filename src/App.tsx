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
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-amber-500 selection:text-white">
      {/* Sticky Header */}
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* About Section: History, 2021, +20y experience, base Marrakech, B2B focus */}
        <AboutSection />

        {/* Fleet Section with real photos of 2T, 6T, 15T and 33T */}
        <FleetSection />

        {/* Sectors Section with interactive buttons and full details reveal */}
        <SectorsSection />

        {/* Direct Contact (WhatsApp & Email) with small discreet hours & location at the bottom */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating 1-tap WhatsApp and Phone Bar for Mobile */}
      <FloatingActionBar />
    </div>
  );
}
