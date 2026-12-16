import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

import type { Difficulty } from '../interview/types';
import { difficultyColors } from '../theme';

export function DifficultyChip({ difficulty }: { difficulty: Difficulty }) {
  const palette = difficultyColors[difficulty];
  return (
    <View style={[styles.chip, { backgroundColor: palette.background }]}>
      <Text variant="labelSmall" style={{ color: palette.text }}>
        {difficulty}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
});
