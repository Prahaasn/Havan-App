import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Config from 'react-native-config';
import { User, ClothingItem, Outfit, OutfitCalendar } from '../types';

// Get credentials from environment variables
const SUPABASE_URL = Config.SUPABASE_URL || 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = Config.SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// ==================== AUTH FUNCTIONS ====================

export const signUp = async (email: string, password: string, name?: string) => {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
        },
      },
    });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

export const signIn = async (email: string, password: string) => {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

export const signOut = async () => {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return { error: null };
  } catch (error) {
    return { error };
  }
};

export const getCurrentUser = async () => {
  try {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error) throw error;
    return { user, error: null };
  } catch (error) {
    return { user: null, error };
  }
};

// ==================== DATABASE FUNCTIONS ====================

// Wardrobe Items
export const getItems = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from('items')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

export const addItem = async (item: Omit<ClothingItem, 'id' | 'createdAt' | 'updatedAt'>) => {
  try {
    const { data, error } = await supabase
      .from('items')
      .insert([
        {
          user_id: item.userId,
          brand: item.brand,
          name: item.name,
          category: item.category,
          colors: item.colors,
          size: item.size,
          image_url: item.imageUrl,
          local_image_uri: item.localImageUri,
          times_worn: item.timesWorn,
          last_worn: item.lastWorn,
          purchase_date: item.purchaseDate,
          price: item.price,
          is_favorite: item.isFavorite,
          tags: item.tags,
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

export const updateItem = async (id: string, updates: Partial<ClothingItem>) => {
  try {
    const { data, error } = await supabase
      .from('items')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

export const deleteItem = async (id: string) => {
  try {
    const { error } = await supabase.from('items').delete().eq('id', id);

    if (error) throw error;
    return { error: null };
  } catch (error) {
    return { error };
  }
};

// Outfits
export const getOutfits = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from('outfits')
      .select(`
        *,
        outfit_items (
          *,
          items (*)
        )
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

export const addOutfit = async (outfit: Omit<Outfit, 'id' | 'createdAt' | 'updatedAt'>) => {
  try {
    const { data, error } = await supabase
      .from('outfits')
      .insert([
        {
          user_id: outfit.userId,
          name: outfit.name,
          style: outfit.style,
          occasion: outfit.occasion,
          rating: outfit.rating,
          is_favorite: outfit.isFavorite,
          times_worn: outfit.timesWorn,
          last_worn: outfit.lastWorn,
          weather: outfit.weather,
          notes: outfit.notes,
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

// Calendar
export const getCalendarPlans = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from('outfit_calendar')
      .select(`
        *,
        outfits (
          *,
          outfit_items (
            *,
            items (*)
          )
        )
      `)
      .eq('user_id', userId)
      .order('date', { ascending: true });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};

export const addCalendarPlan = async (
  plan: Omit<OutfitCalendar, 'id' | 'createdAt' | 'updatedAt'>
) => {
  try {
    const { data, error } = await supabase
      .from('outfit_calendar')
      .insert([
        {
          user_id: plan.userId,
          outfit_id: plan.outfitId,
          date: plan.date,
          confirmed: plan.confirmed,
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};
