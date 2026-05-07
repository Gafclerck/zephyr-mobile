import { Tabs } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ZephyrColors } from '@/constants/theme';
import { useApp } from '@/store/AppContext';

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

// ─── Tab icon ─────────────────────────────────────────────────────────────────
interface TabIconProps {
  name: IoniconsName;
  focusedName: IoniconsName;
  color: string;
  focused: boolean;
}
function TabIcon({ name, focusedName, color, focused }: TabIconProps) {
  return <Ionicons name={focused ? focusedName : name} size={22} color={color} />;
}

// ─── Messages icon with unread badge ─────────────────────────────────────────
// Composant isolé pour éviter de re-rendre toute la tab bar sur chaque message.
interface MessageTabIconProps {
  color: string;
  focused: boolean;
  unreadCount: number;
}
function MessageTabIcon({ color, focused, unreadCount }: MessageTabIconProps) {
  return (
    <View style={tabStyles.wrap}>
      <Ionicons
        name={focused ? 'chatbubble' : 'chatbubble-outline'}
        size={22}
        color={color}
      />
      {unreadCount > 0 && (
        <View style={tabStyles.badge}>
          <Text style={tabStyles.badgeText}>
            {unreadCount > 9 ? '9+' : unreadCount}
          </Text>
        </View>
      )}
    </View>
  );
}

const tabStyles = StyleSheet.create({
  wrap: {
    width: 26,
    height: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute',
    top: -3,
    right: -6,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: ZephyrColors.error,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
    // Liseré blanc pour décoller le badge de l'icône
    borderWidth: 1.5,
    borderColor: ZephyrColors.surface,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
    lineHeight: 12,
  },
});

// ─── Tab layout ───────────────────────────────────────────────────────────────
export default function TabLayout() {
  const { unreadCount } = useApp();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: ZephyrColors.primary,
        tabBarInactiveTintColor: ZephyrColors.textMuted,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: ZephyrColors.surface,
          borderTopColor: ZephyrColors.border,
          borderTopWidth: 1,
          height: 62,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          letterSpacing: 0.3,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name="home-outline" focusedName="home" color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="project"
        options={{
          title: 'Projet',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name="git-branch-outline"
              focusedName="git-branch"
              color={color}
              focused={focused}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          title: 'Messages',
          tabBarIcon: ({ color, focused }) => (
            <MessageTabIcon
              color={color}
              focused={focused}
              unreadCount={unreadCount}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="documents"
        options={{
          title: 'Documents',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name="document-text-outline"
              focusedName="document-text"
              color={color}
              focused={focused}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name="person-outline" focusedName="person" color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen name="explore" options={{ href: null }} />
    </Tabs>
  );
}
