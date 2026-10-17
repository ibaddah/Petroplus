import { COMPANY_INFO } from '../data/petroplusData';

export function getWhatsAppUrl(text: string): string {
  return `https://wa.me/${COMPANY_INFO.phones.whatsappRaw}?text=${encodeURIComponent(text)}`;
}

export function getDirectMailtoUrl(subject: string, bodyText: string): string {
  const to = COMPANY_INFO.emails.contact;
  const cc = COMPANY_INFO.emails.directUser;
  return `mailto:${to}?cc=${encodeURIComponent(cc)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
}
