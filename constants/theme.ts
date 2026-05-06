import { Platform } from 'react-native';

// ─── Zephyr Design System ─────────────────────────────────────────────────────
export const ZephyrColors = {
  primary: '#1A3AFF',
  accent: '#00B4FF',
  bg: '#0A1628',
  bgDark: '#060E1F',
  card: '#0F1E38',
  cardBorder: '#1A2B4A',
  text: '#FFFFFF',
  textMuted: '#A0A0A0',
  success: '#00C472',
  warning: '#FFB020',
  danger: '#FF4D4F',
  divider: '#1A2B4A',
  overlay: 'rgba(0, 0, 0, 0.75)',
};

// Kept for compatibility with existing Expo Router / React Navigation wiring
export const Colors = {
  light: {
    text: '#FFFFFF',
    background: '#0A1628',
    tint: '#1A3AFF',
    icon: '#A0A0A0',
    tabIconDefault: '#A0A0A0',
    tabIconSelected: '#00B4FF',
  },
  dark: {
    text: '#FFFFFF',
    background: '#0A1628',
    tint: '#1A3AFF',
    icon: '#A0A0A0',
    tabIconDefault: '#A0A0A0',
    tabIconSelected: '#00B4FF',
  },
};

export const Fonts = Platform.select({
  ios: { sans: 'System', mono: 'Courier', rounded: 'System' },
  default: { sans: 'sans-serif', mono: 'monospace', rounded: 'sans-serif' },
});
