import type {
  FlashcardProgress,
  MCQProgress,
  Rating,
  StudyState,
} from '../data/types';

export const STORAGE_KEY = 'medtech_studio_state_v1';

const VALID_RATINGS: ReadonlySet<string> = new Set<Rating>([
  'again',
  'hard',
  'good',
  'easy',
]);

const FORBIDDEN_RECORD_KEYS: ReadonlySet<string> = new Set([
  '__proto__',
  'constructor',
  'prototype',
]);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isFiniteNonNegativeNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

function isNonNegativeSafeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

function isValidFlashcardProgress(value: unknown): value is FlashcardProgress {
  if (!isPlainObject(value)) return false;
  if (!isNonNegativeSafeInteger(value.repetitions)) return false;
  if (!isFiniteNonNegativeNumber(value.intervalDays)) return false;
  if (
    typeof value.easeFactor !== 'number' ||
    !Number.isFinite(value.easeFactor) ||
    value.easeFactor <= 0
  ) {
    return false;
  }
  if (typeof value.dueAt !== 'number' || !Number.isFinite(value.dueAt)) {
    return false;
  }
  if (typeof value.needsReview !== 'boolean') return false;
  if (
    value.lastRating !== undefined &&
    (typeof value.lastRating !== 'string' || !VALID_RATINGS.has(value.lastRating))
  ) {
    return false;
  }
  return true;
}

function isValidMcqProgress(value: unknown): value is MCQProgress {
  if (!isPlainObject(value)) return false;
  if (!isNonNegativeSafeInteger(value.attempts)) return false;
  if (typeof value.lastCorrect !== 'boolean') return false;
  if (
    value.weakStreak !== null &&
    !isNonNegativeSafeInteger(value.weakStreak)
  ) {
    return false;
  }
  if (typeof value.mastered !== 'boolean') return false;
  if (
    value.lastAttemptDay !== undefined &&
    (typeof value.lastAttemptDay !== 'number' || !Number.isSafeInteger(value.lastAttemptDay))
  ) {
    return false;
  }
  return true;
}

/**
 * Creates a fresh default StudyState for version 1.
 */
export function createDefaultState(): StudyState {
  return {
    version: 1,
    theme: 'light',
    flashcards: {},
    mcqs: {},
    completedLessons: [],
    xp: 0,
    pomodoroSessionsCompleted: 0,
    updatedAt: Date.now(),
  };
}

/**
 * Parses and strictly validates a serialized StudyState JSON backup.
 */
export function parseAndValidateBackup(
  rawJson: string
): { ok: true; state: StudyState } | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { ok: false, error: 'Backup file does not contain valid JSON.' };
  }

  if (!isPlainObject(parsed)) {
    return { ok: false, error: 'Backup root must be a JSON object.' };
  }

  if (parsed.version !== 1) {
    return { ok: false, error: 'Unsupported backup version (expected version 1).' };
  }

  if (parsed.theme !== 'light' && parsed.theme !== 'dark') {
    return { ok: false, error: 'Invalid theme value in backup.' };
  }

  if (!isPlainObject(parsed.flashcards)) {
    return { ok: false, error: 'Invalid flashcards map in backup.' };
  }

  const flashcards: Record<string, FlashcardProgress> = {};
  for (const [id, entry] of Object.entries(parsed.flashcards)) {
    if (FORBIDDEN_RECORD_KEYS.has(id)) {
      return { ok: false, error: `Invalid flashcard key "${id}" in backup.` };
    }
    if (!isValidFlashcardProgress(entry)) {
      return { ok: false, error: `Invalid flashcard progress entry for "${id}".` };
    }
    flashcards[id] = {
      repetitions: entry.repetitions,
      intervalDays: entry.intervalDays,
      easeFactor: entry.easeFactor,
      dueAt: entry.dueAt,
      needsReview: entry.needsReview,
      ...(entry.lastRating !== undefined ? { lastRating: entry.lastRating } : {}),
    };
  }

  if (!isPlainObject(parsed.mcqs)) {
    return { ok: false, error: 'Invalid MCQs map in backup.' };
  }

  const mcqs: Record<string, MCQProgress> = {};
  for (const [id, entry] of Object.entries(parsed.mcqs)) {
    if (FORBIDDEN_RECORD_KEYS.has(id)) {
      return { ok: false, error: `Invalid MCQ key "${id}" in backup.` };
    }
    if (!isValidMcqProgress(entry)) {
      return { ok: false, error: `Invalid MCQ progress entry for "${id}".` };
    }
    mcqs[id] = {
      attempts: entry.attempts,
      lastCorrect: entry.lastCorrect,
      weakStreak: entry.weakStreak,
      mastered: entry.mastered,
      ...(entry.lastAttemptDay === undefined ? {} : { lastAttemptDay: entry.lastAttemptDay }),
    };
  }

  if (
    !Array.isArray(parsed.completedLessons) ||
    !parsed.completedLessons.every((item) => typeof item === 'string')
  ) {
    return { ok: false, error: 'Invalid completedLessons list in backup.' };
  }

  if (!isNonNegativeSafeInteger(parsed.xp)) {
    return { ok: false, error: 'Invalid xp value in backup.' };
  }

  if (parsed.dailyXp !== undefined && !isNonNegativeSafeInteger(parsed.dailyXp)) {
    return { ok: false, error: 'Invalid dailyXp value in backup.' };
  }

  if (
    parsed.dailyXpDay !== undefined &&
    (typeof parsed.dailyXpDay !== 'number' || !Number.isSafeInteger(parsed.dailyXpDay))
  ) {
    return { ok: false, error: 'Invalid dailyXpDay value in backup.' };
  }

  if (parsed.streakDays !== undefined && !isNonNegativeSafeInteger(parsed.streakDays)) {
    return { ok: false, error: 'Invalid streakDays value in backup.' };
  }

  if (
    parsed.lastActiveDay !== undefined &&
    (typeof parsed.lastActiveDay !== 'number' || !Number.isSafeInteger(parsed.lastActiveDay))
  ) {
    return { ok: false, error: 'Invalid lastActiveDay value in backup.' };
  }

  if (!isNonNegativeSafeInteger(parsed.pomodoroSessionsCompleted)) {
    return {
      ok: false,
      error: 'Invalid pomodoroSessionsCompleted value in backup.',
    };
  }

  if (typeof parsed.updatedAt !== 'number' || !Number.isFinite(parsed.updatedAt)) {
    return { ok: false, error: 'Invalid updatedAt timestamp in backup.' };
  }

  return {
    ok: true,
    state: {
      version: 1,
      theme: parsed.theme,
      flashcards,
      mcqs,
      completedLessons: Array.from(new Set(parsed.completedLessons)),
      xp: parsed.xp,
      ...(parsed.dailyXp !== undefined ? { dailyXp: parsed.dailyXp } : {}),
      ...(parsed.dailyXpDay !== undefined ? { dailyXpDay: parsed.dailyXpDay } : {}),
      ...(parsed.streakDays !== undefined ? { streakDays: parsed.streakDays } : {}),
      ...(parsed.lastActiveDay !== undefined ? { lastActiveDay: parsed.lastActiveDay } : {}),
      pomodoroSessionsCompleted: parsed.pomodoroSessionsCompleted,
      updatedAt: parsed.updatedAt,
    },
  };
}

/**
 * Loads StudyState from localStorage, falling back to default state on missing or corrupted data.
 */
export function loadStudyState(): StudyState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createDefaultState();
    }
    const result = parseAndValidateBackup(raw);
    return result.ok ? result.state : createDefaultState();
  } catch {
    return createDefaultState();
  }
}

/**
 * Persists StudyState to localStorage without throwing on quota or restricted-storage errors.
 */
export function saveStudyState(state: StudyState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or sandbox restrictions.
  }
}

/**
 * Serializes StudyState into a downloadable dated JSON backup payload.
 */
export function exportBackupJson(
  state: StudyState,
  date: Date = new Date()
): { filename: string; content: string } {
  const dateStamp = date.toISOString().slice(0, 10);
  return {
    filename: `medtech-studio-backup-${dateStamp}.json`,
    content: JSON.stringify(state, null, 2),
  };
}
