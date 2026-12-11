/**
 * Centralised configurable site details for Pt. Sunil Joshi Junnarkar.
 * Contact details can be updated here or overridden via VITE_* environment variables.
 */

const rawWhatsapp =
  (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(/[^\d]/g, '') ||
  '919232154621';

export const siteConfig = {
  brandName: 'Pt. Sunil Joshi Junnarkar',
  designation: 'Vedic Astrologer & Traditional Jyotish Acharya',
  shortDesignation: 'Vedic Astrologer & Jyotish Acharya',
  websiteUrl: 'https://acharyasuniljjoshi.online',
  location: 'Gwalior, Madhya Pradesh, India',
  experienceLabel: '43 Years',
  heritageLabel: '200+ Years',
  contact: {
    /** Display phone number shown in headers, CTAs, and footer */
    phoneDisplay:
      (import.meta.env.VITE_PHONE_DISPLAY as string | undefined) || '+91 9232154621',
    /** Digits-only WhatsApp number (with country code, no +) used for wa.me links */
    whatsappDigits: rawWhatsapp,
    email:
      (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) ||
      'Suniljoshijunnarkar@gmail.com',
    address: 'Gwalior, Madhya Pradesh, India',
  },
  seo: {
    home: {
      title: 'Pt. Sunil Joshi Junnarkar – Vedic Astrologer & Jyotish Acharya',
      description:
        'Ancient Vedic wisdom and personalised Jyotish guidance from Pt. Sunil Joshi Junnarkar of Gwalior — 43 years of experience and a 200+ year Raj Jyotishiya lineage.',
    },
    about: {
      title: 'About & Family Legacy – Pt. Sunil Joshi Junnarkar',
      description:
        'Explore the 43-year Jyotish journey and nearly 200-year Raj Jyotishiya lineage of Pt. Sunil Joshi Junnarkar, associated with the princely state of Gwalior.',
    },
    services: {
      title: 'Astrology Services & Consultation – Pt. Sunil Joshi Junnarkar',
      description:
        'Book a personal consultation for Vedic Astrology, Kundli Analysis, Vastu, Numerology, Marriage Compatibility, Career Guidance, Muhurta, and Prashna Jyotish.',
    },
    predictions: {
      title: 'Predictions, Publications & Press Archive – Pt. Sunil Joshi Junnarkar',
      description:
        'Browse the curated digital archive of published newspaper predictions, rainfall forecasts, political analyses, planetary research, and Manas Vandan recognition.',
    },
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.contact.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
