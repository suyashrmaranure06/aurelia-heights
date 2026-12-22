export const PROJECT_CONFIG = {
  name: 'Aurelia Heights',
  tagline: 'Contemporary Residences Around Comfort & Space',
  location: {
    area: 'Wakad',
    city: 'Pune',
    state: 'Maharashtra',
    country: 'India',
    fullAddress: 'Survey No. 142 (Illustrative), Near Wakad-Hinjewadi Link Road, Wakad, Pune, Maharashtra 411057',
    coordinatesLabel: '18.5987° N, 73.7606° E (Illustrative Pin)',
  },
  demoLabel: 'Concept Demo — Not an Actual Property Project',
  demoShortLabel: 'Concept Demo',
  developer: {
    name: 'Aurelia Urban Spaces (Fictional Demo)',
    established: 'Concept Portfolio Showcase',
    philosophy:
      'Aurelia Urban Spaces is a fictional architectural studio and residential developer created exclusively for this digital portfolio demonstration.',
  },
  contact: {
    phoneDisplay: '+91 20 0000 0199 (Demo)',
    phoneRaw: '+912000000199',
    whatsappNumber: '919800000199', // Fictional demo number
    email: 'concierge@aurelia-heights-demo.example',
    salesLoungeHours: 'Daily, 10:00 AM – 7:00 PM IST (Illustrative)',
  },
  highlights: {
    configurations: '1, 2 & 3 BHK',
    projectType: 'Contemporary Residential Apartments',
    possessionTimeline: 'December 2028 (Illustrative)',
    projectStatus: 'Under Construction — Illustrative Demo',
    landArea: '3.8 Acres (Illustrative)',
    towers: '3 Residential Towers (A, B, C)',
  },
  compliance: {
    reraNumber: 'DEMO PLACEHOLDER — NOT A VALID REGISTRATION',
    reraWebsite: 'https://maharera.maharashtra.gov.in/',
    reraNote:
      'No MahaRERA registration has been obtained because Aurelia Heights is a fictional concept website. Replace this block with verified registration numbers, official QR codes, and statutory approvals before any real-world publication.',
  },
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg = `Hello, I am exploring the ${PROJECT_CONFIG.name} (Wakad, Pune) concept demo and would like to know more about the residences.`;
  const text = encodeURIComponent(customMessage ?? defaultMsg);
  return `https://wa.me/${PROJECT_CONFIG.contact.whatsappNumber}?text=${text}`;
}
