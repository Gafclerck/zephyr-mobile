import React from 'react';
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
import { ZephyrColors } from '@/constants/theme';
import { useApp } from '@/store/AppContext';

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

// ─── Info Row ──────────────────────────────────────────────────────────────────
interface InfoRowProps {
  icon: IoniconsName;
  label: string;
  value: string;
}
function InfoRow({ icon, label, value }: InfoRowProps) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>
        <Ionicons name={icon} size={16} color={ZephyrColors.accent} />
      </View>
      <View style={styles.infoBody}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

// ─── Profile Screen ────────────────────────────────────────────────────────────
export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { client, project, progress, documents } = useApp();

  const completedCount = project.stages.filter((s) => s.status === 'completed').length;
  const currentStage = project.stages.find((s) => s.status === 'in-progress');

  const fmtDate = (d: string) =>
    new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  const handleContact = () => {
    Alert.alert('Contact Team', `Send email to ${client.pmEmail}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Send Email', onPress: () => { } },
    ]);
  };

  return (
    <View style={[styles.safe, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Avatar & Name ── */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarRing}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{client.initials}</Text>
            </View>
          </View>
          <Text style={styles.clientName}>{client.name}</Text>
          <Text style={styles.clientCompany}>{client.company}</Text>
          <View style={styles.clientBadge}>
            <View style={styles.badgeDot} />
            <Text style={styles.clientBadgeText}>Active Client</Text>
          </View>
        </View>

        {/* ── Contact Info ── */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>CONTACT INFORMATION</Text>
          <InfoRow icon="mail-outline" label="Email" value={client.email} />
          <View style={styles.divider} />
          <InfoRow icon="call-outline" label="Phone" value={client.phone} />
          <View style={styles.divider} />
          <InfoRow icon="briefcase-outline" label="Company" value={client.company} />
        </View>

        {/* ── Project Summary ── */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>PROJECT SUMMARY</Text>
          <View style={styles.summaryGrid}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{progress}%</Text>
              <Text style={styles.summaryLabel}>Progress</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{completedCount}</Text>
              <Text style={styles.summaryLabel}>Stages Done</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{documents.length}</Text>
              <Text style={styles.summaryLabel}>Files</Text>
            </View>
          </View>

          <View style={styles.summaryDetails}>
            <InfoRow icon="rocket-outline" label="Project" value={project.name} />
            <View style={styles.divider} />
            <InfoRow icon="calendar-outline" label="Start Date" value={fmtDate(project.startDate)} />
            <View style={styles.divider} />
            <InfoRow
              icon="flag-outline"
              label="Est. Delivery"
              value={fmtDate(project.estimatedEndDate)}
            />
            {currentStage && (
              <>
                <View style={styles.divider} />
                <InfoRow
                  icon="git-branch-outline"
                  label="Current Stage"
                  value={currentStage.name}
                />
              </>
            )}
          </View>
        </View>

        {/* ── Project Manager ── */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>YOUR PROJECT MANAGER</Text>
          <View style={styles.pmRow}>
            <View style={styles.pmAvatar}>
              <Text style={styles.pmAvatarText}>
                {client.projectManager.split(' ').map((w) => w[0]).join('')}
              </Text>
            </View>
            <View style={styles.pmBody}>
              <Text style={styles.pmName}>{client.projectManager}</Text>
              <Text style={styles.pmEmail}>{client.pmEmail}</Text>
            </View>
            <TouchableOpacity style={styles.pmContact} onPress={handleContact} activeOpacity={0.75}>
              <Ionicons name="mail" size={16} color={ZephyrColors.surface} />
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Support Button ── */}
        <TouchableOpacity
          style={styles.supportBtn}
          onPress={() => Alert.alert('Support', 'Opening support chat...')}
          activeOpacity={0.75}
        >
          <Ionicons name="headset-outline" size={18} color={ZephyrColors.accent} />
          <Text style={styles.supportText}>Contact Support</Text>
          <Ionicons name="chevron-forward" size={16} color={ZephyrColors.textMuted} />
        </TouchableOpacity>

        {/* ── Footer ── */}
        <View style={styles.footer}>
          <View style={styles.zephyrLogo}>
            <Text style={styles.zephyrLogoText}>Z</Text>
          </View>
          <Text style={styles.footerBrand}>Zephyr Agency</Text>
          <Text style={styles.footerVersion}>App v1.0.0</Text>
        </View>
      </ScrollView>
    </View >
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: ZephyrColors.bg },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 100 },

  // Avatar header
  profileHeader: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 28,
  },
  avatarRing: {
    width: 86,
    height: 86,
    borderRadius: 43,
    borderWidth: 2,
    borderColor: ZephyrColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: ZephyrColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: ZephyrColors.surface,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 1,
  },
  clientName: {
    fontSize: 22,
    fontWeight: '800',
    color: ZephyrColors.text,
    letterSpacing: -0.5,
  },
  clientCompany: {
    fontSize: 14,
    color: ZephyrColors.textMuted,
    marginTop: 4,
  },
  clientBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
    backgroundColor: 'rgba(22,163,74,0.1)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: 'rgba(22,163,74,0.3)',
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: ZephyrColors.success,
  },
  clientBadgeText: {
    fontSize: 12,
    color: ZephyrColors.success,
    fontWeight: '700',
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
  sectionLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: ZephyrColors.textMuted,
    letterSpacing: 1.4,
    marginBottom: 16,
  },

  // Info rows
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 6,
  },
  infoIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(26,58,255,0.08)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoBody: { flex: 1 },
  infoLabel: { fontSize: 11, color: ZephyrColors.textMuted, fontWeight: '600', marginBottom: 2 },
  infoValue: { fontSize: 14, color: ZephyrColors.text, fontWeight: '600' },
  divider: { height: 1, backgroundColor: ZephyrColors.divider, marginVertical: 4 },

  // Summary grid
  summaryGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ZephyrColors.bgDark,
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
  },
  summaryItem: { flex: 1, alignItems: 'center' },
  summaryValue: {
    fontSize: 22,
    fontWeight: '800',
    color: ZephyrColors.accent,
    letterSpacing: -1,
  },
  summaryLabel: { fontSize: 11, color: ZephyrColors.textMuted, fontWeight: '600', marginTop: 3 },
  summaryDivider: {
    width: 1,
    height: 36,
    backgroundColor: ZephyrColors.divider,
  },
  summaryDetails: { gap: 0 },

  // PM card
  pmRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  pmAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: ZephyrColors.cardBorder,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pmAvatarText: { color: ZephyrColors.text, fontSize: 16, fontWeight: '800' },
  pmBody: { flex: 1 },
  pmName: { fontSize: 15, fontWeight: '700', color: ZephyrColors.text },
  pmEmail: { fontSize: 12, color: ZephyrColors.textMuted, marginTop: 2 },
  pmContact: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: ZephyrColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Support button
  supportBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: ZephyrColors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
    paddingHorizontal: 18,
    paddingVertical: 16,
    marginBottom: 24,
  },
  supportText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: ZephyrColors.text,
  },

  // Footer
  footer: {
    alignItems: 'center',
    paddingBottom: 8,
    gap: 8,
  },
  zephyrLogo: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: ZephyrColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  zephyrLogoText: { color: ZephyrColors.surface, fontSize: 20, fontWeight: '900' },
  footerBrand: { fontSize: 13, fontWeight: '700', color: ZephyrColors.textMuted },
  footerVersion: { fontSize: 11, color: ZephyrColors.divider },
});
