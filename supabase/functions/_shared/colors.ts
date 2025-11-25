/**
 * Color Processing System
 * Maps RGB values from Vision API to human-readable color names
 */

// Color definitions with RGB values
export const COLOR_DEFINITIONS: Record<string, [number, number, number]> = {
  black: [0, 0, 0],
  white: [255, 255, 255],
  gray: [128, 128, 128],
  red: [255, 0, 0],
  maroon: [128, 0, 0],
  orange: [255, 165, 0],
  yellow: [255, 255, 0],
  olive: [128, 128, 0],
  green: [0, 128, 0],
  lime: [0, 255, 0],
  teal: [0, 128, 128],
  cyan: [0, 255, 255],
  blue: [0, 0, 255],
  navy: [0, 0, 128],
  purple: [128, 0, 128],
  magenta: [255, 0, 255],
  pink: [255, 192, 203],
  brown: [139, 69, 19],
  tan: [210, 180, 140],
  beige: [245, 245, 220],
  cream: [255, 253, 208],
  gold: [255, 215, 0],
  silver: [192, 192, 192],
  coral: [255, 127, 80],
  salmon: [250, 128, 114],
  burgundy: [128, 0, 32],
  khaki: [195, 176, 145],
  charcoal: [54, 69, 79],
};

// Simplified color set for clothing detection (most common clothing colors)
export const CLOTHING_COLORS: Record<string, [number, number, number]> = {
  black: [0, 0, 0],
  white: [255, 255, 255],
  gray: [128, 128, 128],
  red: [255, 0, 0],
  blue: [0, 0, 255],
  navy: [0, 0, 128],
  green: [0, 128, 0],
  yellow: [255, 255, 0],
  brown: [139, 69, 19],
  pink: [255, 192, 203],
  purple: [128, 0, 128],
  orange: [255, 165, 0],
  beige: [245, 245, 220],
  khaki: [195, 176, 145],
  burgundy: [128, 0, 32],
};

/**
 * Calculate Euclidean distance between two RGB colors
 */
function colorDistance(
  rgb1: [number, number, number],
  rgb2: [number, number, number]
): number {
  const [r1, g1, b1] = rgb1;
  const [r2, g2, b2] = rgb2;

  // Weighted Euclidean distance (human perception)
  // Red is weighted more because human eye is more sensitive
  const rMean = (r1 + r2) / 2;
  const deltaR = r1 - r2;
  const deltaG = g1 - g2;
  const deltaB = b1 - b2;

  const rWeight = 2 + rMean / 256;
  const gWeight = 4;
  const bWeight = 2 + (255 - rMean) / 256;

  return Math.sqrt(
    rWeight * deltaR * deltaR +
      gWeight * deltaG * deltaG +
      bWeight * deltaB * deltaB
  );
}

/**
 * Map RGB values to the closest human-readable color name
 */
export function rgbToColorName(
  r: number,
  g: number,
  b: number,
  useSimplified = true
): string {
  const colors = useSimplified ? CLOTHING_COLORS : COLOR_DEFINITIONS;
  const inputRgb: [number, number, number] = [
    Math.round(r),
    Math.round(g),
    Math.round(b),
  ];

  let closestColor = "gray";
  let minDistance = Infinity;

  for (const [name, rgb] of Object.entries(colors)) {
    const distance = colorDistance(inputRgb, rgb);
    if (distance < minDistance) {
      minDistance = distance;
      closestColor = name;
    }
  }

  return closestColor;
}

/**
 * Convert hex color to RGB tuple
 */
export function hexToRgb(hex: string): [number, number, number] | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (result) {
    return [
      parseInt(result[1], 16),
      parseInt(result[2], 16),
      parseInt(result[3], 16),
    ];
  }
  return null;
}

/**
 * Convert RGB to hex string
 */
export function rgbToHex(r: number, g: number, b: number): string {
  return (
    "#" +
    [r, g, b]
      .map((x) => {
        const hex = Math.round(x).toString(16);
        return hex.length === 1 ? "0" + hex : hex;
      })
      .join("")
  );
}

/**
 * Process Vision API color data and return top N color names
 */
export function processVisionColors(
  dominantColors: Array<{
    color: { red: number; green: number; blue: number };
    score: number;
    pixelFraction: number;
  }>,
  topN = 3
): string[] {
  if (!dominantColors || dominantColors.length === 0) {
    return ["unknown"];
  }

  // Sort by score and pixelFraction
  const sorted = [...dominantColors].sort((a, b) => {
    const scoreA = (a.score || 0) * (a.pixelFraction || 0);
    const scoreB = (b.score || 0) * (b.pixelFraction || 0);
    return scoreB - scoreA;
  });

  // Get unique color names
  const colorNames = new Set<string>();
  for (const colorData of sorted) {
    if (colorNames.size >= topN) break;

    const { red = 0, green = 0, blue = 0 } = colorData.color || {};
    const colorName = rgbToColorName(red, green, blue);

    // Skip if we already have this color
    if (!colorNames.has(colorName)) {
      colorNames.add(colorName);
    }
  }

  return Array.from(colorNames);
}

/**
 * Check if a color is considered "dark"
 */
export function isDarkColor(r: number, g: number, b: number): boolean {
  // Calculate luminance
  const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
  return luminance < 128;
}

/**
 * Check if a color is considered "neutral"
 */
export function isNeutralColor(colorName: string): boolean {
  const neutralColors = [
    "black",
    "white",
    "gray",
    "beige",
    "cream",
    "tan",
    "khaki",
    "charcoal",
    "silver",
    "navy",
    "brown",
  ];
  return neutralColors.includes(colorName.toLowerCase());
}
