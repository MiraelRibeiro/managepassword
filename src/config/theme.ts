import { Dimensions, Platform, StatusBar } from 'react-native';

const { width, height } = Dimensions.get('window');

// StatusBar height
const STATUSBAR_HEIGHT = Platform.OS === 'ios' ? 20 : StatusBar.currentHeight || 24;

// Safe area insets (approximate values)
const SAFE_AREA = {
  top: STATUSBAR_HEIGHT,
  bottom: Platform.OS === 'ios' ? 34 : 0,
  left: 0,
  right: 0,
};

// Device type detection
const isSmallDevice = width < 375;
const isMediumDevice = width >= 375 && width < 414;
const isLargeDevice = width >= 414;
const isTablet = width >= 768;
const isLandscape = width > height;

// Spacing scale (based on 8px unit)
const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
  xxxl: 48,
};

// Typography scale
const typography = {
  sizes: {
    xxxs: 10,
    xxs: 12,
    xs: 14,
    sm: 16,
    md: 18,
    lg: 20,
    xl: 24,
    xxl: 28,
    xxxl: 32,
    display: 40,
  },
  weights: {
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    black: '900',
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.8,
  },
};

// Color palette
const colors = {
  // Primary colors
  primary: {
    50: '#E6F2FF',
    100: '#CCE5FF',
    200: '#99CAFF',
    300: '#66B0FF',
    400: '#3395FF',
    500: '#007AFF', // Main primary
    600: '#0062CC',
    700: '#004999',
    800: '#003166',
    900: '#001833',
  },

  // Secondary colors
  secondary: {
    50: '#F8F9FA',
    100: '#E9ECEF',
    200: '#DEE2E6',
    300: '#CED4DA',
    400: '#ADB5BD',
    500: '#6C757D',
    600: '#495057',
    700: '#343A40',
    800: '#212529',
    900: '#121416',
  },

  // Success colors
  success: {
    50: '#E8F5E9',
    100: '#C8E6C9',
    200: '#A5D6A7',
    300: '#81C784',
    400: '#66BB6A',
    500: '#4CAF50',
    600: '#43A047',
    700: '#388E3C',
    800: '#2E7D32',
    900: '#1B5E20',
  },

  // Warning colors
  warning: {
    50: '#FFF8E1',
    100: '#FFECB3',
    200: '#FFE082',
    300: '#FFD54F',
    400: '#FFCA28',
    500: '#FFC107',
    600: '#FFB300',
    700: '#FFA000',
    800: '#FF8F00',
    900: '#FF6F00',
  },

  // Danger/Error colors
  danger: {
    50: '#FFEBEE',
    100: '#FFCDD2',
    200: '#EF9A9A',
    300: '#E57373',
    400: '#EF5350',
    500: '#F44336',
    600: '#E53935',
    700: '#D32F2F',
    800: '#C62828',
    900: '#B71C1C',
  },

  // Info colors
  info: {
    50: '#E3F2FD',
    100: '#BBDEFB',
    200: '#90CAF9',
    300: '#64B5F6',
    400: '#42A5F5',
    500: '#2196F3',
    600: '#1E88E5',
    700: '#1976D2',
    800: '#1565C0',
    900: '#0D47A1',
  },

  // Neutral colors
  neutral: {
    0: '#FFFFFF',
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
    1000: '#000000',
  },

  // Background colors
  background: {
    primary: '#FFFFFF',
    secondary: '#F8F9FA',
    tertiary: '#F0F2F5',
    card: '#FFFFFF',
    overlay: 'rgba(0, 0, 0, 0.5)',
    modal: '#FFFFFF',
  },

  // Text colors
  text: {
    primary: '#212529',
    secondary: '#6C757D',
    tertiary: '#ADB5BD',
    disabled: '#CED4DA',
    inverse: '#FFFFFF',
    link: '#007AFF',
    error: '#F44336',
    success: '#4CAF50',
    warning: '#FFC107',
  },

  // Border colors
  border: {
    light: '#E9ECEF',
    medium: '#DEE2E6',
    dark: '#CED4DA',
    focus: '#007AFF',
    error: '#F44336',
  },

  // Icon colors
  icon: {
    primary: '#212529',
    secondary: '#6C757D',
    tertiary: '#ADB5BD',
    disabled: '#CED4DA',
    inverse: '#FFFFFF',
    active: '#007AFF',
    error: '#F44336',
    success: '#4CAF50',
  },

  // Status colors
  status: {
    active: '#4CAF50',
    inactive: '#FFC107',
    offline: '#F44336',
    pending: '#FF9800',
    completed: '#4CAF50',
    failed: '#F44336',
  },
};

// Password strength colors
const passwordStrength = {
  weak: {
    color: colors.danger[500],
    background: colors.danger[50],
    text: colors.danger[700],
  },
  medium: {
    color: colors.warning[500],
    background: colors.warning[50],
    text: colors.warning[700],
  },
  strong: {
    color: colors.success[500],
    background: colors.success[50],
    text: colors.success[700],
  },
};

// Shadow styles
const shadows = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  xs: {
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  sm: {
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  lg: {
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
  },
  xl: {
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
};

// Border radius scale
const borderRadius = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  round: 9999,
};

// Button styles
const buttons = {
  sizes: {
    xs: {
      height: 32,
      paddingHorizontal: spacing.sm,
      fontSize: typography.sizes.xxs,
      borderRadius: borderRadius.sm,
    },
    sm: {
      height: 40,
      paddingHorizontal: spacing.md,
      fontSize: typography.sizes.xs,
      borderRadius: borderRadius.sm,
    },
    md: {
      height: 48,
      paddingHorizontal: spacing.lg,
      fontSize: typography.sizes.sm,
      borderRadius: borderRadius.md,
    },
    lg: {
      height: 56,
      paddingHorizontal: spacing.xl,
      fontSize: typography.sizes.md,
      borderRadius: borderRadius.lg,
    },
  },
  variants: {
    primary: {
      backgroundColor: colors.primary[500],
      borderColor: colors.primary[500],
      textColor: colors.text.inverse,
      iconColor: colors.text.inverse,
      disabled: {
        backgroundColor: colors.primary[200],
        borderColor: colors.primary[200],
        textColor: colors.text.inverse,
      },
    },
    secondary: {
      backgroundColor: colors.secondary[500],
      borderColor: colors.secondary[500],
      textColor: colors.text.inverse,
      iconColor: colors.text.inverse,
      disabled: {
        backgroundColor: colors.secondary[200],
        borderColor: colors.secondary[200],
        textColor: colors.text.inverse,
      },
    },
    outline: {
      backgroundColor: 'transparent',
      borderColor: colors.primary[500],
      textColor: colors.primary[500],
      iconColor: colors.primary[500],
      disabled: {
        backgroundColor: 'transparent',
        borderColor: colors.primary[200],
        textColor: colors.primary[200],
      },
    },
    ghost: {
      backgroundColor: 'transparent',
      borderColor: 'transparent',
      textColor: colors.text.primary,
      iconColor: colors.text.primary,
      disabled: {
        backgroundColor: 'transparent',
        borderColor: 'transparent',
        textColor: colors.text.disabled,
      },
    },
    danger: {
      backgroundColor: colors.danger[500],
      borderColor: colors.danger[500],
      textColor: colors.text.inverse,
      iconColor: colors.text.inverse,
      disabled: {
        backgroundColor: colors.danger[200],
        borderColor: colors.danger[200],
        textColor: colors.text.inverse,
      },
    },
    success: {
      backgroundColor: colors.success[500],
      borderColor: colors.success[500],
      textColor: colors.text.inverse,
      iconColor: colors.text.inverse,
      disabled: {
        backgroundColor: colors.success[200],
        borderColor: colors.success[200],
        textColor: colors.text.inverse,
      },
    },
  },
};

// Input styles
const inputs = {
  sizes: {
    sm: {
      height: 36,
      paddingHorizontal: spacing.sm,
      fontSize: typography.sizes.xs,
      borderRadius: borderRadius.sm,
    },
    md: {
      height: 48,
      paddingHorizontal: spacing.md,
      fontSize: typography.sizes.sm,
      borderRadius: borderRadius.md,
    },
    lg: {
      height: 56,
      paddingHorizontal: spacing.lg,
      fontSize: typography.sizes.md,
      borderRadius: borderRadius.lg,
    },
  },
  variants: {
    default: {
      backgroundColor: colors.background.primary,
      borderColor: colors.border.medium,
      textColor: colors.text.primary,
      placeholderColor: colors.text.tertiary,
      iconColor: colors.icon.secondary,
      focused: {
        borderColor: colors.border.focus,
        backgroundColor: colors.background.primary,
      },
      error: {
        borderColor: colors.border.error,
        backgroundColor: colors.background.primary,
      },
      disabled: {
        backgroundColor: colors.background.secondary,
        borderColor: colors.border.light,
        textColor: colors.text.disabled,
      },
    },
    filled: {
      backgroundColor: colors.background.secondary,
      borderColor: 'transparent',
      textColor: colors.text.primary,
      placeholderColor: colors.text.tertiary,
      iconColor: colors.icon.secondary,
      focused: {
        borderColor: colors.border.focus,
        backgroundColor: colors.background.primary,
      },
      error: {
        borderColor: colors.border.error,
        backgroundColor: colors.danger[50],
      },
      disabled: {
        backgroundColor: colors.background.secondary,
        borderColor: 'transparent',
        textColor: colors.text.disabled,
      },
    },
    outline: {
      backgroundColor: 'transparent',
      borderColor: colors.border.focus,
      textColor: colors.text.primary,
      placeholderColor: colors.text.tertiary,
      iconColor: colors.icon.secondary,
      focused: {
        borderColor: colors.primary[600],
        backgroundColor: 'transparent',
      },
      error: {
        borderColor: colors.border.error,
        backgroundColor: 'transparent',
      },
      disabled: {
        backgroundColor: 'transparent',
        borderColor: colors.border.light,
        textColor: colors.text.disabled,
      },
    },
  },
};

// Card styles
const cards = {
  variants: {
    elevated: {
      backgroundColor: colors.background.card,
      borderRadius: borderRadius.md,
      ...shadows.sm,
    },
    outlined: {
      backgroundColor: colors.background.card,
      borderRadius: borderRadius.md,
      borderWidth: 1,
      borderColor: colors.border.light,
    },
    filled: {
      backgroundColor: colors.background.secondary,
      borderRadius: borderRadius.md,
    },
  },
};

// Animation constants
const animations = {
  duration: {
    fast: 150,
    normal: 300,
    slow: 500,
  },
  easing: {
    linear: 'linear',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
};

// Z-index scale
const zIndex = {
  hide: -1,
  base: 0,
  docked: 10,
  dropdown: 1000,
  sticky: 1100,
  banner: 1200,
  overlay: 1300,
  modal: 1400,
  popover: 1500,
  skipLink: 1600,
  toast: 1700,
  tooltip: 1800,
};

// Export theme object
export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  buttons,
  inputs,
  cards,
  animations,
  zIndex,
  passwordStrength,
  dimensions: {
    width,
    height,
    isSmallDevice,
    isMediumDevice,
    isLargeDevice,
    isTablet,
    isLandscape,
  },
  safeArea: SAFE_AREA,
  statusBarHeight: STATUSBAR_HEIGHT,
  platform: Platform.OS,
};

// Type definitions
export type Theme = typeof theme;
export type ColorPalette = typeof colors;
export type TypographyScale = typeof typography;
export type SpacingScale = typeof spacing;
export type ButtonVariant = keyof typeof buttons.variants;
export type ButtonSize = keyof typeof buttons.sizes;
export type InputVariant = keyof typeof inputs.variants;
export type InputSize = keyof typeof inputs.sizes;
export type CardVariant = keyof typeof cards.variants;
export type PasswordStrength = keyof typeof passwordStrength;

// Utility functions
export const getColor = (colorPath: string) => {
  const path = colorPath.split('.');
  let current: any = colors;
  
  for (const key of path) {
    if (current[key] === undefined) {
      console.warn(`Color "${colorPath}" not found in theme`);
      return colors.neutral[500];
    }
    current = current[key];
  }
  
  return current;
};

export const getSpacing = (size: keyof typeof spacing | number) => {
  if (typeof size === 'number') return size;
  return spacing[size];
};

export const getTypographySize = (size: keyof typeof typography.sizes) => {
  return typography.sizes[size];
};

export const getFontWeight = (weight: keyof typeof typography.weights) => {
  return typography.weights[weight];
};

// Responsive utility
export const responsive = {
  value: (small: any, medium: any, large: any) => {
    if (isSmallDevice) return small;
    if (isMediumDevice) return medium;
    return large;
  },
  fontSize: (small: number, medium: number, large: number) => {
    if (isSmallDevice) return small;
    if (isMediumDevice) return medium;
    return large;
  },
  padding: (small: number, medium: number, large: number) => {
    if (isSmallDevice) return getSpacing(small);
    if (isMediumDevice) return getSpacing(medium);
    return getSpacing(large);
  },
};