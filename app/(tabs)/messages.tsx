import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ListRenderItemInfo,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ZephyrColors } from '@/constants/theme';
import { useApp } from '@/store/AppContext';
import { Message } from '@/data/mockData';

// ─── Format timestamp ─────────────────────────────────────────────────────────
function fmtTime(ts: string): string {
  return new Date(ts).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
}

// ─── Message Bubble ───────────────────────────────────────────────────────────
function MessageBubble({ item }: { item: Message }) {
  const isClient = item.sender === 'client';
  return (
    <View style={[styles.bubbleWrapper, isClient && styles.bubbleWrapperClient]}>
      {!isClient && (
        <View style={styles.teamAvatar}>
          <Text style={styles.teamAvatarText}>{item.senderName.charAt(0).toUpperCase()}</Text>
        </View>
      )}
      <View style={[styles.bubble, isClient ? styles.bubbleClient : styles.bubbleTeam]}>
        {!isClient && <Text style={styles.senderName}>{item.senderName}</Text>}
        <Text style={[styles.bubbleText, isClient && styles.bubbleTextClient]}>
          {item.content}
        </Text>
        <Text style={[styles.bubbleTime, isClient && styles.bubbleTimeClient]}>
          {fmtTime(item.timestamp)}
        </Text>
      </View>
    </View>
  );
}

// ─── Messages Screen ──────────────────────────────────────────────────────────
export default function MessagesScreen() {
  const insets = useSafeAreaInsets();
  const { messages, sendMessage } = useApp();
  const [text, setText] = useState('');
  const listRef = useRef<FlatList<Message>>(null);

  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
    }
  }, [messages]);

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    sendMessage(trimmed);
    setText('');
  };

  const handleQuickAction = (msg: string) => {
    sendMessage(msg);
  };

  const renderItem = ({ item }: ListRenderItemInfo<Message>) => (
    <MessageBubble item={item} />
  );

  return (
    <View style={[styles.safe, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <KeyboardAvoidingView
        style={styles.kav}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.teamInfo}>
            <View style={styles.headerAvatar}>
              <Ionicons name="people" size={18} color={ZephyrColors.accent} />
            </View>
            <View>
              <Text style={styles.headerTitle}>Équipe Zephyr</Text>
              <View style={styles.onlineRow}>
                <View style={styles.onlineDot} />
                <Text style={styles.onlineText}>En ligne</Text>
              </View>
            </View>
          </View>
          <View style={styles.headerRight}>
            <Ionicons name="call-outline" size={22} color={ZephyrColors.textMuted} />
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.quickChip}
            onPress={() => handleQuickAction("J'aimerais demander une modification sur le livrable actuel.")}
            activeOpacity={0.75}
          >
            <Ionicons name="pencil-outline" size={13} color={ZephyrColors.accent} />
            <Text style={styles.quickChipText}>Modifier</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickChip}
            onPress={() => handleQuickAction("J'ai une question sur le calendrier du projet. Pouvons-nous en parler ?")}
            activeOpacity={0.75}
          >
            <Ionicons name="help-circle-outline" size={13} color={ZephyrColors.accent} />
            <Text style={styles.quickChipText}>Question</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickChip}
            onPress={() => handleQuickAction("Puis-je avoir une mise à jour sur l'étape actuelle ?")}
            activeOpacity={0.75}
          >
            <Ionicons name="stats-chart-outline" size={13} color={ZephyrColors.accent} />
            <Text style={styles.quickChipText}>État d'avancement</Text>
          </TouchableOpacity>
        </View>

        {/* Message List */}
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />

        {/* Input */}
        <View style={styles.inputBar}>
          <TextInput
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder="Écrire un message..."
            placeholderTextColor={ZephyrColors.textMuted}
            multiline
            maxLength={500}
            returnKeyType="send"
            onSubmitEditing={handleSend}
          />
          <TouchableOpacity
            style={[styles.sendBtn, !text.trim() && styles.sendBtnDisabled]}
            onPress={handleSend}
            disabled={!text.trim()}
            activeOpacity={0.75}
          >
            <Ionicons name="send" size={18} color={ZephyrColors.surface} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: ZephyrColors.bg },
  kav: { flex: 1 },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: ZephyrColors.divider,
  },
  teamInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(26,58,255,0.12)',
    borderWidth: 1,
    borderColor: ZephyrColors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: ZephyrColors.text,
  },
  onlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 2,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: ZephyrColors.success,
  },
  onlineText: {
    fontSize: 11,
    color: ZephyrColors.success,
    fontWeight: '600',
  },
  headerRight: { paddingRight: 4 },

  // Quick actions
  quickActions: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: ZephyrColors.divider,
  },
  quickChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(26,58,255,0.08)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(26,58,255,0.25)',
  },
  quickChipText: {
    fontSize: 11,
    color: ZephyrColors.accent,
    fontWeight: '600',
  },

  // List
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },

  // Bubble
  bubbleWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    maxWidth: '85%',
    alignSelf: 'flex-start',
  },
  bubbleWrapperClient: {
    alignSelf: 'flex-end',
    flexDirection: 'row-reverse',
  },
  teamAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: ZephyrColors.cardBorder,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
  },
  teamAvatarText: {
    color: ZephyrColors.text,
    fontSize: 13,
    fontWeight: '700',
  },
  bubble: {
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    maxWidth: '100%',
  },
  bubbleTeam: {
    backgroundColor: ZephyrColors.card,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
    borderBottomLeftRadius: 4,
  },
  bubbleClient: {
    backgroundColor: ZephyrColors.primary,
    borderBottomRightRadius: 4,
  },
  senderName: {
    fontSize: 11,
    fontWeight: '700',
    color: ZephyrColors.accent,
    marginBottom: 4,
  },
  bubbleText: {
    fontSize: 14,
    color: ZephyrColors.textMuted,
    lineHeight: 21,
  },
  bubbleTextClient: {
    color: '#FFF',
  },
  bubbleTime: {
    fontSize: 10,
    color: ZephyrColors.textMuted,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  bubbleTimeClient: {
    color: 'rgba(255,255,255,0.6)',
  },

  // Input bar
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: ZephyrColors.divider,
    backgroundColor: ZephyrColors.bgDark,
  },
  input: {
    flex: 1,
    backgroundColor: ZephyrColors.card,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: ZephyrColors.text,
    fontSize: 14,
    maxHeight: 100,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: ZephyrColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendBtnDisabled: {
    opacity: 0.4,
  },
});
