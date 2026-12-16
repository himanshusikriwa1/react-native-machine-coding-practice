import { ClipboardList, Flag, Pause, Play, Square, SquareCheck } from 'lucide-react-native';
import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Dialog, Modal, Portal, Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ErrorBoundary } from '../components/ErrorBoundary';
import { usePractice } from '../context/PracticeContext';
import { useCountdown } from '../hooks/useCountdown';
import { getExercise } from '../interview/questions';
import { STARTER_COMPONENTS } from '../interview/starter';
import type { RootScreenProps } from '../navigation/types';
import { spacing } from '../theme';
import { formatSeconds } from '../utils/format';

export default function WorkspaceScreen({ navigation, route }: RootScreenProps<'Workspace'>) {
  const { colors } = useTheme();
  const exercise = getExercise(route.params.exerciseId);
  const Starter = STARTER_COMPONENTS[exercise.id];
  const { recordAttempt } = usePractice();

  const timer = useCountdown(exercise.timeLimitMinutes * 60);
  const { start } = timer;
  const [completedRequirements, setCompletedRequirements] = useState<Set<number>>(() => new Set());
  const [isBriefVisible, setIsBriefVisible] = useState(false);
  const [isFinishVisible, setIsFinishVisible] = useState(false);

  useLayoutEffect(() => {
    navigation.setOptions({ title: exercise.title });
  }, [navigation, exercise.title]);

  // The clock starts as soon as you enter the workspace, like a real interview.
  useEffect(() => {
    start();
  }, [start]);

  const toggleRequirement = (index: number) => {
    setCompletedRequirements((previous) => {
      const next = new Set(previous);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const openFinishDialog = () => {
    timer.pause();
    setIsFinishVisible(true);
  };

  const saveAttempt = () => {
    recordAttempt({
      exerciseId: exercise.id,
      finishedAt: Date.now(),
      durationSeconds: timer.elapsedSeconds,
      requirementsMet: completedRequirements.size,
      requirementsTotal: exercise.requirements.length,
    });
    setIsFinishVisible(false);
    navigation.goBack();
  };

  const timerColor = timer.isExpired ? colors.error : timer.remainingSeconds < 300 ? '#B45309' : colors.onSurface;

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <View style={[styles.toolbar, { backgroundColor: colors.surface, borderBottomColor: colors.outline }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={timer.isRunning ? 'Pause timer' : 'Resume timer'}
          onPress={timer.isRunning ? timer.pause : timer.start}
          disabled={timer.isExpired}
          style={styles.timer}
        >
          {timer.isRunning ? <Pause size={18} color={timerColor} /> : <Play size={18} color={timerColor} />}
          <Text variant="titleLarge" style={[styles.timerText, { color: timerColor }]}>
            {formatSeconds(timer.remainingSeconds)}
          </Text>
        </Pressable>
        <View style={styles.toolbarActions}>
          <Button
            compact
            icon={({ size, color }) => <ClipboardList size={size} color={color} />}
            onPress={() => setIsBriefVisible(true)}
          >
            {`Brief ${completedRequirements.size}/${exercise.requirements.length}`}
          </Button>
          <Button compact mode="contained" icon={({ size, color }) => <Flag size={size} color={color} />} onPress={openFinishDialog}>
            Finish
          </Button>
        </View>
      </View>

      {timer.isExpired ? (
        <View style={[styles.expired, { backgroundColor: colors.errorContainer }]}>
          <Text style={{ color: colors.onErrorContainer }}>Time's up! Wrap up and press Finish.</Text>
        </View>
      ) : null}

      <View style={styles.workspace}>
        {/* Your starter code renders here. A crash shows a fallback instead of killing the app. */}
        <ErrorBoundary title="Your code crashed">
          <Starter />
        </ErrorBoundary>
      </View>

      <Portal>
        <Modal
          visible={isBriefVisible}
          onDismiss={() => setIsBriefVisible(false)}
          contentContainerStyle={[styles.modal, { backgroundColor: colors.surface }]}
        >
          <Text variant="titleLarge">Requirements checklist</Text>
          <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
            Tick what you have finished. This is your self-assessment.
          </Text>
          <ScrollView style={styles.modalList}>
            {exercise.requirements.map((requirement, index) => {
              const isDone = completedRequirements.has(index);
              const Icon = isDone ? SquareCheck : Square;
              return (
                <Pressable
                  key={requirement}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: isDone }}
                  onPress={() => toggleRequirement(index)}
                  style={styles.requirement}
                >
                  <Icon size={22} color={isDone ? colors.primary : colors.onSurfaceVariant} />
                  <Text variant="bodyMedium" style={styles.flex}>
                    {requirement}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
          <Button mode="contained" onPress={() => setIsBriefVisible(false)}>
            Back to code
          </Button>
        </Modal>

        <Dialog visible={isFinishVisible} onDismiss={() => setIsFinishVisible(false)}>
          <Dialog.Title>Finish attempt?</Dialog.Title>
          <Dialog.Content style={styles.dialogContent}>
            <Text>{`Time used: ${formatSeconds(timer.elapsedSeconds)} of ${exercise.timeLimitMinutes}:00`}</Text>
            <Text>{`Requirements met: ${completedRequirements.size}/${exercise.requirements.length}`}</Text>
            <Text variant="bodySmall">Tip: run the automated tests before you finish.</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button
              onPress={() => {
                setIsFinishVisible(false);
                if (!timer.isExpired) timer.start();
              }}
            >
              Keep coding
            </Button>
            <Button onPress={saveAttempt}>Save attempt</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  timer: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  timerText: { fontVariant: ['tabular-nums'] },
  toolbarActions: { flexDirection: 'row', gap: spacing.xs },
  expired: { padding: spacing.sm, alignItems: 'center' },
  workspace: { flex: 1 },
  modal: { margin: spacing.lg, padding: spacing.lg, borderRadius: 16, gap: spacing.sm, maxHeight: '85%' },
  modalList: { flexGrow: 0 },
  requirement: { flexDirection: 'row', gap: spacing.sm, paddingVertical: spacing.sm },
  flex: { flex: 1 },
  dialogContent: { gap: spacing.xs },
});
