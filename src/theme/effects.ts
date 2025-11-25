import { ViewStyle } from 'react-native';

export const effects = {
  shadow: {
    small: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      elevation: 2,
    } as ViewStyle,
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 4,
    } as ViewStyle,
    large: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.25,
      shadowRadius: 16,
      elevation: 8,
    } as ViewStyle,
    glow: {
      shadowColor: '#00D4FF',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.4,
      shadowRadius: 12,
      elevation: 6,
    } as ViewStyle,
  },

  blur: {
    light: 10,
    medium: 20,
    heavy: 40,
  },
};

// Animation configurations
export const animations = {
  spring: {
    damping: 15,
    stiffness: 150,
  },
  timing: {
    fast: 150,
    normal: 300,
    slow: 500,
  },
};

export type ShadowKey = keyof typeof effects.shadow;
export type BlurLevel = keyof typeof effects.blur;
