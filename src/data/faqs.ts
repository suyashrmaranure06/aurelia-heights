export interface FAQItem {
  id: string;
  category: 'Project & Demo' | 'Residences & Floor Plans' | 'Pricing & Finance' | 'Location & Amenities';
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Project & Demo',
    question: 'Is Aurelia Heights a real residential project currently accepting bookings?',
    answer:
      'No. Aurelia Heights is a fictional concept demonstration created strictly as a portfolio showcase for a real estate digital experience. All prices, floor plans, timelines, and availability statuses are illustrative sample data.',
  },
  {
    id: 'faq-2',
    category: 'Project & Demo',
    question: 'Where can I find the MahaRERA registration details?',
    answer:
      'Because this is a fictional concept demo, no MahaRERA registration exists. The Disclaimer & Legal Information page includes clearly marked "DEMO PLACEHOLDER — NOT A VALID REGISTRATION" blocks showing where verified statutory details would appear on a live developer website.',
  },
  {
    id: 'faq-3',
    category: 'Residences & Floor Plans',
    question: 'What apartment configurations are showcased in Aurelia Heights?',
    answer:
      'The concept showcases three primary residential configurations: 1 BHK (485 sq.ft. carpet), 2 BHK (745 sq.ft. carpet), and 3 BHK Signature (1,065 sq.ft. carpet), each with private sit-out balconies.',
  },
  {
    id: 'faq-4',
    category: 'Residences & Floor Plans',
    question: 'Are the interactive floor plans approved architectural drawings?',
    answer:
      'No. The interactive SVG floor plans are illustrative layout diagrams designed to demonstrate room proportions, dimensions, and furnished/unfurnished toggles for digital presentation.',
  },
  {
    id: 'faq-5',
    category: 'Pricing & Finance',
    question: 'Do the EMI and cost calculators include stamp duty, registration, and GST?',
    answer:
      'The calculators display illustrative base price, floor-rise, covered parking, and clubhouse/infrastructure estimates. Statutory government levies, stamp duty, registration, and GST are intentionally NOT assumed silently—always consult official schedules for real transactions.',
  },
  {
    id: 'faq-6',
    category: 'Location & Amenities',
    question: 'How well connected is the illustrative Wakad site?',
    answer:
      'Wakad in West Pune sits adjacent to the Pune–Mumbai Expressway, Hinjewadi IT Park, Baner–Balewadi, and proposed Metro corridors. Travel times shown on the Location page are indicative estimates.',
  },
  {
    id: 'faq-7',
    category: 'Project & Demo',
    question: 'Where is my site-visit or contact form submission stored?',
    answer:
      'All demo form submissions, saved wishlist configurations, and language preferences are stored strictly in your browser’s localStorage. Nothing is transmitted to an external server.',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  configuration: string;
}

export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Rohan & Meera Kulkarni (Illustrative Profile)',
    role: 'Fictional Sample Persona • 2 BHK',
    configuration: '2 BHK Residence',
    quote:
      '“The interactive floor plan explorer and clear daylight orientation immediately helped us visualize how our family would use the living deck and work-from-home corner.”',
  },
  {
    id: 't2',
    name: 'Ananya Deshmukh (Illustrative Profile)',
    role: 'Fictional Sample Persona • 3 BHK',
    configuration: '3 BHK Signature',
    quote:
      '“Having transparent milestone timelines, an honest cost estimator, and a 360° room preview makes evaluating a home feel calm and unhurried.”',
  },
  {
    id: 't3',
    name: 'Siddharth Joshi (Illustrative Profile)',
    role: 'Fictional Sample Persona • 1 BHK',
    configuration: '1 BHK Residence',
    quote:
      '“Proximity to Hinjewadi coupled with a vehicle-free landscaped podium is exactly the kind of thoughtful urban planning modern professionals look for.”',
  },
];
