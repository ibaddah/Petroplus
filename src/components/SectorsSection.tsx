import React from 'react';
import { SECTORS_DATA } from '../data/petroplusData';

export const SectorsSection: React.FC = () => {
  return (
    <section id="secteurs" className="py-6 lg:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              Secteurs d&apos;Activité
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-[-0.025em] mt-1">
              Des solutions par métier
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SECTORS_DATA.map((sector) => (
            <article
              key={sector.id}
              className="group rounded-3xl bg-white border border-slate-200/75 overflow-hidden flex flex-col justify-between hover:border-slate-300 hover:shadow-[0_14px_34px_-22px_rgba(15,23,42,0.14)] transition-all"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={sector.image}
                    alt={`${sector.title} — livraison de carburant PETROPLUS au Maroc`}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="p-6 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="text-amber-700">{sector.recommendedTruck}</span>
                    <span className="text-slate-400">{sector.badge}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{sector.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{sector.description}</p>
                </div>
              </div>

              <div className="px-6 pb-5 pt-3 border-t border-slate-100 text-xs text-slate-500">
                {sector.coverageNote}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
