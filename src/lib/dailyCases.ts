import { RESERVE_CASES } from '../data/subjects/reserve-cases';
import type { CaseMCQ, QuestionMode, StudyState, SubjectMeta, SubjectModule } from '../data/types';

export interface StudyCase {
  mcq: CaseMCQ;
  subject: SubjectMeta;
}

export function getLocalStudyDay(now = new Date()) {
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000;
}

export function hasAttemptedCase(progress: StudyState['mcqs'], caseId: string) {
  return (progress[caseId]?.attempts ?? 0) > 0;
}

function interleaveQuestions(
  subjects: readonly SubjectModule[],
  casesFor: (subject: SubjectModule) => readonly CaseMCQ[],
  offset: number,
): StudyCase[] {
  const decks = subjects.map((subject) => ({ subject: subject.meta, cases: casesFor(subject) }));
  const interleaved: StudyCase[] = [];
  const maxDeckLength = Math.max(0, ...decks.map(({ cases }) => cases.length));
  for (let i = 0; i < maxDeckLength; i += 1) {
    for (const { subject, cases } of decks) {
      const mcq = cases[i];
      if (mcq) interleaved.push({ mcq, subject });
    }
  }
  if (interleaved.length === 0) return [];
  const start = offset % interleaved.length;
  return [...interleaved.slice(start), ...interleaved.slice(0, start)];
}

function unseenCases(
  subjects: readonly SubjectModule[],
  progress: StudyState['mcqs'],
  casesFor: (subject: SubjectModule) => readonly CaseMCQ[],
  offset: number,
) {
  return interleaveQuestions(subjects, casesFor, offset).filter(
    ({ mcq }) => !hasAttemptedCase(progress, mcq.id),
  );
}

function casesForMode(subject: SubjectModule, mode: QuestionMode): readonly CaseMCQ[] {
  if (mode === 'true-false') return subject.trueFalse ?? [];
  if (mode === 'multiple-choice') return subject.multipleChoice ?? [];
  return subject.mcqs;
}

export function getAllQuestionsByMode(
  subjects: readonly SubjectModule[],
  mode: QuestionMode,
  offset = 0,
): StudyCase[] {
  return interleaveQuestions(subjects, (subject) => casesForMode(subject, mode), offset);
}

export function getAvailableCases(
  subjects: readonly SubjectModule[],
  progress: StudyState['mcqs'],
  offset = 0,
  mode: QuestionMode = 'cases',
) {
  const main = unseenCases(subjects, progress, (subject) => casesForMode(subject, mode), offset);
  if (main.length > 0) return { items: main, reserve: false };

  if (mode !== 'cases') {
    return { items: [] as StudyCase[], reserve: false };
  }

  const reserve = unseenCases(subjects, progress, (subject) => RESERVE_CASES[subject.meta.id], offset);
  return { items: reserve, reserve: reserve.length > 0 };
}
