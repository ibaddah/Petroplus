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

        {/* Editorial Overview Card (300–400 words) */}
        <article className="mt-5 rounded-[28px] bg-white border border-slate-200/75 p-8 sm:p-10 space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-[-0.02em]">
            Distribution de gasoil et de carburant au Maroc avec PETROPLUS
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
            <div className="space-y-3">
            <p>
                <strong className="font-semibold text-slate-900">PETROPLUS</strong>, aussi écrit{' '}
                <strong className="font-semibold text-slate-900">Petro Plus</strong> (PETROPLUS
                SARL), est une société marocaine spécialisée dans la distribution de carburant et le
                transport de produits pétroliers. Installée à Marrakech, au Bd Allal Fassi, Marstane
                Amerchich, notre entreprise sert aussi bien les{' '}
                <strong className="font-semibold text-slate-900">particuliers</strong> que les{' '}
                <strong className="font-semibold text-slate-900">entreprises</strong> ayant besoin
                d&apos;un approvisionnement fiable et régulier.
              </p>
              <p>
                Nous assurons la livraison directe de trois principaux produits pétroliers : le{' '}
                <strong className="font-semibold text-slate-900">Gasoil 10</strong> destiné aux
                véhicules, engins de chantier, groupes électrogènes et cuves privatives, le{' '}
                <strong className="font-semibold text-slate-900">Sans Plomb 95</strong> pour les
                besoins en essence, ainsi que le{' '}
                <strong className="font-semibold text-slate-900">Fioul</strong> utilisé pour les
                chaudières et installations thermiques. PETROPLUS accompagne également
                l&apos;exploitation technique de stations-service.
              </p>
            </div>
            <div className="space-y-3">
              <p>
                Pour s&apos;adapter à chaque configuration de site et à chaque volume, notre flotte
                couvre quatre capacités de citernes :{' '}
                <strong className="font-semibold text-slate-900">2 000 L (2T)</strong> pour les
                accès étroits, zones urbaines et livraisons à domicile,{' '}
                <strong className="font-semibold text-slate-900">6 000 L (6T)</strong> pour les PME
                et établissements hôteliers,{' '}
                <strong className="font-semibold text-slate-900">15 000 L (15T)</strong> pour les
                usines et chantiers, et{' '}
                <strong className="font-semibold text-slate-900">33 000 L (33T)</strong> pour le
                transport en grand vrac. Chaque camion est équipé de volucompteurs étalonnés et
                d&apos;un bon de dépotage remis à la livraison.
              </p>
              <p>
                Nos clients comprennent les entreprises, hôtels et riads, chantiers BTP, unités
                industrielles, parcs automobiles, stations-service ainsi que les villas et domiciles
                privés. Pour demander un devis ou planifier une livraison, il suffit de nous
                contacter directement par WhatsApp au{' '}
                <strong className="font-semibold text-slate-900">+212 7 73 80 04 63</strong>, par
                téléphone au{' '}
                <strong className="font-semibold text-slate-900">+212 6 14 70 43 56</strong> ou par
                email à{' '}
                <strong className="font-semibold text-slate-900">contact@petroplus.ma</strong>.
                Retrouvez plus de détails sur notre page{' '}
                <a
                  href="/a-propos.html"
                  className="font-semibold text-slate-900 underline underline-offset-4 hover:text-[#16a34a]"
                >
                  À propos de PETROPLUS
                </a>
                .
              </p>
              <p>
                Découvrez également nos pages dédiées selon votre activité :{' '}
                <a
                  href="/livraison-gasoil-maroc.html"
                  className="font-semibold text-slate-900 underline underline-offset-4 hover:text-[#16a34a]"
                >
                  livraison de gasoil en vrac
                </a>
                ,{' '}
                <a
                  href="/carburant-btp-chantiers.html"
                  className="font-semibold text-slate-900 underline underline-offset-4 hover:text-[#16a34a]"
                >
                  approvisionnement pour chantiers BTP
                </a>
                ,{' '}
                <a
                  href="/approvisionnement-groupes-electrogenes.html"
                  className="font-semibold text-slate-900 underline underline-offset-4 hover:text-[#16a34a]"
                >
                  groupes électrogènes et hôtels
                </a>{' '}
                et{' '}
                <a
                  href="/transport-citerne-hydrocarbures.html"
                  className="font-semibold text-slate-900 underline underline-offset-4 hover:text-[#16a34a]"
                >
                  transport par citerne
                </a>
                . Chaque demande est traitée directement par notre équipe avec confirmation du
                volume, du lieu de dépotage et des disponibilités de nos camions.
              </p>
            </div>
          </div>
        </article>

        {/* Particuliers Dedicated Bento Section */}
        <article
          id="particuliers"
          className="mt-5 rounded-[28px] bg-white border border-slate-200/75 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-700">
              Particuliers &amp; Résidences
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-[-0.025em]">
              Livraison de carburant pour les particuliers
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              PETROPLUS livre aussi les particuliers : <strong className="font-semibold text-slate-900">villas</strong>,{' '}
              <strong className="font-semibold text-slate-900">riads</strong> et{' '}
              <strong className="font-semibold text-slate-900">résidences</strong>. Notre citerne
              compacte 2T (2 000 L) avec flexible de 40 m accède aux allées étroites et portails
              résidentiels pour le remplissage de vos cuves de chauffage ou groupes électrogènes.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <a
              href="/livraison-gasoil-domicile.html"
              className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
            >
              Livraison à domicile (2T)
            </a>
            <a
              href="https://wa.me/212773800463?text=Bonjour%20PETROPLUS%2C%20je%20souhaite%20un%20devis%20pour%20une%20livraison%20de%20gasoil%20%C3%A0%20domicile."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold transition-colors"
            >
              Devis par WhatsApp
            </a>
          </div>
        </article>
      </div>
    </section>
  );
};
