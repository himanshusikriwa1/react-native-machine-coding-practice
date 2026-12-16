/**
 * App-level smoke test: real navigation through Dashboard → Brief → Workspace, Profile and the solution lock.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import React from 'react';

import App from '../../App';
import { PRACTICE_STORAGE_KEY } from '../context/PracticeContext';
import { getUserById } from '../services/userService';
import { renderWithProviders } from '../test-utils/render';

jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);
jest.mock('../services/userService');

describe('App navigation', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    jest.mocked(getUserById).mockResolvedValue({
      id: 1,
      firstName: 'Emily',
      lastName: 'Johnson',
      email: 'emily@x.dummyjson.com',
      image: 'https://dummyjson.com/icon/emilys/128',
    });
  });

  it('opens a task brief and starts an attempt in the workspace', async () => {
    await renderWithProviders(<App />);

    expect(await screen.findByText('Machine coding tasks')).toBeOnTheScreen();
    await fireEvent.press(screen.getByLabelText('Open Employee CRUD'));

    expect(await screen.findByText('Problem statement')).toBeOnTheScreen();
    expect(screen.queryByText('View reference solution')).not.toBeOnTheScreen();

    await fireEvent.press(screen.getByText('Start attempt · 45:00'));

    expect(await screen.findByText('Employee CRUD: start coding here')).toBeOnTheScreen();
    expect(screen.getByText('Finish')).toBeOnTheScreen();
  });

  it('keeps solutions hidden until they are revealed in Profile', async () => {
    await renderWithProviders(<App />);
    expect(await screen.findByText('Solutions are hidden')).toBeOnTheScreen();

    await fireEvent.press(screen.getByLabelText('Open profile'));
    expect(await screen.findByText('Emily Johnson')).toBeOnTheScreen();

    await fireEvent(screen.getByLabelText('Reveal solutions'), 'onValueChange', true);
    await fireEvent.press(await screen.findByText('Reveal'));

    await waitFor(async () => {
      const stored = JSON.parse((await AsyncStorage.getItem(PRACTICE_STORAGE_KEY)) ?? '{}');
      expect(stored.solutionsUnlocked).toBe(true);
    });
  });
});
