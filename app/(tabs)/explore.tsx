import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ZephyrColors } from '@/constants/theme';

interface QuickLink {
  id: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  title: string;
  description: string;
  color: string;
}

const QUICK_LINKS: QuickLink[] = [
  {
    id: '1',
    icon: 'folder-outline',
    title: 'Voir le Projet',
    description: 'Suivez la progression de votre projet en temps réel avec un détail par étape.',
    color: ZephyrColors.primary,
  },
  {
    id: '2',
    icon: 'chatbox-outline',
    title: "Contacter l'Équipe",
    description: "Discutez directement avec votre chef de projet dédié et l'équipe de design.",
    color: ZephyrColors.accent,
  },
  {
    id: '3',
    icon: 'document-text-outline',
    title: 'Télécharger les Fichiers',
    description: 'Accédez à tout moment aux maquettes, ressources et documents livrés.',
    color: ZephyrColors.warning,
  },
  {
    id: '4',
    icon: 'person-outline',
    title: 'Profil & Infos',
    description: 'Consultez vos coordonnées et les informations de votre chef de projet.',
    color: ZephyrColors.success,
  },
];

interface InfoCard {
  id: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  title: string;
  items: string[];
}

const INFO_CARDS: InfoCard[] = [
  {
    id: '1',
    icon: 'help-circle-outline',
    title: 'Bien démarrer',
    items: [
      'Utilisez les onglets de navigation pour explorer votre projet',
      'Approuvez les étapes ou demandez des modifications',
      'Contactez l\'équipe pour vos questions à tout moment',
    ],
  },
  {
    id: '2',
    icon: 'checkmark-done-outline',
    title: 'Gestion de Projet',
    items: [
      'Suivez l\'avancement de l\'Analyse à la Livraison',
      'Consultez les descriptions des étapes et les délais',
      'Approuvez le travail terminé en un clic',
    ],
  },
  {
    id: '3',
    icon: 'bulb-outline',
    title: 'Trucs & Astuces',
    items: [
      'Utilisez le bouton flottant Zephyr pour une aide rapide',
      'Actions rapides dans les Messages pour les demandes courantes',
      'Téléchargez les documents directement depuis l\'onglet Fichiers',
    ],
  },
];

export default function HelpScreen() {
  const insets = useSafeAreaInsets();
  const handlePress = () => {
    Linking.openURL('https://zephyr.digital');
  };

  return (
    <View style={[styles.safe, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <View style={styles.header}>
          <Text style={styles.title}>Aide & Ressources</Text>
          <Text style={styles.subtitle}>Apprenez à tirer le meilleur parti de votre application Zephyr</Text>
        </View>

        {/* ── Quick Links ── */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>LIENS RAPIDES</Text>
          {QUICK_LINKS.map((link) => (
            <View key={link.id} style={styles.quickLink}>
              <View style={[styles.iconBox, { backgroundColor: `${link.color}15` }]}>
                <Ionicons name={link.icon} size={24} color={link.color} />
              </View>
              <View style={styles.quickLinkBody}>
                <Text style={styles.quickLinkTitle}>{link.title}</Text>
                <Text style={styles.quickLinkDesc}>{link.description}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* ── Info Cards ── */}
        {INFO_CARDS.map((card) => (
          <View key={card.id} style={styles.section}>
            <View style={styles.infoCardHeader}>
              <Ionicons name={card.icon} size={20} color={ZephyrColors.accent} />
              <Text style={styles.infoCardTitle}>{card.title}</Text>
            </View>
            {card.items.map((item, idx) => (
              <View key={`${card.id}-${idx}`} style={styles.infoItem}>
                <View style={styles.bullet} />
                <Text style={styles.infoItemText}>{item}</Text>
              </View>
            ))}
          </View>
        ))}

        {/* ── Support ── */}
        <View style={styles.supportCard}>
          <Ionicons name="mail-outline" size={32} color={ZephyrColors.primary} />
          <Text style={styles.supportTitle}>Besoin d'aide ?</Text>
          <Text style={styles.supportDesc}>
            Contactez votre chef de projet directement via l'onglet Messages, ou contactez notre équipe à support@zephyr.digital
          </Text>
          <TouchableOpacity style={styles.supportButton} onPress={handlePress}>
            <Text style={styles.supportButtonText}>Visiter le site de Zephyr</Text>
            <Ionicons name="arrow-forward" size={16} color={ZephyrColors.text} />
          </TouchableOpacity>
        </View>

        {/* ── Footer ── */}
        <View style={styles.footer}>
          <Text style={styles.versionText}>App Client Zephyr v1.0.0</Text>
          <Text style={styles.copyrightText}>© 2026 Zephyr Agence Digitale</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: ZephyrColors.bg,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: ZephyrColors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: ZephyrColors.textMuted,
    lineHeight: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: ZephyrColors.textMuted,
    letterSpacing: 0.8,
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  quickLink: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: ZephyrColors.card,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    flexShrink: 0,
  },
  quickLinkBody: {
    flex: 1,
  },
  quickLinkTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: ZephyrColors.text,
    marginBottom: 4,
  },
  quickLinkDesc: {
    fontSize: 13,
    color: ZephyrColors.textMuted,
    lineHeight: 18,
  },
  infoCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: ZephyrColors.text,
    marginLeft: 10,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
    paddingLeft: 8,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: ZephyrColors.accent,
    marginRight: 12,
    marginTop: 6,
    flexShrink: 0,
  },
  infoItemText: {
    fontSize: 14,
    color: ZephyrColors.textMuted,
    lineHeight: 20,
    flex: 1,
  },
  supportCard: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: ZephyrColors.card,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: ZephyrColors.primary,
    alignItems: 'center',
    marginBottom: 24,
  },
  supportTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: ZephyrColors.text,
    marginTop: 12,
    marginBottom: 8,
  },
  supportDesc: {
    fontSize: 14,
    color: ZephyrColors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },
  supportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: ZephyrColors.primary,
    borderRadius: 6,
    justifyContent: 'center',
    gap: 8,
  },
  supportButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: ZephyrColors.text,
  },
  footer: {
    alignItems: 'center',
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: ZephyrColors.cardBorder,
  },
  versionText: {
    fontSize: 12,
    color: ZephyrColors.textMuted,
    marginBottom: 4,
  },
  copyrightText: {
    fontSize: 11,
    color: ZephyrColors.textMuted,
    opacity: 0.7,
  },
});
