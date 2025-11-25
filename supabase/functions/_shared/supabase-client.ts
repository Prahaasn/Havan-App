/**
 * Supabase Client for Edge Functions
 * Uses service role key for admin operations
 */

import { createClient, SupabaseClient } from "https://esm.sh/@supabase/supabase-js@2";

// Type definitions
export interface ClothingItemInsert {
  user_id: string;
  type: string;
  color: string[];
  pattern?: string | null;
  product_image_url?: string | null;
  product_url?: string | null;
  product_asin?: string | null;
  confidence?: number;
  source_image_url?: string | null;
  bounding_box?: {
    x: number;
    y: number;
    width: number;
    height: number;
  } | null;
  detected_at?: string;
}

export interface AnalysisLogInsert {
  user_id?: string;
  image_url?: string;
  status: "pending" | "processing" | "completed" | "failed";
  items_detected?: number;
  vision_response?: unknown;
  error_message?: string;
  processing_time_ms?: number;
}

/**
 * Create Supabase client with service role key
 */
export function createSupabaseClient(): SupabaseClient {
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!supabaseUrl || !supabaseServiceKey) {
    throw new Error("Missing Supabase environment variables");
  }

  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

/**
 * Insert detected clothing items into database
 */
export async function insertClothingItems(
  client: SupabaseClient,
  items: ClothingItemInsert[]
): Promise<{ data: unknown[] | null; error: Error | null }> {
  try {
    console.log(`[DB] Inserting ${items.length} clothing items`);

    const { data, error } = await client
      .from("clothing_items")
      .insert(items)
      .select();

    if (error) {
      console.error("[DB] Insert error:", error);
      throw error;
    }

    console.log(`[DB] Successfully inserted ${data?.length || 0} items`);
    return { data, error: null };
  } catch (error) {
    console.error("[DB] Error inserting clothing items:", error);
    return { data: null, error: error as Error };
  }
}

/**
 * Create analysis log entry
 */
export async function createAnalysisLog(
  client: SupabaseClient,
  log: AnalysisLogInsert
): Promise<{ data: { id: string } | null; error: Error | null }> {
  try {
    const { data, error } = await client
      .from("analysis_logs")
      .insert([log])
      .select("id")
      .single();

    if (error) {
      console.error("[DB] Log creation error:", error);
      throw error;
    }

    return { data, error: null };
  } catch (error) {
    console.error("[DB] Error creating analysis log:", error);
    return { data: null, error: error as Error };
  }
}

/**
 * Update analysis log entry
 */
export async function updateAnalysisLog(
  client: SupabaseClient,
  logId: string,
  updates: Partial<AnalysisLogInsert>
): Promise<{ error: Error | null }> {
  try {
    const { error } = await client
      .from("analysis_logs")
      .update(updates)
      .eq("id", logId);

    if (error) {
      console.error("[DB] Log update error:", error);
      throw error;
    }

    return { error: null };
  } catch (error) {
    console.error("[DB] Error updating analysis log:", error);
    return { error: error as Error };
  }
}

/**
 * Get user's recent clothing items
 */
export async function getUserClothingItems(
  client: SupabaseClient,
  userId: string,
  limit = 50
): Promise<{ data: unknown[] | null; error: Error | null }> {
  try {
    const { data, error } = await client
      .from("clothing_items")
      .select("*")
      .eq("user_id", userId)
      .order("detected_at", { ascending: false })
      .limit(limit);

    if (error) {
      throw error;
    }

    return { data, error: null };
  } catch (error) {
    console.error("[DB] Error fetching clothing items:", error);
    return { data: null, error: error as Error };
  }
}

/**
 * Delete clothing item by ID
 */
export async function deleteClothingItem(
  client: SupabaseClient,
  itemId: string,
  userId: string
): Promise<{ error: Error | null }> {
  try {
    const { error } = await client
      .from("clothing_items")
      .delete()
      .eq("id", itemId)
      .eq("user_id", userId);

    if (error) {
      throw error;
    }

    return { error: null };
  } catch (error) {
    console.error("[DB] Error deleting clothing item:", error);
    return { error: error as Error };
  }
}
