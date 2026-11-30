import { createElement, type ReactNode } from 'react';
import { act, render, renderHook, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SubjectModule } from '../../data/types';
import { usePomodoro } from '../../hooks/usePomodoro';
import { StudyProvider, useStudy } from '../../store/StudyContext';
import {
  formatIntervalPreview,
  isFlashcardDue,
  scheduleFlashcard,
} from '../srs';
import {
  STORAGE_KEY,
  createDefaultState,
  exportBackupJson,
  loadStudyState,
  parseAndValidateBackup,
  saveStudyState,
} from '../storage';
import { getWeakSpotItems, recordMcqAttempt } from '../weakSpots';

const SAMPLE_SUBJECTS: SubjectModule[] = [
  {
    meta: {
      id: 'clinical-chemistry',
      name: 'Clinical Chemistry',
      shortCode: 'CC',
      tagline: 'Analytes and enzymology',
      accent: 'amber',
      examFocus: 'Spectrophotometry and organ panels',
    },
    lessons: [],
    flashcards: [
      {
        id: 'cc-fc-1',
        lessonId: 'cc-l-1',
        front: 'Beer-Lambert Law formula',
        back: 'A = a * b * c',
        tags: ['spectrophotometry'],
      },
      {
        id: 'cc-fc-2',
        lessonId: 'cc-l-1',
        front: 'AST vs ALT specificity',
        back: 'ALT is more liver-specific',
        tags: ['liver'],
      },
    ],
    mcqs: [
      {
        id: 'cc-mcq-1',
        lessonId: 'cc-l-1',
        vignette: 'Patient with elevated absorbance.',
        question: 'Which law relates absorbance to concentration?',
        options: [
          { id: 'A', text: 'Beer-Lambert', isCorrect: true, rationale: 'Correct' },
          { id: 'B', text: 'Henderson-Hasselbalch', isCorrect: false, rationale: 'Acid-base' },
          { id: 'C', text: 'Nernst', isCorrect: false, rationale: 'Potentiometry' },
          { id: 'D', text: 'Stokes', isCorrect: false, rationale: 'Centrifugation' },
        ],
      },
    ],
  },
];

describe('SRS scheduler', () => {
  it('test_srs_again_sets_10m_and_needs_review', () => {
    const now = 1_700_000_000_000;
    const progress = scheduleFlashcard(undefined, 'again', now);

    expect(progress.repetitions).toBe(0);
    expect(progress.intervalDays).toBe(0);
    expect(progress.dueAt).toBe(now + 600_000);
    expect(progress.needsReview).toBe(true);
    expect(progress.lastRating).toBe('again');
    expect(isFlashcardDue(progress, now)).toBe(false);
    expect(isFlashcardDue(progress, now + 600_000)).toBe(true);
    expect(isFlashcardDue(undefined, now)).toBe(true);
  });

  it('test_srs_hard_does_not_clear_needs_review', () => {
    const now = 1_700_000_000_000;
    const afterAgain = scheduleFlashcard(undefined, 'again', now);
    expect(afterAgain.needsReview).toBe(true);

    const afterHard = scheduleFlashcard(afterAgain, 'hard', now + 600_000);
    expect(afterHard.needsReview).toBe(true);

    const afterGood = scheduleFlashcard(afterHard, 'good', now + 100_000_000);
    expect(afterGood.needsReview).toBe(false);

    const afterAgain2 = scheduleFlashcard(afterGood, 'again', now + 200_000_000);
    expect(afterAgain2.needsReview).toBe(true);
    const afterEasy = scheduleFlashcard(afterAgain2, 'easy', now + 200_600_000);
    expect(afterEasy.needsReview).toBe(false);
  });

  it('test_srs_interval_progression', () => {
    const now = 1_700_000_000_000;
    const dayMs = 86_400_000;

    const firstGood = scheduleFlashcard(undefined, 'good', now);
    expect(firstGood.repetitions).toBe(1);
    expect(firstGood.intervalDays).toBe(1);
    expect(firstGood.dueAt).toBe(now + 1 * dayMs);

    const secondGood = scheduleFlashcard(firstGood, 'good', now + 1 * dayMs);
    expect(secondGood.repetitions).toBe(2);
    expect(secondGood.intervalDays).toBe(6);
    expect(secondGood.dueAt).toBe(now + 7 * dayMs);

    const thirdGood = scheduleFlashcard(secondGood, 'good', now + 7 * dayMs);
    expect(thirdGood.repetitions).toBe(3);
    expect(thirdGood.intervalDays).toBe(Math.round(6 * secondGood.easeFactor));

    const firstEasy = scheduleFlashcard(undefined, 'easy', now);
    expect(firstEasy.repetitions).toBe(1);
    expect(firstEasy.intervalDays).toBe(4);
    expect(firstEasy.dueAt).toBe(now + 4 * dayMs);

    expect(formatIntervalPreview(undefined, 'again')).toBe('10m');
    expect(formatIntervalPreview(undefined, 'hard')).toBe('1d');
    expect(formatIntervalPreview(undefined, 'good')).toBe('1d');
    expect(formatIntervalPreview(undefined, 'easy')).toBe('4d');
  });

  it('test_srs_hard_spec_repetitions_and_interval', () => {
    const now = 1_700_000_000_000;
    const dayMs = 86_400_000;

    // 'hard' on a new card sets repetitions = 1, intervalDays = 1
    const firstHard = scheduleFlashcard(undefined, 'hard', now);
    expect(firstHard.repetitions).toBe(1);
    expect(firstHard.intervalDays).toBe(1);
    expect(firstHard.dueAt).toBe(now + 1 * dayMs);
    expect(firstHard.needsReview).toBe(false);

    // 'hard' on a card with repetitions = 1, intervalDays = 1 keeps repetitions = 1
    const secondHard = scheduleFlashcard(firstHard, 'hard', now + 1 * dayMs);
    expect(secondHard.repetitions).toBe(1);
    expect(secondHard.intervalDays).toBe(1);
    expect(secondHard.dueAt).toBe(now + 2 * dayMs);

    // 'hard' on a card with repetitions = 2, intervalDays = 6 keeps repetitions = 2 and scales interval by 1.2x
    const afterTwoGood = scheduleFlashcard(
      scheduleFlashcard(undefined, 'good', now),
      'good',
      now + 1 * dayMs
    );
    const hardOnMature = scheduleFlashcard(afterTwoGood, 'hard', now + 7 * dayMs);
    expect(hardOnMature.repetitions).toBe(2);
    expect(hardOnMature.intervalDays).toBe(7);
  });
});

describe('Weak spots lifecycle', () => {
  it('test_weak_spots_mcq_lifecycle', () => {
    const missed = recordMcqAttempt(undefined, false);
    expect(missed).toEqual({
      attempts: 1,
      lastCorrect: false,
      weakStreak: 0,
      mastered: false,
    });

    const firstRight = recordMcqAttempt(missed, true);
    expect(firstRight).toEqual({
      attempts: 2,
      lastCorrect: true,
      weakStreak: 1,
      mastered: false,
    });

    const missedAgain = recordMcqAttempt(firstRight, false);
    expect(missedAgain).toEqual({
      attempts: 3,
      lastCorrect: false,
      weakStreak: 0,
      mastered: false,
    });

    const streakOne = recordMcqAttempt(missedAgain, true);
    expect(streakOne.weakStreak).toBe(1);
    expect(streakOne.mastered).toBe(false);

    const graduated = recordMcqAttempt(streakOne, true);
    expect(graduated).toEqual({
      attempts: 5,
      lastCorrect: true,
      weakStreak: null,
      mastered: true,
    });
  });

  it('collects missed cases without including optional flashcards', () => {
    const state = createDefaultState();
    state.mcqs['cc-mcq-1'] = recordMcqAttempt(undefined, false);
    state.flashcards['cc-fc-1'] = scheduleFlashcard(undefined, 'again', 1000);
    state.flashcards['cc-fc-2'] = scheduleFlashcard(undefined, 'good', 1000);

    const items = getWeakSpotItems(SAMPLE_SUBJECTS, state);
    expect(items.map(({ mcq }) => mcq.id)).toEqual(['cc-mcq-1']);
  });
});

describe('Storage & backup validation', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('test_storage_corrupted_localstorage_fallback', () => {
    window.localStorage.setItem(STORAGE_KEY, '{corrupted_json:::');

    const loaded = loadStudyState();
    expect(loaded.version).toBe(1);
    expect(loaded.theme).toBe('light');
    expect(loaded.flashcards).toEqual({});
    expect(loaded.mcqs).toEqual({});
    expect(loaded.completedLessons).toEqual([]);
    expect(loaded.xp).toBe(0);
    expect(loaded.pomodoroSessionsCompleted).toBe(0);
  });

  it('test_backup_validation_rejects_malformed_and_accepts_valid', () => {
    expect(parseAndValidateBackup('not-json').ok).toBe(false);

    const wrongVersion = JSON.stringify({
      ...createDefaultState(),
      version: 2,
    });
    expect(parseAndValidateBackup(wrongVersion).ok).toBe(false);

    const nonObjectFlashcards = JSON.stringify({
      ...createDefaultState(),
      flashcards: [],
    });
    expect(parseAndValidateBackup(nonObjectFlashcards).ok).toBe(false);

    const validState = createDefaultState();
    validState.xp = 120;
    validState.theme = 'dark';
    validState.completedLessons = ['cc-l-1'];
    validState.flashcards['cc-fc-1'] = scheduleFlashcard(undefined, 'good', 1000);
    validState.mcqs['cc-mcq-1'] = recordMcqAttempt(undefined, false);

    const exported = exportBackupJson(validState, new Date('2026-11-26T10:00:00Z'));
    expect(exported.filename).toBe('medtech-studio-backup-2026-11-26.json');

    const parsed = parseAndValidateBackup(exported.content);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.state).toEqual(validState);
    }

    saveStudyState(validState);
    expect(loadStudyState()).toEqual(validState);
  });

  it('rejects fractional integer counters, prototype keys, and deduplicates completedLessons in backups', () => {
    const fractionalXp = JSON.stringify({ ...createDefaultState(), xp: 12.5 });
    expect(parseAndValidateBackup(fractionalXp).ok).toBe(false);

    const rawProtoJson = `{"version":1,"theme":"light","flashcards":{},"mcqs":{"__proto__":{"attempts":1,"lastCorrect":true,"weakStreak":null,"mastered":true}},"completedLessons":[],"xp":0,"pomodoroSessionsCompleted":0,"updatedAt":1000}`;
    expect(parseAndValidateBackup(rawProtoJson).ok).toBe(false);

    const rawConstructorJson = `{"version":1,"theme":"light","flashcards":{"constructor":{"repetitions":1,"intervalDays":1,"easeFactor":2.5,"dueAt":1000,"needsReview":false}},"mcqs":{},"completedLessons":[],"xp":0,"pomodoroSessionsCompleted":0,"updatedAt":1000}`;
    expect(parseAndValidateBackup(rawConstructorJson).ok).toBe(false);

    const dupLessons = JSON.stringify({
      ...createDefaultState(),
      completedLessons: ['cc-l-1', 'cc-l-1', 'cc-l-2'],
    });
    const parsedDup = parseAndValidateBackup(dupLessons);
    expect(parsedDup.ok).toBe(true);
    if (parsedDup.ok) {
      expect(parsedDup.state.completedLessons).toEqual(['cc-l-1', 'cc-l-2']);
    }
  });
});

describe('usePomodoro', () => {
  it('counts down focus session, fires onFocusComplete once, and supports reset and mode switch', () => {
    vi.useFakeTimers();
    const onFocusComplete = vi.fn();

    const { result } = renderHook(() => usePomodoro(onFocusComplete));

    expect(result.current.mode).toBe('focus');
    expect(result.current.secondsLeft).toBe(1500);
    expect(result.current.isRunning).toBe(false);
    expect(result.current.muted).toBe(false);

    act(() => {
      result.current.toggleRun();
    });
    expect(result.current.isRunning).toBe(true);

    act(() => {
      vi.advanceTimersByTime(1500 * 1000);
    });

    expect(result.current.secondsLeft).toBe(0);
    expect(result.current.isRunning).toBe(false);
    expect(onFocusComplete).toHaveBeenCalledTimes(1);

    act(() => {
      result.current.switchMode('break');
    });
    expect(result.current.mode).toBe('break');
    expect(result.current.secondsLeft).toBe(300);

    act(() => {
      result.current.toggleMute();
    });
    expect(result.current.muted).toBe(true);

    act(() => {
      result.current.switchMode('focus');
    });
    expect(result.current.mode).toBe('focus');
    expect(result.current.secondsLeft).toBe(1500);

    act(() => {
      result.current.toggleRun();
    });
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(result.current.secondsLeft).toBe(1495);

    act(() => {
      result.current.reset();
    });
    expect(result.current.secondsLeft).toBe(1500);
    expect(result.current.isRunning).toBe(false);

    vi.useRealTimers();
  });
});

describe('StudyContext', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  function ContextHarness() {
    const {
      state,
      toggleTheme,
      rateFlashcard,
      submitMcqAttempt,
      markLessonCompleted,
      awardXp,
      incrementPomodoro,
      replaceState,
    } = useStudy();

    return createElement(
      'div',
      null,
      createElement('span', { 'data-testid': 'theme' }, state.theme),
      createElement('span', { 'data-testid': 'xp' }, String(state.xp)),
      createElement(
        'span',
        { 'data-testid': 'pomodoro' },
        String(state.pomodoroSessionsCompleted)
      ),
      createElement('span', { 'data-testid': 'lessons' }, state.completedLessons.join(',')),
      createElement('button', { onClick: toggleTheme }, 'toggleTheme'),
      createElement(
        'button',
        { onClick: () => rateFlashcard('cc-fc-1', 'again') },
        'rateAgain'
      ),
      createElement(
        'button',
        { onClick: () => submitMcqAttempt('cc-mcq-1', false) },
        'missMcq'
      ),
      createElement(
        'button',
        { onClick: () => markLessonCompleted('cc-l-1') },
        'completeLesson'
      ),
      createElement('button', { onClick: () => awardXp(25) }, 'awardXp'),
      createElement('button', { onClick: incrementPomodoro }, 'incPomodoro'),
      createElement(
        'button',
        {
          onClick: () =>
            replaceState({
              ...createDefaultState(),
              theme: 'light',
              xp: 500,
            }),
        },
        'replace'
      )
    );
  }

  function wrapper({ children }: { children: ReactNode }) {
    return createElement(StudyProvider, null, children);
  }

  it('syncs dark class on documentElement and updates StudyState actions', () => {
    render(createElement(ContextHarness), { wrapper });

    expect(screen.getByTestId('theme')).toHaveTextContent('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    act(() => {
      screen.getByText('toggleTheme').click();
    });
    expect(screen.getByTestId('theme')).toHaveTextContent('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    act(() => {
      screen.getByText('rateAgain').click();
      screen.getByText('missMcq').click();
      screen.getByText('completeLesson').click();
      screen.getByText('completeLesson').click();
      screen.getByText('awardXp').click();
      screen.getByText('incPomodoro').click();
    });

    expect(screen.getByTestId('xp')).toHaveTextContent('25');
    expect(screen.getByTestId('pomodoro')).toHaveTextContent('1');
    expect(screen.getByTestId('lessons')).toHaveTextContent('cc-l-1');

    const persisted = loadStudyState();
    expect(persisted.theme).toBe('dark');
    expect(persisted.flashcards['cc-fc-1']?.needsReview).toBe(true);
    expect(persisted.mcqs['cc-mcq-1']?.weakStreak).toBe(0);
    expect(persisted.completedLessons).toEqual(['cc-l-1']);

    act(() => {
      screen.getByText('replace').click();
    });
    expect(screen.getByTestId('xp')).toHaveTextContent('500');
    expect(screen.getByTestId('theme')).toHaveTextContent('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });
});
