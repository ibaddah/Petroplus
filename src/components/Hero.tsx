import React from 'react';
import { motion } from 'motion/react';
import { Phone, ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { COMPANY_INFO, heroBg } from '../data/petroplusData';
import { getWhatsAppUrl, getDirectMailtoUrl } from '../utils/communication';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Hero: React.FC = () => {
  const quickWaUrl = getWhatsAppUrl(
    'Bonjour PETROPLUS, je souhaite commander une livraison de carburant.'
  );
  const quickMailto = getDirectMailtoUrl(
    'Demande de livraison - PETROPLUS',
    "Bonjour PETROPLUS,\n\nJe souhaite passer une commande de carburant.\n\nProduit :\nVolume estimé :\nLieu de livraison :\nTéléphone :\n\nMerci."
  );

  return (
    <section className="pt-6 pb-8 sm:pt-8 sm:pb-10 lg:pt-10 lg:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left 7 Cols: Editorial Display Typography */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              Distribution Nationale · Depuis 2021 · +20 ans d&apos;expertise
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.05rem] font-bold text-slate-900 tracking-[-0.03em] leading-[1.08]">
              Distribution de carburant au Maroc
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Basé à Marrakech, PETROPLUS est votre partenaire de confiance pour la distribution de
              carburant au Maroc. Nous approvisionnons les professionnels (entreprises, chantiers
              BTP, hôtels, usines, cliniques, flottes de transport et stations) en{' '}
              <strong className="font-semibold text-slate-900">Gasoil 10 ppm</strong>,{' '}
              <strong className="font-semibold text-slate-900">Sans Plomb 95</strong> et{' '}
              <strong className="font-semibold text-slate-900">Fioul</strong>, avec des livraisons
              partout au Maroc grâce à notre flotte de citernes de 2T (2 000 L) à 33T (33 000 L).
            </p>

            {/* Primary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold shadow-sm transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Commander sur WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 opacity-80" />
              </a>

              <a
                href={`tel:${COMPANY_INFO.phones.primaryRaw}`}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-900 text-sm font-semibold tabular-nums shadow-2xs transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-600" />
                <span>{COMPANY_INFO.phones.primary}</span>
              </a>
            </div>

            {/* Clean Inline Metadata */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-slate-500">
              <a
                href={quickMailto}
                className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-slate-950 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>{COMPANY_INFO.emails.contact}</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{COMPANY_INFO.headquarters}</span>
              </span>
            </div>
          </motion.div>

          {/* Right 6 Cols: 2026 Bento Visual Stack */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.06 }}
            className="lg:col-span-6 space-y-3"
          >
            <div className="rounded-[26px] bg-white p-2 border border-slate-200/75 shadow-[0_18px_45px_-24px_rgba(15,23,42,0.16)]">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-slate-100">
                <img
                  src={heroBg}
                  alt="Flotte de camions-citernes PETROPLUS pour le transport et la distribution de carburants au Maroc"
                  className="w-full h-full object-cover object-center"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white border border-slate-200/75 p-4 sm:p-5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-700">
                  Proximité · Accès Étroits
                </div>
                <div className="text-lg sm:text-xl font-bold text-slate-900 mt-1 tabular-nums">
                  Citerne 2T · 2 000 L
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  Villas, établissements &amp; accès étroits
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200/75 p-4 sm:p-5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                  National · Grand Vrac
                </div>
                <div className="text-lg sm:text-xl font-bold text-slate-900 mt-1 tabular-nums">
                  6T · 15T · 33T
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  Usines, BTP, hôtels &amp; stations
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
