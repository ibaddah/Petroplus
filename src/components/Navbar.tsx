import React, { useState } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/petroplusData';
import { getWhatsAppUrl } from '../utils/communication';
import { PetroplusLogo } from './PetroplusLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Flotte', href: '#flotte' },
    { label: 'Expertise', href: '#apropos' },
    { label: 'Secteurs', href: '#secteurs' },
    { label: 'Commander', href: '#contact' },
  ];

  const defaultWaUrl = getWhatsAppUrl(
    'Bonjour PETROPLUS, je souhaite commander une livraison de carburant.'
  );

  return (
    <header className="sticky top-0 z-50 pt-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto rounded-2xl bg-white/85 backdrop-blur-xl border border-slate-200/75 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.12)] px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        <a href="#" className="flex items-center shrink-0" aria-label="PETROPLUS Accueil">
          <PetroplusLogo className="h-10 sm:h-11 w-auto" variant="dark" />
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-1.5 rounded-xl text-[13px] font-medium text-slate-600 hover:text-slate-950 hover:bg-slate-100/80 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-2.5">
          <a
            href={`tel:${COMPANY_INFO.phones.primaryRaw}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100/80 hover:bg-slate-200/70 text-xs font-semibold text-slate-800 tabular-nums transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-slate-500" />
            <span>{COMPANY_INFO.phones.primary}</span>
          </a>

          <a
            href={defaultWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#16a34a] hover:bg-[#15803d] text-white text-xs font-semibold transition-colors"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label="Menu"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden max-w-7xl mx-auto mt-2 rounded-2xl border border-slate-200/80 bg-white/95 backdrop-blur-xl p-4 space-y-2 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <a
              href={defaultWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#16a34a] text-white text-xs font-semibold"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp · {COMPANY_INFO.phones.whatsapp}</span>
            </a>
            <a
              href={`tel:${COMPANY_INFO.phones.primaryRaw}`}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-100 text-slate-900 text-xs font-semibold"
            >
              <Phone className="w-4 h-4 text-slate-600" />
              <span>Appeler · {COMPANY_INFO.phones.primary}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
