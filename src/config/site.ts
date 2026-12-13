export const SITE_CONFIG = {
  name: 'Vidhata Finance',
  legalName: 'Vidhata Finance',
  tagline: 'Guiding Today, Securing Tomorrows',
  siteUrl: 'https://vidhatafinance.in',
  contact: {
    phone: '+91 90000 00000',
    phoneRaw: '+919000000000',
    whatsapp: '919000000000',
    email: 'info@vidhatafinance.in',
    address: 'Office No. 12, Business Centre, MG Road, Your City – 000 000, India',
    hours: 'Mon – Sat: 10:00 AM – 7:00 PM',
  },
  social: {
    facebook: 'https://facebook.com/vidhatafinance',
    instagram: 'https://instagram.com/vidhatafinance',
    linkedin: 'https://linkedin.com/company/vidhatafinance',
    twitter: 'https://twitter.com/vidhatafinance',
  },
};

export const whatsappUrl = (message?: string) =>
  `https://wa.me/${SITE_CONFIG.contact.whatsapp}${
    message ? `?text=${encodeURIComponent(message)}` : ''
  }`;
