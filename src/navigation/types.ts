import { NavigatorScreenParams } from '@react-navigation/native';
import { ClothingItem, Outfit, OutfitStyle } from '../types';

// Root Stack (handles auth state)
export type RootStackParamList = {
  Onboarding: undefined;
  Main: NavigatorScreenParams<TabParamList>;
};

// Tab Navigator - 4 tabs only (clean, simple)
export type TabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  WardrobeTab: NavigatorScreenParams<WardrobeStackParamList>;
  OutfitsTab: NavigatorScreenParams<OutfitsStackParamList>;
  ProfileTab: NavigatorScreenParams<ProfileStackParamList>;
};

// Home Stack
export type HomeStackParamList = {
  Home: undefined;
};

// Wardrobe Stack
export type WardrobeStackParamList = {
  Wardrobe: undefined;
  AddItem: undefined;
  ItemDetail: {
    itemId: string;
  };
  Camera: undefined;
  ProductMatch: {
    imageUri: string;
    analysis: any;
  };
};

// Outfits Stack
export type OutfitsStackParamList = {
  Outfits: undefined;
  OutfitDetail: {
    outfitId: string;
  };
  OutfitGenerator: undefined;
};

// Profile Stack
export type ProfileStackParamList = {
  Profile: undefined;
  Settings: undefined;
};

// Onboarding Stack - simplified to 3 screens only
export type OnboardingStackParamList = {
  Welcome: undefined;
  StyleSelection: undefined;
  SignUp: undefined;
};
