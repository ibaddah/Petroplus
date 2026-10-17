import React, { useState } from 'react';
import { MessageSquare, Mail, Phone, Send, MapPin, ExternalLink, Clock, Copy, CheckCheck, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/petroplusData';
import { getWhatsAppUrl, getDirectMailtoUrl } from '../utils/communication';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const defaultWaUrl = getWhatsAppUrl(
    "Bonjour PETROPLUS, je souhaite planifier une livraison de carburant à Marrakech / Maroc."
  );

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = getDirectMailtoUrl(
      `Demande de livraison - ${name || 'Client'}`,
      `Bonjour PETROPLUS,\n\nNom : ${name}\nTéléphone : ${phone}\nEmail : ${email}\n\nMessage / Détails de livraison :\n${message}\n\nEnvoyé depuis le site web PETROPLUS.`
    );
    window.location.href = mailto;
    setStatusMessage('Votre logiciel de messagerie a été ouvert avec votre demande.');
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(COMPANY_INFO.emails.contact);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-14 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2 border border-emerald-200">
            <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
            Contact Direct
          </div>
          <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">
            Envoyez-nous un WhatsApp ou un Email
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Échangez directement avec notre cellule de distribution pour un devis immédiat ou une intervention programmée.
          </p>
        </div>

        {/* 2-Column Direct Contact Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto mb-12 items-start">
          
          {/* Left: Quick Actions (WhatsApp & Phone) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* WhatsApp Direct Card */}
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-3xl p-6 space-y-4 shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-950 text-base">WhatsApp Direct</h3>
                  <p className="text-xs text-slate-600">Réponse rapide de l'équipe</p>
                </div>
              </div>

              <div className="text-sm font-extrabold text-emerald-800 font-mono">
                {COMPANY_INFO.phones.whatsapp}
              </div>

              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-sm transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Ouvrir WhatsApp en Direct</span>
              </a>
            </div>

            {/* Direct Phone Card */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 space-y-3 shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center font-bold">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-950 text-base">Appel Téléphonique</h3>
                  <p className="text-xs text-slate-600">Bureau & Astreinte</p>
                </div>
              </div>

              <div className="text-sm font-extrabold text-slate-900 font-mono">
                {COMPANY_INFO.phones.primary}
              </div>

              <a
                href={`tel:${COMPANY_INFO.phones.primaryRaw}`}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-950 hover:bg-slate-900 text-white font-bold text-xs transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Appeler maintenant</span>
              </a>
            </div>

            {/* Direct Email Address Copy */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 flex items-center justify-between text-xs">
              <div className="truncate pr-2">
                <div className="text-slate-400 text-[10px] uppercase font-bold">Email de contact</div>
                <div className="font-mono font-bold text-slate-800 truncate">{COMPANY_INFO.emails.contact}</div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="shrink-0 p-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 transition-colors"
                title="Copier l'adresse email"
              >
                {emailCopied ? <CheckCheck className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

          </div>

          {/* Right: Direct Email Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-600" />
                <h3 className="font-bold text-slate-950 text-base">Formulaire d'Email Direct</h3>
              </div>
              <span className="text-[11px] text-slate-500">Vers {COMPANY_INFO.emails.contact}</span>
            </div>

            {statusMessage && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{statusMessage}</span>
              </div>
            )}

            <form onSubmit={handleSendEmail} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Votre Nom *</label>
                  <input
                    type="text"
                    required
                    placeholder="Nom ou Société"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-1 focus:ring-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Téléphone *</label>
                  <input
                    type="tel"
                    required
                    placeholder="06..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-1 focus:ring-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Votre Email *</label>
                <input
                  type="email"
                  required
                  placeholder="contact@exemple.ma"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-1 focus:ring-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Votre Demande (Volume, carburant, lieu) *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Ex: Besoin de 3 000L de Gasoil 10 pour un hôtel à Marrakech..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-1 focus:ring-amber-500 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-[11px] text-slate-500">Copie directe à l'exploitant</span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-amber-500 hover:text-slate-950 text-white font-bold text-xs transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Envoyer l'Email Direct</span>
                </button>
              </div>
            </form>
          </div>

        </div>

        {/* Small Discreet Hours & Location at the bottom (as requested: "and horraire just make it small in the last of the page") */}
        <div className="max-w-5xl mx-auto pt-6 border-t border-slate-100">
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Small working hours */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-700">
              <span className="inline-flex items-center gap-1.5 font-bold text-slate-900">
                <Clock className="w-3.5 h-3.5 text-amber-600" />
                Horaires d'intervention :
              </span>
              <span className="bg-white px-2 py-0.5 rounded-md border border-slate-200">
                {COMPANY_INFO.workingHoursSummary.office}
              </span>
              <span className="bg-white px-2 py-0.5 rounded-md border border-slate-200">
                {COMPANY_INFO.workingHoursSummary.deliveries}
              </span>
              <span className="bg-amber-100/70 text-amber-900 font-semibold px-2 py-0.5 rounded-md border border-amber-200">
                {COMPANY_INFO.workingHoursSummary.emergency}
              </span>
            </div>

            {/* Small location link */}
            <div className="flex items-center gap-2 text-xs shrink-0">
              <span className="text-slate-500 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-600" />
                Sidi Ghanem, Marrakech
              </span>
              <a
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-amber-700 hover:text-amber-800 underline decoration-amber-400"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
