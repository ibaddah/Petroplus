import React from 'react';
import { Award, Clock, MapPin, ShieldCheck, Fuel, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/petroplusData';

export const AboutSection: React.FC = () => {
  return (
    <section id="apropos" className="py-14 lg:py-18 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-4xl mx-auto space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold uppercase tracking-wider border border-amber-200">
            <Award className="w-3.5 h-3.5 text-amber-600" />
            À Propos de PETROPLUS
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Distribution de Carburants & Gestion de Stations-Service au Maroc
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Fondée en <strong>2021</strong>, la société <strong>PETROPLUS</strong> s'appuie sur une expérience de plus de <strong>20 ans</strong> dans le secteur pétrolier au Maroc. L'entreprise est spécialisée dans le transport, la distribution de carburants (Gasoil 10, Sans Plomb 95, Fioul) ainsi que la <strong>gestion et l'exploitation de stations-service</strong>.
          </p>

          <p className="text-sm text-slate-600 leading-relaxed">
            Basée à <strong>Marrakech</strong> (Zone Industrielle Sidi Ghanem), PETROPLUS répond aussi bien aux besoins de distribution de proximité (résidentiel et ruelles étroites avec citerne 2T compacte) qu'aux approvisionnements industriels et gestion de stations dans tout le Royaume grâce à ses citernes de 6T, 15T et 33T.
          </p>

          {/* 3 Pillars (No 'hub', no 'fiche signalétique') */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold mb-3">
                <Clock className="w-4 h-4" />
              </div>
              <div className="text-sm font-bold text-slate-950">+20 Ans d'Expérience</div>
              <div className="text-xs text-slate-600 mt-1">
                Expertise éprouvée dans la distribution et la chaîne d'approvisionnement des hydrocarbures au Maroc.
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold mb-3">
                <Fuel className="w-4 h-4" />
              </div>
              <div className="text-sm font-bold text-slate-950">Stations-Service & B2B</div>
              <div className="text-xs text-slate-600 mt-1">
                Gestion technique de stations, livraisons cuves privatives et ravitaillement régulier d'usines et chantiers.
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center font-bold mb-3">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="text-sm font-bold text-slate-950">Certification Métrologie</div>
              <div className="text-xs text-slate-600 mt-1">
                Tous nos camions disposent de volucompteurs étalonnés et certifiés avec émission de bon officiel.
              </div>
            </div>

          </div>

          {/* Key Activities List */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 mt-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
              Domaines d'expertise :
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
              {COMPANY_INFO.activities.map((act, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{act}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
