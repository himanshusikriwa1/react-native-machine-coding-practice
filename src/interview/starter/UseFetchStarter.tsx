/**
 * DRILL: useFetch: demo screen. Implement the hook in ./useFetch.ts first.
 * Then show a random quote from GET /quotes/random -> { id, quote, author }
 * with loading, error + "Retry", and a "New quote" button (refetch).
 */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';

import { useFetch } from './useFetch';

interface Quote {
  id: number;
  quote: string;
  author: string;
}

export default function UseFetchStarter() {
  const { data, isLoading, error, refetch } = useFetch<Quote>('/quotes/random');

  return (
    <View style={styles.container}>
      <Text>{isLoading ? 'Loading...' : error ?? data?.quote ?? 'TODO: implement useFetch'}</Text>
      <Button mode="contained" onPress={refetch}>
        New quote
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 16, justifyContent: 'center' },
});
