import { ZephyrColors } from '@/constants/theme';
import { useApp } from '@/store/AppContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const LOGO = require('@/assets/images/Logo-Zephyr-z.png');

// ─── Info Row ─────────────────────────────────────────────────────────────────
interface InfoRowProps {
  icon: IoniconsName;
  label: string;
  value: string;
}
function InfoRow({ icon, label, value }: InfoRowProps) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>
        <Ionicons name={icon} size={16} color={ZephyrColors.primary} />
      </View>
      <View style={styles.infoBody}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

// ─── Logo with fallback ───────────────────────────────────────────────────────
// If the PNG fails to load (wrong build cache, platform quirk, etc.) we render
// a plain "Z" lettermark so the screen never crashes or shows a broken image.
function ZephyrLogo() {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <View style={styles.logoFallback}>
        <Text style={styles.logoFallbackText}>Z</Text>
      </View>
    );
  }

  return (
    <Image
      source={LOGO}
      style={styles.zephyrLogo}
      resizeMode="contain"
      onError={() => setError(true)}
    />
  );
}

// ─── Profile Screen ───────────────────────────────────────────────────────────
export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { client, project, progress, documents } = useApp();

  const completedCount = project.stages.filter((s) => s.status === 'completed').length;
  const currentStage = project.stages.find((s) => s.status === 'in-progress');

  const fmtDate = (d: string) =>
    new Date(d).toLocaleDateString('fr-FR', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

  const handleContactPM = () => {
    Alert.alert(
      "Contacter le Chef de Projet",
      `Envoyer un e-mail à ${client.pmEmail} ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        { text: "Envoyer l'e-mail", onPress: () => {} },
      ],
    );
  };

  const handleSupport = () => {
    Alert.alert('Support', 'Ouverture du chat de support...');
  };

  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 100 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Avatar & Identity ── */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarRing}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{client.initials}</Text>
            </View>
          </View>
          <Text style={styles.clientName}>{client.name}</Text>
          <Text style={styles.clientCompany}>{client.company}</Text>
          <View style={styles.activeBadge}>
            <View style={styles.activeDot} />
            <Text style={styles.activeBadgeText}>Client Actif</Text>
          </View>
        </View>

        {/* ── Contact Info ── */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>COORDONNÉES</Text>
          <InfoRow icon="mail-outline" label="E-mail" value={client.email} />
          <View style={styles.divider} />
          <InfoRow icon="call-outline" label="Téléphone" value={client.phone} />
          <View style={styles.divider} />
          <InfoRow icon="briefcase-outline" label="Entreprise" value={client.company} />
        </View>

        {/* ── Project Summary ── */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>RÉSUMÉ DU PROJET</Text>

          {/* KPI strip */}
          <View style={styles.kpiRow}>
            <View style={styles.kpiItem}>
              <Text style={styles.kpiValue}>{progress}%</Text>
              <Text style={styles.kpiLabel}>Progression</Text>
            </View>
            <View style={styles.kpiSep} />
            <View style={styles.kpiItem}>
              <Text style={styles.kpiValue}>{completedCount}/{project.stages.length}</Text>
              <Text style={styles.kpiLabel}>Étapes</Text>
            </View>
            <View style={styles.kpiSep} />
            <View style={styles.kpiItem}>
              <Text style={styles.kpiValue}>{documents.length}</Text>
              <Text style={styles.kpiLabel}>Fichiers</Text>
            </View>
          </View>

          {/* Project details */}
          <InfoRow icon="rocket-outline" label="Projet" value={project.name} />
          <View style={styles.divider} />
          <InfoRow icon="calendar-outline" label="Date de début" value={fmtDate(project.startDate)} />
          <View style={styles.divider} />
          <InfoRow icon="flag-outline" label="Livraison prévue" value={fmtDate(project.estimatedEndDate)} />
          {currentStage && (
            <>
              <View style={styles.divider} />
              <InfoRow icon="git-branch-outline" label="Étape actuelle" value={currentStage.name} />
            </>
          )}
        </View>

        {/* ── Project Manager ── */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>VOTRE CHEF DE PROJET</Text>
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
            <TouchableOpacity
              style={styles.pmContactBtn}
              onPress={handleContactPM}
              activeOpacity={0.75}
            >
              <Ionicons name="mail" size={16} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Support ── */}
        <TouchableOpacity
          style={styles.supportBtn}
          onPress={handleSupport}
          activeOpacity={0.75}
        >
          <View style={styles.supportIconWrap}>
            <Ionicons name="headset-outline" size={18} color={ZephyrColors.primary} />
          </View>
          <Text style={styles.supportText}>Contacter le Support</Text>
          <Ionicons name="chevron-forward" size={16} color={ZephyrColors.textMuted} />
        </TouchableOpacity>

        {/* ── Footer ── */}
        <View style={styles.footer}>
          <ZephyrLogo />
          <Text style={styles.footerBrand}>Zephyr Agency</Text>
          <Text style={styles.footerVersion}>App v1.0.0</Text>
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

  // ── Profile Header ──────────────────────────────────────────────────────
  profileHeader: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 28,
  },
  avatarRing: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 2,
    borderColor: ZephyrColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: ZephyrColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: 1,
  },
  clientName: {
    fontSize: 22,
    fontWeight: '700',
    color: ZephyrColors.text,
    letterSpacing: -0.4,
  },
  clientCompany: {
    fontSize: 14,
    color: ZephyrColors.textMuted,
    marginTop: 4,
  },
  activeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
    backgroundColor: 'rgba(22,163,74,0.08)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: 'rgba(22,163,74,0.25)',
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: ZephyrColors.success,
  },
  activeBadgeText: {
    fontSize: 12,
    color: ZephyrColors.success,
    fontWeight: '600',
  },

  // ── Card ────────────────────────────────────────────────────────────────
  card: {
    backgroundColor: ZephyrColors.surface,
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

  // ── Info Row ────────────────────────────────────────────────────────────
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 7,
  },
  infoIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(26,58,255,0.07)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoBody: { flex: 1 },
  infoLabel: {
    fontSize: 11,
    color: ZephyrColors.textMuted,
    fontWeight: '600',
    marginBottom: 2,
  },
  infoValue: { fontSize: 14, color: ZephyrColors.text, fontWeight: '600' },
  divider: { height: 1, backgroundColor: ZephyrColors.divider, marginVertical: 2 },

  // ── KPI strip ───────────────────────────────────────────────────────────
  kpiRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ZephyrColors.bg,
    borderRadius: 10,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
  },
  kpiItem: { flex: 1, alignItems: 'center' },
  kpiValue: {
    fontSize: 20,
    fontWeight: '700',
    color: ZephyrColors.primary,
    letterSpacing: -0.5,
  },
  kpiLabel: {
    fontSize: 11,
    color: ZephyrColors.textMuted,
    fontWeight: '500',
    marginTop: 3,
  },
  kpiSep: { width: 1, height: 32, backgroundColor: ZephyrColors.divider },

  // ── PM ──────────────────────────────────────────────────────────────────
  pmRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  pmAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: ZephyrColors.bg,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pmAvatarText: { color: ZephyrColors.text, fontSize: 15, fontWeight: '700' },
  pmBody: { flex: 1 },
  pmName: { fontSize: 15, fontWeight: '600', color: ZephyrColors.text },
  pmEmail: { fontSize: 12, color: ZephyrColors.textMuted, marginTop: 2 },
  pmContactBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: ZephyrColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ── Support ─────────────────────────────────────────────────────────────
  supportBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: ZephyrColors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
    paddingHorizontal: 18,
    paddingVertical: 16,
    marginBottom: 28,
  },
  supportIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: 'rgba(26,58,255,0.07)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  supportText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: ZephyrColors.text,
  },

  // ── Footer ──────────────────────────────────────────────────────────────
  footer: { alignItems: 'center', gap: 8, paddingBottom: 8 },
  zephyrLogo: { width: 40, height: 40 },
  logoFallback: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: ZephyrColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoFallbackText: { color: '#FFF', fontSize: 20, fontWeight: '900' },
  footerBrand: { fontSize: 13, fontWeight: '600', color: ZephyrColors.textMuted },
  footerVersion: { fontSize: 11, color: ZephyrColors.cardBorder },
});
