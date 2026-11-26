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

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isFiniteNonNegativeNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

function isValidFlashcardProgress(value: unknown): value is FlashcardProgress {
  if (!isPlainObject(value)) return false;
  if (!isFiniteNonNegativeNumber(value.repetitions)) return false;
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
  if (!isFiniteNonNegativeNumber(value.attempts)) return false;
  if (typeof value.lastCorrect !== 'boolean') return false;
  if (
    value.weakStreak !== null &&
    !isFiniteNonNegativeNumber(value.weakStreak)
  ) {
    return false;
  }
  if (typeof value.mastered !== 'boolean') return false;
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
    if (!isValidMcqProgress(entry)) {
      return { ok: false, error: `Invalid MCQ progress entry for "${id}".` };
    }
    mcqs[id] = {
      attempts: entry.attempts,
      lastCorrect: entry.lastCorrect,
      weakStreak: entry.weakStreak,
      mastered: entry.mastered,
    };
  }

  if (
    !Array.isArray(parsed.completedLessons) ||
    !parsed.completedLessons.every((item) => typeof item === 'string')
  ) {
    return { ok: false, error: 'Invalid completedLessons list in backup.' };
  }

  if (!isFiniteNonNegativeNumber(parsed.xp)) {
    return { ok: false, error: 'Invalid xp value in backup.' };
  }

  if (!isFiniteNonNegativeNumber(parsed.pomodoroSessionsCompleted)) {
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
      completedLessons: [...parsed.completedLessons],
      xp: parsed.xp,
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
