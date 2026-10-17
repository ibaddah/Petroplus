import React from 'react';
import { MapPin, Phone, Mail, MessageSquare, ArrowUp } from 'lucide-react';
import { COMPANY_INFO } from '../data/petroplusData';
import { getWhatsAppUrl } from '../utils/communication';
import { PetroplusLogo } from './PetroplusLogo';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const defaultWaUrl = getWhatsAppUrl(
    "Bonjour PETROPLUS, je vous contacte depuis votre site web."
  );

  return (
    <footer className="bg-slate-950 text-slate-400 pt-12 pb-24 md:pb-10 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-900 items-start">
          
          {/* Brand Info with Official Logo */}
          <div className="md:col-span-2 space-y-3">
            <div className="bg-white/95 px-3 py-1.5 rounded-2xl inline-block">
              <PetroplusLogo className="h-9 w-auto" variant="dark" />
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Transport, distribution de carburants (Gasoil 10, Sans Plomb, Fioul) et gestion de stations-service. Société fondée en 2021, s'appuyant sur +20 ans d'expertise dans le secteur pétrolier au Maroc. Basée à Marrakech.
            </p>

            <div className="text-[11px] text-slate-500">
              Livraison à domicile à Marrakech • Citernes 6T, 15T & 33T dans tout le Maroc.
            </div>
          </div>

          {/* Nav Links */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Navigation</h4>
            <ul className="space-y-1.5 text-xs">
              <li><a href="#apropos" className="hover:text-amber-400 transition-colors">À Propos</a></li>
              <li><a href="#flotte" className="hover:text-amber-400 transition-colors">Notre Flotte (2T, 6T, 15T, 33T)</a></li>
              <li><a href="#secteurs" className="hover:text-amber-400 transition-colors">Secteurs d'Activité</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">Contact Direct</a></li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Contacts Rapides</h4>
            <div className="space-y-1.5 text-xs">
              <a href={`tel:${COMPANY_INFO.phones.primaryRaw}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span className="font-mono">{COMPANY_INFO.phones.primary}</span>
              </a>

              <a href={defaultWaUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors">
                <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                <span className="font-mono">{COMPANY_INFO.phones.whatsapp}</span>
              </a>

              <a href={`mailto:${COMPANY_INFO.emails.contact}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span className="truncate">{COMPANY_INFO.emails.contact}</span>
              </a>

              <div className="flex items-center gap-2 text-slate-500 pt-1">
                <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>ZI Sidi Ghanem, Marrakech</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName}. Distribution de carburants & gestion de stations-service au Maroc.
          </div>

          <button
            onClick={scrollToTop}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-white transition-colors flex items-center gap-1 text-[11px]"
            aria-label="Retour en haut"
          >
            <ArrowUp className="w-3 h-3" />
            <span>Haut de page</span>
          </button>
        </div>

      </div>
    </footer>
  );
};
