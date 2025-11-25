import { colors, lightColors, ColorScheme } from './colors';
import { typography, fontFamily, TypographyKey } from './typography';
import { spacing, SpacingKey } from './spacing';
import { effects, animations, ShadowKey, BlurLevel } from './effects';

export interface Theme {
  colors: ColorScheme;
  typography: typeof typography;
  fontFamily: typeof fontFamily;
  spacing: typeof spacing;
  effects: typeof effects;
  animations: typeof animations;
  isDark: boolean;
}

export const darkTheme: Theme = {
  colors,
  typography,
  fontFamily,
  spacing,
  effects,
  animations,
  isDark: true,
};

export const lightTheme: Theme = {
  colors: lightColors,
  typography,
  fontFamily,
  spacing,
  effects,
  animations,
  isDark: false,
};

// Default theme is light (clean, modern iOS style)
export const theme = lightTheme;

// Export all
export { colors, lightColors, typography, fontFamily, spacing, effects, animations };
export type { ColorScheme, TypographyKey, SpacingKey, ShadowKey, BlurLevel };
