import { PROJECT_IMAGES } from './images';

export type GalleryTab =
  | 'All'
  | 'Exterior'
  | 'Interiors'
  | 'Living Spaces'
  | 'Bedrooms'
  | 'Kitchen'
  | 'Amenities'
  | 'Construction'
  | 'Lifestyle';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryTab, 'All'>;
  image: string;
  isArtistsImpression: boolean;
  caption: string;
}

export const GALLERY_TABS: GalleryTab[] = [
  'All',
  'Exterior',
  'Interiors',
  'Living Spaces',
  'Bedrooms',
  'Kitchen',
  'Amenities',
  'Construction',
  'Lifestyle',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Aurelia Heights Architectural Facade',
    category: 'Exterior',
    image: PROJECT_IMAGES.heroExterior,
    isArtistsImpression: true,
    caption: 'Warm limestone & glass tower elevation at dusk.',
  },
  {
    id: 'g2',
    title: 'Sunlit Living & Dining Pavilion',
    category: 'Living Spaces',
    image: PROJECT_IMAGES.livingRoom,
    isArtistsImpression: true,
    caption: 'Full-height sliding glazing opening onto the private deck.',
  },
  {
    id: 'g3',
    title: 'Master Bedroom Suite',
    category: 'Bedrooms',
    image: PROJECT_IMAGES.masterBedroom,
    isArtistsImpression: true,
    caption: 'Calm ivory & natural oak palette with soft morning light.',
  },
  {
    id: 'g4',
    title: 'Modular Quartz Kitchen',
    category: 'Kitchen',
    image: PROJECT_IMAGES.kitchen,
    isArtistsImpression: true,
    caption: 'Matte cabinetry with concealed task lighting and quartz island.',
  },
  {
    id: 'g5',
    title: 'Podium Infinity Pool & Cabanas',
    category: 'Amenities',
    image: PROJECT_IMAGES.clubhousePool,
    isArtistsImpression: true,
    caption: '25m heated lap pool surrounded by tropical planting.',
  },
  {
    id: 'g6',
    title: 'Evening Podium Garden',
    category: 'Lifestyle',
    image: PROJECT_IMAGES.podiumGarden,
    isArtistsImpression: true,
    caption: 'Vehicle-free landscaped courtyard for evening strolls.',
  },
  {
    id: 'g7',
    title: 'Wellness & Movement Studio',
    category: 'Amenities',
    image: PROJECT_IMAGES.fitnessStudio,
    isArtistsImpression: true,
    caption: 'Daylit fitness studio overlooking mature canopy trees.',
  },
  {
    id: 'g8',
    title: 'Sunset Balcony Lounge',
    category: 'Interiors',
    image: PROJECT_IMAGES.balconyView,
    isArtistsImpression: true,
    caption: 'Generous outdoor deck designed for relaxed evenings.',
  },
  {
    id: 'g9',
    title: 'Superstructure RCC Progress',
    category: 'Construction',
    image: PROJECT_IMAGES.constructionStructure,
    isArtistsImpression: false,
    caption: 'Illustrative site progress — Tower superstructure & crane.',
  },
  {
    id: 'g10',
    title: 'Foundation & Excavation Milestone',
    category: 'Construction',
    image: PROJECT_IMAGES.constructionFoundation,
    isArtistsImpression: false,
    caption: 'Illustrative site progress — early foundation earthwork.',
  },
];
