import { ClothingItem } from './clothing';

export type OutfitStyle =
  | 'casual'
  | 'streetwear'
  | 'athleisure'
  | 'smart-casual'
  | 'skate'
  | 'minimal';

export type OutfitOccasion =
  | 'school'
  | 'weekend'
  | 'date'
  | 'sports'
  | 'hangout'
  | 'formal'
  | 'other';

export interface OutfitItem {
  id: string;
  itemId: string;
  position: number; // Order of items in outfit
  item?: ClothingItem; // Populated from join
}

export interface Outfit {
  id: string;
  userId: string;
  name?: string;
  style: OutfitStyle;
  occasion: OutfitOccasion;
  items: OutfitItem[];
  rating?: number; // 1-10 score
  isFavorite: boolean;
  timesWorn: number;
  lastWorn?: string; // ISO date string
  weather?: 'hot' | 'warm' | 'cool' | 'cold';
  notes?: string;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

export interface OutfitCalendar {
  id: string;
  userId: string;
  outfitId: string;
  date: string; // ISO date string (YYYY-MM-DD)
  confirmed: boolean;
  outfit?: Outfit; // Populated from join
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

export interface OutfitGenerationOptions {
  occasion: OutfitOccasion;
  style: OutfitStyle;
  weather?: 'hot' | 'warm' | 'cool' | 'cold';
  excludeItemIds?: string[];
}

export interface OutfitScore {
  outfit: Outfit;
  score: number;
  reasons: string[];
}
