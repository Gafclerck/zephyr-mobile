import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { ZephyrColors } from '@/constants/theme';

// ─── Props ────────────────────────────────────────────────────────────────────
interface ProgressBarProps {
  /** Value from 0 to 100 */
  progress: number;
  /** Track height in px (default: 6) */
  height?: number;
  /** Animation duration in ms (default: 1200) */
  duration?: number;
  /** Fill color (default: ZephyrColors.primary) */
  color?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────
export function ProgressBar({
  progress,
  height = 6,
  duration = 1200,
  color = ZephyrColors.primary,
}: ProgressBarProps) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: progress,
      duration,
      useNativeDriver: false,
    }).start();
  }, [progress, anim, duration]);

  return (
    <View style={[styles.track, { height, borderRadius: height / 2 }]}>
      <Animated.View
        style={[
          styles.fill,
          {
            backgroundColor: color,
            borderRadius: height / 2,
            width: anim.interpolate({
              inputRange: [0, 100],
              outputRange: ['0%', '100%'],
            }),
          },
        ]}
      />
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  track: {
    backgroundColor: ZephyrColors.divider,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
});
