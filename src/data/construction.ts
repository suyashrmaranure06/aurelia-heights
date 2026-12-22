import { PROJECT_IMAGES } from './images';

export type MilestoneCategory = 'Substructure' | 'Superstructure' | 'MEP & Interiors' | 'Landscape';

export interface ConstructionMilestone {
  id: string;
  stepNumber: number;
  title: string;
  category: MilestoneCategory;
  dateLabel: string;
  status: 'Completed (Demo)' | 'In Progress (Demo)' | 'Upcoming (Demo)';
  completionPercent: number;
  description: string;
  photo: string;
  hasVideoPreview?: boolean;
}

export const OVERALL_CONSTRUCTION_PROGRESS = 54; // Illustrative %

export const CONSTRUCTION_MILESTONES: ConstructionMilestone[] = [
  {
    id: 'm1',
    stepNumber: 1,
    title: 'Land Preparation & Site Grading',
    category: 'Substructure',
    dateLabel: 'January 2025 (Illustrative)',
    status: 'Completed (Demo)',
    completionPercent: 100,
    description:
      'Perimeter hoarding, soil investigation boreholes, site surveying, and storm-water drainage trenching completed across the 3.8-acre parcel.',
    photo: PROJECT_IMAGES.constructionFoundation,
  },
  {
    id: 'm2',
    stepNumber: 2,
    title: 'Deep Foundation & Podium Raft',
    category: 'Substructure',
    dateLabel: 'June 2025 (Illustrative)',
    status: 'Completed (Demo)',
    completionPercent: 100,
    description:
      'Reinforced concrete pile caps, waterproofing membrane, and two-level basement retaining walls cured and tested.',
    photo: PROJECT_IMAGES.constructionFoundation,
  },
  {
    id: 'm3',
    stepNumber: 3,
    title: 'Structural RCC Superstructure (Towers A–C)',
    category: 'Superstructure',
    dateLabel: 'March 2026 (Illustrative)',
    status: 'In Progress (Demo)',
    completionPercent: 78,
    description:
      'Tower A slab casting completed up to 12th habitable floor; Tower B and C progressing at 9th and 7th slabs using aluminium formwork.',
    photo: PROJECT_IMAGES.constructionStructure,
    hasVideoPreview: true,
  },
  {
    id: 'm4',
    stepNumber: 4,
    title: 'AAC Blockwork & Internal Partitioning',
    category: 'Superstructure',
    dateLabel: 'August 2026 (Illustrative)',
    status: 'In Progress (Demo)',
    completionPercent: 45,
    description:
      'Thermal-insulating AAC block masonry underway on lower residential levels (Floors 1 to 6) with lintel beams.',
    photo: PROJECT_IMAGES.constructionStructure,
  },
  {
    id: 'm5',
    stepNumber: 5,
    title: 'Electrical Conduits & Plumbing Risers',
    category: 'MEP & Interiors',
    dateLabel: 'January 2027 (Illustrative)',
    status: 'Upcoming (Demo)',
    completionPercent: 15,
    description:
      'Concealed copper wiring conduits, fire-sprinkler risers, and acoustic drainage stacks scheduled post-masonry.',
    photo: PROJECT_IMAGES.livingRoom,
  },
  {
    id: 'm6',
    stepNumber: 6,
    title: 'Interior Flooring, Glazing & Joinery',
    category: 'MEP & Interiors',
    dateLabel: 'September 2027 (Illustrative)',
    status: 'Upcoming (Demo)',
    completionPercent: 0,
    description:
      'Large-format vitrified tiling, double-glazed UPVC/aluminium fenestration, and engineered timber doors.',
    photo: PROJECT_IMAGES.masterBedroom,
  },
  {
    id: 'm7',
    stepNumber: 7,
    title: 'Podium Landscaping & Clubhouse Handover',
    category: 'Landscape',
    dateLabel: 'October 2028 (Illustrative)',
    status: 'Upcoming (Demo)',
    completionPercent: 0,
    description:
      'Native tree plantation, infinity pool commissioning, and final quality audits prior to illustrative possession.',
    photo: PROJECT_IMAGES.podiumGarden,
  },
];
