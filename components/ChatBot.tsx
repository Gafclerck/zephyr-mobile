import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Animated,
  ScrollView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, type Href } from 'expo-router';
import { ZephyrColors } from '@/constants/theme';

// ─── FAQ Data ─────────────────────────────────────────────────────────────────
interface FAQItem {
  id: string;
  question: string;
  answer: string;
  action?: { label: string; route: '/(tabs)/project' | '/(tabs)/messages' | '/(tabs)/documents' | '/(tabs)/profile' };
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: '1',
    question: 'Où en est mon projet ?',
    answer:
      "Vous pouvez suivre chaque étape de votre projet sur l'écran Projet — de l'Analyse à la Livraison. Vous pouvez également approuver l'étape actuelle ou demander des modifications directement.",
    action: { label: 'Voir le Projet', route: '/(tabs)/project' },
  },
  {
    id: '2',
    question: "Comment contacter l'équipe ?",
    answer:
      "Rendez-vous dans l'onglet Messages pour discuter directement avec l'équipe Zephyr. Vous y trouverez des actions rapides comme \"Modifier\" et \"Question\" pour commencer rapidement.",
    action: { label: 'Ouvrir les Messages', route: '/(tabs)/messages' },
  },
  {
    id: '3',
    question: 'Où sont mes fichiers ?',
    answer:
      "Tous les fichiers livrés — maquettes, PDFs, ressources et fichiers Figma — sont disponibles dans l'onglet Documents. Vous pouvez les consulter ou les télécharger à tout moment.",
    action: { label: 'Ouvrir les Documents', route: '/(tabs)/documents' },
  },
  {
    id: '4',
    question: "Quelle est l'étape actuelle ?",
    answer:
      "Votre projet est actuellement en phase de Design. L'équipe crée des maquettes haute fidélité et un prototype sous Figma. Vous serez averti dès qu'ils seront prêts pour votre révision.",
  },
  {
    id: '5',
    question: 'Que fait Zephyr ?',
    answer:
      "Zephyr est une agence digitale premium proposant le Développement de Sites Web, d'Applications Mobiles, le Branding & Design, et le Marketing Digital — axée sur la qualité, la clarté et les résultats.",
  },
];

// ─── Types ────────────────────────────────────────────────────────────────────
interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  text: string;
  action?: { label: string; route: string };
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  type: 'bot',
  text: "Bonjour ! Je suis l'assistant Zephyr. Je peux vous aider à naviguer dans l'application et répondre à vos questions courantes. Appuyez sur une question ci-dessous pour commencer.",
};

// ─── ChatBot Component ────────────────────────────────────────────────────────
export default function ChatBot() {
  const [visible, setVisible] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);

  const slideAnim = useRef(new Animated.Value(500)).current;
  const backdropAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const router = useRouter();
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollView>(null);

  // Pulse animation on FAB
  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.35, duration: 1200, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1200, useNativeDriver: true }),
      ]),
    );
    pulse.start();
    return () => pulse.stop();
  }, [pulseAnim]);

  const openBot = () => {
    setVisible(true);
    Animated.parallel([
      Animated.spring(slideAnim, {
        toValue: 0,
        damping: 22,
        stiffness: 220,
        useNativeDriver: true,
      }),
      Animated.timing(backdropAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const closeBot = () => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 500,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.timing(backdropAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => setVisible(false));
  };

  const handleFAQ = (item: FAQItem) => {
    const userMsg: ChatMessage = {
      id: `${Date.now()}-u`,
      type: 'user',
      text: item.question,
    };
    const botMsg: ChatMessage = {
      id: `${Date.now()}-b`,
      type: 'bot',
      text: item.answer,
      action: item.action,
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 120);
  };

  const handleAction = (route: string) => {
    closeBot();
    setTimeout(() => {
      if (route) router.push(route as Href);
    }, 280);
  };

  // FAB sits above the tab bar (62px) + safe area inset + margin
  const fabBottom = 62 + insets.bottom + 18;

  return (
    <>
      {/* ── Floating Action Button ── */}
      <View style={[styles.fabContainer, { bottom: fabBottom, pointerEvents: 'box-none' }]}>
        {/* Pulse ring */}
        <Animated.View
          style={[
            styles.fabPulse,
            { transform: [{ scale: pulseAnim }] },
          ]}
        />
        <TouchableOpacity
          style={styles.fab}
          onPress={openBot}
          activeOpacity={0.85}
          accessibilityLabel="Ouvrir l'assistant Zephyr"
        >
          <Text style={styles.fabLetter}>Z</Text>
        </TouchableOpacity>
      </View>

      {/* ── Modal Sheet ── */}
      <Modal
        visible={visible}
        transparent
        animationType="none"
        onRequestClose={closeBot}
        statusBarTranslucent
      >
        {/* Backdrop */}
        <Animated.View
          style={[styles.backdrop, { opacity: backdropAnim, pointerEvents: 'auto' }]}
        >
          <TouchableOpacity style={StyleSheet.absoluteFill} onPress={closeBot} activeOpacity={1} />
        </Animated.View>

        {/* Sheet */}
        <Animated.View
          style={[
            styles.sheet,
            { transform: [{ translateY: slideAnim }] },
            { paddingBottom: insets.bottom + 12 },
          ]}
        >
          {/* Handle */}
          <View style={styles.handle} />

          {/* Header */}
          <View style={styles.sheetHeader}>
            <View style={styles.headerLeft}>
              <View style={styles.headerAvatarWrap}>
                <View style={styles.headerAvatar}>
                  <Text style={styles.headerAvatarText}>Z</Text>
                </View>
                <View style={styles.onlineDot} />
              </View>
              <View>
                <Text style={styles.headerTitle}>Assistant Zephyr</Text>
                <Text style={styles.headerSub}>Posez-moi vos questions</Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={closeBot}
              activeOpacity={0.75}
              accessibilityLabel="Fermer l'assistant"
            >
              <Ionicons name="close" size={18} color={ZephyrColors.textMuted} />
            </TouchableOpacity>
          </View>

          {/* Messages */}
          <ScrollView
            ref={scrollRef}
            style={styles.msgScroll}
            contentContainerStyle={styles.msgContent}
            showsVerticalScrollIndicator={false}
          >
            {messages.map((msg) => (
              <View
                key={msg.id}
                style={[
                  styles.msgRow,
                  msg.type === 'user' ? styles.msgRowUser : styles.msgRowBot,
                ]}
              >
                {msg.type === 'bot' && (
                  <View style={styles.botDot}>
                    <Text style={styles.botDotText}>Z</Text>
                  </View>
                )}
                <View
                  style={[
                    styles.bubble,
                    msg.type === 'user' ? styles.bubbleUser : styles.bubbleBot,
                  ]}
                >
                  <Text
                    style={[
                      styles.bubbleText,
                      msg.type === 'user' && styles.bubbleTextUser,
                    ]}
                  >
                    {msg.text}
                  </Text>
                  {msg.action && (
                    <TouchableOpacity
                      style={styles.actionBtn}
                      onPress={() => handleAction(msg.action!.route)}
                      activeOpacity={0.8}
                    >
                      <Ionicons name="arrow-forward-circle" size={14} color={ZephyrColors.surface} />
                      <Text style={styles.actionBtnText}>{msg.action.label}</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}
          </ScrollView>

          {/* Quick questions */}
          <View style={styles.suggestionsWrap}>
            <Text style={styles.suggestLabel}>QUESTIONS COURANTES</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsRow}
            >
              {FAQ_ITEMS.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.chip}
                  onPress={() => handleFAQ(item)}
                  activeOpacity={0.75}
                >
                  <Text style={styles.chipText}>{item.question}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Disclaimer */}
          <Text style={styles.disclaimer}>
            Pour les demandes complexes, utilisez l'onglet{' '}
            <Text style={styles.disclaimerLink}>Messages</Text> pour contacter l'équipe directement.
          </Text>
        </Animated.View>
      </Modal>
    </>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  // FAB
  fabContainer: {
    position: 'absolute',
    right: 20,
    width: 52,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabPulse: {
    position: 'absolute',
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(26,58,255,0.22)',
  },
  fab: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: ZephyrColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: ZephyrColors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.45,
        shadowRadius: 10,
      },
      android: { elevation: 8 },
    }),
  },
  fabLetter: {
    color: ZephyrColors.surface,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: -0.5,
  },

  // Backdrop
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.60)',
  },

  // Sheet
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: ZephyrColors.bgDark,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: ZephyrColors.cardBorder,
    maxHeight: '75%',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -6 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
      },
      android: { elevation: 20 },
    }),
  },

  // Handle
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: ZephyrColors.cardBorder,
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 4,
  },

  // Header
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: ZephyrColors.divider,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerAvatarWrap: {
    position: 'relative',
  },
  headerAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: ZephyrColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerAvatarText: {
    color: ZephyrColors.surface,
    fontSize: 17,
    fontWeight: '900',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: ZephyrColors.success,
    borderWidth: 1.5,
    borderColor: ZephyrColors.bgDark,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: ZephyrColors.text,
  },
  headerSub: {
    fontSize: 11,
    color: ZephyrColors.textMuted,
    marginTop: 1,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: ZephyrColors.card,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Messages
  msgScroll: {
    flexGrow: 0,
    maxHeight: 260,
  },
  msgContent: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  msgRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  msgRowBot: {
    alignSelf: 'flex-start',
    maxWidth: '88%',
  },
  msgRowUser: {
    alignSelf: 'flex-end',
    maxWidth: '85%',
    flexDirection: 'row-reverse',
  },
  botDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: ZephyrColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
    flexShrink: 0,
  },
  botDotText: {
    color: ZephyrColors.surface,
    fontSize: 12,
    fontWeight: '900',
  },
  bubble: {
    borderRadius: 16,
    paddingHorizontal: 13,
    paddingVertical: 10,
  },
  bubbleBot: {
    backgroundColor: ZephyrColors.card,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
    borderBottomLeftRadius: 4,
  },
  bubbleUser: {
    backgroundColor: ZephyrColors.primary,
    borderBottomRightRadius: 4,
  },
  bubbleText: {
    fontSize: 13,
    color: ZephyrColors.textMuted,
    lineHeight: 20,
  },
  bubbleTextUser: {
    color: ZephyrColors.surface,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 9,
    backgroundColor: ZephyrColors.primary,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignSelf: 'flex-start',
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: ZephyrColors.surface,
  },

  // Quick questions
  suggestionsWrap: {
    borderTopWidth: 1,
    borderTopColor: ZephyrColors.divider,
    paddingTop: 12,
  },
  suggestLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: ZephyrColors.textMuted,
    letterSpacing: 1.4,
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  chipsRow: {
    paddingHorizontal: 16,
    gap: 8,
    paddingBottom: 2,
  },
  chip: {
    backgroundColor: ZephyrColors.card,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  chipText: {
    fontSize: 12,
    color: ZephyrColors.accent,
    fontWeight: '600',
  },

  // Disclaimer
  disclaimer: {
    fontSize: 10,
    color: ZephyrColors.textMuted,
    textAlign: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    lineHeight: 16,
  },
  disclaimerLink: {
    color: ZephyrColors.accent,
    fontWeight: '600',
  },
});
