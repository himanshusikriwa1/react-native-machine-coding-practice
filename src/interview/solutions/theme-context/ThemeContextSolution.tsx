import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { spacing } from '../../../theme';
import { ThemeProvider, useAppTheme } from './ThemeContext';

// Three levels deep, and no theme props are passed down: every component reads the context.

function ThemeToggleButton() {
  const { mode, palette, toggleTheme } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={toggleTheme}
      style={[styles.button, { backgroundColor: palette.accent }]}
    >
      <Text style={styles.buttonText}>{mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}</Text>
    </Pressable>
  );
}

function SettingsCard() {
  const { palette } = useAppTheme();
  return (
    <View style={[styles.card, { backgroundColor: palette.surface }]}>
      <Text style={[styles.cardTitle, { color: palette.text }]}>Appearance</Text>
      <ThemeToggleButton />
    </View>
  );
}

function ThemedScreen() {
  const { mode, palette } = useAppTheme();
  return (
    <View testID="themed-screen" style={[styles.screen, { backgroundColor: palette.background }]}>
      <Text style={[styles.heading, { color: palette.text }]}>{`Current theme: ${mode}`}</Text>
      <SettingsCard />
    </View>
  );
}

export default function ThemeContextSolution() {
  return (
    <ThemeProvider>
      <ThemedScreen />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: spacing.lg, gap: spacing.lg },
  heading: { fontSize: 20, fontWeight: '600' },
  card: { borderRadius: 12, padding: spacing.lg, gap: spacing.md },
  cardTitle: { fontSize: 16, fontWeight: '600' },
  button: { borderRadius: 8, padding: spacing.md, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: '600' },
});
