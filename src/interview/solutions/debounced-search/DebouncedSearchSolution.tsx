import React, { memo, useEffect, useMemo, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Avatar, Chip, Divider, Text, useTheme } from 'react-native-paper';

import { AppSearchbar } from '../../../components/AppSearchbar';
import { EmptyState, ErrorState } from '../../../components/StateViews';
import { getErrorMessage, isRequestCancelled } from '../../../services/apiClient';
import { searchUsers } from '../../../services/userService';
import { spacing } from '../../../theme';
import type { User, UserRole } from '../../../types';
import { useDebounce } from './useDebounce';

type RoleFilter = 'all' | UserRole;

const ROLE_FILTERS: { value: RoleFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'admin', label: 'Admin' },
  { value: 'moderator', label: 'Moderator' },
  { value: 'user', label: 'User' },
];

const UserRow = memo(function UserRow({ user }: { user: User }) {
  const { colors } = useTheme();
  return (
    <View style={styles.row}>
      <Avatar.Image size={44} source={{ uri: user.image }} />
      <View style={styles.rowText}>
        <Text variant="titleMedium">{`${user.firstName} ${user.lastName}`}</Text>
        <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
          {user.email}
        </Text>
        {user.company ? (
          <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
            {`${user.company.title} · ${user.role ?? 'user'}`}
          </Text>
        ) : null}
      </View>
    </View>
  );
});

export default function DebouncedSearchSolution() {
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');
  const [results, setResults] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const debouncedQuery = useDebounce(query.trim(), 500);

  useEffect(() => {
    if (!debouncedQuery) {
      setResults([]);
      setError(null);
      setIsLoading(false);
      return;
    }

    // Cancel this request if the query changes before it finishes: avoids stale results (race conditions).
    const controller = new AbortController();
    setIsLoading(true);
    setError(null);

    searchUsers(debouncedQuery, controller.signal)
      .then((users) => setResults(users))
      .catch((requestError) => {
        if (isRequestCancelled(requestError)) return;
        setResults([]);
        setError(getErrorMessage(requestError));
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [debouncedQuery, retryCount]);

  const visibleResults = useMemo(
    () => (roleFilter === 'all' ? results : results.filter((user) => user.role === roleFilter)),
    [results, roleFilter],
  );

  const renderBody = () => {
    if (isLoading) {
      return <ActivityIndicator testID="search-loading" style={styles.loader} size="large" />;
    }
    if (error) {
      return <ErrorState message={error} onRetry={() => setRetryCount((count) => count + 1)} />;
    }
    if (!debouncedQuery) {
      return <EmptyState title="Start typing to search users" message="Try “em”, “john” or “sm”." />;
    }
    return (
      <FlatList
        data={visibleResults}
        keyExtractor={(user) => String(user.id)}
        renderItem={({ item }) => <UserRow user={item} />}
        ItemSeparatorComponent={Divider}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<EmptyState title={`No users match “${debouncedQuery}”`} />}
        contentContainerStyle={visibleResults.length === 0 ? styles.emptyList : undefined}
      />
    );
  };

  return (
    <View style={styles.container}>
      <AppSearchbar placeholder="Search users" value={query} onChangeText={setQuery} style={styles.searchbar} />
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {ROLE_FILTERS.map((filter) => (
            <Chip
              key={filter.value}
              selected={roleFilter === filter.value}
              showSelectedCheck={false}
              mode={roleFilter === filter.value ? 'flat' : 'outlined'}
              onPress={() => setRoleFilter(filter.value)}
            >
              {filter.label}
            </Chip>
          ))}
        </ScrollView>
      </View>
      {debouncedQuery && !isLoading && !error ? (
        <Text variant="labelMedium" style={styles.resultCount}>
          {`${visibleResults.length} results`}
        </Text>
      ) : null}
      <View style={styles.body}>{renderBody()}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchbar: { margin: spacing.lg, marginBottom: spacing.sm },
  filters: { gap: spacing.sm, paddingHorizontal: spacing.lg, paddingBottom: spacing.sm },
  resultCount: { paddingHorizontal: spacing.lg, paddingBottom: spacing.sm },
  body: { flex: 1 },
  loader: { marginTop: spacing.xl },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg },
  rowText: { flex: 1 },
  emptyList: { flexGrow: 1 },
});
