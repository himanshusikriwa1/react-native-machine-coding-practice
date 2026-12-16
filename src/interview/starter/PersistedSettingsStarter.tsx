/**
 * DRILL: AsyncStorage: persisted settings form   (Easy · 20 min)
 * Grade it with:  npm run test:starter -- persistedSettings
 *
 * TODO 1: On mount, load settings JSON from AsyncStorage (SETTINGS_STORAGE_KEY), merged with
 *         DEFAULT_SETTINGS. Show a loading state until done.
 * TODO 2: Form: TextInput testID "settings-name-input" (display name) and a Switch with
 *         accessibilityLabel "Enable notifications".
 * TODO 3: "Save settings" writes JSON to AsyncStorage and shows "Settings saved".
 *         Show "Unsaved changes" when the form differs from what is stored.
 * TODO 4: "Reset settings" removes the key and restores defaults.
 * TODO 5: Handle storage errors with a readable message.
 */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

// import AsyncStorage from '@react-native-async-storage/async-storage';

export const SETTINGS_STORAGE_KEY = '@practice/settings';

export interface Settings {
  displayName: string;
  notificationsEnabled: boolean;
}

export const DEFAULT_SETTINGS: Settings = { displayName: '', notificationsEnabled: true };

export default function PersistedSettingsStarter() {
  return (
    <View style={styles.container}>
      <Text variant="titleMedium">Persisted settings: start coding here</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});
