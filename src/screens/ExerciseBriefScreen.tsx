import { Clock, Eye, Play } from 'lucide-react-native';
import React, { useLayoutEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Card, Chip, Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CodeBlock } from '../components/CodeBlock';
import { DifficultyChip } from '../components/DifficultyChip';
import { usePractice } from '../context/PracticeContext';
import { getExercise } from '../interview/questions';
import type { RootScreenProps } from '../navigation/types';
import { spacing } from '../theme';
import { formatSeconds } from '../utils/format';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text variant="titleMedium">{title}</Text>
      {children}
    </View>
  );
}

function BulletList({ items, numbered = false }: { items: string[]; numbered?: boolean }) {
  return (
    <View style={styles.list}>
      {items.map((item, index) => (
        <View key={item} style={styles.listRow}>
          <Text variant="bodyMedium" style={styles.bullet}>
            {numbered ? `${index + 1}.` : '•'}
          </Text>
          <Text variant="bodyMedium" style={styles.flex}>
            {item}
          </Text>
        </View>
      ))}
    </View>
  );
}

/** "src/interview/tests/employeeCrud.test.tsx" -> "employeeCrud" */
function testName(testFile: string): string {
  return testFile.split('/').pop()?.replace('.test.tsx', '') ?? testFile;
}

export default function ExerciseBriefScreen({ navigation, route }: RootScreenProps<'ExerciseBrief'>) {
  const { colors } = useTheme();
  const exercise = getExercise(route.params.exerciseId);
  const { solutionsUnlocked, attempts } = usePractice();
  const [showHints, setShowHints] = useState(false);

  const previousAttempts = attempts.filter((attempt) => attempt.exerciseId === exercise.id).slice(0, 3);

  useLayoutEffect(() => {
    navigation.setOptions({ title: exercise.kind === 'task' ? 'Task brief' : 'Drill brief' });
  }, [navigation, exercise.kind]);

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text variant="headlineSmall">{exercise.title}</Text>
        <View style={styles.metaRow}>
          <DifficultyChip difficulty={exercise.difficulty} />
          <View style={styles.metaRow}>
            <Clock size={16} color={colors.onSurfaceVariant} />
            <Text variant="labelLarge">{`Time limit: ${exercise.timeLimitMinutes} min`}</Text>
          </View>
        </View>
        <View style={styles.chips}>
          {exercise.concepts.map((concept) => (
            <Chip key={concept} compact mode="outlined">
              {concept}
            </Chip>
          ))}
        </View>

        <Section title="Problem statement">
          <Text variant="bodyMedium">{exercise.problemStatement}</Text>
        </Section>

        <Section title="Requirements">
          <BulletList items={exercise.requirements} numbered />
        </Section>

        <Section title="Expected output">
          <BulletList items={exercise.expectedOutput} />
        </Section>

        <Section title="Sample data">
          <CodeBlock code={exercise.sampleData} />
        </Section>

        <Section title="Test contract (keep these exact)">
          <BulletList items={exercise.testContract} />
        </Section>

        <Section title="Where to code">
          <CodeBlock
            code={`# Edit (renders live in the Workspace):\n${exercise.starterFile}\n\n# Grade your code:\nnpm run test:starter -- ${testName(exercise.testFile)}`}
          />
        </Section>

        <Section title="Hints">
          {showHints ? (
            <BulletList items={exercise.hints} />
          ) : (
            <Button mode="text" onPress={() => setShowHints(true)} style={styles.alignStart}>
              Show hints (try without first)
            </Button>
          )}
        </Section>

        {previousAttempts.length > 0 ? (
          <Section title="Your recent attempts">
            {previousAttempts.map((attempt) => (
              <Text key={attempt.finishedAt} variant="bodyMedium">
                {`${new Date(attempt.finishedAt).toLocaleDateString()} · ${formatSeconds(attempt.durationSeconds)} · ${attempt.requirementsMet}/${attempt.requirementsTotal} requirements`}
              </Text>
            ))}
          </Section>
        ) : null}

        {solutionsUnlocked ? (
          <Card mode="outlined">
            <Card.Content>
              <Button
                icon={({ size, color }) => <Eye size={size} color={color} />}
                onPress={() => navigation.navigate('Solution', { exerciseId: exercise.id })}
              >
                View reference solution
              </Button>
            </Card.Content>
          </Card>
        ) : null}
      </ScrollView>

      <View style={[styles.footer, { borderTopColor: colors.outline, backgroundColor: colors.surface }]}>
        <Button
          mode="contained"
          icon={({ size, color }) => <Play size={size} color={color} />}
          onPress={() => navigation.navigate('Workspace', { exerciseId: exercise.id })}
          contentStyle={styles.startButton}
        >
          {`Start attempt · ${exercise.timeLimitMinutes}:00`}
        </Button>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  container: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xl },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  section: { gap: spacing.sm, marginTop: spacing.sm },
  list: { gap: spacing.xs },
  listRow: { flexDirection: 'row', gap: spacing.sm },
  bullet: { width: 20 },
  flex: { flex: 1 },
  alignStart: { alignSelf: 'flex-start' },
  footer: { padding: spacing.lg, borderTopWidth: StyleSheet.hairlineWidth },
  startButton: { paddingVertical: spacing.xs },
});
