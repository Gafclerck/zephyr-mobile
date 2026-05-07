import { ThemeProvider } from '@react-navigation/native';
import { Stack, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet } from 'react-native';
import 'react-native-reanimated';

import { AppProvider } from '@/store/AppContext';
import { ZephyrColors } from '@/constants/theme';
import ChatBot from '@/components/ChatBot';

export const unstable_settings = {
  anchor: '(tabs)',
};

// ─── Zephyr light theme for React Navigation ─────────────────────────────────
// All tokens now sourced from ZephyrColors — no undefined references.
const ZEPHYR_NAV_THEME = {
  dark: false,
  colors: {
    primary:      ZephyrColors.primary,   // '#1A3AFF'
    background:   ZephyrColors.bg,        // '#F7F8FA'
    card:         ZephyrColors.surface,   // '#FFFFFF'  — tab bar & header bg
    text:         ZephyrColors.text,      // '#111111'
    border:       ZephyrColors.border,    // '#E5E7EB'  — tab bar top border
    notification: ZephyrColors.error,     // '#DC2626'  — badge color
  },
  fonts: {
    regular: { fontFamily: 'System', fontWeight: '400' as const },
    medium:  { fontFamily: 'System', fontWeight: '500' as const },
    light:   { fontFamily: 'System', fontWeight: '300' as const },
    thin:    { fontFamily: 'System', fontWeight: '100' as const },
  },
};

// ─── Root layout content ─────────────────────────────────────────────────────
function RootLayoutContent() {
  const segments = useSegments() as string[];
  // Hide the floating ChatBot on the Messages screen — it would overlap the
  // input bar and confuse the human chat vs. assistant distinction.
  const isMessagesTab = segments.includes('messages');

  return (
    <View style={styles.root}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="modal"
          options={{ presentation: 'modal', headerShown: false }}
        />
      </Stack>
      {!isMessagesTab && <ChatBot />}
    </View>
  );
}

// ─── Root layout ─────────────────────────────────────────────────────────────
export default function RootLayout() {
  return (
    <AppProvider>
      <ThemeProvider value={ZEPHYR_NAV_THEME}>
        <RootLayoutContent />
        {/*
          StatusBar style="dark" → dark icons (correct on white/light gray bg)
          style="light" would be for dark-mode apps (white icons on dark bg)
        */}
        <StatusBar style="dark" backgroundColor={ZephyrColors.bg} />
      </ThemeProvider>
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: ZephyrColors.bg,
  },
});
