import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { ZephyrColors } from '@/constants/theme';

// ─── Props ────────────────────────────────────────────────────────────────────
interface CardProps {
  children: React.ReactNode;
  /** Override/extend the card container style */
  style?: ViewStyle;
  /** Highlights border with primary color (e.g. current stage) */
  active?: boolean;
}

// ─── Component ────────────────────────────────────────────────────────────────
export function Card({ children, style, active = false }: CardProps) {
  return (
    <View style={[styles.card, active && styles.cardActive, style]}>
      {children}
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  card: {
    backgroundColor: ZephyrColors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
    padding: 18,
    marginBottom: 12,
  },
  cardActive: {
    borderColor: ZephyrColors.primary,
    backgroundColor: 'rgba(26,58,255,0.05)',
  },
});
