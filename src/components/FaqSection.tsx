import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Quels carburants distribue PETROPLUS au Maroc ?',
    answer:
      "Nous distribuons du Gasoil 10 ppm, du Sans Plomb 95 et du Fioul pour les installations industrielles, chaudières, flottes et chantiers, avec livraison directe depuis le dépôt de Jorf Lasfar jusqu'à votre site.",
  },
  {
    question: 'Quel est le délai de livraison ?',
    answer:
      'Les délais dépendent de la disponibilité et de la zone de livraison, avec une livraison assurée sous 48 heures maximum.',
  },
  {
    question: 'Quelles sont vos capacités de livraison ?',
    answer:
      "De 2 000 L (2T) pour les accès urbains étroits, hôtels ou villas, jusqu'à 33 000 L (33T) en semi-remorque pour les forts volumes industriels et nationaux.",
  },
  {
    question: 'Livrez-vous uniquement à Marrakech ?',
    answer:
      'Non. Notre siège et une grande partie de nos clients se trouvent à Marrakech, mais notre flotte assure le transport et la distribution de carburant partout au Maroc.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-6 lg:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            Questions Fréquentes
          </p>
          <h2
            id="faq-heading"
            className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-[-0.025em] mt-1"
          >
            Informations sur nos livraisons de carburant
          </h2>
        </div>

        <div className="rounded-[28px] bg-white border border-slate-200/75 divide-y divide-slate-100 overflow-hidden">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 sm:px-8 py-5 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 transition-colors"
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-900">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-slate-700' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 sm:px-8 pb-5 text-sm text-slate-600 leading-relaxed max-w-4xl">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
