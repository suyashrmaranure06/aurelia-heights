export type LocationCategory =
  | 'Schools & Colleges'
  | 'Hospitals'
  | 'Shopping Centres'
  | 'IT Parks & Offices'
  | 'Restaurants'
  | 'Public Transport';

export interface NearbyPlace {
  id: string;
  name: string;
  category: LocationCategory;
  distanceKm: string;
  estimatedTime: string;
  note: string;
  mapX: number; // percentage 0-100
  mapY: number; // percentage 0-100
}

export const LOCATION_CATEGORIES: LocationCategory[] = [
  'Schools & Colleges',
  'Hospitals',
  'Shopping Centres',
  'IT Parks & Offices',
  'Restaurants',
  'Public Transport',
];

export const NEARBY_PLACES: NearbyPlace[] = [
  {
    id: 'school-1',
    name: 'Indus International & EuroSchool Zone (Sample)',
    category: 'Schools & Colleges',
    distanceKm: '~2.1 km',
    estimatedTime: '~7–10 mins*',
    note: 'Illustrative K–12 CBSE & ICSE school corridor in Wakad.',
    mapX: 28,
    mapY: 26,
  },
  {
    id: 'school-2',
    name: 'Balaji University & Management Campus (Sample)',
    category: 'Schools & Colleges',
    distanceKm: '~3.4 km',
    estimatedTime: '~10–14 mins*',
    note: 'Illustrative higher education hub near Tathawade.',
    mapX: 18,
    mapY: 42,
  },
  {
    id: 'hospital-1',
    name: 'Jupiter & Lifepoint Multi-Specialty Corridor (Sample)',
    category: 'Hospitals',
    distanceKm: '~3.8 km',
    estimatedTime: '~10–15 mins*',
    note: 'Illustrative tertiary care & 24×7 emergency medical access.',
    mapX: 74,
    mapY: 32,
  },
  {
    id: 'hospital-2',
    name: 'Wakad Family Clinic & Diagnostics (Sample)',
    category: 'Hospitals',
    distanceKm: '~1.2 km',
    estimatedTime: '~4–6 mins*',
    note: 'Illustrative neighbourhood pharmacy & outpatient clinic.',
    mapX: 60,
    mapY: 44,
  },
  {
    id: 'mall-1',
    name: 'Phoenix Mall of the Millennium (Sample)',
    category: 'Shopping Centres',
    distanceKm: '~2.4 km',
    estimatedTime: '~8–12 mins*',
    note: 'Illustrative regional retail, cinema & lifestyle destination.',
    mapX: 68,
    mapY: 64,
  },
  {
    id: 'mall-2',
    name: 'Wakad High-Street & Daily Mart (Sample)',
    category: 'Shopping Centres',
    distanceKm: '~0.9 km',
    estimatedTime: '~3–5 mins*',
    note: 'Illustrative daily groceries, organic market & banking.',
    mapX: 42,
    mapY: 58,
  },
  {
    id: 'it-1',
    name: 'Hinjewadi Rajiv Gandhi Infotech Park (Phase 1)',
    category: 'IT Parks & Offices',
    distanceKm: '~4.2 km',
    estimatedTime: '~12–18 mins*',
    note: 'Illustrative major IT & corporate employment hub.',
    mapX: 20,
    mapY: 72,
  },
  {
    id: 'it-2',
    name: 'Baner–Balewadi Business District (Sample)',
    category: 'IT Parks & Offices',
    distanceKm: '~5.6 km',
    estimatedTime: '~15–22 mins*',
    note: 'Illustrative commercial offices & co-working towers.',
    mapX: 82,
    mapY: 74,
  },
  {
    id: 'rest-1',
    name: 'Balewadi High Street Dining Avenue (Sample)',
    category: 'Restaurants',
    distanceKm: '~4.8 km',
    estimatedTime: '~12–16 mins*',
    note: 'Illustrative fine dining, artisanal cafés & lounges.',
    mapX: 78,
    mapY: 52,
  },
  {
    id: 'trans-1',
    name: 'Pune–Mumbai Expressway Wakad Interchange',
    category: 'Public Transport',
    distanceKm: '~1.6 km',
    estimatedTime: '~5–8 mins*',
    note: 'Illustrative arterial highway access toward Mumbai & Lonavala.',
    mapX: 34,
    mapY: 16,
  },
  {
    id: 'trans-2',
    name: 'Proposed Metro Line 3 Corridor (Wakad Chowk)',
    category: 'Public Transport',
    distanceKm: '~1.4 km',
    estimatedTime: '~5 mins*',
    note: 'Illustrative future rapid transit station access.',
    mapX: 52,
    mapY: 22,
  },
];
