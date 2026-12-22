import { PROJECT_IMAGES } from './images';

export type AmenityCategory =
  | 'Fitness & Wellness'
  | 'Outdoor Recreation'
  | 'Children & Family'
  | 'Social Spaces'
  | 'Security & Convenience'
  | 'Green Spaces';

export interface AmenityItem {
  id: string;
  title: string;
  category: AmenityCategory;
  description: string;
  specs: string;
  image: string;
}

export const AMENITY_CATEGORIES: AmenityCategory[] = [
  'Fitness & Wellness',
  'Outdoor Recreation',
  'Children & Family',
  'Social Spaces',
  'Security & Convenience',
  'Green Spaces',
];

export const AMENITIES: AmenityItem[] = [
  {
    id: 'fitness-studio',
    title: 'Glass-Walled Fitness & Pilates Studio',
    category: 'Fitness & Wellness',
    description:
      'Air-conditioned movement studio overlooking the central canopy, equipped with cardio stations, free weights, and a dedicated yoga deck.',
    specs: 'Level 2 Clubhouse • 2,800 sq.ft. (Illustrative)',
    image: PROJECT_IMAGES.fitnessStudio,
  },
  {
    id: 'infinity-pool',
    title: 'Heated Infinity Pool & Timber Deck',
    category: 'Outdoor Recreation',
    description:
      '25-metre lap pool paired with a shallow kids splash zone, shaded cabanas, and sunset loungers.',
    specs: 'Podium Level • Open 6 AM – 9 PM (Illustrative)',
    image: PROJECT_IMAGES.clubhousePool,
  },
  {
    id: 'podium-garden',
    title: 'Vehicle-Free Landscaped Podium',
    category: 'Green Spaces',
    description:
      'Over 65% open landscaped ground plane with native Pune flora, reflexology walkways, and fragrant frangipani courts.',
    specs: 'Central Courtyard • 1.8 Acres Open (Illustrative)',
    image: PROJECT_IMAGES.podiumGarden,
  },
  {
    id: 'residents-lounge',
    title: 'Residents’ Library & Co-Working Lounge',
    category: 'Social Spaces',
    description:
      'Quiet acoustic work pods, high-speed fibre connectivity, and an evening reading lounge for remote professionals.',
    specs: 'Clubhouse Mezzanine • 18 Work Pods (Illustrative)',
    image: PROJECT_IMAGES.livingRoom,
  },
  {
    id: 'family-terrace',
    title: 'Family Amphitheatre & Kids Discovery Zone',
    category: 'Children & Family',
    description:
      'Soft-surface outdoor play meadow, sensory sand court, and stepped lawn seating for weekend community screenings.',
    specs: 'East Podium • Age-Zoned Play Areas (Illustrative)',
    image: PROJECT_IMAGES.podiumGarden,
  },
  {
    id: 'security-ev',
    title: '3-Tier Access Control & EV Readiness',
    category: 'Security & Convenience',
    description:
      'RFID boom barriers, video door phone provisioning, CCTV perimeter monitoring, and dedicated EV charging bays in the basement.',
    specs: '24×7 Integrated Security (Illustrative)',
    image: PROJECT_IMAGES.heroExterior,
  },
];
