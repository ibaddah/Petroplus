import React from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin } from 'lucide-react';
import { COMPANY_INFO, heroBg } from '../data/petroplusData';
import { getDirectMailtoUrl } from '../utils/communication';

export const Hero: React.FC = () => {
  const quickMailto = getDirectMailtoUrl(
    'Demande de livraison - PETROPLUS',
    "Bonjour PETROPLUS,\n\nJe souhaite passer une commande de carburant.\n\nProduit :\nVolume estimé :\nLieu de livraison :\nTéléphone :\n\nMerci."
  );

  return (
    <section className="pt-3 pb-4 sm:pt-5 sm:pb-5 lg:pt-6 lg:pb-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch">
          {/* Left Col: Balanced Editorial + Bottom-Aligned Key Facts */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-6 flex flex-col justify-between gap-5 lg:gap-6 py-1 lg:py-2"
          >
            <div className="space-y-3 sm:space-y-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                Distribution Nationale · +20 ans d&apos;expertise
              </div>

              <h1 className="text-[1.85rem] sm:text-4xl lg:text-[3rem] font-bold text-slate-900 tracking-[-0.03em] leading-[1.07]">
                Transport et distribution de carburant au Maroc
              </h1>

              <p className="text-sm sm:text-base lg:text-[17px] text-slate-600 leading-relaxed max-w-lg">
                Basé à Marrakech, livraison de{' '}
                <strong className="font-semibold text-slate-900">Gasoil 10 ppm</strong>,{' '}
                <strong className="font-semibold text-slate-900">Sans Plomb 95</strong> et{' '}
                <strong className="font-semibold text-slate-900">Fioul</strong>{' '}
                <strong className="font-semibold text-slate-900">partout au Maroc</strong>.
              </p>
            </div>

            <div className="hidden sm:block space-y-3">
              {/* Compact 3-Metric Bento Strip */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-2xl bg-white border border-slate-200/75 px-3.5 py-3">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                    Couverture
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">
                    Tout le Maroc
                  </div>
                </div>
                <div className="rounded-2xl bg-white border border-slate-200/75 px-3.5 py-3">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-amber-700">
                    Délai max
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5 tabular-nums">
                    Sous 48h
                  </div>
                </div>
                <div className="rounded-2xl bg-white border border-slate-200/75 px-3.5 py-3">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Capacités
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5 tabular-nums">
                    2T – 33T
                  </div>
                </div>
              </div>

              {/* Clean Inline Metadata */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-500 px-0.5">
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
            </div>
          </motion.div>

          {/* Right Col: Full-Height Aligned Fleet Photo Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.06 }}
            className="lg:col-span-6 flex"
          >
            <div className="w-full rounded-[24px] bg-white p-1.5 border border-slate-200/75 shadow-[0_18px_45px_-24px_rgba(15,23,42,0.16)] flex">
              <div className="w-full aspect-[21/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[320px] overflow-hidden rounded-[18px] bg-slate-100">
                <img
                  src={heroBg}
                  alt="Flotte de camions-citernes PETROPLUS pour le transport et la distribution de carburants partout au Maroc"
                  className="w-full h-full object-cover object-center"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
