import { create } from 'zustand';
import { ClothingItem, ClothingCategory } from '../types';

interface WardrobeState {
  items: ClothingItem[];
  selectedCategory: ClothingCategory | 'all';
  searchQuery: string;
  isLoading: boolean;

  // Actions
  setItems: (items: ClothingItem[]) => void;
  addItem: (item: ClothingItem) => void;
  updateItem: (id: string, updates: Partial<ClothingItem>) => void;
  deleteItem: (id: string) => void;
  setSelectedCategory: (category: ClothingCategory | 'all') => void;
  setSearchQuery: (query: string) => void;
  setLoading: (loading: boolean) => void;
  toggleFavorite: (id: string) => void;
  incrementTimesWorn: (id: string) => void;

  // Computed
  getFilteredItems: () => ClothingItem[];
  getItemById: (id: string) => ClothingItem | undefined;
  getCategoryCount: (category: ClothingCategory) => number;
}

export const useWardrobeStore = create<WardrobeState>((set, get) => ({
  items: [],
  selectedCategory: 'all',
  searchQuery: '',
  isLoading: false,

  setItems: (items) => set({ items }),

  addItem: (item) =>
    set((state) => ({
      items: [item, ...state.items],
    })),

  updateItem: (id, updates) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, ...updates, updatedAt: new Date().toISOString() } : item
      ),
    })),

  deleteItem: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),

  setSelectedCategory: (category) => set({ selectedCategory: category }),

  setSearchQuery: (query) => set({ searchQuery: query }),

  setLoading: (loading) => set({ isLoading: loading }),

  toggleFavorite: (id) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      ),
    })),

  incrementTimesWorn: (id) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id
          ? {
              ...item,
              timesWorn: item.timesWorn + 1,
              lastWorn: new Date().toISOString(),
            }
          : item
      ),
    })),

  getFilteredItems: () => {
    const { items, selectedCategory, searchQuery } = get();

    let filtered = items;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((item) => item.category === selectedCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.brand?.toLowerCase().includes(query) ||
          item.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    return filtered;
  },

  getItemById: (id) => {
    return get().items.find((item) => item.id === id);
  },

  getCategoryCount: (category) => {
    return get().items.filter((item) => item.category === category).length;
  },
}));
