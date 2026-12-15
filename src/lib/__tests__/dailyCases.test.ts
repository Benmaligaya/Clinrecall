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
    const baseSet = getAvailableCases(SUBJECTS, state.mcqs, 0).items.slice(0, SUBJECTS.length);
    expect(new Set(baseSet.map(({ subject }) => subject.id)).size).toBe(SUBJECTS.length);
    const firstSet = getAvailableCases(SUBJECTS, state.mcqs, before * 12).items.slice(0, 12);
    expect(firstSet[0]?.mcq.id).not.toBe(
      getAvailableCases(SUBJECTS, state.mcqs, after * 12).items[0]?.mcq.id,
    );
    for (const { mcq } of firstSet) {
      state.mcqs[mcq.id] = recordMcqAttempt(undefined, false);
    }
    const seen = firstSet.map(({ mcq }) => mcq.id);
    const next = getAvailableCases(SUBJECTS, state.mcqs, after * 12);
    expect(after - before).toBe(1);
    expect(next.items).toHaveLength(140);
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
    expect(ids.size).toBe(170);
    const reserve = getAvailableCases(SUBJECTS, state.mcqs);
    expect(reserve.reserve).toBe(true);
    expect(reserve.items).toHaveLength(18);
    for (const { mcq } of reserve.items) {
      state.mcqs[mcq.id] = recordMcqAttempt(undefined, false);
    }
    expect(getAvailableCases(SUBJECTS, state.mcqs).items).toEqual([]);
    expect(getWeakSpotItems(SUBJECTS, state)).toHaveLength(18);
  });

  it('tracks True/False and Multiple Choice pools independently from Case MCQs', () => {
    const state = createDefaultState();
    const tfAll = getAllQuestionsByMode(SUBJECTS, 'true-false');
    const mcAll = getAllQuestionsByMode(SUBJECTS, 'multiple-choice');

    expect(tfAll).toHaveLength(64);
    expect(mcAll).toHaveLength(64);

    state.mcqs[tfAll[0]!.mcq.id] = recordMcqAttempt(undefined, false);

    expect(getAvailableCases(SUBJECTS, state.mcqs, 0, 'true-false').items).toHaveLength(63);
    expect(getAvailableCases(SUBJECTS, state.mcqs, 0, 'multiple-choice').items).toHaveLength(64);
    expect(getAvailableCases(SUBJECTS, state.mcqs, 0, 'cases').items).toHaveLength(152);
    expect(getWeakSpotItems(SUBJECTS, state).map((w) => w.mcq.id)).toContain(tfAll[0]!.mcq.id);
  });
});
