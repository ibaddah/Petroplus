import React from 'react';
import { COMPANY_INFO } from '../data/petroplusData';

export const AboutSection: React.FC = () => {
  return (
    <section id="apropos" className="py-6 lg:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Large Left Bento Card */}
          <div className="lg:col-span-7 rounded-[28px] bg-white border border-slate-200/75 p-8 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                À Propos de PETROPLUS
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-[-0.025em] leading-tight">
                Fondée en 2021, portée par +20 ans d&apos;expertise pétrolière.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Basée à <strong className="font-semibold text-slate-900">{COMPANY_INFO.headquarters}</strong>,
                PETROPLUS SARL assure le transport et la distribution de Gasoil 10, Sans Plomb et
                Fioul, ainsi que l&apos;exploitation technique de stations-service au Maroc.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100">
              <div>
                <div className="text-xl sm:text-2xl font-bold text-slate-900 tabular-nums">+20 ans</div>
                <div className="text-xs text-slate-500 mt-0.5">Secteur pétrolier</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-slate-900 tabular-nums">40–45 m</div>
                <div className="text-xs text-slate-500 mt-0.5">Flexibles haute pression</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-slate-900 tabular-nums">24/7</div>
                <div className="text-xs text-slate-500 mt-0.5">Astreinte urgences</div>
              </div>
            </div>
          </div>

          {/* Right Stacked Bento Cards */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex-1 rounded-[28px] bg-white border border-slate-200/75 p-7 sm:p-8 flex flex-col justify-center space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                Métrologie &amp; Traçabilité
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Volucompteurs certifiés et bons officiels
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Chaque dépotage s&apos;effectue avec compteur étalonné, conformité ADR et remise
                immédiate du bon de livraison.
              </p>
            </div>

            <div className="flex-1 rounded-[28px] bg-white border border-slate-200/75 p-7 sm:p-8 flex flex-col justify-center space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Stations-Service &amp; B2B
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                De la résidence privée au site industriel
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Livraison urbaine 2T pour les accès étroits et ravitaillement vrac 6T, 15T et 33T
                partout au Maroc.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
