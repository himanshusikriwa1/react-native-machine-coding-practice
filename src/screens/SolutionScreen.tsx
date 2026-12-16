import { Lock } from 'lucide-react-native';
import React, { useLayoutEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ErrorBoundary } from '../components/ErrorBoundary';
import { usePractice } from '../context/PracticeContext';
import { getExercise } from '../interview/questions';
import { SOLUTION_COMPONENTS, SOLUTION_FOLDERS } from '../interview/solutions';
import type { RootScreenProps } from '../navigation/types';
import { spacing } from '../theme';

export default function SolutionScreen({ navigation, route }: RootScreenProps<'Solution'>) {
  const { colors } = useTheme();
  const { solutionsUnlocked } = usePractice();
  const exercise = getExercise(route.params.exerciseId);
  const Solution = SOLUTION_COMPONENTS[exercise.id];

  useLayoutEffect(() => {
    navigation.setOptions({ title: exercise.screenName });
  }, [navigation, exercise.screenName]);

  if (!solutionsUnlocked) {
    return (
      <View style={styles.locked}>
        <Lock size={36} color={colors.onSurfaceVariant} />
        <Text variant="titleMedium">Solutions are hidden</Text>
        <Text variant="bodyMedium" style={styles.center}>
          Turn on "Reveal solutions" in your profile to view the reference implementation.
        </Text>
        <Button mode="contained" onPress={() => navigation.navigate('Profile')}>
          Open Profile
        </Button>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <View style={[styles.banner, { backgroundColor: colors.secondaryContainer }]}>
        <Text variant="labelMedium" style={{ color: colors.onSecondaryContainer }}>
          {`Reference solution · ${SOLUTION_FOLDERS[exercise.id]}`}
        </Text>
      </View>
      <View style={styles.screen}>
        <ErrorBoundary>
          <Solution />
        </ErrorBoundary>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  banner: { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
  locked: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md, padding: spacing.xl },
  center: { textAlign: 'center' },
});
