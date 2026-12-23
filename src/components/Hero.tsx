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
    <section className="pt-3 pb-3 sm:pt-5 sm:pb-5 lg:pt-6 lg:pb-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-center">
          {/* Left Col: Editorial Display Typography */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-2.5 sm:space-y-4 lg:space-y-5"
          >
            <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              Distribution Nationale · +20 ans d&apos;expertise
            </div>

            <h1 className="text-[1.8rem] sm:text-4xl lg:text-[3.1rem] font-bold text-slate-900 tracking-[-0.03em] leading-[1.08]">
              Distribution de carburant au Maroc
            </h1>

            <p className="text-[13.5px] sm:text-base lg:text-[17px] text-slate-600 leading-relaxed max-w-lg">
              Basé à Marrakech, livraison de{' '}
              <strong className="font-semibold text-slate-900">Gasoil 10 ppm</strong>,{' '}
              <strong className="font-semibold text-slate-900">Sans Plomb 95</strong> et{' '}
              <strong className="font-semibold text-slate-900">Fioul</strong> partout au Maroc.
            </p>

            {/* Primary Actions */}
            <div className="grid grid-cols-2 sm:flex sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 pt-0.5">
              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-2.5 sm:py-3.5 rounded-2xl bg-[#16a34a] hover:bg-[#15803d] text-white text-xs sm:text-sm font-semibold shadow-sm transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span className="sm:hidden">WhatsApp</span>
                <span className="hidden sm:inline">Commander sur WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-80 hidden sm:inline" />
              </a>

              <a
                href={`tel:${COMPANY_INFO.phones.primaryRaw}`}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 sm:py-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-900 text-xs sm:text-sm font-semibold tabular-nums shadow-2xs transition-colors"
              >
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-600 shrink-0" />
                <span className="truncate">{COMPANY_INFO.phones.primary}</span>
              </a>
            </div>

            {/* Clean Inline Metadata (hidden on tiny phones so Secteurs appears above the fold) */}
            <div className="hidden sm:flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-xs text-slate-500">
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
            className="lg:col-span-6 space-y-2 sm:space-y-2.5"
          >
            <div className="rounded-[20px] sm:rounded-[24px] bg-white p-1 sm:p-1.5 border border-slate-200/75 shadow-[0_18px_45px_-24px_rgba(15,23,42,0.16)]">
              <div className="aspect-[21/9] sm:aspect-[16/9] lg:aspect-[19/10] w-full overflow-hidden rounded-[16px] sm:rounded-[18px] bg-slate-100">
                <img
                  src={heroBg}
                  alt="Flotte de camions-citernes PETROPLUS pour le transport et la distribution de carburants au Maroc"
                  className="w-full h-full object-cover object-center"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
              <div className="rounded-xl sm:rounded-2xl bg-white border border-slate-200/75 px-3 py-2 sm:px-4 sm:py-3">
                <div className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-amber-700">
                  Proximité · Accès Étroits
                </div>
                <div className="text-sm sm:text-lg font-bold text-slate-900 mt-0.5 tabular-nums">
                  Citerne 2T · 2 000 L
                </div>
                <div className="hidden sm:block text-[11px] text-slate-500">
                  Villas, établissements &amp; accès étroits
                </div>
              </div>

              <div className="rounded-xl sm:rounded-2xl bg-white border border-slate-200/75 px-3 py-2 sm:px-4 sm:py-3">
                <div className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                  National · Grand Vrac
                </div>
                <div className="text-sm sm:text-lg font-bold text-slate-900 mt-0.5 tabular-nums">
                  6T · 15T · 33T
                </div>
                <div className="hidden sm:block text-[11px] text-slate-500">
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
