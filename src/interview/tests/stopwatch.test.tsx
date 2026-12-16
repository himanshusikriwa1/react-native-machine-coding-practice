import { act, fireEvent, screen } from '@testing-library/react-native';
import React from 'react';

import { pickImplementation, renderWithProviders } from '../../test-utils/render';
import StopwatchSolution from '../solutions/stopwatch/StopwatchSolution';
import StopwatchStarter from '../starter/StopwatchStarter';

const Stopwatch = pickImplementation(StopwatchSolution, StopwatchStarter);

describe('Drill: Stopwatch', () => {
  beforeEach(() => jest.useFakeTimers()); // modern fake timers also mock Date.now()
  afterEach(() => jest.useRealTimers());

  const advance = (ms: number) =>
    act(async () => {
      jest.advanceTimersByTime(ms);
    });

  it('starts, pauses, resumes, records laps and resets', async () => {
    await renderWithProviders(<Stopwatch />);
    const display = () => screen.getByTestId('stopwatch-display');

    await fireEvent.press(screen.getByText('Start'));
    await advance(1500);
    expect(display()).toHaveTextContent('00:01.5');

    await fireEvent.press(screen.getByText('Pause'));
    await advance(2000);
    expect(display()).toHaveTextContent('00:01.5');

    await fireEvent.press(screen.getByText('Start'));
    await advance(500);
    expect(display()).toHaveTextContent('00:02.0');

    await fireEvent.press(screen.getByText('Lap'));
    expect(screen.getByText('Lap 1')).toBeOnTheScreen();

    await fireEvent.press(screen.getByText('Reset'));
    expect(display()).toHaveTextContent('00:00.0');
    expect(screen.queryByText('Lap 1')).not.toBeOnTheScreen();
  });
});
