export const colors = {
  // Backgrounds
  background: {
    primary: '#0A0A0F',      // Near black
    secondary: '#12121A',    // Dark gray
    tertiary: '#1A1A24',     // Slightly lighter
    card: '#1E1E2A',         // Card background
  },

  // Text
  text: {
    primary: '#FFFFFF',      // White
    secondary: '#A0A0B0',    // Gray
    tertiary: '#6B6B7B',     // Darker gray
    inverse: '#0A0A0F',      // For light backgrounds
  },

  // Accent colors
  accent: {
    primary: '#00D4FF',      // Cyan/electric blue (main accent)
    secondary: '#7B61FF',    // Purple
    success: '#00FF85',      // Neon green
    warning: '#FFB800',      // Amber
    error: '#FF3B5C',        // Coral red
  },

  // Gradients
  gradient: {
    primary: ['#00D4FF', '#7B61FF'],      // Cyan to purple
    success: ['#00FF85', '#00D4FF'],      // Green to cyan
    card: ['rgba(30,30,42,0.8)', 'rgba(30,30,42,0.4)'], // Glass effect
  },

  // Special
  glass: 'rgba(255,255,255,0.05)',
  border: 'rgba(255,255,255,0.1)',
  overlay: 'rgba(0,0,0,0.7)',
};

// Light mode - clean modern iOS style
export const lightColors = {
  background: {
    primary: '#FFFFFF',
    secondary: '#F5F5F7',
    tertiary: '#E5E5EA',
    card: '#FFFFFF',
  },
  text: {
    primary: '#000000',
    secondary: '#6B6B7B',
    tertiary: '#8E8E93',
    inverse: '#FFFFFF',
  },
  accent: {
    primary: '#007AFF',      // iOS blue
    secondary: '#5856D6',    // Purple
    success: '#34C759',      // Green
    warning: '#FF9500',      // Orange
    error: '#FF3B30',        // Red
  },
  gradient: {
    primary: ['#007AFF', '#5856D6'],
    success: ['#34C759', '#007AFF'],
    card: ['#FFFFFF', '#F5F5F7'],
  },
  glass: 'rgba(0,0,0,0.02)',
  border: '#E5E5EA',
  overlay: 'rgba(0,0,0,0.4)',
};

export type ColorScheme = typeof colors;
