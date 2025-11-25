import { create } from 'zustand';
import { Outfit, OutfitStyle } from '../types';

interface OutfitState {
  outfits: Outfit[];
  savedOutfits: Outfit[];
  generatedOutfits: Outfit[];
  isLoading: boolean;

  // Actions
  setOutfits: (outfits: Outfit[]) => void;
  addOutfit: (outfit: Outfit) => void;
  updateOutfit: (id: string, updates: Partial<Outfit>) => void;
  deleteOutfit: (id: string) => void;
  setLoading: (loading: boolean) => void;
  toggleFavorite: (id: string) => void;
  incrementTimesWorn: (id: string) => void;
  setSavedOutfits: (outfits: Outfit[]) => void;
  setGeneratedOutfits: (outfits: Outfit[]) => void;

  // Computed
  getOutfitById: (id: string) => Outfit | undefined;
  getOutfitsByStyle: (style: OutfitStyle) => Outfit[];
  getFavoriteOutfits: () => Outfit[];
}

export const useOutfitStore = create<OutfitState>((set, get) => ({
  outfits: [],
  savedOutfits: [],
  generatedOutfits: [],
  isLoading: false,

  setOutfits: (outfits) => set({ outfits }),

  addOutfit: (outfit) =>
    set((state) => ({
      outfits: [outfit, ...state.outfits],
      savedOutfits: [outfit, ...state.savedOutfits],
    })),

  updateOutfit: (id, updates) =>
    set((state) => ({
      outfits: state.outfits.map((outfit) =>
        outfit.id === id
          ? { ...outfit, ...updates, updatedAt: new Date().toISOString() }
          : outfit
      ),
      savedOutfits: state.savedOutfits.map((outfit) =>
        outfit.id === id
          ? { ...outfit, ...updates, updatedAt: new Date().toISOString() }
          : outfit
      ),
    })),

  deleteOutfit: (id) =>
    set((state) => ({
      outfits: state.outfits.filter((outfit) => outfit.id !== id),
      savedOutfits: state.savedOutfits.filter((outfit) => outfit.id !== id),
    })),

  setLoading: (loading) => set({ isLoading: loading }),

  toggleFavorite: (id) =>
    set((state) => ({
      outfits: state.outfits.map((outfit) =>
        outfit.id === id ? { ...outfit, isFavorite: !outfit.isFavorite } : outfit
      ),
    })),

  incrementTimesWorn: (id) =>
    set((state) => ({
      outfits: state.outfits.map((outfit) =>
        outfit.id === id
          ? {
              ...outfit,
              timesWorn: outfit.timesWorn + 1,
              lastWorn: new Date().toISOString(),
            }
          : outfit
      ),
    })),

  setSavedOutfits: (outfits) => set({ savedOutfits: outfits }),

  setGeneratedOutfits: (outfits) => set({ generatedOutfits: outfits }),

  getOutfitById: (id) => {
    return get().outfits.find((outfit) => outfit.id === id);
  },

  getOutfitsByStyle: (style) => {
    return get().outfits.filter((outfit) => outfit.style === style);
  },

  getFavoriteOutfits: () => {
    return get().outfits.filter((outfit) => outfit.isFavorite);
  },
}));
