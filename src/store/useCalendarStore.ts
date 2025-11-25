import { create } from 'zustand';
import { OutfitCalendar } from '../types';
import { format, isSameDay, parseISO } from 'date-fns';

interface CalendarState {
  plannedOutfits: OutfitCalendar[];
  isLoading: boolean;

  // Actions
  setPlannedOutfits: (outfits: OutfitCalendar[]) => void;
  addPlan: (plan: OutfitCalendar) => void;
  updatePlan: (id: string, updates: Partial<OutfitCalendar>) => void;
  deletePlan: (id: string) => void;
  confirmPlan: (id: string) => void;
  setLoading: (loading: boolean) => void;

  // Computed
  getPlanByDate: (date: Date) => OutfitCalendar | undefined;
  getPlanById: (id: string) => OutfitCalendar | undefined;
  getPlansForWeek: (startDate: Date) => OutfitCalendar[];
  getTodaysPlan: () => OutfitCalendar | undefined;
}

export const useCalendarStore = create<CalendarState>((set, get) => ({
  plannedOutfits: [],
  isLoading: false,

  setPlannedOutfits: (outfits) => set({ plannedOutfits: outfits }),

  addPlan: (plan) =>
    set((state) => ({
      plannedOutfits: [...state.plannedOutfits, plan],
    })),

  updatePlan: (id, updates) =>
    set((state) => ({
      plannedOutfits: state.plannedOutfits.map((plan) =>
        plan.id === id
          ? { ...plan, ...updates, updatedAt: new Date().toISOString() }
          : plan
      ),
    })),

  deletePlan: (id) =>
    set((state) => ({
      plannedOutfits: state.plannedOutfits.filter((plan) => plan.id !== id),
    })),

  confirmPlan: (id) =>
    set((state) => ({
      plannedOutfits: state.plannedOutfits.map((plan) =>
        plan.id === id ? { ...plan, confirmed: true } : plan
      ),
    })),

  setLoading: (loading) => set({ isLoading: loading }),

  getPlanByDate: (date) => {
    return get().plannedOutfits.find((plan) =>
      isSameDay(parseISO(plan.date), date)
    );
  },

  getPlanById: (id) => {
    return get().plannedOutfits.find((plan) => plan.id === id);
  },

  getPlansForWeek: (startDate) => {
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + 6);

    return get().plannedOutfits.filter((plan) => {
      const planDate = parseISO(plan.date);
      return planDate >= startDate && planDate <= endDate;
    });
  },

  getTodaysPlan: () => {
    return get().getPlanByDate(new Date());
  },
}));
