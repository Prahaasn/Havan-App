import { ClothingItem, Outfit, OutfitStyle, OutfitOccasion } from '../types';

export interface GeneratorFilters {
  style?: OutfitStyle;
  occasion?: OutfitOccasion;
  weather?: 'hot' | 'warm' | 'cool' | 'cold';
  includeColors?: string[];
  excludeItems?: string[];
}

interface CategoryItems {
  tops: ClothingItem[];
  bottoms: ClothingItem[];
  shoes: ClothingItem[];
  outerwear: ClothingItem[];
  accessories: ClothingItem[];
}

/**
 * Main outfit generation function
 * Generates a complete outfit based on available items and optional filters
 */
export const generateOutfit = (
  allItems: ClothingItem[],
  filters: GeneratorFilters = {}
): Outfit | null => {
  // Categorize items
  const categorizedItems = categorizeItems(allItems, filters);

  // Check if we have minimum required items
  if (
    categorizedItems.tops.length === 0 ||
    categorizedItems.bottoms.length === 0 ||
    categorizedItems.shoes.length === 0
  ) {
    return null; // Not enough items to create an outfit
  }

  // Select items for the outfit
  const selectedTop = selectRandomItem(categorizedItems.tops);
  const selectedBottom = selectRandomItem(categorizedItems.bottoms);
  const selectedShoes = selectRandomItem(categorizedItems.shoes);

  const itemIds = [selectedTop.id, selectedBottom.id, selectedShoes.id];

  // Optionally add outerwear based on weather
  if (shouldIncludeOuterwear(filters.weather) && categorizedItems.outerwear.length > 0) {
    const selectedOuterwear = selectRandomItem(categorizedItems.outerwear);
    itemIds.push(selectedOuterwear.id);
  }

  // Optionally add accessories (25% chance)
  if (Math.random() < 0.25 && categorizedItems.accessories.length > 0) {
    const selectedAccessory = selectRandomItem(categorizedItems.accessories);
    itemIds.push(selectedAccessory.id);
  }

  // Determine outfit style and occasion
  const outfitStyle = filters.style || determineOutfitStyle([selectedTop, selectedBottom]);
  const outfitOccasion = filters.occasion || 'everyday';

  // Create the outfit object
  const outfit: Outfit = {
    id: generateId(),
    userId: 'temp-user-id', // TODO: Replace with actual user ID
    name: generateOutfitName(outfitStyle, outfitOccasion),
    itemIds,
    style: outfitStyle,
    occasion: outfitOccasion,
    tags: generateTags(filters, outfitStyle),
    isFavorite: false,
    timesWorn: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  return outfit;
};

/**
 * Categorize items by type and filter based on criteria
 */
const categorizeItems = (
  items: ClothingItem[],
  filters: GeneratorFilters
): CategoryItems => {
  const categorized: CategoryItems = {
    tops: [],
    bottoms: [],
    shoes: [],
    outerwear: [],
    accessories: [],
  };

  items.forEach((item) => {
    // Skip excluded items
    if (filters.excludeItems?.includes(item.id)) {
      return;
    }

    // Filter by weather
    if (filters.weather && !isItemSuitableForWeather(item, filters.weather)) {
      return;
    }

    // Filter by colors if specified
    if (
      filters.includeColors &&
      filters.includeColors.length > 0 &&
      !hasMatchingColor(item, filters.includeColors)
    ) {
      return;
    }

    // Categorize
    switch (item.category) {
      case 'top':
        categorized.tops.push(item);
        break;
      case 'bottom':
        categorized.bottoms.push(item);
        break;
      case 'shoes':
        categorized.shoes.push(item);
        break;
      case 'outerwear':
        categorized.outerwear.push(item);
        break;
      case 'accessory':
        categorized.accessories.push(item);
        break;
    }
  });

  return categorized;
};

/**
 * Select a random item from an array, with preference for less-worn items
 */
const selectRandomItem = (items: ClothingItem[]): ClothingItem => {
  // Sort by times worn (ascending) to prefer less-worn items
  const sorted = [...items].sort((a, b) => a.timesWorn - b.timesWorn);

  // Take the least-worn 50% of items
  const leastWorn = sorted.slice(0, Math.ceil(sorted.length / 2));

  // Select randomly from this subset
  const randomIndex = Math.floor(Math.random() * leastWorn.length);
  return leastWorn[randomIndex];
};

/**
 * Determine if outerwear should be included based on weather
 */
const shouldIncludeOuterwear = (weather?: 'hot' | 'warm' | 'cool' | 'cold'): boolean => {
  if (!weather) return Math.random() < 0.3; // 30% chance if no weather specified

  switch (weather) {
    case 'hot':
      return false;
    case 'warm':
      return Math.random() < 0.2; // 20% chance
    case 'cool':
      return Math.random() < 0.7; // 70% chance
    case 'cold':
      return true;
    default:
      return false;
  }
};

/**
 * Check if an item is suitable for the given weather
 */
const isItemSuitableForWeather = (
  item: ClothingItem,
  weather: 'hot' | 'warm' | 'cool' | 'cold'
): boolean => {
  // This is a simplified check based on category and tags
  // In a real app, you might have explicit weather metadata on items

  const weatherTags = item.tags.map((t) => t.toLowerCase());

  switch (weather) {
    case 'hot':
      // Avoid heavy items
      if (item.category === 'outerwear') return false;
      if (weatherTags.includes('heavy') || weatherTags.includes('winter')) return false;
      return true;

    case 'warm':
      // Most items work for warm weather
      if (weatherTags.includes('winter') || weatherTags.includes('heavy')) return false;
      return true;

    case 'cool':
      // Most items work for cool weather
      if (weatherTags.includes('summer-only')) return false;
      return true;

    case 'cold':
      // Prefer warmer items
      if (weatherTags.includes('summer-only') || weatherTags.includes('light')) return false;
      return true;

    default:
      return true;
  }
};

/**
 * Check if item has any of the specified colors
 */
const hasMatchingColor = (item: ClothingItem, colors: string[]): boolean => {
  if (!item.colors || item.colors.length === 0) return false;

  return item.colors.some((itemColor) =>
    colors.some((filterColor) => itemColor.toLowerCase() === filterColor.toLowerCase())
  );
};

/**
 * Determine outfit style based on selected items
 */
const determineOutfitStyle = (items: ClothingItem[]): OutfitStyle => {
  // Check tags to infer style
  const allTags = items.flatMap((item) => item.tags.map((t) => t.toLowerCase()));

  if (allTags.includes('formal') || allTags.includes('dress')) return 'formal';
  if (allTags.includes('athletic') || allTags.includes('sport')) return 'athletic';
  if (allTags.includes('streetwear') || allTags.includes('urban')) return 'streetwear';
  if (allTags.includes('tech') || allTags.includes('techwear')) return 'techwear';
  if (allTags.includes('smart')) return 'smart-casual';

  return 'casual'; // Default
};

/**
 * Generate a descriptive name for the outfit
 */
const generateOutfitName = (style: OutfitStyle, occasion: OutfitOccasion): string => {
  const styleNames: Record<OutfitStyle, string> = {
    casual: 'Casual',
    'smart-casual': 'Smart Casual',
    formal: 'Formal',
    streetwear: 'Street',
    athletic: 'Athletic',
    techwear: 'Tech',
  };

  const occasionNames: Record<OutfitOccasion, string> = {
    everyday: 'Daily',
    work: 'Work',
    party: 'Party',
    date: 'Date Night',
    sports: 'Sports',
    'formal-event': 'Formal Event',
  };

  const adjectives = [
    'Fresh',
    'Clean',
    'Sharp',
    'Chill',
    'Fire',
    'Dope',
    'Smooth',
    'Slick',
  ];

  const randomAdjective = adjectives[Math.floor(Math.random() * adjectives.length)];

  return `${randomAdjective} ${styleNames[style]} ${occasionNames[occasion]}`;
};

/**
 * Generate tags for the outfit
 */
const generateTags = (filters: GeneratorFilters, style: OutfitStyle): string[] => {
  const tags: string[] = [style];

  if (filters.weather) {
    tags.push(filters.weather);
  }

  if (filters.occasion) {
    tags.push(filters.occasion);
  }

  tags.push('ai-generated');

  return tags;
};

/**
 * Generate a unique ID
 */
const generateId = (): string => {
  return `outfit-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
};
