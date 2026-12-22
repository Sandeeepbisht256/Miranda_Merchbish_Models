export type Division =
  | 'Icons'
  | 'Runway'
  | 'Editorial'
  | 'Commercial'
  | 'Curve'
  | 'Petite'
  | 'Menswear'
  | 'Authors & Creators';

export type Region = 'Americas' | 'Europe' | 'Asia-Pacific' | 'Africa & ME' | 'Global';

export type PlateTone =
  | 'obsidian'
  | 'alabaster'
  | 'silver'
  | 'stone'
  | 'slate'
  | 'graphite';

export interface TalentProfile {
  id: string;
  archiveNumber: string; // e.g., "001" .. "106"
  name: string;
  monogram: string;
  roleLabel: string; // e.g. "Supermodel", "Author & Public Profile", "Petite Creator"
  division: Division;
  nationality: string;
  origin: string;
  region: Region;
  heightCm: number | null; // null when height isn't applicable/publicly verified
  heightLabel: string; // e.g. "177 cm / 5'9½\"" or "Petite Profile"
  hair: string;
  eyes: string;
  representation: string;
  featured: boolean;
  externalUrl?: string;
  externalLabel?: string;
  instagramUrl?: string;
  handle?: string;
  plateTone: PlateTone;
  platePattern: 'arch' | 'frame' | 'crosshair' | 'split' | 'column' | 'horizon';
  bio: string;
  highlights: string[];
  bookingMarkets: string[];
  photoUrl?: string;
  photoSourceUrl?: string;
}

export interface CampaignInquiry {
  id: string;
  submittedAt: string;
  brandName: string;
  contactName: string;
  email: string;
  campaignType: string;
  location: string;
  budgetRange: string;
  targetDates: string;
  brief: string;
  talentNames: string[];
}

export const DIVISIONS: Division[] = [
  'Icons',
  'Runway',
  'Editorial',
  'Commercial',
  'Curve',
  'Petite',
  'Menswear',
  'Authors & Creators',
];

export const REGIONS: Region[] = [
  'Americas',
  'Europe',
  'Asia-Pacific',
  'Africa & ME',
  'Global',
];
