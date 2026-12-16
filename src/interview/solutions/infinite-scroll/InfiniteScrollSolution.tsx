import React, { memo, useCallback, useRef, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Switch, Text, useTheme } from 'react-native-paper';

import { ErrorState, LoadingState } from '../../../components/StateViews';
import { FEED_TOTAL_ITEMS, fetchFeedPage } from '../../../services/feedService';
import { spacing } from '../../../theme';
import type { FeedItem } from '../../../types';
import { useCursorPagination } from './useCursorPagination';

const ROW_HEIGHT = 72;

const FeedRow = memo(function FeedRow({ item }: { item: FeedItem }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.outlineVariant }]}>
      <Text variant="titleMedium">{item.title}</Text>
      <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
        {`by ${item.author} · ${new Date(item.createdAt).toDateString()}`}
      </Text>
    </View>
  );
});

export default function InfiniteScrollSolution() {
  const [isFlakyNetwork, setIsFlakyNetwork] = useState(false);
  const requestCountRef = useRef(0);

  const fetchPage = useCallback(
    (cursor: string | null) => {
      requestCountRef.current += 1;
      return fetchFeedPage({ cursor, failureRate: isFlakyNetwork ? 0.4 : 0 });
    },
    [isFlakyNetwork],
  );

  const { items, hasMore, error, isInitialLoading, isLoadingMore, isRefreshing, loadMore, refresh, retry } =
    useCursorPagination(fetchPage);

  const renderItem = useCallback(({ item }: { item: FeedItem }) => <FeedRow item={item} />, []);

  // Fixed-height rows: FlatList can skip measuring them.
  const getItemLayout = useCallback(
    (_data: ArrayLike<FeedItem> | null | undefined, index: number) => ({
      length: ROW_HEIGHT,
      offset: ROW_HEIGHT * index,
      index,
    }),
    [],
  );

  const renderFooter = () => {
    if (isLoadingMore) return <ActivityIndicator testID="feed-loading-more" style={styles.footer} />;
    if (error && items.length > 0) {
      return (
        <View style={styles.footer}>
          <Text style={styles.footerText}>{error}</Text>
          <Button onPress={retry}>Retry</Button>
        </View>
      );
    }
    if (!hasMore && items.length > 0) {
      return <Text style={[styles.footer, styles.footerText]}>You've reached the end</Text>;
    }
    return null;
  };

  if (isInitialLoading) return <LoadingState label="Loading feed..." />;
  if (error && items.length === 0) return <ErrorState message={error} onRetry={retry} />;

  return (
    <View style={styles.container}>
      <View style={styles.toolbar}>
        <Text variant="labelLarge">{`Loaded ${items.length} of ${FEED_TOTAL_ITEMS} · API calls: ${requestCountRef.current}`}</Text>
        <View style={styles.switchRow}>
          <Text variant="labelMedium">Flaky network</Text>
          <Switch value={isFlakyNetwork} onValueChange={setIsFlakyNetwork} />
        </View>
      </View>
      <FlatList
        testID="feed-list"
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        getItemLayout={getItemLayout}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        refreshing={isRefreshing}
        onRefresh={refresh}
        ListFooterComponent={renderFooter}
        initialNumToRender={12}
        maxToRenderPerBatch={10}
        windowSize={7}
        removeClippedSubviews
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  toolbar: { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, gap: spacing.xs },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  row: {
    height: ROW_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  footer: { padding: spacing.lg, alignItems: 'center' },
  footerText: { textAlign: 'center', opacity: 0.7 },
});
