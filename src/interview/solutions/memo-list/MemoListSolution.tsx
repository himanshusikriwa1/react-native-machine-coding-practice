import React, { memo, useCallback, useMemo, useRef, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Button, Divider, Text, TextInput } from 'react-native-paper';

import { spacing } from '../../../theme';
import { MEMO_LIST_ITEMS, type ListItem } from '../../../data/listItems';

interface RowProps {
  item: ListItem;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

/** React.memo: re-render only when item / isFavorite / onToggleFavorite change. */
const Row = memo(function Row({ item, isFavorite, onToggleFavorite }: RowProps) {
  // Counting renders for the demo. (Mutating a ref during render is fine for diagnostics only.)
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <View style={styles.row}>
      <Text style={styles.flex}>{item.name}</Text>
      <Text testID={`renders-${item.id}`} variant="labelSmall">{`renders: ${renderCount.current}`}</Text>
      <Button accessibilityLabel={`Favorite ${item.name}`} onPress={() => onToggleFavorite(item.id)}>
        {isFavorite ? '★' : '☆'}
      </Button>
    </View>
  );
});

export default function MemoListSolution() {
  const [query, setQuery] = useState('');
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(() => new Set());
  const [parentRenders, setParentRenders] = useState(0);

  // useMemo: only re-filter when the query changes, not on every render.
  const visibleItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return normalized ? MEMO_LIST_ITEMS.filter((item) => item.name.toLowerCase().includes(normalized)) : MEMO_LIST_ITEMS;
  }, [query]);

  // useCallback + functional update: the function identity never changes, so memo(Row) works.
  const toggleFavorite = useCallback((id: string) => {
    setFavoriteIds((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: ListItem }) => (
      <Row item={item} isFavorite={favoriteIds.has(item.id)} onToggleFavorite={toggleFavorite} />
    ),
    [favoriteIds, toggleFavorite],
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TextInput mode="outlined" dense placeholder="Filter items" value={query} onChangeText={setQuery} />
        <View style={styles.headerRow}>
          <Text variant="labelMedium">{`Showing ${visibleItems.length} items · ${favoriteIds.size} favorites`}</Text>
          <Button onPress={() => setParentRenders((count) => count + 1)}>Re-render parent</Button>
        </View>
        <Text variant="labelSmall">{`Parent re-renders triggered: ${parentRenders}`}</Text>
      </View>
      <FlatList
        data={visibleItems}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={Divider}
        initialNumToRender={15}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1 },
  header: { padding: spacing.lg, gap: spacing.xs },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', paddingLeft: spacing.lg, gap: spacing.sm },
});
