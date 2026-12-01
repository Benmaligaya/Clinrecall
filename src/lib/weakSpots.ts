import type {
  CaseMCQ,
  MCQProgress,
  StudyState,
  SubjectMeta,
  SubjectModule,
} from '../data/types';
import { RESERVE_CASES } from '../data/subjects/reserve-cases';
import { LAB_SHIFT_CASES } from '../data/subjects/lab-shift-cases';

const labShiftMcqs = LAB_SHIFT_CASES.map(({ mcq }) => mcq);
const subjectMcqPoolCache = new WeakMap<SubjectModule, readonly CaseMCQ[]>();

function getSubjectCasePool(subject: SubjectModule): readonly CaseMCQ[] {
  const cached = subjectMcqPoolCache.get(subject);
  if (cached) return cached;

  const extraCases = subject.meta.id === 'clinical-microscopy' ? labShiftMcqs : [];
  const pool = [
    ...subject.mcqs,
    ...(subject.trueFalse ?? []),
    ...(subject.multipleChoice ?? []),
    ...RESERVE_CASES[subject.meta.id],
    ...extraCases,
  ];
  subjectMcqPoolCache.set(subject, pool);
  return pool;
}

export interface WeakSpotItem {
  mcq: CaseMCQ;
  subject: SubjectMeta;
  progress: MCQProgress;
}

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
 * Collects missed cases still in recovery across subjects.
 */
export function getWeakSpotItems(
  subjects: SubjectModule[],
  state: StudyState
): WeakSpotItem[] {
  const items: WeakSpotItem[] = [];

  for (const subject of subjects) {
    for (const mcq of getSubjectCasePool(subject)) {
      const progress = state.mcqs[mcq.id];
      if (progress !== undefined && progress.weakStreak !== null) {
        items.push({
          mcq,
          subject: subject.meta,
          progress,
        });
      }
    }
  }

  return items;
}
