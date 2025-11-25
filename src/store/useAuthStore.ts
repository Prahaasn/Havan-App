import { create } from 'zustand';
import { User } from '../types';

interface AuthState {
  user: User | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  token: string | null;

  // Actions
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setLoading: (loading: boolean) => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoggedIn: false,
  isLoading: true,
  token: null,

  setUser: (user) =>
    set({
      user,
      isLoggedIn: !!user,
    }),

  setToken: (token) =>
    set({ token }),

  setLoading: (loading) =>
    set({ isLoading: loading }),

  signOut: () =>
    set({
      user: null,
      isLoggedIn: false,
      token: null,
    }),
}));
