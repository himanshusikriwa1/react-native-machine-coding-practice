import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Card, Text } from 'react-native-paper';

import { ErrorState } from '../../../components/StateViews';
import { spacing } from '../../../theme';
import { useFetch } from './useFetch';

interface Quote {
  id: number;
  quote: string;
  author: string;
}

export default function UseFetchSolution() {
  const { data, error, isLoading, refetch } = useFetch<Quote>('/quotes/random');

  if (error) return <ErrorState message={error} onRetry={refetch} />;

  return (
    <View style={styles.container}>
      <Card mode="elevated">
        <Card.Content style={styles.content}>
          {isLoading || !data ? (
            <ActivityIndicator testID="quote-loading" />
          ) : (
            <>
              <Text variant="titleLarge">{`“${data.quote}”`}</Text>
              <Text variant="labelLarge">{`— ${data.author}`}</Text>
            </>
          )}
        </Card.Content>
      </Card>
      <Button mode="contained" onPress={refetch} disabled={isLoading}>
        New quote
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg, gap: spacing.lg, justifyContent: 'center' },
  content: { gap: spacing.md, minHeight: 120, justifyContent: 'center' },
});
