import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Menu, X, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/petroplusData';
import { getWhatsAppUrl } from '../utils/communication';
import { PetroplusLogo } from './PetroplusLogo';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'À Propos', href: '#apropos' },
    { label: 'Notre Flotte', href: '#flotte' },
    { label: 'Secteurs d\'Activité', href: '#secteurs' },
    { label: 'Contact', href: '#contact' },
  ];

  const defaultWaUrl = getWhatsAppUrl("Bonjour PETROPLUS, je souhaite des informations pour une livraison de carburant.");

  return (
    <header className="sticky top-0 z-50 transition-all duration-300">
      {/* Top minimal strip */}
      <div className="bg-slate-950 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center space-x-2 text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span className="font-semibold text-slate-200">Marrakech & National</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-300 hidden sm:inline">Distribution de Carburants & Gestion de Stations-Service</span>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href={`tel:${COMPANY_INFO.phones.primaryRaw}`}
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-semibold">{COMPANY_INFO.phones.primary}</span>
            </a>
            <span className="text-slate-700">|</span>
            <a
              href={defaultWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-bold transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <nav
        className={`bg-white/95 backdrop-blur-md transition-all duration-200 border-b ${
          isScrolled ? 'border-slate-200 shadow-sm py-2.5' : 'border-slate-100 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Official Brand Logo */}
          <a href="#" className="flex items-center group">
            <PetroplusLogo className="h-10 sm:h-12 w-auto" variant="dark" />
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-bold text-slate-700 hover:text-amber-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Quick Header Actions */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href={`tel:${COMPANY_INFO.phones.primaryRaw}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 rounded-xl border border-slate-200 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-600" />
              <span>Appeler</span>
            </a>

            <a
              href={defaultWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-xs transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Direct</span>
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-3 shadow-lg">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 text-sm font-bold text-slate-800 hover:text-amber-600"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-600 text-white font-bold text-xs"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Direct ({COMPANY_INFO.phones.whatsapp})</span>
              </a>
              <a
                href={`tel:${COMPANY_INFO.phones.primaryRaw}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-100 text-slate-800 font-bold text-xs"
              >
                <Phone className="w-4 h-4 text-amber-600" />
                <span>Appel Direct ({COMPANY_INFO.phones.primary})</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
