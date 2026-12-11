export const siteConfig = {
  brandName: 'VASTRAM',
  tagline: 'Tradition, Woven to Last.',
  supportingLine: 'THE ART OF INDIAN TEXTILES.',
  announcement:
    'Complimentary Insured Shipping Above ₹25,000 · Discover the Heritage Weaves Edit',
  contact: {
    email: 'atelier@vastram.example',
    phone: '+91 22 0000 0000',
    hours: 'Monday – Saturday, 10:30 AM – 7:00 PM IST',
    addressLine1: 'No. 18, Kala Ghoda Courtyard',
    addressLine2: 'Fort Heritage Precinct',
    cityStatePin: 'Mumbai, Maharashtra 400001',
  },
  social: {
    instagram: 'https://www.instagram.com/',
    pinterest: 'https://www.pinterest.com/',
    facebook: 'https://www.facebook.com/',
  },
  shipping: {
    freeThreshold: 25000,
    flatFee: 450,
  },
  copyrightYear: 2026,
  previewDisclaimer:
    'Static Storefront Preview: Illustrative pricing and a client-side demo checkout are enabled. Live payment processing and backend order dispatch require gateway integration.',
} as const;

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
