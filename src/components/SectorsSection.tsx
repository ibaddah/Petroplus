import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SECTORS_DATA } from '../data/petroplusData';

const SECTOR_LINKS: Record<string, { href: string; label: string }> = {
  hotels: {
    href: '/carburant-hotels-riads.html',
    label: 'Livraison carburant hôtels et riads',
  },
  usines: {
    href: '/carburant-usines-industries.html',
    label: 'Carburant et fioul pour usines et industries',
  },
  btp: {
    href: '/carburant-btp-chantiers.html',
    label: 'Livraison de carburant chantier',
  },
  flottes: {
    href: '/carburant-flottes-entreprises.html',
    label: 'Approvisionnement parc auto et flottes',
  },
  domicile: {
    href: '/livraison-gasoil-domicile.html',
    label: 'Livraison de gasoil à domicile pour particuliers',
  },
  urgence: {
    href: '/approvisionnement-groupes-electrogenes.html',
    label: 'Approvisionnement groupes électrogènes',
  },
};

export const SectorsSection: React.FC = () => {
  return (
    <section id="secteurs" className="pt-2 pb-6 lg:pt-3 lg:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              Secteurs d&apos;Activité
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-[-0.025em] mt-0.5">
              Des solutions par métier
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SECTORS_DATA.map((sector) => {
            const link = SECTOR_LINKS[sector.id];
            return (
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
                      <span className="text-amber-700">Livraison directe</span>
                      <span className="text-slate-400">{sector.badge}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{sector.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{sector.description}</p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-3 text-xs text-slate-500">
                  <span className="truncate">{sector.coverageNote}</span>
                  {link && (
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-0.5 font-semibold text-slate-800 hover:text-[#16a34a] shrink-0 transition-colors"
                      aria-label={link.label}
                    >
                      <span>Détails</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
