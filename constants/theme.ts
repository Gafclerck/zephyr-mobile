import { Platform } from 'react-native';

// ─── Zephyr Design System — Light Premium Enterprise ─────────────────────────
// Philosophy: Minimal SaaS · Calm · Trustworthy · Structured · Precise
// References: Linear, Notion, Stripe Dashboard, Raycast, Apple system apps
// STRICT: No gradients · No glows · No glassmorphism · No neon · No visual noise
// ─────────────────────────────────────────────────────────────────────────────

export const ZephyrColors = {
  // ─── Primary Accent ─────────────────────────────────────────────────────
  primary: '#1A3AFF',         // Main action color (buttons, active states)
  accent:  '#1A3AFF',         // Alias for primary — same tone per spec

  // ─── Backgrounds ────────────────────────────────────────────────────────
  bg:          '#F7F8FA',     // App background — calm light gray
  bgDark:      '#F1F3F5',     // Slightly deeper (input bars, tab bar)
  bgSecondary: '#F1F3F5',     // Secondary surface / alternating sections

  // ─── Surfaces ───────────────────────────────────────────────────────────
  surface:  '#FFFFFF',        // Cards, modals, sheets
  card:     '#FFFFFF',        // Card alias used throughout screens

  // ─── Text ───────────────────────────────────────────────────────────────
  text:          '#111111',   // Primary text
  textSecondary: '#444444',   // Secondary / subheadings
  textMuted:     '#777777',   // Labels, captions, placeholders

  // ─── Borders & Dividers ─────────────────────────────────────────────────
  border:     '#E5E7EB',      // React Navigation alias
  cardBorder: '#E5E7EB',      // Card & panel borders
  divider:    '#E5E7EB',      // Horizontal rule between sections

  // ─── Semantic States ────────────────────────────────────────────────────
  success: '#16A34A',         // Completed · Online · Positive
  warning: '#F59E0B',         // Caution · Pending attention
  danger:  '#DC2626',         // Error · Destructive
  error:   '#DC2626',         // React Navigation alias for danger

  // ─── Utility ────────────────────────────────────────────────────────────
  overlay:     'rgba(0, 0, 0, 0.40)',
  shadowLight: 'rgba(0, 0, 0, 0.06)',
};

// ─── React Navigation theme ──────────────────────────────────────────────────
export const Colors = {
  light: {
    text:            ZephyrColors.text,
    background:      ZephyrColors.bg,
    tint:            ZephyrColors.primary,
    icon:            ZephyrColors.textMuted,
    tabIconDefault:  ZephyrColors.textMuted,
    tabIconSelected: ZephyrColors.primary,
  },
  dark: {
    text:            ZephyrColors.text,
    background:      ZephyrColors.bg,
    tint:            ZephyrColors.primary,
    icon:            ZephyrColors.textMuted,
    tabIconDefault:  ZephyrColors.textMuted,
    tabIconSelected: ZephyrColors.primary,
  },
};

// ─── Typography ──────────────────────────────────────────────────────────────
// 'System' is the ONLY valid built-in font name in React Native.
// It resolves to SF Pro Text (iOS) or Roboto (Android) automatically.
// 'SF Pro Display', 'Roboto', 'Inter' all require expo-font to load first.
// Until expo-font is configured, always use 'System' as the base value.
export const Fonts = Platform.select({
  ios:     { sans: 'System', body: 'System', mono: 'Courier',   rounded: 'System' },
  default: { sans: 'System', body: 'System', mono: 'monospace', rounded: 'System' },
});

// ─── Spacing tokens ──────────────────────────────────────────────────────────
// Generous spacing keeps the UI calm and readable — do not reduce
export const Spacing = {
  xs:    4,
  sm:    8,
  md:   12,
  lg:   16,
  xl:   24,
  xxl:  32,
  xxxl: 48,
};

// ─── Border radius ───────────────────────────────────────────────────────────
export const BorderRadius = {
  sm:    8,
  md:   12,
  lg:   14,
  xl:   20,
  full: 999,
};

// ─── Shadows — subtle, never dramatic ────────────────────────────────────────
export const Shadows = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
};

// ─── Animation timings — fast & purposeful ───────────────────────────────────
export const AnimationTimings = {
  fast:   150,
  normal: 280,
  slow:   420,
};
