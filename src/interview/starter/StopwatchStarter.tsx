/**
 * DRILL: Stopwatch: useState, useEffect, useRef   (Easy · 20 min)
 * Grade it with:  npm run test:starter -- stopwatch
 */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';

// TODO 1: Track elapsed milliseconds; display as "mm:ss.t" in a Text with testID "stopwatch-display".
// TODO 2: "Start" / "Pause" (same button toggles), "Lap" (only while running), "Reset".
// TODO 3: Store the interval id in a useRef, not in state. Why?
// TODO 4: Clear the interval when the component unmounts.
// TODO 5: Laps list: "Lap 1", "Lap 2"... newest first, each with its time.

export default function StopwatchStarter() {
  return (
    <View style={styles.container}>
      <Text testID="stopwatch-display" variant="displayMedium">
        00:00.0
      </Text>
      <Button mode="contained" onPress={() => {}}>
        Start
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 16, alignItems: 'center' },
});
