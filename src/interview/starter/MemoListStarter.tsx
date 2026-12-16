/**
 * DRILL: Optimise a slow list: useMemo, useCallback, React.memo   (Medium · 25 min)
 *
 * This screen WORKS, but every row re-renders whenever anything changes:
 * typing in the filter, pressing "Re-render parent" or favouriting a single row.
 * Watch the "renders: n" counter on each row.
 *
 * Goal: pressing "Re-render parent" re-renders NO rows, and favouriting a row
 * re-renders ONLY that row. Do not change the testIDs or labels.
 *
 * Grade it with:  npm run test:starter -- memoList
 */
import React, { useRef, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Button, Divider, Text, TextInput } from 'react-native-paper';

import { MEMO_LIST_ITEMS, type ListItem } from '../../data/listItems';

function Row({
  item,
  isFavorite,
  onToggleFavorite,
}: {
  item: ListItem;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}) {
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
}

export default function MemoListStarter() {
  const [query, setQuery] = useState('');
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [parentRenders, setParentRenders] = useState(0);

  // Recomputed on every render.
  const visibleItems = MEMO_LIST_ITEMS.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()));

  // A new function on every render.
  const toggleFavorite = (id: string) => {
    setFavoriteIds(favoriteIds.includes(id) ? favoriteIds.filter((favId) => favId !== id) : [...favoriteIds, id]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TextInput mode="outlined" dense placeholder="Filter items" value={query} onChangeText={setQuery} />
        <View style={styles.headerRow}>
          <Text variant="labelMedium">{`Showing ${visibleItems.length} items`}</Text>
          <Button onPress={() => setParentRenders(parentRenders + 1)}>Re-render parent</Button>
        </View>
      </View>
      <FlatList
        data={visibleItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Row item={item} isFavorite={favoriteIds.includes(item.id)} onToggleFavorite={toggleFavorite} />
        )}
        ItemSeparatorComponent={Divider}
        initialNumToRender={15}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1 },
  header: { padding: 16, gap: 4 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', paddingLeft: 16, gap: 8 },
});
