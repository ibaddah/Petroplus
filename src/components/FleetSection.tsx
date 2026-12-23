import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { FLEET_DATA } from '../data/petroplusData';
import { getWhatsAppUrl } from '../utils/communication';
import { WhatsAppIcon } from './WhatsAppIcon';

export const FleetSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(FLEET_DATA[0].id);
  const activeTruck = FLEET_DATA.find((t) => t.id === selectedId) || FLEET_DATA[0];

  const truckWaUrl = getWhatsAppUrl(
    `Bonjour PETROPLUS, je souhaite commander une livraison avec la ${activeTruck.name} (${activeTruck.capacityLitres}).`
  );

  return (
    <section id="flotte" className="py-6 lg:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header + Segmented Selector */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              Flotte de Citernes
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-[-0.025em]">
              Choisissez le gabarit adapté
            </h2>
          </div>

          <div className="inline-flex p-1.5 rounded-2xl bg-slate-200/70 self-start md:self-auto overflow-x-auto max-w-full">
            {FLEET_DATA.map((truck) => {
              const isSelected = truck.id === selectedId;
              return (
                <button
                  key={truck.id}
                  type="button"
                  onClick={() => setSelectedId(truck.id)}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                    isSelected ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeFleetTab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-xl bg-white shadow-xs"
                    />
                  )}
                  <span className="relative z-10 tabular-nums">{truck.tonnage}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Fleet Showcase Card */}
        <div className="rounded-[28px] bg-white border border-slate-200/75 p-4 sm:p-6 shadow-[0_18px_45px_-28px_rgba(15,23,42,0.14)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="aspect-video w-full overflow-hidden rounded-[20px] bg-slate-100">
                <img
                  key={activeTruck.id}
                  src={activeTruck.image}
                  alt={`${activeTruck.name} (${activeTruck.capacityLitres}) — PETROPLUS Maroc`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5 px-2 sm:px-0">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-amber-700">{activeTruck.coverageZone}</span>
                <span className="text-slate-500 tabular-nums">{activeTruck.capacityLitres}</span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  {activeTruck.name}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                  {activeTruck.idealFor}
                </p>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                {activeTruck.equipment.slice(0, 3).map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[#16a34a] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={truckWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Commander ({activeTruck.tonnage})</span>
                  <ArrowUpRight className="w-4 h-4 opacity-80" />
                </a>
                <a
                  href="/transport-citerne-hydrocarbures.html"
                  className="text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 underline underline-offset-4 transition-colors"
                >
                  Transport de produits pétroliers par citerne
                </a>
              </div>
            </div>
          </div>

          {/* Thumbnail Quick Switcher */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-slate-100">
            {FLEET_DATA.map((truck) => {
              const isSelected = truck.id === selectedId;
              return (
                <button
                  key={truck.id}
                  type="button"
                  onClick={() => setSelectedId(truck.id)}
                  className={`flex items-center gap-3 p-2.5 rounded-2xl text-left transition-all border ${
                    isSelected
                      ? 'bg-slate-50 border-slate-300'
                      : 'bg-white border-transparent hover:bg-slate-50/70'
                  }`}
                >
                  <img
                    src={truck.image}
                    alt={truck.name}
                    className="w-16 h-9 rounded-lg object-cover shrink-0 bg-slate-100"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 truncate">{truck.tonnage}</div>
                    <div className="text-[11px] text-slate-500 truncate">{truck.coverageZone}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
