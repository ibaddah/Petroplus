import { COMPANY_INFO } from '../data/petroplusData';

export function getWhatsAppUrl(text: string): string {
  return `https://wa.me/${COMPANY_INFO.phones.whatsappRaw}?text=${encodeURIComponent(text)}`;
}

export function getDirectMailtoUrl(subject: string, bodyText: string): string {
  const to = COMPANY_INFO.emails.contact;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
}
