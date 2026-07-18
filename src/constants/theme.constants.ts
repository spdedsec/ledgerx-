/**
 * Design tokens for Ledger.
 * MD3-inspired tonal palette, dark-mode-first.
 * Single source of truth for colors, radius, spacing, elevation.
 */

export const RADIUS = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
} as const;

export const SPACING_UNIT = 8;

export const FONT_FAMILY = "'Inter', 'Segoe UI', system-ui, sans-serif";
export const FONT_FAMILY_MONO = "'JetBrains Mono', 'SF Mono', monospace";

export const darkPalette = {
  background: {
    default: '#0B0B0F',
    paper: '#151519',
    elevated: '#1C1C22',
  },
  surface: {
    outline: 'rgba(255,255,255,0.08)',
    hover: 'rgba(255,255,255,0.04)',
  },
  primary: {
    main: '#8B7CFA',
    light: '#ADA1FF',
    dark: '#6C5CE7',
    contrastText: '#0B0B0F',
  },
  secondary: {
    main: '#4ECDC4',
    light: '#7EE8DF',
    dark: '#2FA79C',
    contrastText: '#0B0B0F',
  },
  success: { main: '#4ADE80' },
  error: { main: '#FF6B6B' },
  warning: { main: '#FFB454' },
  income: '#4ADE80',
  expense: '#FF6B6B',
  text: {
    primary: 'rgba(255,255,255,0.94)',
    secondary: 'rgba(255,255,255,0.60)',
    disabled: 'rgba(255,255,255,0.38)',
  },
} as const;

export const lightPalette = {
  background: {
    default: '#F7F7FA',
    paper: '#FFFFFF',
    elevated: '#FFFFFF',
  },
  surface: {
    outline: 'rgba(0,0,0,0.08)',
    hover: 'rgba(0,0,0,0.03)',
  },
  primary: {
    main: '#6C5CE7',
    light: '#8B7CFA',
    dark: '#5443C9',
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: '#2FA79C',
    light: '#4ECDC4',
    dark: '#1F8079',
    contrastText: '#FFFFFF',
  },
  success: { main: '#2FAE6A' },
  error: { main: '#E5484D' },
  warning: { main: '#E8990C' },
  income: '#2FAE6A',
  expense: '#E5484D',
  text: {
    primary: 'rgba(15,15,20,0.92)',
    secondary: 'rgba(15,15,20,0.60)',
    disabled: 'rgba(15,15,20,0.38)',
  },
} as const;

export const SIDEBAR_WIDTH = 264;
export const SIDEBAR_WIDTH_COLLAPSED = 84;
export const TOPBAR_HEIGHT = 64;

export const CATEGORY_COLOR_PRESETS = [
  '#FF6B6B',
  '#FFB454',
  '#4ADE80',
  '#4ECDC4',
  '#5B9CFF',
  '#8B7CFA',
  '#B084F5',
  '#FF8FA3',
  '#E8990C',
  '#2FA79C',
  '#F5A623',
  '#9AA0A6',
] as const;
