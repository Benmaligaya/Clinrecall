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

  useEffect(() => {
    onFocusCompleteRef.current = onFocusComplete;
  }, [onFocusComplete]);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    if (!isRunning) return;

    const timerId = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => {
      window.clearInterval(timerId);
    };
  }, [isRunning]);

  useEffect(() => {
    if (!isRunning || secondsLeft > 0) return;

    setIsRunning(false);
    if (!mutedRef.current) {
      playCompletionChime();
    }
    if (mode === 'focus') {
      onFocusCompleteRef.current();
    }
  }, [isRunning, secondsLeft, mode]);

  const toggleRun = useCallback(() => {
    if (!isRunning && secondsLeft <= 0) {
      setSecondsLeft(getDurationForMode(mode));
    }
    setIsRunning((prev) => !prev);
  }, [isRunning, mode, secondsLeft]);

  const reset = useCallback(() => {
    setIsRunning(false);
    setSecondsLeft(getDurationForMode(mode));
  }, [mode]);

  const switchMode = useCallback((nextMode: PomodoroMode) => {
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
