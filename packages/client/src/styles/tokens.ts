/**
 * Design tokens for the Delve client.
 * These mirror the CSS custom properties defined in index.css and the
 * Tailwind config, providing type-safe access in TypeScript.
 */

// ─── Color Tokens ───

export const colors = {
  background: {
    light: '#f7f8fc',
    dark: '#0b1020',
  },
  surface: {
    light: '#ffffff',
    dark: '#141a2e',
  },
  surfaceRaised: {
    light: '#ffffff',
    dark: '#1c2238',
  },
  foreground: {
    light: '#0f172a',
    dark: '#f8fafc',
  },
  foregroundMuted: {
    light: '#64748b',
    dark: '#94a3b8',
  },
  border: {
    light: '#e6e9f2',
    dark: '#2a3350',
  },
  ring: {
    light: '#6366f1',
    dark: '#818cf8',
  },
  primary: {
    50: '#eef2ff',
    100: '#e0e7ff',
    200: '#c7d2fe',
    300: '#a5b4fc',
    400: '#818cf8',
    500: '#6366f1',
    600: '#4f46e5',
    700: '#4338ca',
    800: '#3730a3',
    900: '#312e81',
    950: '#1e1b4b',
  },
  secondary: {
    50: '#faf5ff',
    100: '#f3e8ff',
    200: '#e9d5ff',
    300: '#d8b4fe',
    400: '#c084fc',
    500: '#a855f7',
    600: '#9333ea',
    700: '#7e22ce',
    800: '#6b21a8',
    900: '#581c87',
    950: '#3b0764',
  },
  success: {
    DEFAULT: '#22c55e',
    light: '#dcfce7',
    foreground: '#15803d',
  },
  warning: {
    DEFAULT: '#f59e0b',
    light: '#fef3c7',
    foreground: '#b45309',
  },
  error: {
    DEFAULT: '#ef4444',
    light: '#fee2e2',
    foreground: '#dc2626',
  },
  info: {
    DEFAULT: '#3b82f6',
    light: '#dbeafe',
    foreground: '#2563eb',
  },
} as const;

// ─── Spacing Scale (4px base) ───

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
} as const;

export type SpacingKey = keyof typeof spacing;

// ─── Radius Scale ───

export const radius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  pill: 9999,
} as const;

export type RadiusKey = keyof typeof radius;

// ─── Shadow Tokens ───

export const shadows = {
  sm: '0 2px 8px 0 rgba(0, 0, 0, 0.04), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 16px 0 rgba(0, 0, 0, 0.06), 0 2px 4px 0 rgba(0, 0, 0, 0.04)',
  lg: '0 8px 32px 0 rgba(0, 0, 0, 0.08), 0 4px 8px 0 rgba(0, 0, 0, 0.04)',
  glow: '0 0 16px 2px rgba(99, 102, 241, 0.25)',
  glowLg: '0 0 32px 4px rgba(99, 102, 241, 0.35)',
} as const;

export type ShadowKey = keyof typeof shadows;

// ─── Motion Tokens ───

export const motion = {
  duration: {
    fast: 150,
    normal: 200,
    slow: 300,
  },
  easing: {
    spring: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
} as const;

export type DurationKey = keyof typeof motion.duration;
export type EasingKey = keyof typeof motion.easing;

/** CSS transition shorthand helper */
export const transition = (
  property: string = 'all',
  duration: DurationKey = 'normal',
  easing: EasingKey = 'easeOut'
): string =>
  `${property} ${motion.duration[duration]}ms ${motion.easing[easing]}`;

// ─── Type Scale ───

export const typeScale = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  display: 48,
} as const;

export type TypeScaleKey = keyof typeof typeScale;

// ─── Font Weights ───

export const fontWeight = {
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
} as const;

// ─── Breakpoints (matches Tailwind defaults) ───

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const;

export type BreakpointKey = keyof typeof breakpoints;

// ─── Z-Index Scale ───

export const zIndex = {
  base: 0,
  dropdown: 10,
  sticky: 20,
  overlay: 30,
  modal: 40,
  toast: 50,
  tooltip: 60,
} as const;

export type ZIndexKey = keyof typeof zIndex;
