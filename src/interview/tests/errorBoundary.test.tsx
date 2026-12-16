import { fireEvent, screen } from '@testing-library/react-native';
import React from 'react';

import { pickImplementation, renderWithProviders } from '../../test-utils/render';
import ErrorBoundarySolution from '../solutions/error-boundary/ErrorBoundarySolution';
import ErrorBoundaryStarter from '../starter/ErrorBoundaryStarter';

const ErrorBoundaryDrill = pickImplementation(ErrorBoundarySolution, ErrorBoundaryStarter);

describe('Drill: Error boundary', () => {
  // React logs caught render errors to console.error: silence the expected noise.
  let consoleError: jest.SpyInstance;
  beforeEach(() => {
    consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => consoleError.mockRestore());

  it('shows the fallback when the child crashes, and recovers with Try again', async () => {
    await renderWithProviders(<ErrorBoundaryDrill />);

    for (let i = 0; i < 3; i += 1) {
      await fireEvent.press(screen.getByText('Increment'));
    }

    expect(screen.getByText('Something went wrong')).toBeOnTheScreen();
    expect(screen.getByText('Counter crashed at 3')).toBeOnTheScreen();
    // The rest of the screen survived and recorded the error.
    expect(screen.getByText('Errors caught: 1')).toBeOnTheScreen();

    await fireEvent.press(screen.getByText('Try again'));
    expect(screen.getByText('Count: 0')).toBeOnTheScreen();
  });
});
