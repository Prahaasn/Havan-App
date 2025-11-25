/**
 * Icon name mappings for react-native-vector-icons/Ionicons
 * Centralized icon definitions for the Haven app
 */

export const ICON_NAMES = {
  // Navigation
  NAV_HOME: 'home',
  NAV_WARDROBE: 'shirt-outline',
  NAV_STYLES: 'sparkles',
  NAV_OUTFITS: 'layers-outline',
  NAV_CALENDAR: 'calendar-outline',
  NAV_PROFILE: 'person-circle-outline',

  // Actions
  CAMERA: 'camera',
  CAMERA_OUTLINE: 'camera-outline',
  ADD: 'add',
  ADD_CIRCLE: 'add-circle',
  CLOSE: 'close',
  CLOSE_CIRCLE: 'close-circle',
  CHECKMARK: 'checkmark',
  CHECKMARK_CIRCLE: 'checkmark-circle',
  CHEVRON_BACK: 'chevron-back',
  CHEVRON_FORWARD: 'chevron-forward',
  CHEVRON_DOWN: 'chevron-down',
  CHEVRON_UP: 'chevron-up',
  ARROW_BACK: 'arrow-back',
  ARROW_FORWARD: 'arrow-forward',
  REFRESH: 'refresh',
  SHARE: 'share-outline',
  TRASH: 'trash-outline',
  PENCIL: 'pencil',
  SEARCH: 'search',

  // Favorites & Ratings
  HEART: 'heart',
  HEART_OUTLINE: 'heart-outline',
  STAR: 'star',
  STAR_OUTLINE: 'star-outline',
  STAR_HALF: 'star-half',

  // Clothing Categories
  SHIRT: 'shirt-outline',
  PANTS: 'pants',
  SHOES: 'footsteps',
  JACKET: 'jacket',
  HAT: 'hat',
  GLASSES: 'glasses-outline',

  // Styles
  STYLE_CASUAL: 'shirt-outline',
  STYLE_STREETWEAR: 'flame',
  STYLE_ATHLEISURE: 'flash',
  STYLE_SMART_CASUAL: 'briefcase',
  STYLE_SKATE: 'bicycle',
  STYLE_MINIMAL: 'square-outline',
  STYLE_FORMAL: 'tie',
  STYLE_TECHWEAR: 'game-controller-outline',

  // Body Types
  BODY_SLIM: 'walk',
  BODY_REGULAR: 'person',
  BODY_ATHLETIC: 'barbell',
  BODY_PLUS: 'people',

  // Goals
  GOAL_TIME: 'timer-outline',
  GOAL_DISCOVER: 'sparkles',
  GOAL_USE: 'shirt-outline',
  GOAL_PLAN: 'calendar-outline',

  // Occasions
  OCCASION_EVERYDAY: 'calendar-outline',
  OCCASION_WORK: 'briefcase-outline',
  OCCASION_PARTY: 'balloon-outline',
  OCCASION_DATE: 'heart',
  OCCASION_SPORTS: 'football-outline',
  OCCASION_FORMAL: 'tie',

  // Weather
  WEATHER_HOT: 'sunny',
  WEATHER_WARM: 'partly-sunny',
  WEATHER_COOL: 'cloudy',
  WEATHER_COLD: 'snow',
  WEATHER_RAIN: 'rainy',

  // Features
  AI_MAGIC: 'sparkles',
  LIGHTNING: 'flash',
  FLASH: 'flash',
  FLASH_OFF: 'flash-off',
  BULB: 'bulb-outline',
  TIME: 'time-outline',
  CALENDAR: 'calendar',
  CALENDAR_OUTLINE: 'calendar-outline',
  IMAGE: 'image-outline',
  IMAGES: 'images-outline',
  FILTER: 'filter',
  SETTINGS: 'settings-outline',
  INFO: 'information-circle-outline',
  HELP: 'help-circle-outline',
  WARNING: 'warning',
  ALERT: 'alert-circle',

  // Social & More
  SEND: 'send',
  DOWNLOAD: 'download-outline',
  UPLOAD: 'cloud-upload-outline',
  LOCK: 'lock-closed',
  UNLOCK: 'lock-open',
  EYE: 'eye',
  EYE_OFF: 'eye-off',
  NOTIFICATIONS: 'notifications-outline',
  MENU: 'menu',
  ELLIPSIS: 'ellipsis-horizontal',
  MORE: 'ellipsis-vertical',

  // Empty States
  EMPTY_WARDROBE: 'shirt-outline',
  EMPTY_OUTFITS: 'layers-outline',
  EMPTY_CALENDAR: 'calendar-outline',
  EMPTY_SEARCH: 'search',
} as const;

export const ICON_SIZES = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 32,
  xl: 48,
  xxl: 64,
} as const;

export type IconName = typeof ICON_NAMES[keyof typeof ICON_NAMES];
export type IconSize = keyof typeof ICON_SIZES | number;
