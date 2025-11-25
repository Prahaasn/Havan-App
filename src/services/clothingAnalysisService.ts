/**
 * Clothing Analysis Service
 *
 * Client-side service for analyzing clothing images using the
 * Supabase Edge Function. Handles:
 * - Calling the analyze-clothing edge function
 * - Converting detected items to wardrobe items
 * - Managing analysis state and errors
 */

import { supabase } from "./supabase";
import Config from "react-native-config";
import { ClothingCategory, ClothingColor, ClothingItem } from "../types";

// API configuration
const EDGE_FUNCTION_URL =
  Config.SUPABASE_URL?.replace(".supabase.co", ".supabase.co/functions/v1") ||
  "";

// Response types from the edge function
export interface AnalyzedClothingItem {
  id?: string;
  type: string;
  colors: string[];
  pattern: string | null;
  confidence: number;
  productImageUrl: string;
  productUrl: string;
}

export interface AnalysisResponse {
  success: boolean;
  itemCount: number;
  items: AnalyzedClothingItem[];
  processingTimeMs: number;
  error?: string;
  debug?: {
    visionLabels?: string[];
    visionItems?: unknown[];
    amazonResults?: unknown;
  };
}

export interface AnalysisError {
  message: string;
  code?: string;
}

// Color mapping from analysis colors to our color format
const COLOR_HEX_MAP: Record<string, string> = {
  black: "#000000",
  white: "#FFFFFF",
  gray: "#808080",
  red: "#FF0000",
  blue: "#0000FF",
  navy: "#000080",
  green: "#008000",
  yellow: "#FFFF00",
  brown: "#8B4513",
  pink: "#FFC0CB",
  purple: "#800080",
  orange: "#FFA500",
  beige: "#F5F5DC",
  khaki: "#C3B091",
  burgundy: "#800020",
};

// Map detected types to our clothing categories
const TYPE_TO_CATEGORY: Record<string, ClothingCategory> = {
  shirt: "top",
  sweater: "top",
  pants: "bottom",
  shorts: "bottom",
  skirt: "bottom",
  shoes: "shoes",
  jacket: "outerwear",
  coat: "outerwear",
  hat: "accessory",
  accessory: "accessory",
  dress: "top", // Could be its own category
};

/**
 * Analyze a clothing image using the Vision API edge function
 */
export async function analyzeClothingImage(
  imageUrl: string,
  userId: string,
  testMode = false
): Promise<{ data: AnalysisResponse | null; error: AnalysisError | null }> {
  try {
    console.log("[ClothingAnalysis] Starting analysis for image:", imageUrl);

    // Get the current session for auth
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      return {
        data: null,
        error: { message: "User not authenticated", code: "AUTH_REQUIRED" },
      };
    }

    // Call the edge function
    const response = await fetch(`${EDGE_FUNCTION_URL}/analyze-clothing`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.access_token}`,
        apikey: Config.SUPABASE_ANON_KEY || "",
      },
      body: JSON.stringify({
        imageUrl,
        userId,
        testMode,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("[ClothingAnalysis] API error:", response.status, errorText);
      return {
        data: null,
        error: {
          message: `Analysis failed: ${response.statusText}`,
          code: `HTTP_${response.status}`,
        },
      };
    }

    const data: AnalysisResponse = await response.json();
    console.log(
      "[ClothingAnalysis] Analysis complete:",
      data.itemCount,
      "items detected"
    );

    if (!data.success) {
      return {
        data,
        error: { message: data.error || "Analysis failed", code: "API_ERROR" },
      };
    }

    return { data, error: null };
  } catch (error) {
    console.error("[ClothingAnalysis] Error:", error);
    return {
      data: null,
      error: {
        message: error instanceof Error ? error.message : "Unknown error",
        code: "NETWORK_ERROR",
      },
    };
  }
}

/**
 * Convert analyzed item to a ClothingItem for the wardrobe
 */
export function convertToClothingItem(
  analyzedItem: AnalyzedClothingItem,
  userId: string
): Omit<ClothingItem, "id" | "createdAt" | "updatedAt"> {
  // Convert colors to our format
  const colors: ClothingColor[] = analyzedItem.colors.map((colorName) => ({
    name: colorName.charAt(0).toUpperCase() + colorName.slice(1),
    hex: COLOR_HEX_MAP[colorName.toLowerCase()] || "#808080",
  }));

  // Map type to category
  const category = TYPE_TO_CATEGORY[analyzedItem.type] || "accessory";

  // Generate a name based on type and color
  const primaryColor = colors[0]?.name || "Unknown";
  const name = `${primaryColor} ${
    analyzedItem.type.charAt(0).toUpperCase() + analyzedItem.type.slice(1)
  }`;

  return {
    userId,
    name,
    category,
    colors,
    imageUrl: analyzedItem.productImageUrl,
    timesWorn: 0,
    isFavorite: false,
    tags: analyzedItem.pattern ? [analyzedItem.pattern] : [],
  };
}

/**
 * Analyze and add clothing items to wardrobe in one step
 */
export async function analyzeAndAddToWardrobe(
  imageUrl: string,
  userId: string
): Promise<{
  success: boolean;
  addedItems: ClothingItem[];
  error?: string;
}> {
  // First analyze the image
  const { data: analysisData, error: analysisError } =
    await analyzeClothingImage(imageUrl, userId);

  if (analysisError || !analysisData) {
    return {
      success: false,
      addedItems: [],
      error: analysisError?.message || "Analysis failed",
    };
  }

  if (analysisData.itemCount === 0) {
    return {
      success: true,
      addedItems: [],
      error: "No clothing items detected in the image",
    };
  }

  // Convert and add each item to the wardrobe
  const addedItems: ClothingItem[] = [];

  for (const analyzedItem of analysisData.items) {
    const clothingItem = convertToClothingItem(analyzedItem, userId);

    try {
      const { data, error } = await supabase
        .from("items")
        .insert([
          {
            user_id: clothingItem.userId,
            name: clothingItem.name,
            category: clothingItem.category,
            colors: clothingItem.colors,
            image_url: clothingItem.imageUrl,
            times_worn: clothingItem.timesWorn,
            is_favorite: clothingItem.isFavorite,
            tags: clothingItem.tags,
          },
        ])
        .select()
        .single();

      if (error) {
        console.error("[ClothingAnalysis] Failed to add item:", error);
      } else if (data) {
        addedItems.push({
          id: data.id,
          userId: data.user_id,
          name: data.name,
          category: data.category,
          colors: data.colors,
          imageUrl: data.image_url,
          timesWorn: data.times_worn,
          isFavorite: data.is_favorite,
          tags: data.tags || [],
          createdAt: data.created_at,
          updatedAt: data.updated_at,
        });
      }
    } catch (itemError) {
      console.error("[ClothingAnalysis] Error adding item:", itemError);
    }
  }

  return {
    success: true,
    addedItems,
  };
}

/**
 * Get recent clothing analysis results for a user
 */
export async function getRecentAnalyses(
  userId: string,
  limit = 10
): Promise<{
  data:
    | Array<{
        id: string;
        type: string;
        colors: string[];
        productImageUrl: string;
        detectedAt: string;
      }>
    | null;
  error: AnalysisError | null;
}> {
  try {
    const { data, error } = await supabase
      .from("clothing_items")
      .select("id, type, color, product_image_url, detected_at")
      .eq("user_id", userId)
      .order("detected_at", { ascending: false })
      .limit(limit);

    if (error) {
      return {
        data: null,
        error: { message: error.message, code: error.code },
      };
    }

    return {
      data: data?.map((item) => ({
        id: item.id,
        type: item.type,
        colors: item.color || [],
        productImageUrl: item.product_image_url,
        detectedAt: item.detected_at,
      })),
      error: null,
    };
  } catch (error) {
    return {
      data: null,
      error: {
        message: error instanceof Error ? error.message : "Unknown error",
        code: "FETCH_ERROR",
      },
    };
  }
}

/**
 * Delete a detected clothing item
 */
export async function deleteDetectedItem(
  itemId: string,
  userId: string
): Promise<{ error: AnalysisError | null }> {
  try {
    const { error } = await supabase
      .from("clothing_items")
      .delete()
      .eq("id", itemId)
      .eq("user_id", userId);

    if (error) {
      return { error: { message: error.message, code: error.code } };
    }

    return { error: null };
  } catch (error) {
    return {
      error: {
        message: error instanceof Error ? error.message : "Unknown error",
        code: "DELETE_ERROR",
      },
    };
  }
}
