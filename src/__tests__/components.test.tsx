import { fireEvent, screen } from '@testing-library/react-native';
import React, { useState } from 'react';
import { Text } from 'react-native';

import { ErrorBoundary } from '../components/ErrorBoundary';
import { EmptyState, ErrorState } from '../components/StateViews';
import { renderWithProviders } from '../test-utils/render';

describe('StateViews (component tests)', () => {
  it('EmptyState shows its title and message', async () => {
    await renderWithProviders(<EmptyState title="Nothing here" message="Add something" />);

    expect(screen.getByText('Nothing here')).toBeOnTheScreen();
    expect(screen.getByText('Add something')).toBeOnTheScreen();
  });

  it('ErrorState calls onRetry', async () => {
    const onRetry = jest.fn();
    await renderWithProviders(<ErrorState message="Failed" onRetry={onRetry} />);

    await fireEvent.press(screen.getByText('Retry'));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});

describe('ErrorBoundary', () => {
  let consoleError: jest.SpyInstance;
  let consoleWarn: jest.SpyInstance;
  beforeEach(() => {
    consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
    consoleWarn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  });
  afterEach(() => {
    consoleError.mockRestore();
    consoleWarn.mockRestore();
  });

  function Bomb({ shouldThrow }: { shouldThrow: boolean }) {
    if (shouldThrow) throw new Error('Kaboom');
    return <Text>All good</Text>;
  }

  function Harness() {
    const [shouldThrow, setShouldThrow] = useState(true);
    return (
      <ErrorBoundary onReset={() => setShouldThrow(false)}>
        <Bomb shouldThrow={shouldThrow} />
      </ErrorBoundary>
    );
  }

  it('renders the fallback and recovers after Retry', async () => {
    await renderWithProviders(<Harness />);
    expect(screen.getByText('Kaboom')).toBeOnTheScreen();

    await fireEvent.press(screen.getByText('Retry'));

    expect(screen.getByText('All good')).toBeOnTheScreen();
  });
});
