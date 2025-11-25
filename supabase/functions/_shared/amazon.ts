/**
 * Amazon Product Scraper
 * Searches Amazon for matching clothing products and extracts images
 */

// Configuration
const AMAZON_BASE_URL = "https://www.amazon.com/s";
const DEFAULT_USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

// Rate limiting configuration
const RATE_LIMIT_DELAY_MS = 1000; // 1 second between requests
const MAX_RETRIES = 3;
const RETRY_BACKOFF_MS = [2000, 4000, 8000]; // Exponential backoff

// Placeholder images for when scraping fails
const PLACEHOLDER_IMAGES: Record<string, string> = {
  shirt:
    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=400&fit=crop",
  pants:
    "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=400&fit=crop",
  shoes:
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
  jacket:
    "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
  shorts:
    "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=400&fit=crop",
  hat: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=400&fit=crop",
  sweater:
    "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=400&fit=crop",
  dress:
    "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop",
  skirt:
    "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&h=400&fit=crop",
  accessory:
    "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=400&fit=crop",
  default:
    "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400&h=400&fit=crop",
};

// Interfaces
export interface AmazonProduct {
  asin: string;
  imageUrl: string;
  productUrl: string;
  title?: string;
  price?: string;
}

export interface ScraperResult {
  success: boolean;
  products: AmazonProduct[];
  query: string;
  error?: string;
  usedPlaceholder: boolean;
}

// Request queue for rate limiting
let lastRequestTime = 0;
const requestQueue: Array<() => Promise<void>> = [];
let isProcessingQueue = false;

/**
 * Sleep utility
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Wait for rate limit
 */
async function waitForRateLimit(): Promise<void> {
  const now = Date.now();
  const timeSinceLastRequest = now - lastRequestTime;

  if (timeSinceLastRequest < RATE_LIMIT_DELAY_MS) {
    const waitTime = RATE_LIMIT_DELAY_MS - timeSinceLastRequest;
    console.log(`[Amazon] Rate limiting: waiting ${waitTime}ms`);
    await sleep(waitTime);
  }

  lastRequestTime = Date.now();
}

/**
 * Construct Amazon search URL
 */
function buildSearchUrl(clothingType: string, color: string): string {
  const query = `men's ${color} ${clothingType}`;
  const params = new URLSearchParams({
    k: query,
    i: "fashion",
    ref: "nb_sb_noss",
  });

  return `${AMAZON_BASE_URL}?${params.toString()}`;
}

/**
 * Extract Amazon product image URLs from HTML
 * Looking for patterns like: m.media-amazon.com/images/I/XXXXXXXXX.jpg
 */
function extractImageUrls(html: string): string[] {
  const imageUrls: string[] = [];

  // Pattern for Amazon product images
  const imagePattern =
    /https?:\/\/m\.media-amazon\.com\/images\/I\/[A-Za-z0-9_+-]+\._[^"'\s]+\.(jpg|jpeg|png|webp)/gi;

  const matches = html.matchAll(imagePattern);
  for (const match of matches) {
    // Clean up the URL - remove resizing parameters to get larger image
    let imageUrl = match[0];

    // Replace sizing parameters for larger images
    // e.g., ._AC_UL320_.jpg -> ._AC_UL600_.jpg
    imageUrl = imageUrl.replace(/_AC_UL\d+_/g, "_AC_UL600_");
    imageUrl = imageUrl.replace(/_SX\d+_/g, "_SX600_");
    imageUrl = imageUrl.replace(/_SY\d+_/g, "_SY600_");

    // Avoid duplicates
    if (!imageUrls.includes(imageUrl)) {
      imageUrls.push(imageUrl);
    }
  }

  // Also try to find images in data-src attributes
  const dataSrcPattern =
    /data-src="(https?:\/\/m\.media-amazon\.com\/images\/I\/[^"]+)"/gi;
  const dataSrcMatches = html.matchAll(dataSrcPattern);
  for (const match of dataSrcMatches) {
    if (!imageUrls.includes(match[1])) {
      imageUrls.push(match[1]);
    }
  }

  return imageUrls;
}

/**
 * Extract ASINs from HTML
 * ASIN pattern: /dp/XXXXXXXXXX or data-asin="XXXXXXXXXX"
 */
function extractAsins(html: string): string[] {
  const asins: string[] = [];

  // Pattern 1: /dp/ASIN
  const dpPattern = /\/dp\/([A-Z0-9]{10})/gi;
  const dpMatches = html.matchAll(dpPattern);
  for (const match of dpMatches) {
    if (!asins.includes(match[1])) {
      asins.push(match[1]);
    }
  }

  // Pattern 2: data-asin="ASIN"
  const dataAsinPattern = /data-asin="([A-Z0-9]{10})"/gi;
  const dataAsinMatches = html.matchAll(dataAsinPattern);
  for (const match of dataAsinMatches) {
    if (!asins.includes(match[1])) {
      asins.push(match[1]);
    }
  }

  return asins;
}

/**
 * Parse Amazon search results HTML
 */
function parseSearchResults(html: string, maxResults = 5): AmazonProduct[] {
  const products: AmazonProduct[] = [];
  const imageUrls = extractImageUrls(html);
  const asins = extractAsins(html);

  console.log(
    `[Amazon] Found ${imageUrls.length} images and ${asins.length} ASINs`
  );

  // Match images with ASINs
  const usedAsins = new Set<string>();

  for (let i = 0; i < Math.min(maxResults, asins.length); i++) {
    const asin = asins[i];
    if (usedAsins.has(asin)) continue;
    usedAsins.add(asin);

    // Find matching image for this ASIN
    const matchingImage = imageUrls.find((url) => url.includes(asin)) ||
      imageUrls[i] ||
      imageUrls[0];

    if (matchingImage) {
      products.push({
        asin,
        imageUrl: matchingImage,
        productUrl: `https://www.amazon.com/dp/${asin}`,
      });
    }
  }

  // If no ASIN-image matches, just use available images
  if (products.length === 0 && imageUrls.length > 0) {
    for (let i = 0; i < Math.min(maxResults, imageUrls.length); i++) {
      products.push({
        asin: `IMG_${i}`,
        imageUrl: imageUrls[i],
        productUrl: AMAZON_BASE_URL,
      });
    }
  }

  return products;
}

/**
 * Fetch Amazon search page with retry logic
 */
async function fetchWithRetry(
  url: string,
  userAgent: string,
  retryCount = 0
): Promise<string | null> {
  try {
    console.log(
      `[Amazon] Fetching: ${url.substring(0, 100)}... (attempt ${retryCount + 1})`
    );

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "User-Agent": userAgent,
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.5",
        "Accept-Encoding": "gzip, deflate, br",
        Connection: "keep-alive",
        "Upgrade-Insecure-Requests": "1",
        "Cache-Control": "max-age=0",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const html = await response.text();
    console.log(`[Amazon] Received ${html.length} bytes`);

    return html;
  } catch (error) {
    console.error(
      `[Amazon] Fetch error (attempt ${retryCount + 1}):`,
      error instanceof Error ? error.message : error
    );

    if (retryCount < MAX_RETRIES - 1) {
      const backoffTime = RETRY_BACKOFF_MS[retryCount] || 8000;
      console.log(`[Amazon] Retrying in ${backoffTime}ms...`);
      await sleep(backoffTime);
      return fetchWithRetry(url, userAgent, retryCount + 1);
    }

    return null;
  }
}

/**
 * Search Amazon for clothing products
 */
export async function searchAmazonProducts(
  clothingType: string,
  color: string,
  userAgent?: string
): Promise<ScraperResult> {
  const query = `men's ${color} ${clothingType}`;
  console.log(`[Amazon] Searching for: ${query}`);

  try {
    // Wait for rate limit
    await waitForRateLimit();

    // Build search URL
    const searchUrl = buildSearchUrl(clothingType, color);

    // Fetch the page
    const html = await fetchWithRetry(searchUrl, userAgent || DEFAULT_USER_AGENT);

    if (!html) {
      console.log("[Amazon] Failed to fetch, using placeholder");
      return {
        success: false,
        products: [
          {
            asin: "PLACEHOLDER",
            imageUrl:
              PLACEHOLDER_IMAGES[clothingType] || PLACEHOLDER_IMAGES.default,
            productUrl: searchUrl,
          },
        ],
        query,
        error: "Failed to fetch Amazon results",
        usedPlaceholder: true,
      };
    }

    // Parse results
    const products = parseSearchResults(html, 5);

    if (products.length === 0) {
      console.log("[Amazon] No products found, using placeholder");
      return {
        success: false,
        products: [
          {
            asin: "PLACEHOLDER",
            imageUrl:
              PLACEHOLDER_IMAGES[clothingType] || PLACEHOLDER_IMAGES.default,
            productUrl: searchUrl,
          },
        ],
        query,
        error: "No products found in search results",
        usedPlaceholder: true,
      };
    }

    console.log(`[Amazon] Found ${products.length} products`);
    return {
      success: true,
      products,
      query,
      usedPlaceholder: false,
    };
  } catch (error) {
    console.error("[Amazon] Search error:", error);
    return {
      success: false,
      products: [
        {
          asin: "PLACEHOLDER",
          imageUrl:
            PLACEHOLDER_IMAGES[clothingType] || PLACEHOLDER_IMAGES.default,
          productUrl: AMAZON_BASE_URL,
        },
      ],
      query,
      error: error instanceof Error ? error.message : "Unknown error",
      usedPlaceholder: true,
    };
  }
}

/**
 * Get placeholder image for a clothing type
 */
export function getPlaceholderImage(clothingType: string): string {
  return PLACEHOLDER_IMAGES[clothingType] || PLACEHOLDER_IMAGES.default;
}

/**
 * Batch search for multiple clothing items with rate limiting
 */
export async function batchSearchProducts(
  items: Array<{ type: string; color: string }>,
  userAgent?: string
): Promise<Map<string, ScraperResult>> {
  const results = new Map<string, ScraperResult>();

  console.log(`[Amazon] Batch searching ${items.length} items`);

  // Process sequentially to respect rate limits
  for (const item of items) {
    const key = `${item.type}_${item.color}`;
    const result = await searchAmazonProducts(
      item.type,
      item.color,
      userAgent
    );
    results.set(key, result);

    // Additional delay between batch items
    await sleep(500);
  }

  return results;
}
