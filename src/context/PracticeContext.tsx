import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export interface Attempt {
  exerciseId: string;
  finishedAt: number;
  durationSeconds: number;
  requirementsMet: number;
  requirementsTotal: number;
}

interface PracticeState {
  solutionsUnlocked: boolean;
  attempts: Attempt[];
}

interface PracticeContextValue extends PracticeState {
  isHydrated: boolean;
  setSolutionsUnlocked: (unlocked: boolean) => void;
  recordAttempt: (attempt: Attempt) => void;
  clearHistory: () => void;
}

export const PRACTICE_STORAGE_KEY = 'rn-practice:state:v1';

const INITIAL_STATE: PracticeState = { solutionsUnlocked: false, attempts: [] };

const PracticeContext = createContext<PracticeContextValue | null>(null);

/** Interview-mode state shared by every screen: solution lock + attempt history, persisted. */
export function PracticeProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PracticeState>(INITIAL_STATE);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load once on mount.
  useEffect(() => {
    let isActive = true;
    AsyncStorage.getItem(PRACTICE_STORAGE_KEY)
      .then((stored) => {
        if (isActive && stored) setState({ ...INITIAL_STATE, ...JSON.parse(stored) });
      })
      .catch((error) => console.warn('Failed to load practice state', error))
      .finally(() => isActive && setIsHydrated(true));
    return () => {
      isActive = false;
    };
  }, []);

  // Save on every change, but never before loading, or we would overwrite stored data.
  useEffect(() => {
    if (!isHydrated) return;
    AsyncStorage.setItem(PRACTICE_STORAGE_KEY, JSON.stringify(state)).catch((error) =>
      console.warn('Failed to save practice state', error),
    );
  }, [state, isHydrated]);

  const setSolutionsUnlocked = useCallback((solutionsUnlocked: boolean) => {
    setState((previous) => ({ ...previous, solutionsUnlocked }));
  }, []);

  const recordAttempt = useCallback((attempt: Attempt) => {
    setState((previous) => ({ ...previous, attempts: [attempt, ...previous.attempts] }));
  }, []);

  const clearHistory = useCallback(() => {
    setState((previous) => ({ ...previous, attempts: [] }));
  }, []);

  const value = useMemo(
    () => ({ ...state, isHydrated, setSolutionsUnlocked, recordAttempt, clearHistory }),
    [state, isHydrated, setSolutionsUnlocked, recordAttempt, clearHistory],
  );

  return <PracticeContext.Provider value={value}>{children}</PracticeContext.Provider>;
}

export function usePractice(): PracticeContextValue {
  const context = useContext(PracticeContext);
  if (!context) {
    throw new Error('usePractice must be used inside <PracticeProvider>');
  }
  return context;
}
