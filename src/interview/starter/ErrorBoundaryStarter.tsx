/**
 * DRILL: Error boundary   (Medium · 20 min)
 * Grade it with:  npm run test:starter -- errorBoundary
 *
 * BuggyCounter below throws while rendering when the count reaches 3.
 * Right now that crash is caught by the app's outer boundary and the whole screen is replaced.
 *
 * TODO 1: Write a class component error boundary (getDerivedStateFromError + componentDidCatch).
 * TODO 2: Wrap ONLY BuggyCounter. Fallback shows "Something went wrong", the error message
 *         and a "Try again" button that resets the boundary (count starts again at 0).
 * TODO 3: Report caught errors to the parent and show "Errors caught: <n>" OUTSIDE the boundary.
 * Bonus: explain why an error thrown inside onPress would NOT be caught.
 */
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';

export function BuggyCounter() {
  const [count, setCount] = useState(0);
  if (count === 3) {
    throw new Error('Counter crashed at 3');
  }
  return (
    <View style={styles.counter}>
      <Text variant="headlineMedium">{`Count: ${count}`}</Text>
      <Button mode="contained" onPress={() => setCount((value) => value + 1)}>
        Increment
      </Button>
    </View>
  );
}

export default function ErrorBoundaryStarter() {
  return (
    <View style={styles.container}>
      <BuggyCounter />
      <Text variant="labelLarge">Errors caught: 0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 16 },
  counter: { alignItems: 'center', gap: 12 },
});
