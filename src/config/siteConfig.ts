/**
 * Central configuration for Madarsa-e-Arifiya Nooria Lil Banaath.
 * Update contact details here — all links, contact cards, footer entries,
 * and the WhatsApp admission enquiry button read automatically from this file.
 */

export type Language = 'en' | 'ur';

export type CourseId =
  | 'hifz'
  | 'nazera'
  | 'tajweed'
  | 'english'
  | 'urdu'
  | 'deeni_taleem';

export interface ContactConfig {
  phone?: string;
  whatsappDisplay?: string;
  whatsappNumber?: string;
  email?: string;
}

export const SITE_CONFIG = {
  logoPath: '/assets/aistudio/image_e22a19b9.png',
  institutionNameEn: 'Madarsa-e-Arifiya Nooria Lil Banaath',
  institutionNameUr: 'مدرسہ عارفیہ نوریہ للبنات',

  address: {
    en: 'Drivers Colony, Near Arfaath Masjid, Sangareddy, Telangana, India.',
    ur: 'ڈرائیورز کالونی، نزد عرفات مسجد، سنگاریڈی، تلنگانہ، انڈیا۔',
    mapsQuery: 'Drivers Colony, Near Arfaath Masjid, Sangareddy, Telangana, India',
  },

  /**
   * Administrator: Update official contact details below.
   * Examples:
   *   phone: '+91 98765 43210'
   *   whatsappNumber: '919876543210'  (country code + number, digits only)
   *   email: 'info@example.com'       (optional — can be left empty or omitted)
   */
  contact: {
    phone: '+91 9885998071',
    whatsappDisplay: '+91 9885998071',
    whatsappNumber: '919885998071',
  } as ContactConfig,

  googleMapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Drivers+Colony%2C+Near+Arfaath+Masjid%2C+Sangareddy%2C+Telangana%2C+India',
} as const;

export function isPhoneConfigured(): boolean {
  const phone = SITE_CONFIG.contact.phone ?? '';
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 8 && !phone.includes('[ADD');
}

export function isWhatsAppConfigured(): boolean {
  const num = SITE_CONFIG.contact.whatsappNumber ?? '';
  const digits = num.replace(/\D/g, '');
  return digits.length >= 8;
}

export function isEmailConfigured(): boolean {
  const email = (SITE_CONFIG.contact.email ?? '').trim();
  return email.includes('@') && email.includes('.') && !email.includes('[ADD');
}

export function getTelHref(): string | null {
  if (!isPhoneConfigured()) return null;
  const cleaned = (SITE_CONFIG.contact.phone ?? '').replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

export function getWhatsAppHref(message?: string): string | null {
  if (!isWhatsAppConfigured()) return null;
  const digits = (SITE_CONFIG.contact.whatsappNumber ?? '').replace(/\D/g, '');
  if (message && message.trim().length > 0) {
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  }
  return `https://wa.me/${digits}`;
}

export function getMailtoHref(): string | null {
  if (!isEmailConfigured()) return null;
  return `mailto:${encodeURIComponent((SITE_CONFIG.contact.email ?? '').trim())}`;
}
