import React, { useState } from 'react';
import { Building2, Factory, HardHat, Truck, Home, Zap, Fuel, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { SECTORS_DATA } from '../data/petroplusData';

export const SectorsSection: React.FC = () => {
  const [selectedSectorId, setSelectedSectorId] = useState<string>(SECTORS_DATA[0].id);

  const activeSector = SECTORS_DATA.find((s) => s.id === selectedSectorId) || SECTORS_DATA[0];

  const getSectorIcon = (iconName: string, className = "w-5 h-5") => {
    switch (iconName) {
      case 'Fuel':
        return <Fuel className={className} />;
      case 'Building2':
        return <Building2 className={className} />;
      case 'Factory':
        return <Factory className={className} />;
      case 'HardHat':
        return <HardHat className={className} />;
      case 'Truck':
        return <Truck className={className} />;
      case 'Home':
        return <Home className={className} />;
      case 'Zap':
        return <Zap className={className} />;
      default:
        return <Truck className={className} />;
    }
  };

  return (
    <section id="secteurs" className="py-14 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold uppercase tracking-wider mb-2 border border-amber-200">
            Secteurs d'Intervention
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Cliquez sur un secteur pour afficher les détails
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Solutions adaptées pour chaque activité, des stations-service aux résidences privées.
          </p>
        </div>

        {/* Interactive Sector Buttons Row (6 Sectors) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 max-w-5xl mx-auto mb-8">
          {SECTORS_DATA.map((sector) => {
            const isSelected = selectedSectorId === sector.id;

            return (
              <button
                key={sector.id}
                type="button"
                onClick={() => setSelectedSectorId(sector.id)}
                className={`p-3 rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-200 border ${
                  isSelected
                    ? 'bg-slate-950 text-white border-amber-500 shadow-md ring-2 ring-amber-500/20'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center mb-1.5 ${
                    isSelected
                      ? 'bg-amber-400 text-slate-950 font-bold'
                      : 'bg-white text-slate-600 border border-slate-200'
                  }`}
                >
                  {getSectorIcon(sector.icon, "w-4 h-4")}
                </div>

                <span className="text-xs font-bold leading-tight">
                  {sector.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detailed Reveal Card for Active Sector (Concise & Informative, No duplicate buttons) */}
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-3xl mx-auto">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-slate-950 text-amber-400 flex items-center justify-center shrink-0">
                {getSectorIcon(activeSector.icon, "w-5 h-5")}
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-950">
                  {activeSector.title}
                </h3>
                <p className="text-xs font-semibold text-amber-700 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {activeSector.coverageNote}
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-slate-800 text-xs font-semibold border border-slate-200 self-start sm:self-auto">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              {activeSector.badge}
            </div>
          </div>

          {/* Description */}
          <div className="py-4 space-y-4">
            <p className="text-sm text-slate-700 leading-relaxed">
              {activeSector.description}
            </p>

            {/* Concise Benefits */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Points clés du service :
              </div>
              {activeSector.keyBenefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            {/* Recommended Citerne Pill */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200 text-xs">
              <span className="text-slate-500 font-medium">Gabarit recommandé :</span>
              <span className="font-bold text-slate-900 bg-slate-100 px-2.5 py-0.5 rounded-lg">
                {activeSector.recommendedTruck}
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
