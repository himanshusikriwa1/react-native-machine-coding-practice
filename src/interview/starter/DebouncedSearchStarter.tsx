/**
 * TASK 2: Debounced Search & Filters   (Medium · 45 min)
 * Full brief: open the task in the app, or src/interview/questions/debouncedSearch.ts
 *
 * API already available (do NOT change it):
 *   searchUsers(query: string, signal?: AbortSignal): Promise<User[]>   from services/userService
 *   getErrorMessage(error), isRequestCancelled(error)                  from services/apiClient
 *
 * Grade it with:  npm run test:starter -- debouncedSearch
 */
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

import { AppSearchbar } from '../../components/AppSearchbar';
// import { searchUsers } from '../../services/userService';
// import { getErrorMessage, isRequestCancelled } from '../../services/apiClient';
// import type { User } from '../../types';

// TODO 1: Write a reusable useDebounce(value, delayMs) hook (500 ms here).
// TODO 2: Call searchUsers only with the debounced, trimmed query. Empty query = no request.
// TODO 3: Loading indicator (testID "search-loading"), results list, empty state, error + "Retry".
// TODO 4: Cancel the previous request when the query changes (AbortController).
// TODO 5: Role filter chips (All / Admin / Moderator / User), applied client-side.

export default function DebouncedSearchStarter() {
  const [query, setQuery] = useState('');

  return (
    <View style={styles.container}>
      <AppSearchbar placeholder="Search users" value={query} onChangeText={setQuery} />
      <Text variant="bodyMedium">Start typing to search users</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
});
