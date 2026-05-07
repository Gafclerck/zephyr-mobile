import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { ZephyrColors } from '@/constants/theme';
import { useApp } from '@/store/AppContext';
import { Stage } from '@/data/mockData';
import { ProgressBar, StatusBadge } from '@/components/zephyr';

// ─── Stage Item ────────────────────────────────────────────────────────────────
interface StageItemProps {
  stage: Stage;
  isLast: boolean;
  onApprove: (id: string) => void;
  onModify: (id: string) => void;
}

function StageItem({ stage, isLast, onApprove, onModify }: StageItemProps) {
  const isActive = stage.status === 'in-progress';
  const isDone = stage.status === 'completed';

  const circleColor =
    isDone ? ZephyrColors.success : isActive ? ZephyrColors.primary : ZephyrColors.border;

  const fmtDate = (d?: string) =>
    d ? new Date(d).toLocaleDateString('fr-FR', { month: 'short', day: 'numeric' }) : null;

  const handleApprovePress = () => {
    Alert.alert(
      "Approuver l'étape",
      `Approuver "${stage.name}" et passer à l'étape suivante ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Approuver',
          onPress: () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            onApprove(stage.id);
          },
        },
      ],
    );
  };

  const handleModifyPress = () => {
    Alert.alert(
      'Demander une modification',
      'Une demande de modification sera envoyée à l\'équipe.',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Envoyer',
          onPress: () => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            onModify(stage.id);
          },
        },
      ],
    );
  };

  return (
    <View style={styles.stageItem}>
      {/* Left: circle + connector */}
      <View style={styles.stageLeft}>
        <View style={[styles.stageCircle, { borderColor: circleColor }]}>
          {isDone ? (
            <Ionicons name="checkmark" size={13} color={ZephyrColors.success} />
          ) : isActive ? (
            <View style={styles.activeInner} />
          ) : null}
        </View>
        {!isLast && <View style={[styles.connector, { backgroundColor: circleColor }]} />}
      </View>

      {/* Right: content */}
      <View style={[styles.stageRight, isLast && styles.stageRightLast]}>
        <View style={styles.stageTitleRow}>
          <Text style={[styles.stageTitle, isActive && styles.stageTitleActive]}>
            {stage.name}
          </Text>
          <StatusBadge status={stage.status} />
        </View>

        <Text style={styles.stageDescription}>{stage.description}</Text>

        {(stage.completedAt || stage.startedAt) && (
          <Text style={styles.stageMeta}>
            {isDone
              ? `✓ Terminé le ${fmtDate(stage.completedAt)}`
              : `Démarré le ${fmtDate(stage.startedAt)}`}
          </Text>
        )}

        {/* Actions — only on in-progress stage */}
        {isActive && (
          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.btnApprove}
              onPress={handleApprovePress}
              activeOpacity={0.75}
            >
              <Ionicons name="checkmark-circle-outline" size={16} color="#FFF" />
              <Text style={styles.btnApproveText}>Approuver l'étape</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.btnModify}
              onPress={handleModifyPress}
              activeOpacity={0.75}
            >
              <Ionicons name="pencil-outline" size={16} color={ZephyrColors.accent} />
              <Text style={styles.btnModifyText}>Demander une modification</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

// ─── Project Screen ───────────────────────────────────────────────────────────
export default function ProjectScreen() {
  const insets = useSafeAreaInsets();
  const { project, progress, currentStage, approveStage, requestModification } = useApp();

  return (
    <View style={[styles.safe, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      {/* Fixed header */}
      <View style={styles.screenHeader}>
        <View>
          <Text style={styles.screenTitle}>Suivi du Projet</Text>
          <Text style={styles.screenSub}>{project.name}</Text>
        </View>
        <View style={styles.headerDates}>
          <Text style={styles.datesLabel}>Livraison Prévue</Text>
          <Text style={styles.datesValue}>
            {new Date(project.estimatedEndDate).toLocaleDateString('fr-FR', {
              month: 'short',
              day: 'numeric',
            })}
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Progress card ── */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.sectionLabel}>PROGRESSION GLOBALE</Text>
            <Text style={styles.progressPct}>{progress}%</Text>
          </View>
          <ProgressBar progress={progress} height={8} duration={1200} />
        </View>

        {/* ── Active stage spotlight ── */}
        {currentStage && (
          <View style={styles.spotlightCard}>
            <View style={styles.spotlightDot} />
            <View style={styles.spotlightBody}>
              <Text style={styles.spotlightLabel}>EN COURS</Text>
              <Text style={styles.spotlightName}>{currentStage.name}</Text>
              <Text style={styles.spotlightDesc}>{currentStage.description}</Text>
            </View>
          </View>
        )}

        {/* ── Timeline ── */}
        <View style={styles.timelineCard}>
          <Text style={styles.sectionLabel}>CHRONOLOGIE</Text>
          {project.stages.map((stage, i) => (
            <StageItem
              key={stage.id}
              stage={stage}
              isLast={i === project.stages.length - 1}
              onApprove={approveStage}
              onModify={requestModification}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: ZephyrColors.bg },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 100 },

  // Screen header
  screenHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: ZephyrColors.divider,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: ZephyrColors.text,
    letterSpacing: -0.5,
  },
  screenSub: {
    fontSize: 13,
    color: ZephyrColors.textMuted,
    marginTop: 2,
  },
  headerDates: { alignItems: 'flex-end' },
  datesLabel: { fontSize: 10, color: ZephyrColors.textMuted, fontWeight: '600', letterSpacing: 1 },
  datesValue: { fontSize: 14, fontWeight: '700', color: ZephyrColors.accent, marginTop: 2 },

  // Progress card
  progressCard: {
    backgroundColor: ZephyrColors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
    padding: 18,
    marginTop: 16,
    marginBottom: 12,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressPct: {
    fontSize: 28,
    fontWeight: '800',
    color: ZephyrColors.accent,
    letterSpacing: -1,
  },

  // Spotlight
  spotlightCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(26,58,255,0.08)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: ZephyrColors.primary,
    padding: 18,
    marginBottom: 12,
    gap: 14,
  },
  spotlightDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: ZephyrColors.primary,
    marginTop: 4,
  },
  spotlightBody: { flex: 1 },
  spotlightLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: ZephyrColors.accent,
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  spotlightName: {
    fontSize: 18,
    fontWeight: '800',
    color: ZephyrColors.text,
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  spotlightDesc: {
    fontSize: 13,
    color: ZephyrColors.textMuted,
    lineHeight: 20,
  },

  // Timeline card
  timelineCard: {
    backgroundColor: ZephyrColors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
    padding: 18,
    marginBottom: 12,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: ZephyrColors.textMuted,
    letterSpacing: 1.4,
    marginBottom: 16,
  },

  // Stage item
  stageItem: { flexDirection: 'row' },
  stageLeft: {
    alignItems: 'center',
    width: 32,
    paddingTop: 2,
  },
  stageCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: ZephyrColors.bgDark,
    zIndex: 1,
  },
  activeInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: ZephyrColors.primary,
  },
  connector: {
    width: 2,
    flex: 1,
    minHeight: 24,
    marginTop: 4,
    opacity: 0.4,
  },
  stageRight: {
    flex: 1,
    paddingLeft: 12,
    paddingBottom: 24,
  },
  stageRightLast: { paddingBottom: 0 },
  stageTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  stageTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: ZephyrColors.textMuted,
    flex: 1,
    marginRight: 8,
  },
  stageTitleActive: { color: ZephyrColors.text },
  stageDescription: {
    fontSize: 13,
    color: ZephyrColors.textMuted,
    lineHeight: 19,
    marginBottom: 6,
  },
  stageMeta: {
    fontSize: 11,
    color: ZephyrColors.success,
    fontWeight: '600',
    marginBottom: 4,
  },

  // Action buttons
  actionRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  btnApprove: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: ZephyrColors.primary,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    flex: 1,
    justifyContent: 'center',
  },
  btnApproveText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
  },
  btnModify: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: ZephyrColors.accent,
    flex: 1,
    justifyContent: 'center',
  },
  btnModifyText: {
    color: ZephyrColors.accent,
    fontSize: 12,
    fontWeight: '700',
  },
});
