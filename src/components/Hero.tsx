import React from 'react';
import { MessageSquare, Mail, Phone, MapPin, Globe, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO, heroBg } from '../data/petroplusData';
import { getWhatsAppUrl, getDirectMailtoUrl } from '../utils/communication';
import { PetroplusLogo } from './PetroplusLogo';

export const Hero: React.FC = () => {
  const quickWaUrl = getWhatsAppUrl(
    "Bonjour PETROPLUS, je souhaite planifier une livraison de carburant ou me renseigner sur vos services."
  );
  const quickMailto = getDirectMailtoUrl(
    "Demande de livraison / renseignement - PETROPLUS",
    "Bonjour PETROPLUS,\n\nJe souhaite obtenir des informations pour une livraison de carburant / gestion de station-service.\n\nType de besoin :\nVolume estimé :\nLieu d'intervention :\nSociété / Contact :\nTéléphone :\n\nMerci de votre retour."
  );

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white min-h-[580px] lg:min-h-[640px] flex items-center justify-center">
      {/* Background Fleet / Tanker Photo with Professional Dark Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Flotte de citernes de carburant PETROPLUS"
          className="w-full h-full object-cover object-center scale-105"
        />
        {/* Layered overlays for contrast and readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-slate-950/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="max-w-3xl space-y-6 text-left">
          
          {/* Logo Showcase & Badge (Transparent, no white background) */}
          <div className="flex flex-wrap items-center gap-4">
            <PetroplusLogo className="h-10 sm:h-12 w-auto" variant="light" />

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-slate-200">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              <span>Depuis 2021 • +20 ans d'expérience au Maroc</span>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12]">
            Transport & Distribution de <span className="text-amber-400">Carburants</span> & Gestion de Stations-Service
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            Approvisionnement sécurisé en <strong className="text-white">Gasoil 10, Sans Plomb et Fioul</strong> pour entreprises, hôtels, usines, chantiers BTP, stations-service et résidences privées.
          </p>

          {/* Coverage Rule Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl pt-1">
            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  Livraison à Domicile (2T)
                </div>
                <div className="text-xs font-semibold text-white mt-0.5">
                  Active à Marrakech & Région
                </div>
                <div className="text-[11px] text-slate-300">
                  Palmeraie, Targa, villas, Riads en Médina.
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-400/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                  Citernes 6T, 15T & 33T
                </div>
                <div className="text-xs font-semibold text-white mt-0.5">
                  Disponibles dans TOUT LE MAROC
                </div>
                <div className="text-[11px] text-slate-300">
                  Industries, stations-service, chantiers, flottes.
                </div>
              </div>
            </div>
          </div>

          {/* Direct Actions: WhatsApp & Mail ON THE FIRST PAGE (as requested: "whatsapp et mail only sur la premier page") */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3">
            <a
              href={quickWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-900/40 transition-all hover:scale-102"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Direct</span>
            </a>

            <a
              href={quickMailto}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-md transition-all hover:scale-102"
            >
              <Mail className="w-4 h-4" />
              <span>Email Direct</span>
            </a>

            <a
              href={`tel:${COMPANY_INFO.phones.primaryRaw}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm transition-colors"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>{COMPANY_INFO.phones.primary}</span>
            </a>
          </div>

          {/* Quality indicators */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300 pt-2 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Volucompteurs certifiés
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Citernes 2T, 6T, 15T & 33T
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Astreinte 24/7
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};
