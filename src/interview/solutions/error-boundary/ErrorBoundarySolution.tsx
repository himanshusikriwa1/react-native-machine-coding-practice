import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Card, Text } from 'react-native-paper';

import { spacing } from '../../../theme';

interface BoundaryProps {
  children: React.ReactNode;
  /** Render prop: lets the parent decide what the fallback looks like. */
  fallback: (error: Error, reset: () => void) => React.ReactNode;
  onError?: (error: Error) => void;
}

interface BoundaryState {
  error: Error | null;
}

/**
 * Catches errors thrown while RENDERING its children (and in their lifecycle methods).
 * It does NOT catch errors in event handlers, async code (promises, setTimeout) or in itself.
 */
export class DrillErrorBoundary extends React.Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): BoundaryState {
    return { error }; // switch to the fallback on the next render
  }

  componentDidCatch(error: Error) {
    this.props.onError?.(error); // side effects (logging / crash reporting) go here
  }

  reset = () => this.setState({ error: null });

  render() {
    if (this.state.error) return this.props.fallback(this.state.error, this.reset);
    return this.props.children;
  }
}

/** Throws during render when the count reaches 3. */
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

export default function ErrorBoundarySolution() {
  const [errorLog, setErrorLog] = useState<string[]>([]);

  return (
    <View style={styles.container}>
      <Text variant="bodyMedium">The counter throws when it reaches 3. The boundary keeps the rest of the screen alive.</Text>
      <Card mode="outlined">
        <Card.Content>
          <DrillErrorBoundary
            onError={(error) => setErrorLog((log) => [...log, error.message])}
            fallback={(error, reset) => (
              <View style={styles.fallback}>
                <Text variant="titleMedium">Something went wrong</Text>
                <Text variant="bodyMedium">{error.message}</Text>
                <Button mode="contained" onPress={reset}>
                  Try again
                </Button>
              </View>
            )}
          >
            <BuggyCounter />
          </DrillErrorBoundary>
        </Card.Content>
      </Card>
      <Text variant="labelLarge">{`Errors caught: ${errorLog.length}`}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg, gap: spacing.lg },
  counter: { alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md },
  fallback: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.md },
});
