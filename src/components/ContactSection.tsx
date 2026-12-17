import React, { useState } from 'react';
import { Phone, Mail, Copy, CheckCheck, ExternalLink, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/petroplusData';
import { getWhatsAppUrl, getDirectMailtoUrl } from '../utils/communication';
import { WhatsAppIcon } from './WhatsAppIcon';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [fuelType, setFuelType] = useState('Gasoil 10');
  const [volume, setVolume] = useState('2T (≈ 2 400 L)');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);

  const fuelOptions = ['Gasoil 10', 'Sans Plomb 95', 'Fioul'];
  const volumeOptions = [
    '2T (≈ 2 400 L)',
    '6T (≈ 7 200 L)',
    '15T (≈ 18 000 L)',
    '33T (≈ 40 000 L)',
  ];

  const buildOrderSummary = () =>
    [
      `Produit : ${fuelType}`,
      `Volume / Citerne : ${volume}`,
      `Lieu de livraison : ${location || 'Non précisé'}`,
      `Nom / Société : ${name || 'Client'}`,
      `Téléphone : ${phone || 'Non précisé'}`,
      message ? `Détails : ${message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = getDirectMailtoUrl(
      `Commande ${fuelType} - ${name || 'Client'}`,
      `Bonjour PETROPLUS,\n\n${buildOrderSummary()}\n`
    );
  };

  const handleSendWhatsApp = () => {
    const waText = `Bonjour PETROPLUS, je souhaite commander :\n\n${buildOrderSummary()}`;
    window.open(getWhatsAppUrl(waText), '_blank', 'noopener,noreferrer');
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(COMPANY_INFO.emails.contact);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-6 lg:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[32px] bg-white border border-slate-200/75 p-6 sm:p-10 lg:p-12 shadow-[0_18px_50px_-30px_rgba(15,23,42,0.12)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Direct Channels */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Contact &amp; Dispatch
                </p>
                <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-[-0.025em]">
                  Commander une livraison
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Réponse rapide par WhatsApp, appel direct ou email.
                </p>
              </div>

              <div className="space-y-2.5">
                <a
                  href={getWhatsAppUrl('Bonjour PETROPLUS, je souhaite commander du carburant.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-[#F6F7F9] hover:bg-emerald-50/70 border border-transparent hover:border-emerald-200 flex items-center justify-between transition-all"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-[#16a34a] text-white flex items-center justify-center shrink-0">
                      <WhatsAppIcon className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-xs text-slate-500">WhatsApp</div>
                      <div className="text-sm font-bold text-slate-900 tabular-nums">
                        {COMPANY_INFO.phones.whatsapp}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#16a34a]">Ouvrir</span>
                </a>

                <a
                  href={`tel:${COMPANY_INFO.phones.primaryRaw}`}
                  className="p-4 rounded-2xl bg-[#F6F7F9] hover:bg-slate-100 flex items-center justify-between transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-amber-600 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-xs text-slate-500">Téléphone</div>
                      <div className="text-sm font-bold text-slate-900 tabular-nums">
                        {COMPANY_INFO.phones.primary}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-slate-600">Appeler</span>
                </a>

                <div className="p-4 rounded-2xl bg-[#F6F7F9] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-slate-600 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500">Email</div>
                      <a
                        href={`mailto:${COMPANY_INFO.emails.contact}`}
                        className="text-sm font-bold text-slate-900 hover:underline truncate block"
                      >
                        {COMPANY_INFO.emails.contact}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 shrink-0 transition-colors"
                    title="Copier l'email"
                  >
                    {emailCopied ? (
                      <CheckCheck className="w-4 h-4 text-[#16a34a]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-2 space-y-1 text-xs text-slate-500">
                <div className="font-semibold text-slate-800">{COMPANY_INFO.headquarters}</div>
                <div>
                  {COMPANY_INFO.workingHoursSummary.office} · {COMPANY_INFO.workingHoursSummary.emergency}
                </div>
                <a
                  href={COMPANY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-slate-800 hover:text-slate-950 pt-1"
                >
                  <span>Ouvrir sur Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Right Interactive Segmented Order Form */}
            <form onSubmit={handleSendEmail} className="lg:col-span-7 space-y-5">
              {/* Segmented Fuel Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-2">
                  Carburant souhaité
                </label>
                <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-[#F6F7F9]">
                  {fuelOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFuelType(option)}
                      className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                        fuelType === option
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Segmented Volume Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-2">
                  Gabarit de citerne
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {volumeOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setVolume(option)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all tabular-nums ${
                        volume === option
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-[#F6F7F9] text-slate-700 border-transparent hover:border-slate-300'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Nom ou Société *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nom ou société"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F6F7F9] border border-transparent focus:bg-white focus:border-slate-300 text-sm text-slate-900 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+212 6..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F6F7F9] border border-transparent focus:bg-white focus:border-slate-300 text-sm text-slate-900 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Ville / Adresse de livraison *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Zone industrielle, quartier, adresse de livraison..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#F6F7F9] border border-transparent focus:bg-white focus:border-slate-300 text-sm text-slate-900 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Précisions
                </label>
                <textarea
                  rows={2}
                  placeholder="Volume exact en litres, horaire souhaité..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#F6F7F9] border border-transparent focus:bg-white focus:border-slate-300 text-sm text-slate-900 focus:outline-none transition-colors"
                />
              </div>

              <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#16a34a] hover:bg-[#15803d] text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Envoyer sur WhatsApp</span>
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Envoyer par Email</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
