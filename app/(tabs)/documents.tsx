import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  ListRenderItemInfo,
  RefreshControl,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { ZephyrColors } from '@/constants/theme';
import { useApp } from '@/store/AppContext';
import { Document, DocType } from '@/data/mockData';

// ─── Types ────────────────────────────────────────────────────────────────────
type FilterType = 'all' | 'pdf' | 'design' | 'other';

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

// ─── Config icônes par type de document ──────────────────────────────────────
const DOC_ICON: Record<DocType, { icon: IoniconsName; color: string; bg: string }> = {
  pdf:   { icon: 'document-text', color: ZephyrColors.error,   bg: 'rgba(220,38,38,0.10)'  },
  image: { icon: 'image',         color: ZephyrColors.primary, bg: 'rgba(26,58,255,0.10)'  },
  figma: { icon: 'color-palette', color: '#7C3AED',            bg: 'rgba(124,58,237,0.10)' },
  zip:   { icon: 'archive',       color: ZephyrColors.warning, bg: 'rgba(245,158,11,0.10)' },
  doc:   { icon: 'reader',        color: ZephyrColors.success, bg: 'rgba(22,163,74,0.10)'  },
};

const TYPE_LABEL: Record<DocType, string> = {
  pdf: 'PDF', image: 'IMAGE', figma: 'FIGMA', zip: 'ZIP', doc: 'DOC',
};

// ─── Logique de filtrage ──────────────────────────────────────────────────────
function applyFilter(docs: Document[], filter: FilterType): Document[] {
  switch (filter) {
    case 'pdf':    return docs.filter((d) => d.type === 'pdf');
    case 'design': return docs.filter((d) => d.type === 'figma' || d.type === 'image');
    case 'other':  return docs.filter((d) => d.type === 'zip'   || d.type === 'doc');
    default:       return docs;
  }
}

// ─── Filter chips config ──────────────────────────────────────────────────────
const FILTERS: { key: FilterType; label: string; icon: IoniconsName }[] = [
  { key: 'all',    label: 'Tous',    icon: 'layers-outline'        },
  { key: 'pdf',    label: 'PDF',     icon: 'document-text-outline' },
  { key: 'design', label: 'Design',  icon: 'color-palette-outline' },
  { key: 'other',  label: 'Autre',   icon: 'archive-outline'       },
];

// ─── Composant FilterBar ──────────────────────────────────────────────────────
interface FilterBarProps {
  active: FilterType;
  counts: Record<FilterType, number>;
  onChange: (f: FilterType) => void;
}
function FilterBar({ active, counts, onChange }: FilterBarProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={filterStyles.row}
      style={filterStyles.wrap}
    >
      {FILTERS.map((f) => {
        const isActive = f.key === active;
        return (
          <TouchableOpacity
            key={f.key}
            style={[filterStyles.chip, isActive && filterStyles.chipActive]}
            onPress={() => {
              Haptics.selectionAsync();
              onChange(f.key);
            }}
            activeOpacity={0.7}
          >
            <Ionicons
              name={f.icon}
              size={13}
              color={isActive ? '#FFF' : ZephyrColors.textMuted}
            />
            <Text style={[filterStyles.chipText, isActive && filterStyles.chipTextActive]}>
              {f.label}
            </Text>
            {counts[f.key] > 0 && (
              <View style={[filterStyles.count, isActive && filterStyles.countActive]}>
                <Text style={[filterStyles.countText, isActive && filterStyles.countTextActive]}>
                  {counts[f.key]}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const filterStyles = StyleSheet.create({
  wrap: {
    borderBottomWidth: 1,
    borderBottomColor: ZephyrColors.divider,
    backgroundColor: ZephyrColors.surface,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
    backgroundColor: ZephyrColors.bg,
  },
  chipActive: {
    backgroundColor: ZephyrColors.primary,
    borderColor: ZephyrColors.primary,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: ZephyrColors.textMuted,
  },
  chipTextActive: {
    color: '#FFF',
  },
  count: {
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: ZephyrColors.cardBorder,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  countActive: {
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  countText: {
    fontSize: 9,
    fontWeight: '700',
    color: ZephyrColors.textMuted,
  },
  countTextActive: {
    color: '#FFF',
  },
});

// ─── Document Item ────────────────────────────────────────────────────────────
function DocumentItem({ item }: { item: Document }) {
  const { icon, color, bg } = DOC_ICON[item.type];

  const fmtDate = new Date(item.date).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const handleView = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Alert.alert('Voir le fichier', `Ouverture de "${item.name}"…`, [{ text: 'OK' }]);
  };

  const handleDownload = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert('Téléchargement', `"${item.name}" téléchargé avec succès.`, [{ text: 'OK' }]);
  };

  return (
    <View style={styles.docCard}>
      {/* Icône type */}
      <View style={[styles.docIconWrap, { backgroundColor: bg }]}>
        <Ionicons name={icon} size={22} color={color} />
      </View>

      {/* Contenu */}
      <View style={styles.docContent}>
        <View style={styles.docMeta}>
          <View style={[styles.typeBadge, { borderColor: color }]}>
            <Text style={[styles.typeLabel, { color }]}>{TYPE_LABEL[item.type]}</Text>
          </View>
          <Text style={styles.docDate}>{fmtDate}</Text>
        </View>
        <Text style={styles.docName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.docSize}>{item.size}</Text>
      </View>

      {/* Actions */}
      <View style={styles.docActions}>
        <TouchableOpacity style={styles.docAction} onPress={handleView} activeOpacity={0.7}>
          <Ionicons name="eye-outline" size={17} color={ZephyrColors.textMuted} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.docAction} onPress={handleDownload} activeOpacity={0.7}>
          <Ionicons name="download-outline" size={17} color={ZephyrColors.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── Empty state ──────────────────────────────────────────────────────────────
function EmptyState({ filter }: { filter: FilterType }) {
  const label =
    filter === 'all'
      ? 'Aucun fichier livré pour le moment.'
      : 'Aucun fichier dans cette catégorie.';
  return (
    <View style={styles.emptyWrap}>
      <Ionicons name="folder-open-outline" size={44} color={ZephyrColors.cardBorder} />
      <Text style={styles.emptyTitle}>Aucun résultat</Text>
      <Text style={styles.emptyDesc}>{label}</Text>
    </View>
  );
}

// ─── Documents Screen ─────────────────────────────────────────────────────────
export default function DocumentsScreen() {
  const insets = useSafeAreaInsets();
  const { documents } = useApp();

  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [refreshing, setRefreshing] = useState(false);

  // Comptes par catégorie pour les chips
  const counts: Record<FilterType, number> = {
    all:    documents.length,
    pdf:    documents.filter((d) => d.type === 'pdf').length,
    design: documents.filter((d) => d.type === 'figma' || d.type === 'image').length,
    other:  documents.filter((d) => d.type === 'zip'  || d.type === 'doc').length,
  };

  const filtered = applyFilter(documents, activeFilter);

  // Pull-to-refresh — simule un rechargement de 900ms
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 900);
  }, []);

  const renderItem = ({ item }: ListRenderItemInfo<Document>) => (
    <DocumentItem item={item} />
  );

  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Documents</Text>
          <Text style={styles.subtitle}>
            {counts.all} fichier{counts.all > 1 ? 's' : ''} livré{counts.all > 1 ? 's' : ''}
          </Text>
        </View>
      </View>

      {/* ── Filtres ── */}
      <FilterBar
        active={activeFilter}
        counts={counts}
        onChange={setActiveFilter}
      />

      {/* ── Liste ── */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + 100 },
          filtered.length === 0 && styles.listContentEmpty,
        ]}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={<EmptyState filter={activeFilter} />}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={ZephyrColors.primary}
            colors={[ZephyrColors.primary]}
          />
        }
      />
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: ZephyrColors.bg },

  // Header
  header: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 16,
    backgroundColor: ZephyrColors.surface,
    borderBottomWidth: 1,
    borderBottomColor: ZephyrColors.divider,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: ZephyrColors.text,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 13,
    color: ZephyrColors.textMuted,
    marginTop: 3,
  },

  // Liste
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  listContentEmpty: {
    flex: 1,
  },
  separator: { height: 10 },

  // Document card
  docCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ZephyrColors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
    padding: 14,
    gap: 14,
  },
  docIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },
  docContent: { flex: 1, gap: 2 },
  docMeta: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 2 },
  typeBadge: {
    borderRadius: 4,
    borderWidth: 1,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  typeLabel: { fontSize: 9, fontWeight: '800', letterSpacing: 0.5 },
  docDate:   { fontSize: 11, color: ZephyrColors.textMuted },
  docName:   { fontSize: 14, fontWeight: '600', color: ZephyrColors.text },
  docSize:   { fontSize: 11, color: ZephyrColors.textMuted },
  docActions: { flexDirection: 'column', gap: 7 },
  docAction: {
    width: 34,
    height: 34,
    borderRadius: 9,
    backgroundColor: ZephyrColors.bg,
    borderWidth: 1,
    borderColor: ZephyrColors.cardBorder,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Empty state
  emptyWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 80,
    gap: 12,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: ZephyrColors.textSecondary,
  },
  emptyDesc: {
    fontSize: 13,
    color: ZephyrColors.textMuted,
    textAlign: 'center',
    paddingHorizontal: 40,
    lineHeight: 20,
  },
});
