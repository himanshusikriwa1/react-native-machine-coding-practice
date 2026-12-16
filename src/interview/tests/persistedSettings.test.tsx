import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, screen } from '@testing-library/react-native';
import React from 'react';

import { pickImplementation, renderWithProviders } from '../../test-utils/render';
import PersistedSettingsSolution, {
  SETTINGS_STORAGE_KEY,
} from '../solutions/persisted-settings/PersistedSettingsSolution';
import PersistedSettingsStarter from '../starter/PersistedSettingsStarter';

const PersistedSettings = pickImplementation(PersistedSettingsSolution, PersistedSettingsStarter);

async function readStored() {
  const raw = await AsyncStorage.getItem(SETTINGS_STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
}

describe('Drill: AsyncStorage settings', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('restores saved settings on mount', async () => {
    await AsyncStorage.setItem(
      SETTINGS_STORAGE_KEY,
      JSON.stringify({ displayName: 'Priya', notificationsEnabled: false }),
    );
    await renderWithProviders(<PersistedSettings />);

    expect(await screen.findByDisplayValue('Priya')).toBeOnTheScreen();
    expect(screen.getByLabelText('Enable notifications')).toHaveProp('value', false);
  });

  it('saves changes to AsyncStorage', async () => {
    await renderWithProviders(<PersistedSettings />);
    await fireEvent.changeText(await screen.findByTestId('settings-name-input'), 'Asha');
    await fireEvent(screen.getByLabelText('Enable notifications'), 'onValueChange', false);
    expect(screen.getByText('Unsaved changes')).toBeOnTheScreen();

    await fireEvent.press(screen.getByText('Save settings'));

    expect(await screen.findByText('Settings saved')).toBeOnTheScreen();
    expect(await readStored()).toEqual({ displayName: 'Asha', notificationsEnabled: false });
  });

  it('resets settings', async () => {
    await AsyncStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify({ displayName: 'Old', notificationsEnabled: true }));
    await renderWithProviders(<PersistedSettings />);
    await screen.findByDisplayValue('Old');

    await fireEvent.press(screen.getByText('Reset settings'));

    expect(await screen.findByText('Settings reset')).toBeOnTheScreen();
    expect(screen.getByTestId('settings-name-input')).toHaveDisplayValue('');
    expect(await readStored()).toBeNull();
  });
});
