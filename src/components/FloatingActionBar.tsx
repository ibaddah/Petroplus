import React from 'react';
import { Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/petroplusData';
import { getWhatsAppUrl } from '../utils/communication';
import { WhatsAppIcon } from './WhatsAppIcon';

export const FloatingActionBar: React.FC = () => {
  const quickWaUrl = getWhatsAppUrl(
    'Bonjour PETROPLUS, je souhaite passer une commande de carburant.'
  );

  return (
    <div className="fixed bottom-3 left-3 right-3 z-40 sm:hidden">
      <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-1.5 border border-slate-200/80 shadow-lg flex items-center gap-2">
        <a
          href={quickWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#16a34a] text-white font-semibold text-xs"
        >
          <WhatsAppIcon className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>

        <a
          href={`tel:${COMPANY_INFO.phones.primaryRaw}`}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-100 text-slate-900 font-semibold text-xs"
        >
          <Phone className="w-3.5 h-3.5 text-amber-600" />
          <span>Appeler</span>
        </a>
      </div>
    </div>
  );
};
