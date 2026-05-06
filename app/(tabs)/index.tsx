import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ZephyrColors } from '@/constants/theme';
import { useApp } from '@/store/AppContext';

// ─── Animated Progress Bar ────────────────────────────────────────────────────
function AnimatedProgressBar({ progress }: { progress: number }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: progress,
      duration: 1200,
      useNativeDriver: false,
    }).start();
  }, [progress, anim]);

  return (
    <View style={styles.progressTrack}>
      <Animated.View
        style={[
          styles.progressFill,
          {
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

// ─── Home Screen ──────────────────────────────────────────────────────────────
export default function HomeScreen() {
  const router = useRouter();
  const { project, progress, currentStage, messages } = useApp();

  const completedCount = project.stages.filter((s) => s.status === 'completed').length;
  const lastMessage = messages[messages.length - 1];

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const fmtTime = (ts: string) =>
    new Date(ts).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning,</Text>
            <Text style={styles.clientName}>Martin Dupont</Text>
            <Text style={styles.dateText}>{today}</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>MD</Text>
          </View>
        </View>

        {/* ── Project Progress Card ── */}
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.sectionLabel}>PROJECT PROGRESS</Text>
            <Text style={styles.progressPct}>{progress}%</Text>
          </View>
          <Text style={styles.projectName}>{project.name}</Text>
          <AnimatedProgressBar progress={progress} />
          <Text style={styles.progressSub}>
            {completedCount} of {project.stages.length} stages completed
          </Text>
        </View>

        {/* ── Current Stage ── */}
        {currentStage && (
          <View style={[styles.card, styles.cardActive]}>
            <Text style={styles.sectionLabel}>CURRENT STAGE</Text>
            <View style={styles.stageNameRow}>
              <View style={styles.stageDot} />
              <Text style={styles.stageName}>{currentStage.name}</Text>
              <View style={styles.badgeInProgress}>
                <Text style={styles.badgeText}>IN PROGRESS</Text>
              </View>
            </View>
            <Text style={styles.stageDesc}>{currentStage.description}</Text>
          </View>
        )}

        {/* ── Next Step ── */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>NEXT STEP</Text>
          <View style={styles.nextStepRow}>
            <Ionicons name="arrow-forward-circle" size={20} color={ZephyrColors.accent} />
            <Text style={styles.nextStepText}>{project.nextStep}</Text>
          </View>
        </View>

        {/* ── Latest Activity ── */}
        {lastMessage && (
          <View style={styles.card}>
            <Text style={styles.sectionLabel}>LATEST ACTIVITY</Text>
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

        {/* ── Quick Stage Overview ── */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>STAGE OVERVIEW</Text>
          <View style={styles.stagesRow}>
            {project.stages.map((stage) => (
              <View key={stage.id} style={styles.stageChip}>
                <View
                  style={[
                    styles.stageChipDot,
                    stage.status === 'completed' && styles.dotCompleted,
                    stage.status === 'in-progress' && styles.dotInProgress,
                    stage.status === 'pending' && styles.dotPending,
                  ]}
                />
                <Text style={styles.stageChipText} numberOfLines={1}>
                  {stage.name}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* ── CTA Buttons ── */}
        <View style={styles.ctaRow}>
          <TouchableOpacity
            style={styles.ctaPrimary}
            onPress={() => router.push('/(tabs)/project')}
            activeOpacity={0.75}
          >
            <Ionicons name="git-branch-outline" size={16} color="#FFF" />
            <Text style={styles.ctaPrimaryText}>View Project</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.ctaSecondary}
            onPress={() => router.push('/(tabs)/messages')}
            activeOpacity={0.75}
          >
            <Ionicons name="chatbubble-outline" size={16} color={ZephyrColors.accent} />
            <Text style={styles.ctaSecondaryText}>Contact Team</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: ZephyrColors.bg,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: 28,
    paddingBottom: 24,
  },
  greeting: {
    fontSize: 14,
    color: ZephyrColors.textMuted,
  },
  clientName: {
    fontSize: 26,
    fontWeight: '800',
    color: ZephyrColors.text,
    marginTop: 2,
    letterSpacing: -0.5,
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
  },
  avatarText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  // Card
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
  },
  // Labels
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
    fontSize: 24,
    fontWeight: '800',
    color: ZephyrColors.accent,
    letterSpacing: -1,
  },
  projectName: {
    fontSize: 17,
    fontWeight: '700',
    color: ZephyrColors.text,
    marginBottom: 14,
  },
  // Progress bar
  progressTrack: {
    height: 6,
    backgroundColor: ZephyrColors.divider,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: ZephyrColors.primary,
    borderRadius: 3,
  },
  progressSub: {
    fontSize: 12,
    color: ZephyrColors.textMuted,
  },
  // Stage
  stageNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  stageDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: ZephyrColors.primary,
  },
  stageName: {
    fontSize: 17,
    fontWeight: '700',
    color: ZephyrColors.text,
    flex: 1,
  },
  stageDesc: {
    fontSize: 13,
    color: ZephyrColors.textMuted,
    lineHeight: 20,
  },
  badgeInProgress: {
    backgroundColor: 'rgba(26,58,255,0.18)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: ZephyrColors.primary,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: ZephyrColors.accent,
    letterSpacing: 0.8,
  },
  // Next step
  nextStepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  nextStepText: {
    fontSize: 14,
    color: ZephyrColors.text,
    flex: 1,
    lineHeight: 21,
  },
  // Activity
  activityRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  activityAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: ZephyrColors.cardBorder,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activityAvatarText: {
    color: ZephyrColors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  activityBody: {
    flex: 1,
  },
  activityMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  activitySender: {
    fontSize: 13,
    fontWeight: '700',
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
  // Stage overview chips
  stagesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  stageChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: ZephyrColors.bgDark,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
  },
  stageChipDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  dotCompleted: { backgroundColor: ZephyrColors.success },
  dotInProgress: { backgroundColor: ZephyrColors.primary },
  dotPending: { backgroundColor: ZephyrColors.textMuted },
  stageChipText: {
    fontSize: 11,
    color: ZephyrColors.textMuted,
    fontWeight: '600',
  },
  // CTA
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
    fontWeight: '700',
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
    borderColor: ZephyrColors.accent,
  },
  ctaSecondaryText: {
    color: ZephyrColors.accent,
    fontSize: 14,
    fontWeight: '700',
  },
});
