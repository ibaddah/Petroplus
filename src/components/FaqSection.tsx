import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Quels carburants distribuez-vous au Maroc ?',
    answer:
      'PETROPLUS assure la distribution directe de Gasoil 10, Sans Plomb 95 et Fioul industriel, ainsi que la gestion technique et l’exploitation de stations-service au Maroc.',
  },
  {
    question: 'Quelles capacités de citernes sont disponibles ?',
    answer:
      'Notre flotte couvre quatre capacités certifiées : 2T (2 000 Litres) pour les accès étroits et zones urbaines, 6T (6 000 Litres), 15T (15 000 Litres) et 33T (33 000 Litres) pour le ravitaillement national en vrac.',
  },
  {
    question: 'À qui s’adresse votre service de livraison de carburant ?',
    answer:
      'Nous livrons les usines, unités industrielles, hôtels et établissements touristiques, chantiers BTP et engins, flottes d’entreprises, stations-service ainsi que les résidences privées.',
  },
  {
    question: 'Comment garantissez-vous l’exactitude des volumes livrés ?',
    answer:
      'Chaque camion-citerne est équipé de volucompteurs étalonnés et conformes aux normes ADR et Métrologie Légale, avec remise systématique d’un bon officiel de dépotage à chaque livraison.',
  },
  {
    question: 'Proposez-vous un service d’urgence pour groupes électrogènes ?',
    answer:
      'Oui, une équipe d’astreinte est disponible 24h/24 et 7j/7 pour les ravitaillements urgents de groupes électrogènes et sites critiques, avec intervention rapide sous 2 heures.',
  },
  {
    question: 'Comment passer une commande chez PETROPLUS ?',
    answer:
      'Vous pouvez commander directement par WhatsApp au +212 7 73 80 04 63, par téléphone au +212 6 14 70 43 56, par email à contact@petroplus.ma ou via le formulaire de commande sur cette page.',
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
