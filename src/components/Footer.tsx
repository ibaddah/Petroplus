import React from 'react';
import { COMPANY_INFO } from '../data/petroplusData';
import { getWhatsAppUrl } from '../utils/communication';
import { PetroplusLogo } from './PetroplusLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="py-8 pb-20 sm:pb-8 text-slate-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <PetroplusLogo className="h-10 w-auto" variant="dark" />
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} {COMPANY_INFO.legalName} · {COMPANY_INFO.headquarters}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
            <a
              href={`tel:${COMPANY_INFO.phones.primaryRaw}`}
              className="hover:text-slate-950 tabular-nums transition-colors"
            >
              {COMPANY_INFO.phones.primary}
            </a>
            <a
              href={getWhatsAppUrl('Bonjour PETROPLUS, je vous contacte depuis votre site.')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#16a34a] hover:underline tabular-nums"
            >
              WhatsApp : {COMPANY_INFO.phones.whatsapp}
            </a>
            <a
              href={`mailto:${COMPANY_INFO.emails.contact}`}
              className="hover:text-slate-950 transition-colors"
            >
              {COMPANY_INFO.emails.contact}
            </a>
          </div>
        </div>

        <nav
          aria-label="Pages PETROPLUS"
          className="pt-4 border-t border-slate-200/70 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500"
        >
          <a href="/a-propos.html" className="hover:text-slate-900 transition-colors">
            À propos
          </a>
          <a href="/livraison-gasoil-domicile.html" className="hover:text-slate-900 transition-colors">
            Livraison à domicile
          </a>
          <a href="/livraison-gasoil-maroc.html" className="hover:text-slate-900 transition-colors">
            Livraison Gasoil en vrac
          </a>
          <a href="/carburant-btp-chantiers.html" className="hover:text-slate-900 transition-colors">
            Carburant BTP &amp; Chantiers
          </a>
          <a href="/carburant-hotels-riads.html" className="hover:text-slate-900 transition-colors">
            Hôtels &amp; Riads
          </a>
          <a
            href="/approvisionnement-groupes-electrogenes.html"
            className="hover:text-slate-900 transition-colors"
          >
            Groupes Électrogènes
          </a>
          <a href="/carburant-flottes-entreprises.html" className="hover:text-slate-900 transition-colors">
            Parcs auto &amp; Flottes
          </a>
          <a href="/carburant-usines-industries.html" className="hover:text-slate-900 transition-colors">
            Usines &amp; Industries
          </a>
          <a
            href="/transport-citerne-hydrocarbures.html"
            className="hover:text-slate-900 transition-colors"
          >
            Transport par Citerne (2T–33T)
          </a>
        </nav>
      </div>
    </footer>
  );
};
