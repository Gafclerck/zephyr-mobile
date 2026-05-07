import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ZephyrColors } from '@/constants/theme';
import type { StageStatus } from '@/data/mockData';

// ─── Props ────────────────────────────────────────────────────────────────────
interface StatusBadgeProps {
  status: StageStatus;
}

// ─── Config map ───────────────────────────────────────────────────────────────
const STATUS_CONFIG: Record<StageStatus, { label: string; color: string; bg: string }> = {
  completed: {
    label: 'TERMINÉ',
    color: ZephyrColors.success,
    bg: 'rgba(0,196,114,0.15)',
  },
  'in-progress': {
    label: 'EN COURS',
    color: ZephyrColors.accent,
    bg: 'rgba(0,180,255,0.15)',
  },
  pending: {
    label: 'EN ATTENTE',
    color: ZephyrColors.textMuted,
    bg: 'rgba(160,160,160,0.10)',
  },
};

// ─── Component ────────────────────────────────────────────────────────────────
export function StatusBadge({ status }: StatusBadgeProps) {
  const { label, color, bg } = STATUS_CONFIG[status];
  return (
    <View style={[styles.badge, { backgroundColor: bg, borderColor: color }]}>
      <Text style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  badge: {
    borderRadius: 6,
    borderWidth: 1,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  text: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
