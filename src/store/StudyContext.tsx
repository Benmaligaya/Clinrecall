import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { Rating, StudyState } from '../data/types';
import { getLocalStudyDay } from '../lib/dailyCases';
import { scheduleFlashcard } from '../lib/srs';
import { loadStudyState, saveStudyState } from '../lib/storage';
import { recordMcqAttempt } from '../lib/weakSpots';

export interface StudyContextValue {
  state: StudyState;
  stateVersion: number;
  toggleTheme: () => void;
  rateFlashcard: (cardId: string, rating: Rating, xpGain?: number) => void;
  submitMcqAttempt: (mcqId: string, isCorrect: boolean, xpGain?: number) => void;
  markLessonCompleted: (lessonId: string, xpGain?: number) => void;
  awardXp: (amount: number) => void;
  incrementPomodoro: (xpGain?: number) => void;
  replaceState: (nextState: StudyState) => void;
}

const StudyContext = createContext<StudyContextValue | null>(null);

function applyDailyActivity(
  prev: StudyState,
  now: Date,
  xpDelta: number
): Pick<StudyState, 'xp' | 'dailyXp' | 'dailyXpDay' | 'streakDays' | 'lastActiveDay' | 'updatedAt'> {
  const today = getLocalStudyDay(now);
  const safeDelta = Number.isFinite(xpDelta) ? Math.round(xpDelta) : 0;
  const nextXp = Math.max(0, prev.xp + safeDelta);
  const prevDaily = prev.dailyXpDay === today ? (prev.dailyXp ?? 0) : 0;
  const nextDailyXp = Math.max(0, prevDaily + safeDelta);

  let nextStreakDays: number;
  if (prev.lastActiveDay === today) {
    nextStreakDays = Math.max(1, prev.streakDays ?? 1);
  } else if (prev.lastActiveDay === today - 1) {
    nextStreakDays = (prev.streakDays ?? 0) + 1;
  } else {
    nextStreakDays = 1;
  }

  return {
    xp: nextXp,
    dailyXp: nextDailyXp,
    dailyXpDay: today,
    streakDays: nextStreakDays,
    lastActiveDay: today,
    updatedAt: now.getTime(),
  };
}

/**
 * Provides persistent study progress, SRS scheduling, weak-spot tracking, and theme state.
 */
export function StudyProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StudyState>(() => loadStudyState());
  const [stateVersion, setStateVersion] = useState<number>(0);
  const hasMountedRef = useRef<boolean>(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state.theme]);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    saveStudyState(state);
  }, [state]);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
      updatedAt: Date.now(),
    }));
  }, []);

  const rateFlashcard = useCallback((cardId: string, rating: Rating, xpGain = 0) => {
    const now = new Date();
    const nowMs = now.getTime();
    setState((prev) => ({
      ...prev,
      flashcards: {
        ...prev.flashcards,
        [cardId]: scheduleFlashcard(prev.flashcards[cardId], rating, nowMs),
      },
      ...applyDailyActivity(prev, now, xpGain),
    }));
  }, []);

  const submitMcqAttempt = useCallback((mcqId: string, isCorrect: boolean, xpGain = 0) => {
    const now = new Date();
    const today = getLocalStudyDay(now);
    setState((prev) => ({
      ...prev,
      mcqs: {
        ...prev.mcqs,
        [mcqId]: {
          ...recordMcqAttempt(prev.mcqs[mcqId], isCorrect),
          lastAttemptDay: today,
        },
      },
      ...applyDailyActivity(prev, now, xpGain),
    }));
  }, []);

  const markLessonCompleted = useCallback((lessonId: string, xpGain = 0) => {
    const now = new Date();
    setState((prev) => {
      if (prev.completedLessons.includes(lessonId)) {
        return prev;
      }
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
        ...applyDailyActivity(prev, now, xpGain),
      };
    });
  }, []);

  const awardXp = useCallback((amount: number) => {
    if (!Number.isFinite(amount) || amount === 0) return;
    const now = new Date();
    setState((prev) => ({
      ...prev,
      ...applyDailyActivity(prev, now, amount),
    }));
  }, []);

  const incrementPomodoro = useCallback((xpGain = 0) => {
    const now = new Date();
    setState((prev) => ({
      ...prev,
      pomodoroSessionsCompleted: prev.pomodoroSessionsCompleted + 1,
      ...applyDailyActivity(prev, now, xpGain),
    }));
  }, []);

  const replaceState = useCallback((nextState: StudyState) => {
    setState(nextState);
    setStateVersion((v) => v + 1);
  }, []);

  const value = useMemo<StudyContextValue>(
    () => ({
      state,
      stateVersion,
      toggleTheme,
      rateFlashcard,
      submitMcqAttempt,
      markLessonCompleted,
      awardXp,
      incrementPomodoro,
      replaceState,
    }),
    [
      state,
      stateVersion,
      toggleTheme,
      rateFlashcard,
      submitMcqAttempt,
      markLessonCompleted,
      awardXp,
      incrementPomodoro,
      replaceState,
    ]
  );

  return (
    <StudyContext.Provider value={value}>{children}</StudyContext.Provider>
  );
}

/**
 * Returns the current StudyContextValue; must be called inside StudyProvider.
 */
export function useStudy(): StudyContextValue {
  const ctx = useContext(StudyContext);
  if (!ctx) {
    throw new Error('useStudy must be used within a StudyProvider');
  }
  return ctx;
}
