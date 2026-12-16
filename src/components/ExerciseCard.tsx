import { CircleCheck, Clock } from 'lucide-react-native';
import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Text, useTheme } from 'react-native-paper';

import type { Attempt } from '../context/PracticeContext';
import { EXERCISE_ICONS } from '../interview/icons';
import type { Exercise } from '../interview/types';
import { spacing } from '../theme';
import { formatSeconds } from '../utils/format';
import { DifficultyChip } from './DifficultyChip';

interface ExerciseCardProps {
  exercise: Exercise;
  lastAttempt?: Attempt;
  onPress: (exercise: Exercise) => void;
}

export const ExerciseCard = memo(function ExerciseCard({ exercise, lastAttempt, onPress }: ExerciseCardProps) {
  const { colors } = useTheme();
  const Icon = EXERCISE_ICONS[exercise.id];

  return (
    <Card mode="elevated" style={styles.card} onPress={() => onPress(exercise)} accessibilityLabel={`Open ${exercise.title}`}>
      <Card.Content style={styles.content}>
        <View style={[styles.iconBox, { backgroundColor: colors.primaryContainer }]}>
          <Icon size={22} color={colors.primary} />
        </View>
        <View style={styles.body}>
          <Text variant="titleMedium">{exercise.title}</Text>
          <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }} numberOfLines={2}>
            {exercise.summary}
          </Text>
          <View style={styles.meta}>
            <DifficultyChip difficulty={exercise.difficulty} />
            <View style={styles.metaItem}>
              <Clock size={14} color={colors.onSurfaceVariant} />
              <Text variant="labelSmall">{`${exercise.timeLimitMinutes} min`}</Text>
            </View>
            {lastAttempt ? (
              <View style={styles.metaItem}>
                <CircleCheck size={14} color={colors.secondary} />
                <Text variant="labelSmall" style={{ color: colors.secondary }}>
                  {`Last: ${formatSeconds(lastAttempt.durationSeconds)} · ${lastAttempt.requirementsMet}/${lastAttempt.requirementsTotal}`}
                </Text>
              </View>
            ) : null}
          </View>
        </View>
      </Card.Content>
    </Card>
  );
});

const styles = StyleSheet.create({
  card: { marginHorizontal: spacing.lg, marginBottom: spacing.md },
  content: { flexDirection: 'row', gap: spacing.md },
  iconBox: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1, gap: 2 },
  meta: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: spacing.md, marginTop: spacing.xs },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
});
