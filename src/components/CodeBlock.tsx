import React from 'react';
import { Platform, ScrollView, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';

import { spacing } from '../theme';

export function CodeBlock({ code }: { code: string }) {
  return (
    <ScrollView horizontal style={styles.container} contentContainerStyle={styles.content}>
      <Text selectable style={styles.code}>
        {code}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#0F172A', borderRadius: 8 },
  content: { padding: spacing.md },
  code: {
    color: '#E2E8F0',
    fontSize: 12,
    lineHeight: 18,
    fontFamily: Platform.select({ ios: 'Menlo', default: 'monospace' }),
  },
});
