import { useCallback, useEffect, useRef, useState } from 'react';

export type PomodoroMode = 'focus' | 'break';

export const FOCUS_DURATION_SECONDS = 1500;
export const BREAK_DURATION_SECONDS = 300;

function getDurationForMode(mode: PomodoroMode): number {
  return mode === 'focus' ? FOCUS_DURATION_SECONDS : BREAK_DURATION_SECONDS;
}

/**
 * Plays a gentle offline Web Audio API chime with graceful fallback when unsupported.
 */
function playCompletionChime(): void {
  if (typeof window === 'undefined') return;

  const AudioContextCtor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;

  if (!AudioContextCtor) return;

  try {
    const ctx = new AudioContextCtor();
    const now = ctx.currentTime;
    const notes = [523.25, 659.25];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = now + idx * 0.14;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.28);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.3);
    });

    window.setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 650);
  } catch {
    // Graceful no-op if audio playback is blocked or unsupported.
  }
}

export interface UsePomodoroResult {
  mode: PomodoroMode;
  secondsLeft: number;
  isRunning: boolean;
  muted: boolean;
  toggleRun: () => void;
  reset: () => void;
  switchMode: (nextMode: PomodoroMode) => void;
  toggleMute: () => void;
}

/**
 * Manages a 25/5 Pomodoro focus timer with offline Web Audio chime feedback.
 */
export function usePomodoro(onFocusComplete: () => void): UsePomodoroResult {
  const [mode, setMode] = useState<PomodoroMode>('focus');
  const [secondsLeft, setSecondsLeft] = useState<number>(FOCUS_DURATION_SECONDS);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);

  const onFocusCompleteRef = useRef(onFocusComplete);
  const mutedRef = useRef(muted);
  const endTimeRef = useRef<number | null>(null);

  useEffect(() => {
    onFocusCompleteRef.current = onFocusComplete;
  }, [onFocusComplete]);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    if (!isRunning) {
      endTimeRef.current = null;
      return;
    }

    if (endTimeRef.current === null) {
      endTimeRef.current = Date.now() + secondsLeft * 1000;
    }

    const syncRemaining = () => {
      if (endTimeRef.current === null) return;
      const remaining = Math.max(0, Math.ceil((endTimeRef.current - Date.now()) / 1000));
      setSecondsLeft((prev) => (prev === remaining ? prev : remaining));
    };

    const timerId = window.setInterval(syncRemaining, 250);
    const handleVisibility = () => {
      if (!document.hidden) {
        syncRemaining();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.clearInterval(timerId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning]);

  useEffect(() => {
    if (!isRunning || secondsLeft > 0) return;

    endTimeRef.current = null;
    setIsRunning(false);
    if (!mutedRef.current) {
      playCompletionChime();
    }
    if (mode === 'focus') {
      onFocusCompleteRef.current();
    }
  }, [isRunning, secondsLeft, mode]);

  const toggleRun = useCallback(() => {
    if (isRunning) {
      if (endTimeRef.current !== null) {
        const remaining = Math.max(0, Math.ceil((endTimeRef.current - Date.now()) / 1000));
        setSecondsLeft(remaining);
      }
      endTimeRef.current = null;
      setIsRunning(false);
      return;
    }

    const nextSeconds = secondsLeft <= 0 ? getDurationForMode(mode) : secondsLeft;
    if (secondsLeft <= 0) {
      setSecondsLeft(nextSeconds);
    }
    endTimeRef.current = Date.now() + nextSeconds * 1000;
    setIsRunning(true);
  }, [isRunning, mode, secondsLeft]);

  const reset = useCallback(() => {
    endTimeRef.current = null;
    setIsRunning(false);
    setSecondsLeft(getDurationForMode(mode));
  }, [mode]);

  const switchMode = useCallback((nextMode: PomodoroMode) => {
    endTimeRef.current = null;
    setIsRunning(false);
    setMode(nextMode);
    setSecondsLeft(getDurationForMode(nextMode));
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((prev) => !prev);
  }, []);

  return {
    mode,
    secondsLeft,
    isRunning,
    muted,
    toggleRun,
    reset,
    switchMode,
    toggleMute,
  };
}
