import { ChevronRight, Lock, UserRound } from 'lucide-react-native';
import React, { useCallback, useLayoutEffect, useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Card, Divider, IconButton, List, Text, useTheme } from 'react-native-paper';

import { ExerciseCard } from '../components/ExerciseCard';
import { usePractice, type Attempt } from '../context/PracticeContext';
import { ALL_EXERCISES, CONCEPT_MAP, DRILLS, TASKS, getExercise } from '../interview/questions';
import type { Exercise } from '../interview/types';
import type { RootScreenProps } from '../navigation/types';
import { spacing } from '../theme';

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  const { colors } = useTheme();
  return (
    <View style={styles.sectionTitle}>
      <Text variant="titleLarge">{title}</Text>
      {subtitle ? (
        <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

function StatTile({ label, value }: { label: string; value: string }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.statTile, { backgroundColor: colors.primaryContainer }]}>
      <Text variant="headlineSmall" style={{ color: colors.onPrimaryContainer }}>
        {value}
      </Text>
      <Text variant="labelSmall" style={{ color: colors.onPrimaryContainer }}>
        {label}
      </Text>
    </View>
  );
}

export default function DashboardScreen({ navigation }: RootScreenProps<'Dashboard'>) {
  const { colors } = useTheme();
  const { attempts, solutionsUnlocked } = usePractice();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <IconButton
          accessibilityLabel="Open profile"
          icon={({ size, color }) => <UserRound size={size} color={color} />}
          onPress={() => navigation.navigate('Profile')}
        />
      ),
    });
  }, [navigation]);

  // attempts are newest first, so the first match is the latest attempt.
  const lastAttemptById = useMemo(() => {
    const map = new Map<string, Attempt>();
    for (const attempt of attempts) if (!map.has(attempt.exerciseId)) map.set(attempt.exerciseId, attempt);
    return map;
  }, [attempts]);

  const tasksAttempted = TASKS.filter((task) => lastAttemptById.has(task.id)).length;
  const drillsAttempted = DRILLS.filter((drill) => lastAttemptById.has(drill.id)).length;
  const practiceMinutes = Math.round(attempts.reduce((sum, attempt) => sum + attempt.durationSeconds, 0) / 60);

  const openExercise = useCallback(
    (exercise: Exercise) => navigation.navigate('ExerciseBrief', { exerciseId: exercise.id }),
    [navigation],
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.hero}>
        <Text variant="headlineSmall">Interview mode</Text>
        <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
          Pick a task, read the brief, start the timer and build it in the starter file. Solutions stay hidden.
        </Text>
        <View style={styles.stats}>
          <StatTile label="Tasks attempted" value={`${tasksAttempted}/${TASKS.length}`} />
          <StatTile label="Drills attempted" value={`${drillsAttempted}/${DRILLS.length}`} />
          <StatTile label="Minutes practised" value={String(practiceMinutes)} />
        </View>
      </View>

      <SectionTitle title="Machine coding tasks" subtitle="45–60 minute interview problems" />
      {TASKS.map((task) => (
        <ExerciseCard key={task.id} exercise={task} lastAttempt={lastAttemptById.get(task.id)} onPress={openExercise} />
      ))}

      <SectionTitle title="Concept drills" subtitle="20–30 minute focused exercises" />
      {DRILLS.map((drill) => (
        <ExerciseCard key={drill.id} exercise={drill} lastAttempt={lastAttemptById.get(drill.id)} onPress={openExercise} />
      ))}

      <SectionTitle title="Reference app" subtitle="Finished screens: the completed solutions" />
      {solutionsUnlocked ? (
        <Card mode="outlined" style={styles.card}>
          {ALL_EXERCISES.map((exercise, index) => (
            <View key={exercise.id}>
              {index > 0 ? <Divider /> : null}
              <List.Item
                title={exercise.screenName}
                description={exercise.kind === 'task' ? 'Task solution' : 'Drill solution'}
                right={(props) => <ChevronRight {...props} size={20} color={colors.onSurfaceVariant} />}
                onPress={() => navigation.navigate('Solution', { exerciseId: exercise.id })}
              />
            </View>
          ))}
        </Card>
      ) : (
        <Card mode="outlined" style={styles.card}>
          <Card.Content style={styles.locked}>
            <Lock size={28} color={colors.onSurfaceVariant} />
            <Text variant="titleMedium">Solutions are hidden</Text>
            <Text variant="bodySmall" style={styles.centerText}>
              Attempt the tasks first. You can reveal the reference screens from your profile.
            </Text>
            <Button mode="outlined" onPress={() => navigation.navigate('Profile')}>
              Open Profile
            </Button>
          </Card.Content>
        </Card>
      )}

      <SectionTitle title="Concept map" subtitle="Where each React Native concept is practised" />
      <Card mode="outlined" style={styles.card}>
        <Card.Content style={styles.conceptList}>
          {CONCEPT_MAP.map(({ concept, exerciseIds }) => (
            <View key={concept} style={styles.conceptRow}>
              <Text variant="labelLarge" style={styles.conceptName}>
                {concept}
              </Text>
              <Text variant="bodySmall" style={[styles.flex, { color: colors.onSurfaceVariant }]}>
                {exerciseIds.map((id) => getExercise(id).title).join(', ')}
              </Text>
            </View>
          ))}
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingBottom: spacing.xl },
  hero: { padding: spacing.lg, gap: spacing.sm },
  stats: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm },
  statTile: { flex: 1, borderRadius: 12, padding: spacing.md },
  sectionTitle: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.md },
  card: { marginHorizontal: spacing.lg },
  locked: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.md },
  centerText: { textAlign: 'center' },
  conceptList: { gap: spacing.sm },
  conceptRow: { flexDirection: 'row', gap: spacing.md },
  conceptName: { width: 130 },
  flex: { flex: 1 },
});
