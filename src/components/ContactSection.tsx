import React, { useState } from 'react';
import { Phone, Mail, Copy, CheckCheck, ExternalLink, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/petroplusData';
import { getWhatsAppUrl, getDirectMailtoUrl } from '../utils/communication';
import { WhatsAppIcon } from './WhatsAppIcon';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);

  const buildOrderSummary = () =>
    [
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
      `Demande de devis / commande - ${name || 'Client'}`,
      `Bonjour PETROPLUS,\n\nJe souhaite recevoir un devis ou commander une livraison :\n\n${buildOrderSummary()}\n`
    );
  };

  const handleSendWhatsApp = () => {
    const waText = `Bonjour PETROPLUS, je souhaite un devis / commander :\n\n${buildOrderSummary()}`;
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Direct Channels */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="space-y-6">
                <div className="space-y-2.5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-[11px] font-semibold text-emerald-800">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                    </span>
                    <span>Disponible 24h/24 &amp; 7j/7 · Urgences incluses</span>
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 pt-1">
                    Contact &amp; Dispatch
                  </p>
                  <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-[-0.025em]">
                    Devis &amp; commande rapide
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Besoin d&apos;un <strong className="font-semibold text-slate-900">devis gratuit</strong>{' '}
                    ou d&apos;une livraison urgente ? Écrivez-nous ou appelez à tout moment, notre
                    équipe répond 7j/7.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={getWhatsAppUrl('Bonjour PETROPLUS, je souhaite un devis pour une livraison de carburant.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl bg-[#F6F7F9] hover:bg-emerald-50/70 border border-transparent hover:border-emerald-200 flex items-center justify-between transition-all"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="w-10 h-10 rounded-xl bg-[#16a34a] text-white flex items-center justify-center shrink-0">
                        <WhatsAppIcon className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-xs text-slate-500">WhatsApp · Devis &amp; urgence 24/7</div>
                        <div className="text-sm font-bold text-slate-900 tabular-nums">
                          {COMPANY_INFO.phones.whatsapp}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#16a34a]">Écrire</span>
                  </a>

                  <a
                    href={`tel:${COMPANY_INFO.phones.primaryRaw}`}
                    className="p-4 rounded-2xl bg-[#F6F7F9] hover:bg-slate-100 border border-transparent hover:border-slate-200 flex items-center justify-between transition-all"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-amber-600 flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-xs text-slate-500">Appel direct · Urgences 24/7</div>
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
                        <div className="text-xs text-slate-500">Email · Devis &amp; commandes</div>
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
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-1 text-xs text-slate-500">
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

            {/* Right Quote / Order Form */}
            <form
              onSubmit={handleSendEmail}
              className="lg:col-span-7 flex flex-col justify-between gap-5 rounded-[24px] bg-[#F6F7F9] border border-slate-200/70 p-5 sm:p-7"
            >
              <div className="space-y-4 flex-1 flex flex-col">
                <div className="space-y-1 pb-1">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    Demander un devis gratuit
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Décrivez votre besoin en quelques secondes — réponse rapide à tout moment, même en urgence.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Nom ou Société *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nom ou société"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200/90 focus:border-slate-400 focus:ring-2 focus:ring-slate-900/5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+212 6..."
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200/90 focus:border-slate-400 focus:ring-2 focus:ring-slate-900/5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Ville / Adresse de livraison *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Zone industrielle, quartier, adresse de livraison..."
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200/90 focus:border-slate-400 focus:ring-2 focus:ring-slate-900/5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none transition-all"
                  />
                </div>

                <div className="flex-1 flex flex-col">
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Précisions (produit, volume, urgence)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Produit souhaité, volume estimé en litres, horaire ou urgence..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full flex-1 min-h-[112px] px-4 py-3 rounded-xl bg-white border border-slate-200/90 focus:border-slate-400 focus:ring-2 focus:ring-slate-900/5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none resize-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#16a34a] hover:bg-[#15803d] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Devis sur WhatsApp</span>
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Demander par Email</span>
                  </button>
                </div>
                <p className="text-[11px] text-center text-slate-500">
                  Devis sans engagement · Disponible à tout moment, même pour les urgences 24h/24 &amp; 7j/7
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
