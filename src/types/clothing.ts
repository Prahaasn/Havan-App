export type ClothingCategory =
  | 'top'
  | 'bottom'
  | 'shoes'
  | 'outerwear'
  | 'accessory';

export type ClothingSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL';

export interface ClothingColor {
  name: string;
  hex: string;
}

export interface ClothingItem {
  id: string;
  userId: string;
  brand?: string;
  name: string;
  category: ClothingCategory;
  colors: ClothingColor[];
  size?: ClothingSize;
  imageUrl?: string;
  localImageUri?: string;
  timesWorn: number;
  lastWorn?: string; // ISO date string
  purchaseDate?: string; // ISO date string
  price?: number;
  isFavorite: boolean;
  tags: string[];
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

export interface ClothingAnalysis {
  category: ClothingCategory;
  brand?: string;
  colors: ClothingColor[];
  confidence: number;
  description?: string;
}

export interface ProductMatch {
  id: string;
  name: string;
  brand: string;
  imageUrl: string;
  price: number;
  matchScore: number;
  url: string;
  source: 'amazon' | 'manual';
}

export interface CategoryFilter {
  label: string;
  value: ClothingCategory | 'all';
  count: number;
}
