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

function RootLayoutContent() {
  const segments = useSegments() as string[];
  const isMessagesPage = segments.includes('messages');

  return (
    <View style={styles.root}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="modal"
          options={{ presentation: 'modal', title: 'Info', headerShown: false }}
        />
      </Stack>
      {/* Global floating chatbot — hidden on messages page */}
      {!isMessagesPage && <ChatBot />}
    </View>
  );
}

export default function RootLayout() {
  // ─── Custom light theme matching Zephyr design system ───────────────────
  const customLightTheme = {
    dark: false,
    colors: {
      primary: ZephyrColors.primary,
      background: ZephyrColors.bg,
      card: ZephyrColors.surface,
      text: ZephyrColors.text,
      border: ZephyrColors.border,
      notification: ZephyrColors.error,
    },
    fonts: {
      regular: { fontFamily: 'System', fontWeight: '400' as const },
      medium: { fontFamily: 'System', fontWeight: '500' as const },
      light: { fontFamily: 'System', fontWeight: '300' as const },
      thin: { fontFamily: 'System', fontWeight: '100' as const },
    },
  };

  return (
    <AppProvider>
      <ThemeProvider value={customLightTheme}>
        <RootLayoutContent />
        <StatusBar style="dark" />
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
