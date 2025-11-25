import { NavigatorScreenParams } from '@react-navigation/native';
import { ClothingItem, Outfit, OutfitStyle } from '../types';

// Root Stack (handles auth state)
export type RootStackParamList = {
  Onboarding: undefined;
  Main: NavigatorScreenParams<TabParamList>;
};

// Tab Navigator
export type TabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  WardrobeTab: NavigatorScreenParams<WardrobeStackParamList>;
  StylesTab: NavigatorScreenParams<StylesStackParamList>;
  OutfitsTab: NavigatorScreenParams<OutfitsStackParamList>;
  CalendarTab: NavigatorScreenParams<CalendarStackParamList>;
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

// Styles Stack
export type StylesStackParamList = {
  Styles: undefined;
  StyleDetail: {
    style: OutfitStyle;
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

// Calendar Stack
export type CalendarStackParamList = {
  Calendar: undefined;
};

// Profile Stack
export type ProfileStackParamList = {
  Profile: undefined;
  Settings: undefined;
};

// Onboarding Stack
export type OnboardingStackParamList = {
  Welcome: undefined;
  StyleSelection: undefined;
  ColorPreference: undefined;
  BodyType: undefined;
  Goals: undefined;
  SignUp: undefined;
};
