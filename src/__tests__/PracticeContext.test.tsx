import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import React from 'react';

import { PRACTICE_STORAGE_KEY, PracticeProvider, usePractice } from '../context/PracticeContext';

const wrapper = ({ children }: { children: React.ReactNode }) => <PracticeProvider>{children}</PracticeProvider>;

describe('PracticeContext (Context API + AsyncStorage)', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('restores saved state', async () => {
    await AsyncStorage.setItem(PRACTICE_STORAGE_KEY, JSON.stringify({ solutionsUnlocked: true, attempts: [] }));

    const { result } = await renderHook(() => usePractice(), { wrapper });

    await waitFor(() => expect(result.current.isHydrated).toBe(true));
    expect(result.current.solutionsUnlocked).toBe(true);
  });

  it('records attempts and persists them', async () => {
    const { result } = await renderHook(() => usePractice(), { wrapper });
    await waitFor(() => expect(result.current.isHydrated).toBe(true));

    await act(async () =>
      result.current.recordAttempt({
        exerciseId: 'todo-app',
        finishedAt: 1,
        durationSeconds: 600,
        requirementsMet: 5,
        requirementsTotal: 8,
      }),
    );

    expect(result.current.attempts).toHaveLength(1);
    await waitFor(async () => {
      const stored = JSON.parse((await AsyncStorage.getItem(PRACTICE_STORAGE_KEY)) ?? '{}');
      expect(stored.attempts).toHaveLength(1);
    });
  });

  it('throws outside the provider', async () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
    await expect(renderHook(() => usePractice())).rejects.toThrow(/PracticeProvider/);
    consoleError.mockRestore();
  });
});
