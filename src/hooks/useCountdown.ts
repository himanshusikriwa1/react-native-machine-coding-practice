import { useCallback, useEffect, useState } from 'react';

export interface Countdown {
  remainingSeconds: number;
  elapsedSeconds: number;
  isRunning: boolean;
  isExpired: boolean;
  start: () => void;
  pause: () => void;
  reset: () => void;
}

/** Interview timer: counts down once per second while running and stops at 0. */
export function useCountdown(totalSeconds: number): Countdown {
  const [remainingSeconds, setRemainingSeconds] = useState(totalSeconds);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const intervalId = setInterval(() => {
      setRemainingSeconds((previous) => Math.max(0, previous - 1));
    }, 1000);
    return () => clearInterval(intervalId);
  }, [isRunning]);

  useEffect(() => {
    if (remainingSeconds === 0) setIsRunning(false);
  }, [remainingSeconds]);

  const start = useCallback(() => setIsRunning(true), []);
  const pause = useCallback(() => setIsRunning(false), []);
  const reset = useCallback(() => {
    setIsRunning(false);
    setRemainingSeconds(totalSeconds);
  }, [totalSeconds]);

  return {
    remainingSeconds,
    elapsedSeconds: totalSeconds - remainingSeconds,
    isRunning,
    isExpired: remainingSeconds === 0,
    start,
    pause,
    reset,
  };
}
