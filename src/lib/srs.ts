import type { FlashcardProgress, Rating } from '../data/types';

export const AGAIN_DELAY_MS = 600_000;
const DAY_MS = 86_400_000;
const DEFAULT_EASE_FACTOR = 2.5;
const MIN_EASE_FACTOR = 1.3;

function clampEase(ease: number): number {
  return Math.max(MIN_EASE_FACTOR, Number(ease.toFixed(2)));
}

/**
 * Schedules the next flashcard review using an SM-2 variant.
 * `'again'` sets a 10-minute re-queue and marks `needsReview = true`.
 * `'hard'` preserves any existing `needsReview` flag; `'good'` and `'easy'` clear it.
 */
export function scheduleFlashcard(
  prev: FlashcardProgress | undefined,
  rating: Rating,
  now: number = Date.now()
): FlashcardProgress {
  const prevEase = prev?.easeFactor ?? DEFAULT_EASE_FACTOR;
  const prevReps = prev?.repetitions ?? 0;
  const prevInterval = prev?.intervalDays ?? 0;
  const prevNeedsReview = prev?.needsReview ?? false;

  if (rating === 'again') {
    return {
      repetitions: 0,
      intervalDays: 0,
      easeFactor: clampEase(prevEase - 0.2),
      dueAt: now + AGAIN_DELAY_MS,
      lastRating: 'again',
      needsReview: true,
    };
  }

  let easeFactor = prevEase;
  let intervalDays = 1;
  let repetitions = prevReps + 1;
  let needsReview = false;

  if (rating === 'hard') {
    easeFactor = clampEase(prevEase - 0.15);
    repetitions = Math.max(1, prevReps);
    intervalDays =
      prevReps === 0 ? 1 : Math.max(1, Math.round(prevInterval * 1.2));
    needsReview = prevNeedsReview;
  } else if (rating === 'good') {
    if (prevReps === 0) {
      intervalDays = 1;
    } else if (prevReps === 1) {
      intervalDays = 6;
    } else {
      intervalDays = Math.max(1, Math.round(prevInterval * easeFactor));
    }
  } else {
    easeFactor = clampEase(prevEase + 0.15);
    if (prevReps === 0) {
      intervalDays = 4;
    } else if (prevReps === 1) {
      intervalDays = Math.max(6, Math.round(6 * 1.3));
    } else {
      intervalDays = Math.max(
        prevInterval + 1,
        Math.round(prevInterval * easeFactor * 1.3)
      );
    }
  }

  return {
    repetitions,
    intervalDays,
    easeFactor,
    dueAt: now + intervalDays * DAY_MS,
    lastRating: rating,
    needsReview,
  };
}

/**
 * Formats a concise human-readable interval preview for a rating button.
 */
export function formatIntervalPreview(
  prev: FlashcardProgress | undefined,
  rating: Rating
): string {
  if (rating === 'again') {
    return '10m';
  }
  const next = scheduleFlashcard(prev, rating, 0);
  if (next.intervalDays >= 365) {
    return `${Math.round(next.intervalDays / 365)}y`;
  }
  if (next.intervalDays >= 30) {
    return `${Math.round(next.intervalDays / 30)}mo`;
  }
  return `${next.intervalDays}d`;
}

/**
 * Returns true if the card has never been rated or its scheduled `dueAt` has passed.
 */
export function isFlashcardDue(
  progress: FlashcardProgress | undefined,
  now: number = Date.now()
): boolean {
  if (!progress) {
    return true;
  }
  return progress.dueAt <= now;
}
