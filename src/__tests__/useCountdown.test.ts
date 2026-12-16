import { act, renderHook } from '@testing-library/react-native';

import { useCountdown } from '../hooks/useCountdown';

describe('useCountdown (hook test with fake timers)', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  const tick = (ms: number) =>
    act(async () => {
      jest.advanceTimersByTime(ms);
    });

  it('counts down only while running', async () => {
    const { result } = await renderHook(() => useCountdown(10));
    expect(result.current.remainingSeconds).toBe(10);

    await act(async () => result.current.start());
    await tick(3000);
    expect(result.current.remainingSeconds).toBe(7);
    expect(result.current.elapsedSeconds).toBe(3);

    await act(async () => result.current.pause());
    await tick(5000);
    expect(result.current.remainingSeconds).toBe(7);
  });

  it('stops at zero and reports expiry', async () => {
    const { result } = await renderHook(() => useCountdown(2));

    await act(async () => result.current.start());
    await tick(5000);

    expect(result.current.remainingSeconds).toBe(0);
    expect(result.current.isExpired).toBe(true);
    expect(result.current.isRunning).toBe(false);
  });

  it('resets to the full duration', async () => {
    const { result } = await renderHook(() => useCountdown(60));
    await act(async () => result.current.start());
    await tick(10_000);

    await act(async () => result.current.reset());

    expect(result.current.remainingSeconds).toBe(60);
    expect(result.current.isRunning).toBe(false);
  });
});
