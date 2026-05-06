import { Platform } from 'react-native';

// ─── ZEPHYR DESIGN SYSTEM: PROFESSIONAL LIGHT SaaS ────────────────────────────
// Inspired by: Linear, Notion, Stripe Dashboard, Raycast, Apple system apps
// Philosophy: Minimal, enterprise, calm, highly readable, professional
// 
// STRICT RULES:
// - NO gradients, glows, glassmorphism, or neon effects
// - NO excessive animations or visual overload
// - Emphasis: Clarity, Trust, Structure, Precision
// ──────────────────────────────────────────────────────────────────────────────

export const ZephyrColors = {
  // ─── PRIMARY ACCENT ────────────────────────────────────────────────────────
  primary: '#1A3AFF',       // Main action color
  accent: '#1A3AFF',        // Alias for primary (backwards compatibility)
  
  // ─── BACKGROUNDS ───────────────────────────────────────────────────────────
  bg: '#F7F8FA',            // Main background (light gray)
  bgSecondary: '#F1F3F5',   // Secondary surface
  bgDark: '#F1F3F5',        // Alias for bgSecondary (backwards compatibility)
  surface: '#FFFFFF',       // Cards and surfaces
  card: '#FFFFFF',          // Card background (same as surface)
  
  // ─── TEXT ──────────────────────────────────────────────────────────────────
  text: '#111111',          // Primary text (dark)
  textSecondary: '#444444', // Secondary text
  textMuted: '#777777',     // Muted/disabled text
  
  // ─── BORDERS & DIVIDERS ────────────────────────────────────────────────────
  border: '#E5E7EB',        // Subtle borders
  cardBorder: '#E5E7EB',    // Card border (alias for border)
  divider: '#E5E7EB',       // Divider lines
  
  // ─── SEMANTIC COLORS ───────────────────────────────────────────────────────
  success: '#16A34A',       // Success states
  warning: '#F59E0B',       // Warning states
  error: '#DC2626',         // Error states
  
  // ─── UTILITY ───────────────────────────────────────────────────────────────
  overlay: 'rgba(0, 0, 0, 0.5)',      // Modal overlay
  shadowLight: 'rgba(0, 0, 0, 0.08)', // Subtle shadow
};

// ─── REACT NAVIGATION COMPATIBILITY ────────────────────────────────────────
export const Colors = {
  light: {
    text: ZephyrColors.text,
    background: ZephyrColors.bg,
    tint: ZephyrColors.primary,
    icon: ZephyrColors.textMuted,
    tabIconDefault: ZephyrColors.textMuted,
    tabIconSelected: ZephyrColors.primary,
  },
  dark: {
    text: ZephyrColors.text,
    background: ZephyrColors.bg,
    tint: ZephyrColors.primary,
    icon: ZephyrColors.textMuted,
    tabIconDefault: ZephyrColors.textMuted,
    tabIconSelected: ZephyrColors.primary,
  },
};

// ─── TYPOGRAPHY SYSTEM ────────────────────────────────────────────────────
// Professional mobile-first typography
export const Fonts = Platform.select({
  ios: {
    sans: 'SF Pro Display',  // Apple's professional font
    body: 'SF Pro Text',
    mono: 'Courier',
  },
  default: {
    sans: 'Roboto',         // Android's professional font
    body: 'Roboto',
    mono: 'monospace',
  },
});

// ─── SPACING TOKENS ───────────────────────────────────────────────────────
// Generous spacing for calm, breathable interface
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

// ─── BORDER RADIUS ────────────────────────────────────────────────────────
// Clean, modern rounded corners (12-18px preferred)
export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 999,
};

// ─── SHADOWS (MINIMAL) ────────────────────────────────────────────────────
// Subtle elevation, not heavy or dramatic
export const Shadows = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
};

// ─── ANIMATION TIMINGS (FAST & SUBTLE) ────────────────────────────────
// No dramatic motion or long transitions
export const AnimationTimings = {
  fast: 150,      // Quick interactions
  normal: 300,    // Standard transitions
  slow: 500,      // Subtle reveals
};
