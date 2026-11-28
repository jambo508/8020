/**
 * 8020 design tokens — single source of truth for color, type, spacing, and radii.
 *
 * Sync pipeline: this file is written in the same shape as a Tokens Studio
 * (Figma plugin) JSON export. When real Figma tokens are ready, replace the
 * values below with the exported values (or wire up a small script under
 * scripts/sync-tokens.ts that reads the Tokens Studio JSON and regenerates
 * this file) — tailwind.config.js and NativeWind consume this file directly,
 * so nothing downstream needs to change.
 */

export const color = {
  neutral: {
    0: '#FFFFFF',
    50: '#F7F7F8',
    100: '#EEEEF0',
    200: '#DCDCE1',
    300: '#C2C2CA',
    400: '#9D9DA8',
    500: '#78788A',
    600: '#5B5B6B',
    700: '#44444F',
    800: '#2C2C35',
    900: '#1A1A20',
    950: '#0E0E12',
  },
  accent: {
    50: '#F0EEFE',
    100: '#E1DCFD',
    200: '#C4B9FB',
    300: '#A595F8',
    400: '#8972F3',
    500: '#6D4FEE', // primary brand / CTA color
    600: '#5A3BD6',
    700: '#472DAA',
    800: '#352082',
    900: '#241659',
  },
  success: {
    100: '#E3F7EC',
    300: '#8FDFB4',
    500: '#2FB866', // "Yes" / streak-kept
    700: '#1F8449',
  },
  danger: {
    100: '#FDEAEA',
    300: '#F3A3A3',
    500: '#E35252', // "No" / slip day
    700: '#AD3434',
  },
  warning: {
    100: '#FFF3DD',
    500: '#E8A53D',
  },
} as const;

export const typography = {
  fontFamily: {
    sans: 'System',
  },
  size: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 22,
    '2xl': 28,
    '3xl': 36,
  },
  weight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  lineHeight: {
    tight: 1.15,
    normal: 1.4,
    relaxed: 1.6,
  },
} as const;

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
} as const;

export const radius = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const shadow = {
  card: {
    shadowColor: '#000000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
} as const;

export const tokens = { color, typography, spacing, radius, shadow };

export default tokens;
