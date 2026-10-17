import React from 'react';
import { Truck, Check, MapPin, Globe } from 'lucide-react';
import { FLEET_DATA } from '../data/petroplusData';

export const FleetSection: React.FC = () => {
  return (
    <section id="flotte" className="py-14 lg:py-20 bg-slate-50/70 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider mb-2">
            <Truck className="w-3.5 h-3.5 text-amber-600" />
            Parc de Véhicules
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Notre Flotte de Citernes
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Véhicules équipés de compteurs volumétriques étalonnés et flexibles de 40 mètres.
          </p>

          {/* Geographic coverage rule */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 mt-4 text-xs">
            <span className="font-semibold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-600" />
              Citerne 2T : Active à Marrakech
            </span>
            <span className="font-semibold text-slate-800 bg-white px-3 py-1 rounded-full border border-slate-200 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-emerald-600" />
              Citernes 6T, 15T & 33T : Dans tout le Maroc
            </span>
          </div>
        </div>

        {/* 4 Cards Grid - Full Photos & Descriptions directly visible without clicking */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FLEET_DATA.map((truck) => {
            const is2T = truck.id === '2t';

            return (
              <div
                key={truck.id}
                className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                {/* Photo with Plate Blurred */}
                <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                  <img
                    src={truck.image}
                    alt={truck.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  
                  {/* Tonnage Badge */}
                  <div className="absolute top-3 left-3 bg-slate-950/90 text-white text-xs font-black px-2.5 py-1 rounded-xl shadow-xs">
                    {truck.tonnage}
                  </div>

                  {/* Coverage Tag */}
                  <div className={`absolute top-3 right-3 text-[10px] font-bold px-2.5 py-0.5 rounded-lg shadow-xs ${
                    is2T
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-emerald-600 text-white'
                  }`}>
                    {truck.coverageZone}
                  </div>
                </div>

                {/* Direct Details & Description (No click required) */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-black text-slate-950">
                      {truck.name}
                    </h3>

                    <div className="text-xs font-extrabold text-amber-600 mb-2">
                      Capacité : {truck.capacityLitres}
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed mb-3">
                      {truck.idealFor}
                    </p>

                    <div className="text-[11px] text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100 mb-3">
                      <span className="font-bold text-slate-900">Gabarit : </span>
                      {truck.dimensions}
                    </div>
                  </div>

                  {/* Complete Equipment List */}
                  <div className="pt-3 border-t border-slate-100 space-y-1.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Équipements :
                    </div>
                    {truck.equipment.map((eq, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-700">
                        <Check className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{eq}</span>
                      </div>
                    ))}
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
