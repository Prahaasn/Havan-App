/**
 * Google Vision API Integration
 * Analyzes images to detect clothing items, colors, and patterns
 */

import { processVisionColors } from "./colors.ts";

// Vision API endpoint
const VISION_API_URL =
  "https://vision.googleapis.com/v1/images:annotate";

// Clothing item types we're looking for
export const CLOTHING_TYPES = [
  "shirt",
  "t-shirt",
  "blouse",
  "top",
  "pants",
  "jeans",
  "trousers",
  "shorts",
  "shoes",
  "sneakers",
  "boots",
  "sandals",
  "jacket",
  "coat",
  "blazer",
  "sweater",
  "hoodie",
  "cardigan",
  "hat",
  "cap",
  "beanie",
  "dress",
  "skirt",
  "suit",
  "tie",
  "belt",
  "watch",
  "glasses",
  "sunglasses",
  "bag",
  "backpack",
  "scarf",
];

// Map detected labels to normalized clothing types
export const CLOTHING_TYPE_MAP: Record<string, string> = {
  shirt: "shirt",
  "t-shirt": "shirt",
  "t shirt": "shirt",
  tshirt: "shirt",
  blouse: "shirt",
  top: "shirt",
  polo: "shirt",
  "button-up": "shirt",
  "dress shirt": "shirt",

  pants: "pants",
  jeans: "pants",
  trousers: "pants",
  chinos: "pants",
  slacks: "pants",
  joggers: "pants",

  shorts: "shorts",
  "swim shorts": "shorts",
  "board shorts": "shorts",

  shoes: "shoes",
  sneakers: "shoes",
  boots: "shoes",
  sandals: "shoes",
  loafers: "shoes",
  "running shoes": "shoes",
  "athletic shoes": "shoes",
  footwear: "shoes",

  jacket: "jacket",
  coat: "jacket",
  blazer: "jacket",
  "leather jacket": "jacket",
  "denim jacket": "jacket",
  windbreaker: "jacket",
  parka: "jacket",

  sweater: "sweater",
  hoodie: "sweater",
  sweatshirt: "sweater",
  cardigan: "sweater",
  pullover: "sweater",
  fleece: "sweater",

  hat: "hat",
  cap: "hat",
  beanie: "hat",
  "baseball cap": "hat",
  snapback: "hat",

  dress: "dress",
  gown: "dress",
  sundress: "dress",

  skirt: "skirt",
  "mini skirt": "skirt",

  accessory: "accessory",
  tie: "accessory",
  belt: "accessory",
  watch: "accessory",
  glasses: "accessory",
  sunglasses: "accessory",
  bag: "accessory",
  backpack: "accessory",
  scarf: "accessory",
  jewelry: "accessory",
  necklace: "accessory",
  bracelet: "accessory",
};

// Pattern keywords to detect
const PATTERN_KEYWORDS: Record<string, string[]> = {
  striped: ["stripe", "striped", "stripes", "pinstripe"],
  plaid: ["plaid", "tartan", "checkered", "check", "gingham"],
  solid: ["solid", "plain", "monochrome"],
  floral: ["floral", "flower", "botanical"],
  polka: ["polka", "dot", "dots", "polka dot"],
  camouflage: ["camo", "camouflage", "military"],
  animal: ["leopard", "zebra", "animal print", "snake"],
  geometric: ["geometric", "abstract", "pattern"],
  graphic: ["graphic", "print", "logo"],
};

// Interfaces
export interface VisionColor {
  color: {
    red: number;
    green: number;
    blue: number;
  };
  score: number;
  pixelFraction: number;
}

export interface VisionLabel {
  description: string;
  score: number;
  topicality: number;
}

export interface VisionObject {
  name: string;
  score: number;
  boundingPoly?: {
    normalizedVertices: Array<{ x: number; y: number }>;
  };
}

export interface VisionResponse {
  labelAnnotations?: VisionLabel[];
  localizedObjectAnnotations?: VisionObject[];
  imagePropertiesAnnotation?: {
    dominantColors?: {
      colors: VisionColor[];
    };
  };
  error?: {
    message: string;
    code: number;
  };
}

export interface DetectedClothingItem {
  type: string;
  colors: string[];
  pattern: string | null;
  confidence: number;
  boundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  rawLabels: string[];
}

export interface VisionAnalysisResult {
  success: boolean;
  items: DetectedClothingItem[];
  dominantColors: string[];
  allLabels: string[];
  error?: string;
  rawResponse?: VisionResponse;
}

/**
 * Download image and convert to base64
 */
export async function imageUrlToBase64(imageUrl: string): Promise<string> {
  console.log("[Vision] Downloading image from:", imageUrl);

  const response = await fetch(imageUrl);
  if (!response.ok) {
    throw new Error(`Failed to fetch image: ${response.status} ${response.statusText}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  const uint8Array = new Uint8Array(arrayBuffer);

  // Convert to base64 using Deno's built-in encoder
  let binary = "";
  for (let i = 0; i < uint8Array.length; i++) {
    binary += String.fromCharCode(uint8Array[i]);
  }

  const base64 = btoa(binary);
  console.log("[Vision] Image converted to base64, length:", base64.length);

  return base64;
}

/**
 * Call Google Vision API to analyze an image
 */
export async function analyzeImage(
  imageUrl: string,
  apiKey: string
): Promise<VisionAnalysisResult> {
  console.log("[Vision] Starting image analysis...");

  try {
    // Convert image to base64
    const base64Image = await imageUrlToBase64(imageUrl);

    // Build Vision API request
    const requestBody = {
      requests: [
        {
          image: {
            content: base64Image,
          },
          features: [
            {
              type: "LABEL_DETECTION",
              maxResults: 20,
            },
            {
              type: "OBJECT_LOCALIZATION",
              maxResults: 10,
            },
            {
              type: "IMAGE_PROPERTIES",
            },
          ],
        },
      ],
    };

    console.log("[Vision] Calling Vision API...");

    const response = await fetch(`${VISION_API_URL}?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("[Vision] API error:", errorText);
      throw new Error(`Vision API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    console.log("[Vision] API response received");

    // Extract the first response
    const visionResponse: VisionResponse = data.responses?.[0] || {};

    if (visionResponse.error) {
      throw new Error(visionResponse.error.message);
    }

    // Process the response
    const result = processVisionResponse(visionResponse);
    result.rawResponse = visionResponse;

    console.log(
      "[Vision] Analysis complete. Items detected:",
      result.items.length
    );

    return result;
  } catch (error) {
    console.error("[Vision] Error analyzing image:", error);
    return {
      success: false,
      items: [],
      dominantColors: [],
      allLabels: [],
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Process Vision API response and extract clothing items
 */
function processVisionResponse(response: VisionResponse): VisionAnalysisResult {
  const items: DetectedClothingItem[] = [];
  const allLabels: string[] = [];

  // Extract labels
  const labels = response.labelAnnotations || [];
  for (const label of labels) {
    allLabels.push(label.description.toLowerCase());
  }

  // Extract localized objects
  const objects = response.localizedObjectAnnotations || [];

  // Extract dominant colors
  const dominantColorData =
    response.imagePropertiesAnnotation?.dominantColors?.colors || [];
  const dominantColors = processVisionColors(dominantColorData, 3);

  // Detect pattern from labels
  const detectedPattern = detectPattern(allLabels);

  // Process localized objects for clothing
  for (const obj of objects) {
    const normalizedType = normalizeClothingType(obj.name);
    if (normalizedType) {
      const boundingBox = extractBoundingBox(obj.boundingPoly?.normalizedVertices);

      items.push({
        type: normalizedType,
        colors: dominantColors,
        pattern: detectedPattern,
        confidence: obj.score,
        boundingBox,
        rawLabels: [obj.name],
      });
    }
  }

  // If no objects detected, check labels for clothing
  if (items.length === 0) {
    const clothingFromLabels = extractClothingFromLabels(
      labels,
      dominantColors,
      detectedPattern
    );
    items.push(...clothingFromLabels);
  }

  // Deduplicate items by type
  const uniqueItems = deduplicateItems(items);

  return {
    success: true,
    items: uniqueItems,
    dominantColors,
    allLabels,
  };
}

/**
 * Normalize clothing type to our standard types
 */
function normalizeClothingType(name: string): string | null {
  const lowerName = name.toLowerCase();

  // Check direct mapping first
  if (CLOTHING_TYPE_MAP[lowerName]) {
    return CLOTHING_TYPE_MAP[lowerName];
  }

  // Check partial matches
  for (const [keyword, type] of Object.entries(CLOTHING_TYPE_MAP)) {
    if (lowerName.includes(keyword) || keyword.includes(lowerName)) {
      return type;
    }
  }

  // Check if it's a general clothing term
  const clothingTerms = ["clothing", "apparel", "garment", "outfit", "attire"];
  for (const term of clothingTerms) {
    if (lowerName.includes(term)) {
      return null; // Too generic
    }
  }

  return null;
}

/**
 * Extract clothing items from labels when no objects detected
 */
function extractClothingFromLabels(
  labels: VisionLabel[],
  dominantColors: string[],
  pattern: string | null
): DetectedClothingItem[] {
  const items: DetectedClothingItem[] = [];
  const addedTypes = new Set<string>();

  for (const label of labels) {
    const normalizedType = normalizeClothingType(label.description);

    if (normalizedType && !addedTypes.has(normalizedType)) {
      addedTypes.add(normalizedType);
      items.push({
        type: normalizedType,
        colors: dominantColors,
        pattern,
        confidence: label.score,
        rawLabels: [label.description],
      });
    }
  }

  return items;
}

/**
 * Detect pattern from labels
 */
function detectPattern(labels: string[]): string | null {
  const labelString = labels.join(" ").toLowerCase();

  for (const [pattern, keywords] of Object.entries(PATTERN_KEYWORDS)) {
    for (const keyword of keywords) {
      if (labelString.includes(keyword)) {
        return pattern;
      }
    }
  }

  return "solid"; // Default to solid if no pattern detected
}

/**
 * Extract bounding box from normalized vertices
 */
function extractBoundingBox(
  vertices?: Array<{ x: number; y: number }>
): { x: number; y: number; width: number; height: number } | undefined {
  if (!vertices || vertices.length < 2) return undefined;

  const xCoords = vertices.map((v) => v.x || 0);
  const yCoords = vertices.map((v) => v.y || 0);

  const minX = Math.min(...xCoords);
  const maxX = Math.max(...xCoords);
  const minY = Math.min(...yCoords);
  const maxY = Math.max(...yCoords);

  return {
    x: minX,
    y: minY,
    width: maxX - minX,
    height: maxY - minY,
  };
}

/**
 * Deduplicate items by type, keeping highest confidence
 */
function deduplicateItems(items: DetectedClothingItem[]): DetectedClothingItem[] {
  const typeMap = new Map<string, DetectedClothingItem>();

  for (const item of items) {
    const existing = typeMap.get(item.type);
    if (!existing || item.confidence > existing.confidence) {
      typeMap.set(item.type, item);
    }
  }

  return Array.from(typeMap.values());
}
