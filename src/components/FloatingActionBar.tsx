import React from 'react';
import { MessageSquare, Phone, Mail } from 'lucide-react';
import { COMPANY_INFO } from '../data/petroplusData';
import { getWhatsAppUrl, getDirectMailtoUrl } from '../utils/communication';

export const FloatingActionBar: React.FC = () => {
  const quickWaUrl = getWhatsAppUrl(
    "Bonjour PETROPLUS Marrakech, je souhaite passer une commande de carburant."
  );
  const quickMailto = getDirectMailtoUrl(
    "Commande de carburant - PETROPLUS",
    "Bonjour PETROPLUS,\n\nJe souhaite passer une commande de carburant.\n\nNom :\nTéléphone :\nVolume estimé :\nLieu de livraison :"
  );

  return (
    <div className="fixed bottom-3 left-3 right-3 z-40 sm:hidden">
      <div className="bg-slate-950/95 backdrop-blur-md rounded-2xl p-2 border border-slate-800 shadow-2xl flex items-center justify-between gap-2">
        {/* WhatsApp */}
        <a
          href={quickWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-emerald-600 active:bg-emerald-700 text-white font-bold text-xs shadow-md"
        >
          <MessageSquare className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>

        {/* Call */}
        <a
          href={`tel:${COMPANY_INFO.phones.primaryRaw}`}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-amber-400 active:bg-amber-500 text-slate-950 font-bold text-xs shadow-md"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span>Appeler</span>
        </a>

        {/* Email */}
        <a
          href={quickMailto}
          className="flex items-center justify-center py-2.5 px-3 rounded-xl bg-white/10 active:bg-white/20 text-white text-xs border border-white/10"
          aria-label="Envoyer un email direct"
        >
          <Mail className="w-4 h-4 text-amber-400" />
        </a>
      </div>
    </div>
  );
};
