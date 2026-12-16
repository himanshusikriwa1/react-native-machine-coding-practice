import React, { useEffect, useRef, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Button, Divider, Text } from 'react-native-paper';

import { spacing } from '../../../theme';

/** 61_500 -> "01:01.5" */
export function formatStopwatch(totalMs: number): string {
  const minutes = Math.floor(totalMs / 60_000);
  const seconds = Math.floor((totalMs % 60_000) / 1000);
  const tenths = Math.floor((totalMs % 1000) / 100);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${tenths}`;
}

export default function StopwatchSolution() {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);

  // Refs: values that must survive re-renders but must NOT trigger one.
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef(0);

  const stopInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const start = () => {
    if (isRunning) return;
    // Derive elapsed time from Date.now(): setInterval drifts, the clock doesn't.
    startTimeRef.current = Date.now() - elapsedMs;
    intervalRef.current = setInterval(() => setElapsedMs(Date.now() - startTimeRef.current), 100);
    setIsRunning(true);
  };

  const pause = () => {
    stopInterval();
    setIsRunning(false);
  };

  const reset = () => {
    pause();
    setElapsedMs(0);
    setLaps([]);
  };

  const lap = () => setLaps((previous) => [elapsedMs, ...previous]);

  // Cleanup on unmount, or the interval keeps running (memory leak + setState on unmounted component).
  useEffect(() => stopInterval, []);

  return (
    <View style={styles.container}>
      <Text testID="stopwatch-display" variant="displayMedium" style={styles.display}>
        {formatStopwatch(elapsedMs)}
      </Text>
      <View style={styles.actions}>
        <Button mode="contained" onPress={isRunning ? pause : start}>
          {isRunning ? 'Pause' : 'Start'}
        </Button>
        <Button mode="outlined" onPress={lap} disabled={!isRunning}>
          Lap
        </Button>
        <Button onPress={reset}>Reset</Button>
      </View>
      <FlatList
        data={laps}
        keyExtractor={(_lapTime, index) => String(laps.length - index)}
        ItemSeparatorComponent={Divider}
        renderItem={({ item, index }) => (
          <View style={styles.lapRow}>
            <Text>{`Lap ${laps.length - index}`}</Text>
            <Text>{formatStopwatch(item)}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg },
  display: { textAlign: 'center', fontVariant: ['tabular-nums'], marginVertical: spacing.xl },
  actions: { flexDirection: 'row', justifyContent: 'center', gap: spacing.sm, marginBottom: spacing.lg },
  lapRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.md },
});
