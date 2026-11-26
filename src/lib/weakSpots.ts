import type {
  CaseMCQ,
  Flashcard,
  FlashcardProgress,
  MCQProgress,
  StudyState,
  SubjectMeta,
  SubjectModule,
} from '../data/types';

export type WeakSpotItem =
  | {
      kind: 'mcq';
      mcq: CaseMCQ;
      subject: SubjectMeta;
      progress: MCQProgress;
    }
  | {
      kind: 'flashcard';
      card: Flashcard;
      subject: SubjectMeta;
      progress: FlashcardProgress;
    };

/**
 * Updates MCQ mastery progress.
 * A missed attempt enters/resets weak-spot remediation (`weakStreak = 0`).
 * Two consecutive correct answers graduate a weak MCQ (`weakStreak = null`, `mastered = true`).
 */
export function recordMcqAttempt(
  prev: MCQProgress | undefined,
  isCorrect: boolean
): MCQProgress {
  const attempts = (prev?.attempts ?? 0) + 1;

  if (!isCorrect) {
    return {
      attempts,
      lastCorrect: false,
      weakStreak: 0,
      mastered: false,
    };
  }

  if (prev === undefined || prev.weakStreak === null) {
    return {
      attempts,
      lastCorrect: true,
      weakStreak: null,
      mastered: true,
    };
  }

  const nextStreak = prev.weakStreak + 1;
  if (nextStreak >= 2) {
    return {
      attempts,
      lastCorrect: true,
      weakStreak: null,
      mastered: true,
    };
  }

  return {
    attempts,
    lastCorrect: true,
    weakStreak: nextStreak,
    mastered: false,
  };
}

/**
 * Collects all active weak-spot MCQs and `needsReview` flashcards across subjects.
 */
export function getWeakSpotItems(
  subjects: SubjectModule[],
  state: StudyState
): WeakSpotItem[] {
  const items: WeakSpotItem[] = [];

  for (const subject of subjects) {
    for (const mcq of subject.mcqs) {
      const progress = state.mcqs[mcq.id];
      if (progress !== undefined && progress.weakStreak !== null) {
        items.push({
          kind: 'mcq',
          mcq,
          subject: subject.meta,
          progress,
        });
      }
    }

    for (const card of subject.flashcards) {
      const progress = state.flashcards[card.id];
      if (progress !== undefined && progress.needsReview) {
        items.push({
          kind: 'flashcard',
          card,
          subject: subject.meta,
          progress,
        });
      }
    }
  }

  return items;
}
