import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  ListRenderItemInfo,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { ZephyrColors } from '@/constants/theme';
import { useApp } from '@/store/AppContext';
import { Document, DocType } from '@/data/mockData';

// ─── Doc icon map ─────────────────────────────────────────────────────────────
type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

const docIconMap: Record<DocType, { icon: IoniconsName; color: string; bg: string }> = {
  pdf: { icon: 'document-text', color: ZephyrColors.error, bg: 'rgba(220,38,38,0.12)' },
  image: { icon: 'image', color: ZephyrColors.primary, bg: 'rgba(26,58,255,0.12)' },
  figma: { icon: 'color-palette', color: ZephyrColors.warning, bg: 'rgba(245,158,11,0.12)' },
  zip: { icon: 'archive', color: ZephyrColors.warning, bg: 'rgba(245,158,11,0.12)' },
  doc: { icon: 'reader', color: ZephyrColors.success, bg: 'rgba(22,163,74,0.12)' },
};

const typeLabelMap: Record<DocType, string> = {
  pdf: 'PDF',
  image: 'IMAGE',
  figma: 'FIGMA',
  zip: 'ZIP',
  doc: 'DOC',
};

// ─── Document Item ────────────────────────────────────────────────────────────
function DocumentItem({ item }: { item: Document }) {
  const { icon, color, bg } = docIconMap[item.type];
  const typeLabel = typeLabelMap[item.type];

  const fmtDate = new Date(item.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const handleView = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Alert.alert('View File', `Opening "${item.name}"…`, [{ text: 'OK' }]);
  };

  const handleDownload = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert('Download', `"${item.name}" downloaded successfully.`, [{ text: 'OK' }]);
  };

  return (
    <View style={styles.docCard}>
      {/* Icon */}
      <View style={[styles.docIcon, { backgroundColor: bg }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>

      {/* Content */}
      <View style={styles.docContent}>
        <View style={styles.docMeta}>
          <View style={[styles.typeBadge, { borderColor: color }]}>
            <Text style={[styles.typeLabel, { color }]}>{typeLabel}</Text>
          </View>
          <Text style={styles.docDate}>{fmtDate}</Text>
        </View>
        <Text style={styles.docName} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.docSize}>{item.size}</Text>
      </View>

      {/* Actions */}
      <View style={styles.docActions}>
        <TouchableOpacity style={styles.docAction} onPress={handleView} activeOpacity={0.75}>
          <Ionicons name="eye-outline" size={18} color={ZephyrColors.textMuted} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.docAction} onPress={handleDownload} activeOpacity={0.75}>
          <Ionicons name="download-outline" size={18} color={ZephyrColors.accent} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── Documents Screen ─────────────────────────────────────────────────────────
export default function DocumentsScreen() {
  const insets = useSafeAreaInsets();
  const { documents } = useApp();

  const pdfCount = documents.filter((d) => d.type === 'pdf').length;
  const designCount = documents.filter((d) => d.type === 'figma' || d.type === 'image').length;

  const renderItem = ({ item }: ListRenderItemInfo<Document>) => (
    <DocumentItem item={item} />
  );

  retView style = {
    [styles.safe, { paddingTop: insets.top, paddingBottom: insets.bottom }]
    <SafeAreaView style = {styles.safe
  } >
    {/* Header */ }
    < View style = { styles.header } >
        <View>
          <Text style={styles.title}>Documents</Text>
          <Text style={styles.subtitle}>{documents.length} files delivered</Text>
        </View>
        <View style={styles.statsRow}>
          <View style={styles.statChip}>
            <Ionicons name="document-text" size={12} color={ZephyrColors.error} />
            <Text style={styles.statText}>{pdfCount} PDFs</Text>
          </View>
          <View style={styles.statChip}>
            <Ionicons name="color-palette" size={12} color={ZephyrColors.warning} />
            <Text style={styles.statText}>{designCount} Designs</Text>
          </View>
        </View>
      </View >

    <FlatList
      data={documents}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
    />
    </View >
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: ZephyrColors.bg },

  header: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: ZephyrColors.divider,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: ZephyrColors.text,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13,
    color: ZephyrColors.textMuted,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: ZephyrColors.card,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
  },
  statText: {
    fontSize: 11,
    color: ZephyrColors.textMuted,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 100,
  },
  separator: { height: 10 },

  docCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ZephyrColors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
    padding: 14,
    gap: 14,
  },
  docIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  docContent: {
    flex: 1,
    gap: 3,
  },
  docMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  typeBadge: {
    borderRadius: 4,
    borderWidth: 1,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  typeLabel: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  docDate: {
    fontSize: 11,
    color: ZephyrColors.textMuted,
  },
  docName: {
    fontSize: 14,
    fontWeight: '700',
    color: ZephyrColors.text,
  },
  docSize: {
    fontSize: 11,
    color: ZephyrColors.textMuted,
  },
  docActions: {
    flexDirection: 'column',
    gap: 8,
  },
  docAction: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: ZephyrColors.bgDark,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
