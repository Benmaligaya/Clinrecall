import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Rating, StudyState } from '../data/types';
import { scheduleFlashcard } from '../lib/srs';
import { loadStudyState, saveStudyState } from '../lib/storage';
import { recordMcqAttempt } from '../lib/weakSpots';

export interface StudyContextValue {
  state: StudyState;
  toggleTheme: () => void;
  rateFlashcard: (cardId: string, rating: Rating) => void;
  submitMcqAttempt: (mcqId: string, isCorrect: boolean) => void;
  markLessonCompleted: (lessonId: string) => void;
  awardXp: (amount: number) => void;
  incrementPomodoro: () => void;
  replaceState: (nextState: StudyState) => void;
}

const StudyContext = createContext<StudyContextValue | null>(null);

/**
 * Provides persistent study progress, SRS scheduling, weak-spot tracking, and theme state.
 */
export function StudyProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StudyState>(() => loadStudyState());

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state.theme]);

  useEffect(() => {
    saveStudyState(state);
  }, [state]);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
      updatedAt: Date.now(),
    }));
  }, []);

  const rateFlashcard = useCallback((cardId: string, rating: Rating) => {
    const now = Date.now();
    setState((prev) => ({
      ...prev,
      flashcards: {
        ...prev.flashcards,
        [cardId]: scheduleFlashcard(prev.flashcards[cardId], rating, now),
      },
      updatedAt: now,
    }));
  }, []);

  const submitMcqAttempt = useCallback((mcqId: string, isCorrect: boolean) => {
    setState((prev) => ({
      ...prev,
      mcqs: {
        ...prev.mcqs,
        [mcqId]: recordMcqAttempt(prev.mcqs[mcqId], isCorrect),
      },
      updatedAt: Date.now(),
    }));
  }, []);

  const markLessonCompleted = useCallback((lessonId: string) => {
    setState((prev) => {
      if (prev.completedLessons.includes(lessonId)) {
        return prev;
      }
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
        updatedAt: Date.now(),
      };
    });
  }, []);

  const awardXp = useCallback((amount: number) => {
    if (!Number.isFinite(amount) || amount === 0) return;
    setState((prev) => ({
      ...prev,
      xp: Math.max(0, prev.xp + amount),
      updatedAt: Date.now(),
    }));
  }, []);

  const incrementPomodoro = useCallback(() => {
    setState((prev) => ({
      ...prev,
      pomodoroSessionsCompleted: prev.pomodoroSessionsCompleted + 1,
      updatedAt: Date.now(),
    }));
  }, []);

  const replaceState = useCallback((nextState: StudyState) => {
    setState(nextState);
  }, []);

  const value = useMemo<StudyContextValue>(
    () => ({
      state,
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
