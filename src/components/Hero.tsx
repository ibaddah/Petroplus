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
    <section className="pt-3 pb-4 sm:pt-5 sm:pb-6 lg:pt-7 lg:pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">
          {/* Left Col: Editorial Display Typography */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-3 sm:space-y-4 lg:space-y-5"
          >
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              Distribution Nationale · +20 ans d&apos;expertise
            </div>

            <h1 className="text-[2rem] sm:text-4xl lg:text-[3.15rem] font-bold text-slate-900 tracking-[-0.03em] leading-[1.07]">
              Distribution de carburant au Maroc
            </h1>

            <p className="text-sm sm:text-base lg:text-[17px] text-slate-600 leading-relaxed max-w-lg">
              Basé à Marrakech, livraison de{' '}
              <strong className="font-semibold text-slate-900">Gasoil 10 ppm</strong>,{' '}
              <strong className="font-semibold text-slate-900">Sans Plomb 95</strong> et{' '}
              <strong className="font-semibold text-slate-900">Fioul</strong>{' '}
              <strong className="font-semibold text-slate-900">partout au Maroc</strong>.
            </p>

            {/* Primary Actions */}
            <div className="grid grid-cols-2 sm:flex sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-2xl bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold shadow-sm transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span className="sm:hidden">WhatsApp</span>
                <span className="hidden sm:inline">Commander sur WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 opacity-80 hidden sm:inline" />
              </a>

              <a
                href={`tel:${COMPANY_INFO.phones.primaryRaw}`}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-900 text-sm font-semibold tabular-nums shadow-2xs transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-600 shrink-0" />
                <span className="sm:hidden">Appeler</span>
                <span className="hidden sm:inline">{COMPANY_INFO.phones.primary}</span>
              </a>
            </div>

            {/* Clean Inline Metadata (desktop/tablet) */}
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

          {/* Right Col: Clean Visual Card + Unified Fleet Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.06 }}
            className="lg:col-span-6 space-y-2.5"
          >
            <div className="rounded-[24px] bg-white p-1.5 border border-slate-200/75 shadow-[0_18px_45px_-24px_rgba(15,23,42,0.16)]">
              <div className="aspect-[16/9] w-full overflow-hidden rounded-[18px] bg-slate-100">
                <img
                  src={heroBg}
                  alt="Flotte de camions-citernes PETROPLUS pour le transport et la distribution de carburants partout au Maroc"
                  className="w-full h-full object-cover object-center"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/75 px-4 py-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                  Partout au Maroc
                </span>
                <div className="text-sm sm:text-[15px] font-bold text-slate-900 tabular-nums">
                  Citernes 2T · 6T · 15T · 33T
                </div>
              </div>
              <span className="text-xs font-medium text-slate-500 shrink-0 tabular-nums">
                2 000 L – 33 000 L
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
