import { render, type RenderOptions } from '@testing-library/react-native';
import React from 'react';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { PaperIcon } from '../components/PaperIcon';
import { theme } from '../theme';

const SAFE_AREA_METRICS = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

export function TestProviders({ children }: { children: React.ReactNode }) {
  return (
    <SafeAreaProvider initialMetrics={SAFE_AREA_METRICS}>
      <PaperProvider theme={theme} settings={{ icon: (props) => <PaperIcon {...props} /> }}>
        {children}
      </PaperProvider>
    </SafeAreaProvider>
  );
}

/** render() with the same providers the app uses (Paper theme, safe area). */
export function renderWithProviders(ui: React.ReactElement, options?: RenderOptions) {
  return render(ui, { wrapper: TestProviders, ...options });
}

/**
 * Interview tests run against the reference solution by default (`npm test`).
 * `npm run test:starter` sets TEST_TARGET=starter to grade YOUR starter code instead.
 */
export function pickImplementation<T>(solution: T, starter: T): T {
  return process.env.TEST_TARGET === 'starter' ? starter : solution;
}

/** For tests of reference-only helpers: skipped when grading your starter code. */
export const describeReference: jest.Describe = process.env.TEST_TARGET === 'starter' ? describe.skip : describe;
