import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ZephyrColors } from '@/constants/theme';
import { useApp } from '@/store/AppContext';
import { ProgressBar } from '@/components/zephyr';

// ─── Helpers ──────────────────────────────────────────────────────────────────
function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Bonjour,';
  if (hour < 18) return 'Bon après-midi,';
  return 'Bonsoir,';
}

function fmtTime(ts: string): string {
  return new Date(ts).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
}

// ─── Home Screen ──────────────────────────────────────────────────────────────
export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { project, progress, currentStage, messages, client } = useApp();

  const [refreshing, setRefreshing] = useState(false);

  // Pull-to-refresh — simule un rechargement de 900ms
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 900);
  }, []);

  const completedCount = project.stages.filter((s) => s.status === 'completed').length;
  const lastMessage = messages[messages.length - 1];

  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 100 }]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={ZephyrColors.primary}
            colors={[ZephyrColors.primary]}
          />
        }
      >
        {/* ── Header ── */}
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.greeting}>{getGreeting()}</Text>
            <Text style={styles.clientName}>{client.name}</Text>
            <Text style={styles.dateText}>{today}</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{client.initials}</Text>
          </View>
        </View>

        {/* ── Progression du projet ── */}
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.sectionLabel}>PROGRESSION DU PROJET</Text>
            <Text style={styles.progressPct}>{progress}%</Text>
          </View>
          <Text style={styles.projectName}>{project.name}</Text>
          <ProgressBar progress={progress} height={6} duration={1200} />
          <Text style={styles.progressSub}>
            {completedCount} sur {project.stages.length} étapes terminées
          </Text>
        </View>

        {/* ── Étape actuelle ── */}
        {currentStage && (
          <View style={[styles.card, styles.cardActive]}>
            <Text style={styles.sectionLabel}>ÉTAPE ACTUELLE</Text>
            <View style={styles.stageNameRow}>
              <View style={styles.stageDot} />
              <Text style={styles.stageName}>{currentStage.name}</Text>
              <View style={styles.badgeInProgress}>
                <Text style={styles.badgeText}>EN COURS</Text>
              </View>
            </View>
            <Text style={styles.stageDesc}>{currentStage.description}</Text>
          </View>
        )}

        {/* ── Prochaine étape ── */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>PROCHAINE ÉTAPE</Text>
          <View style={styles.nextStepRow}>
            <Ionicons name="arrow-forward-circle" size={20} color={ZephyrColors.primary} />
            <Text style={styles.nextStepText}>{project.nextStep}</Text>
          </View>
        </View>

        {/* ── Dernière activité ── */}
        {lastMessage && (
          <View style={styles.card}>
            <Text style={styles.sectionLabel}>DERNIÈRE ACTIVITÉ</Text>
            <View style={styles.activityRow}>
              <View style={styles.activityAvatar}>
                <Text style={styles.activityAvatarText}>
                  {lastMessage.senderName.charAt(0).toUpperCase()}
                </Text>
              </View>
              <View style={styles.activityBody}>
                <View style={styles.activityMeta}>
                  <Text style={styles.activitySender}>{lastMessage.senderName}</Text>
                  <Text style={styles.activityTime}>{fmtTime(lastMessage.timestamp)}</Text>
                </View>
                <Text style={styles.activityMsg} numberOfLines={2}>
                  {lastMessage.content}
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* ── Aperçu des étapes ── */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>APERÇU DES ÉTAPES</Text>
          <View style={styles.stagesRow}>
            {project.stages.map((stage) => (
              <View key={stage.id} style={styles.stageChip}>
                <View
                  style={[
                    styles.stageChipDot,
                    stage.status === 'completed'  && styles.dotCompleted,
                    stage.status === 'in-progress' && styles.dotInProgress,
                    stage.status === 'pending'    && styles.dotPending,
                  ]}
                />
                <Text style={styles.stageChipText} numberOfLines={1}>
                  {stage.name}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* ── CTAs ── */}
        <View style={styles.ctaRow}>
          <TouchableOpacity
            style={styles.ctaPrimary}
            onPress={() => router.push('/(tabs)/project')}
            activeOpacity={0.75}
          >
            <Ionicons name="git-branch-outline" size={16} color="#FFF" />
            <Text style={styles.ctaPrimaryText}>Voir le Projet</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.ctaSecondary}
            onPress={() => router.push('/(tabs)/messages')}
            activeOpacity={0.75}
          >
            <Ionicons name="chatbubble-outline" size={16} color={ZephyrColors.primary} />
            <Text style={styles.ctaSecondaryText}>Contacter l'Équipe</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: ZephyrColors.bg },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20 },

  // ── Header ────────────────────────────────────────────────────────────────
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: 28,
    paddingBottom: 24,
  },
  headerText: { flex: 1, marginRight: 16 },
  greeting: {
    fontSize: 14,
    color: ZephyrColors.textMuted,
    fontWeight: '400',
  },
  clientName: {
    fontSize: 26,
    fontWeight: '700',
    color: ZephyrColors.text,
    marginTop: 2,
    letterSpacing: -0.4,
  },
  dateText: {
    fontSize: 13,
    color: ZephyrColors.textMuted,
    marginTop: 4,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: ZephyrColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  avatarText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  // ── Card ──────────────────────────────────────────────────────────────────
  card: {
    backgroundColor: ZephyrColors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
    padding: 18,
    marginBottom: 12,
  },
  cardActive: {
    borderColor: ZephyrColors.primary,
    // Très légère teinte sur la carte active — pas de fond saturé
    backgroundColor: 'rgba(26,58,255,0.03)',
  },

  // ── Labels ────────────────────────────────────────────────────────────────
  sectionLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: ZephyrColors.textMuted,
    letterSpacing: 1.4,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  progressPct: {
    fontSize: 22,
    fontWeight: '700',
    color: ZephyrColors.primary,
    letterSpacing: -0.5,
  },
  projectName: {
    fontSize: 16,
    fontWeight: '600',
    color: ZephyrColors.text,
    marginBottom: 14,
  },
  progressSub: {
    fontSize: 12,
    color: ZephyrColors.textMuted,
    marginTop: 8,
  },

  // ── Étape actuelle ────────────────────────────────────────────────────────
  stageNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  stageDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: ZephyrColors.primary,
  },
  stageName: {
    fontSize: 16,
    fontWeight: '600',
    color: ZephyrColors.text,
    flex: 1,
  },
  stageDesc: {
    fontSize: 13,
    color: ZephyrColors.textMuted,
    lineHeight: 20,
  },
  badgeInProgress: {
    backgroundColor: 'rgba(26,58,255,0.08)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: 'rgba(26,58,255,0.20)',
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '700',
    color: ZephyrColors.primary,
    letterSpacing: 0.6,
  },

  // ── Prochaine étape ───────────────────────────────────────────────────────
  nextStepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  nextStepText: {
    fontSize: 14,
    color: ZephyrColors.textSecondary,
    flex: 1,
    lineHeight: 21,
  },

  // ── Dernière activité ─────────────────────────────────────────────────────
  activityRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  activityAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: ZephyrColors.bgDark,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activityAvatarText: {
    color: ZephyrColors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  activityBody: { flex: 1 },
  activityMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  activitySender: {
    fontSize: 13,
    fontWeight: '600',
    color: ZephyrColors.text,
  },
  activityTime: {
    fontSize: 11,
    color: ZephyrColors.textMuted,
  },
  activityMsg: {
    fontSize: 13,
    color: ZephyrColors.textMuted,
    lineHeight: 19,
  },

  // ── Aperçu étapes ─────────────────────────────────────────────────────────
  stagesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  stageChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: ZephyrColors.bg,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
  },
  stageChipDot: { width: 6, height: 6, borderRadius: 3 },
  dotCompleted:  { backgroundColor: ZephyrColors.success },
  dotInProgress: { backgroundColor: ZephyrColors.primary },
  dotPending:    { backgroundColor: ZephyrColors.textMuted },
  stageChipText: {
    fontSize: 11,
    color: ZephyrColors.textMuted,
    fontWeight: '500',
  },

  // ── CTAs ──────────────────────────────────────────────────────────────────
  ctaRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
  ctaPrimary: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: ZephyrColors.primary,
    borderRadius: 12,
    paddingVertical: 15,
  },
  ctaPrimaryText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  ctaSecondary: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 12,
    paddingVertical: 15,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
    backgroundColor: ZephyrColors.surface,
  },
  ctaSecondaryText: {
    color: ZephyrColors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
});
