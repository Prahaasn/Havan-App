import { OutfitStyle } from './outfit';

export type BodyType = 'slim' | 'regular' | 'athletic' | 'plus-size';

export type UserGoal =
  | 'save-time'
  | 'discover-styles'
  | 'use-everything'
  | 'plan-ahead';

export interface ColorPreference {
  name: string;
  hex: string;
}

export interface UserPreferences {
  styles: OutfitStyle[];
  colors: ColorPreference[];
  bodyType?: BodyType;
  goals: UserGoal[];
  darkMode: boolean;
  notifications: {
    dailyOutfit: boolean;
    weeklyPlan: boolean;
    lowUsage: boolean;
  };
}

export interface User {
  id: string;
  email: string;
  name?: string;
  avatarUrl?: string;
  preferences: UserPreferences;
  stats: {
    totalItems: number;
    totalOutfits: number;
    currentStreak: number;
    longestStreak: number;
  };
  onboardingCompleted: boolean;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

export interface OnboardingData {
  styles: OutfitStyle[];
  colors: ColorPreference[];
  bodyType?: BodyType;
  goals: UserGoal[];
}
