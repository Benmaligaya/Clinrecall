import { getAllMcqs } from '../../data/subjects';
import { CASE_HINTS } from '../../data/subjects/case-hints';
import { LAB_SHIFT_CASES } from '../../data/subjects/lab-shift-cases';
import { RESERVE_CASES } from '../../data/subjects/reserve-cases';
import { getHintLimit } from '../useQuestionHints';

describe('quiz hints', () => {
  it('allocates roughly 35% of the questions with at least one per nonempty set', () => {
    expect([0, 1, 2, 3, 4, 10, 12].map(getHintLimit)).toEqual([0, 1, 1, 1, 1, 4, 4]);
  });

  it('provides a clue for every main, reserve, and Lab Shift case', () => {
    const cases = [
      ...getAllMcqs().map(({ mcq }) => mcq),
      ...Object.values(RESERVE_CASES).flat(),
      ...LAB_SHIFT_CASES.map(({ mcq }) => mcq),
    ];
    expect(Object.keys(CASE_HINTS).sort()).toEqual(cases.map(({ id }) => id).sort());
  });
});
