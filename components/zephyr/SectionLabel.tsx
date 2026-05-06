import React from 'react';
import { Text, TextStyle, StyleSheet } from 'react-native';
import { ZephyrColors } from '@/constants/theme';

// ─── Props ────────────────────────────────────────────────────────────────────
interface SectionLabelProps {
  children: string;
  /** Override/extend text style */
  style?: TextStyle;
}

// ─── Component ────────────────────────────────────────────────────────────────
export function SectionLabel({ children, style }: SectionLabelProps) {
  return <Text style={[styles.label, style]}>{children}</Text>;
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  label: {
    fontSize: 10,
    fontWeight: '700',
    color: ZephyrColors.textMuted,
    letterSpacing: 1.4,
    marginBottom: 10,
  },
});
