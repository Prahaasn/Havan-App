/**
 * Analyze Clothing Edge Function
 *
 * Main orchestrator that:
 * 1. Accepts POST request with {imageUrl, userId}
 * 2. Downloads image from Supabase Storage
 * 3. Calls Vision API to detect clothing
 * 4. For each detected item, searches Amazon for product matches
 * 5. Inserts results into clothing_items table
 * 6. Returns success response with item count and data
 */

import { serve } from "https://deno.land/std@0.208.0/http/server.ts";
import { analyzeImage, DetectedClothingItem } from "../_shared/vision.ts";
import { searchAmazonProducts, getPlaceholderImage } from "../_shared/amazon.ts";
import {
  createSupabaseClient,
  insertClothingItems,
  createAnalysisLog,
  updateAnalysisLog,
  ClothingItemInsert,
} from "../_shared/supabase-client.ts";

// CORS headers
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

// Request body interface
interface AnalyzeRequest {
  imageUrl: string;
  userId: string;
  testMode?: boolean;
}

// Response interface
interface AnalyzeResponse {
  success: boolean;
  itemCount: number;
  items: Array<{
    id?: string;
    type: string;
    colors: string[];
    pattern: string | null;
    confidence: number;
    productImageUrl: string;
    productUrl: string;
  }>;
  processingTimeMs: number;
  debug?: {
    visionLabels?: string[];
    visionItems?: DetectedClothingItem[];
    amazonResults?: unknown;
  };
  error?: string;
}

/**
 * Main handler function
 */
async function handleRequest(req: Request): Promise<Response> {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: corsHeaders,
    });
  }

  // Only accept POST requests
  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }

  const startTime = Date.now();
  let logId: string | null = null;

  try {
    // Parse request body
    const body: AnalyzeRequest = await req.json();
    const { imageUrl, userId, testMode = false } = body;

    console.log("[Handler] Received request:", {
      imageUrl: imageUrl?.substring(0, 50) + "...",
      userId,
      testMode,
    });

    // Validate required fields
    if (!imageUrl) {
      return new Response(
        JSON.stringify({ error: "imageUrl is required" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    if (!userId) {
      return new Response(
        JSON.stringify({ error: "userId is required" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Get API key
    const visionApiKey = Deno.env.get("GOOGLE_VISION_API_KEY");
    if (!visionApiKey) {
      console.error("[Handler] Missing GOOGLE_VISION_API_KEY");
      return new Response(
        JSON.stringify({ error: "Vision API key not configured" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Create Supabase client
    const supabase = createSupabaseClient();

    // Create analysis log
    const { data: logData } = await createAnalysisLog(supabase, {
      user_id: userId,
      image_url: imageUrl,
      status: "processing",
    });
    logId = logData?.id || null;

    // Step 1: Analyze image with Vision API
    console.log("[Handler] Step 1: Analyzing image with Vision API...");
    const visionResult = await analyzeImage(imageUrl, visionApiKey);

    if (!visionResult.success) {
      console.error("[Handler] Vision API failed:", visionResult.error);

      if (logId) {
        await updateAnalysisLog(supabase, logId, {
          status: "failed",
          error_message: visionResult.error,
          processing_time_ms: Date.now() - startTime,
        });
      }

      return new Response(
        JSON.stringify({
          success: false,
          error: `Vision API error: ${visionResult.error}`,
          itemCount: 0,
          items: [],
          processingTimeMs: Date.now() - startTime,
        } as AnalyzeResponse),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    console.log(
      `[Handler] Vision API detected ${visionResult.items.length} items`
    );

    // Handle case where no clothing items detected
    if (visionResult.items.length === 0) {
      console.log("[Handler] No clothing items detected in image");

      if (logId) {
        await updateAnalysisLog(supabase, logId, {
          status: "completed",
          items_detected: 0,
          vision_response: visionResult.rawResponse,
          processing_time_ms: Date.now() - startTime,
        });
      }

      const response: AnalyzeResponse = {
        success: true,
        itemCount: 0,
        items: [],
        processingTimeMs: Date.now() - startTime,
        debug: testMode
          ? {
              visionLabels: visionResult.allLabels,
              visionItems: visionResult.items,
            }
          : undefined,
      };

      return new Response(JSON.stringify(response), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Step 2: Search Amazon for each detected item
    console.log("[Handler] Step 2: Searching Amazon for product matches...");

    const userAgent = Deno.env.get("AMAZON_SCRAPER_USER_AGENT");
    const processedItems: Array<{
      type: string;
      colors: string[];
      pattern: string | null;
      confidence: number;
      productImageUrl: string;
      productUrl: string;
      productAsin: string;
    }> = [];

    const amazonResults: unknown[] = [];

    for (const item of visionResult.items) {
      const primaryColor = item.colors[0] || "black";

      console.log(
        `[Handler] Searching Amazon for: ${primaryColor} ${item.type}`
      );

      const amazonResult = await searchAmazonProducts(
        item.type,
        primaryColor,
        userAgent
      );

      amazonResults.push(amazonResult);

      // Get the best product match
      const topProduct = amazonResult.products[0];
      const productImageUrl =
        topProduct?.imageUrl || getPlaceholderImage(item.type);
      const productUrl = topProduct?.productUrl || "";
      const productAsin = topProduct?.asin || "";

      processedItems.push({
        type: item.type,
        colors: item.colors,
        pattern: item.pattern,
        confidence: item.confidence,
        productImageUrl,
        productUrl,
        productAsin,
      });
    }

    // Step 3: Insert items into database
    console.log("[Handler] Step 3: Saving items to database...");

    const itemsToInsert: ClothingItemInsert[] = processedItems.map((item) => ({
      user_id: userId,
      type: item.type,
      color: item.colors,
      pattern: item.pattern,
      product_image_url: item.productImageUrl,
      product_url: item.productUrl,
      product_asin: item.productAsin,
      confidence: item.confidence,
      source_image_url: imageUrl,
      detected_at: new Date().toISOString(),
    }));

    const { data: insertedItems, error: insertError } = await insertClothingItems(
      supabase,
      itemsToInsert
    );

    if (insertError) {
      console.error("[Handler] Database insert error:", insertError);
      // Continue anyway - we still want to return the results
    }

    // Update analysis log
    if (logId) {
      await updateAnalysisLog(supabase, logId, {
        status: "completed",
        items_detected: processedItems.length,
        vision_response: visionResult.rawResponse,
        processing_time_ms: Date.now() - startTime,
      });
    }

    // Build response
    const responseItems = processedItems.map((item, index) => ({
      id: insertedItems?.[index]?.id,
      type: item.type,
      colors: item.colors,
      pattern: item.pattern,
      confidence: item.confidence,
      productImageUrl: item.productImageUrl,
      productUrl: item.productUrl,
    }));

    const response: AnalyzeResponse = {
      success: true,
      itemCount: processedItems.length,
      items: responseItems,
      processingTimeMs: Date.now() - startTime,
      debug: testMode
        ? {
            visionLabels: visionResult.allLabels,
            visionItems: visionResult.items,
            amazonResults,
          }
        : undefined,
    };

    console.log(
      `[Handler] Analysis complete. Processed ${processedItems.length} items in ${
        Date.now() - startTime
      }ms`
    );

    return new Response(JSON.stringify(response), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("[Handler] Unexpected error:", error);

    // Update log if we have one
    if (logId) {
      try {
        const supabase = createSupabaseClient();
        await updateAnalysisLog(supabase, logId, {
          status: "failed",
          error_message: error instanceof Error ? error.message : "Unknown error",
          processing_time_ms: Date.now() - startTime,
        });
      } catch (logError) {
        console.error("[Handler] Failed to update log:", logError);
      }
    }

    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : "Internal server error",
        itemCount: 0,
        items: [],
        processingTimeMs: Date.now() - startTime,
      } as AnalyzeResponse),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
}

// Start the server
serve(handleRequest);
