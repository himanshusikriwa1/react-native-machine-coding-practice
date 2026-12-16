/**
 * TASK 3: Infinite Scrolling with cursor pagination   (Hard · 45 min)
 * Full brief: open the task in the app, or src/interview/questions/infiniteScroll.ts
 *
 * Mock API already available (offline, ~800 ms latency, 95 items, 15 per page):
 *   fetchFeedPage({ cursor, limit?, failureRate? }): Promise<{ items, nextCursor, hasMore }>
 *   from services/feedService
 *
 * Grade it with:  npm run test:starter -- infiniteScroll
 */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

// import { fetchFeedPage } from '../../services/feedService';
// import type { FeedItem } from '../../types';

// TODO 1: Load the first page (cursor = null) on mount; show a loading state.
// TODO 2: FlatList (testID "feed-list") rendering each item's title.
// TODO 3: onEndReached -> load the next page using nextCursor; append the items.
// TODO 4: Never fire a second request while one is in flight (onEndReached fires repeatedly!).
// TODO 5: Stop when hasMore === false and show "You've reached the end".
// TODO 6: Pull-to-refresh (refreshing / onRefresh) reloads from the first page.
// TODO 7: Errors: show the message and a "Retry" button.

export default function InfiniteScrollStarter() {
  return (
    <View style={styles.container}>
      <Text variant="titleMedium">Infinite scroll: start coding here</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});
