import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Card, HelperText, Switch, Text, TextInput } from 'react-native-paper';

import { LoadingState } from '../../../components/StateViews';
import { spacing } from '../../../theme';

export const SETTINGS_STORAGE_KEY = '@practice/settings';

export interface Settings {
  displayName: string;
  notificationsEnabled: boolean;
}

export const DEFAULT_SETTINGS: Settings = { displayName: '', notificationsEnabled: true };

export default function PersistedSettingsSolution() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [savedSettings, setSavedSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [isLoading, setIsLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(SETTINGS_STORAGE_KEY)
      .then((stored) => {
        if (!stored) return;
        // Merge with defaults so a newly added setting still gets a value.
        const restored = { ...DEFAULT_SETTINGS, ...(JSON.parse(stored) as Partial<Settings>) };
        setSettings(restored);
        setSavedSettings(restored);
      })
      .catch(() => setError('Could not load your settings.'))
      .finally(() => setIsLoading(false));
  }, []);

  const hasUnsavedChanges =
    settings.displayName !== savedSettings.displayName ||
    settings.notificationsEnabled !== savedSettings.notificationsEnabled;

  const updateSettings = (changes: Partial<Settings>) => {
    setSettings((previous) => ({ ...previous, ...changes }));
    setStatusMessage(null);
  };

  const save = async () => {
    try {
      await AsyncStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
      setSavedSettings(settings);
      setStatusMessage('Settings saved');
      setError(null);
    } catch {
      setError('Could not save your settings.');
    }
  };

  const reset = async () => {
    try {
      await AsyncStorage.removeItem(SETTINGS_STORAGE_KEY);
      setSettings(DEFAULT_SETTINGS);
      setSavedSettings(DEFAULT_SETTINGS);
      setStatusMessage('Settings reset');
    } catch {
      setError('Could not reset your settings.');
    }
  };

  if (isLoading) return <LoadingState label="Loading settings..." />;

  return (
    <View style={styles.container}>
      <Card mode="contained">
        <Card.Content style={styles.content}>
          <TextInput
            testID="settings-name-input"
            mode="outlined"
            label="Display name"
            value={settings.displayName}
            onChangeText={(displayName) => updateSettings({ displayName })}
          />
          <View style={styles.switchRow}>
            <Text variant="bodyLarge">Notifications</Text>
            <Switch
              accessibilityLabel="Enable notifications"
              value={settings.notificationsEnabled}
              onValueChange={(notificationsEnabled) => updateSettings({ notificationsEnabled })}
            />
          </View>
          {hasUnsavedChanges ? <Text variant="labelMedium">Unsaved changes</Text> : null}
          {error ? <HelperText type="error">{error}</HelperText> : null}
          {statusMessage ? <Text variant="labelLarge">{statusMessage}</Text> : null}
        </Card.Content>
        <Card.Actions>
          <Button onPress={reset}>Reset settings</Button>
          <Button mode="contained" onPress={save} disabled={!hasUnsavedChanges}>
            Save settings
          </Button>
        </Card.Actions>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg },
  content: { gap: spacing.md },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
