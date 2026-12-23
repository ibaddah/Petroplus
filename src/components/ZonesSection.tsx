import React from 'react';
import { MapPin } from 'lucide-react';

export const ZonesSection: React.FC = () => {
  return (
    <section id="zones" aria-labelledby="zones-heading" className="py-6 lg:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] bg-white border border-slate-200/75 p-7 sm:p-10 space-y-3">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            <MapPin className="w-3.5 h-3.5 text-amber-600" />
            <span>Zones de livraison</span>
          </p>
          <h2
            id="zones-heading"
            className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-[-0.025em]"
          >
            Basés à Marrakech, nous livrons partout au Maroc
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl">
            Depuis notre base opérationnelle à Marrakech, nous assurons une forte réactivité pour
            nos clients de la région Marrakech-Safi (Guéliz, Sidi Ghanem, Targa, Route de
            Casablanca, Route de l&apos;Ourika, Tamansourt, Echemmaia, Youssoufia, Safi) ainsi que
            des livraisons régulières en citernes vers Agadir, Casablanca, Rabat, Tanger, Fès,
            Meknès, Oujda et l&apos;ensemble du territoire marocain.
          </p>
        </div>
      </div>
    </section>
  );
};
