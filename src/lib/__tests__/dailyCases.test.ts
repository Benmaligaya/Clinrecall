import { SUBJECTS, clinicalChemistrySubject } from '../../data/subjects';
import { RESERVE_CASES } from '../../data/subjects/reserve-cases';
import { validateSubjectModule } from '../../data/validate';
import { getAllQuestionsByMode, getAvailableCases, getLocalStudyDay } from '../dailyCases';
import { createDefaultState } from '../storage';
import { getWeakSpotItems, recordMcqAttempt } from '../weakSpots';

describe('daily practice cases', () => {
  it('rotates the daily mix and skips previous attempts across both quiz scopes', () => {
    const state = createDefaultState();
    const before = getLocalStudyDay(new Date(2026, 10, 27, 23, 59));
    const after = getLocalStudyDay(new Date(2026, 10, 28, 0, 0));
    const firstSet = getAvailableCases(SUBJECTS, state.mcqs, before * 12).items.slice(0, 12);
    expect(new Set(firstSet.map(({ subject }) => subject.id)).size).toBe(SUBJECTS.length);
    for (const { mcq } of firstSet) {
      state.mcqs[mcq.id] = recordMcqAttempt(undefined, false);
    }
    const seen = firstSet.map(({ mcq }) => mcq.id);
    const next = getAvailableCases(SUBJECTS, state.mcqs, after * 12);
    expect(after - before).toBe(1);
    expect(next.items).toHaveLength(108);
    expect(next.items.every(({ mcq }) => !seen.includes(mcq.id))).toBe(true);
    const ccSeenCount = firstSet.filter(({ subject }) => subject.id === 'clinical-chemistry').length;
    expect(getAvailableCases([clinicalChemistrySubject], state.mcqs).items).toHaveLength(
      clinicalChemistrySubject.mcqs.length - ccSeenCount,
    );
  });

  it('unlocks valid reserve cases after the main bank and ends when they are attempted', () => {
    const state = createDefaultState();
    const ids = new Set<string>();
    for (const subject of SUBJECTS) {
      const cases = [...subject.mcqs, ...RESERVE_CASES[subject.meta.id]];
      expect(validateSubjectModule({ ...subject, mcqs: cases })).toEqual([]);
      for (const mcq of cases) ids.add(mcq.id);
      for (const mcq of subject.mcqs) {
        state.mcqs[mcq.id] = recordMcqAttempt(undefined, true);
      }
    }
    expect(ids.size).toBe(136);
    const reserve = getAvailableCases(SUBJECTS, state.mcqs);
    expect(reserve.reserve).toBe(true);
    expect(reserve.items).toHaveLength(16);
    for (const { mcq } of reserve.items) {
      state.mcqs[mcq.id] = recordMcqAttempt(undefined, false);
    }
    expect(getAvailableCases(SUBJECTS, state.mcqs).items).toEqual([]);
    expect(getWeakSpotItems(SUBJECTS, state)).toHaveLength(16);
  });

  it('tracks True/False and Multiple Choice pools independently from Case MCQs', () => {
    const state = createDefaultState();
    const tfAll = getAllQuestionsByMode(SUBJECTS, 'true-false');
    const mcAll = getAllQuestionsByMode(SUBJECTS, 'multiple-choice');

    expect(tfAll).toHaveLength(48);
    expect(mcAll).toHaveLength(48);

    state.mcqs[tfAll[0]!.mcq.id] = recordMcqAttempt(undefined, false);

    expect(getAvailableCases(SUBJECTS, state.mcqs, 0, 'true-false').items).toHaveLength(47);
    expect(getAvailableCases(SUBJECTS, state.mcqs, 0, 'multiple-choice').items).toHaveLength(48);
    expect(getAvailableCases(SUBJECTS, state.mcqs, 0, 'cases').items).toHaveLength(120);
    expect(getWeakSpotItems(SUBJECTS, state).map((w) => w.mcq.id)).toContain(tfAll[0]!.mcq.id);
  });
});
