import { clinicalMicroscopySubject } from '../../data/subjects';
import { LAB_SHIFT_CASES } from '../../data/subjects/lab-shift-cases';
import { validateSubjectModule } from '../../data/validate';
import { planLabShift } from '../labShift';
import { createDefaultState, parseAndValidateBackup } from '../storage';
import { getWeakSpotItems, recordMcqAttempt } from '../weakSpots';

describe('Lab Shift planning', () => {
  it('revisits a missed skill on a later day using an unseen case', () => {
    const state = createDefaultState();
    state.mcqs['shift-cm-casts-01'] = {
      ...recordMcqAttempt(undefined, false),
      lastAttemptDay: 10,
    };
    const sameDay = planLabShift(state.mcqs, 10, 1);
    expect(sameDay[0]?.needsRevisit).toBe(false);
    const nextDay = planLabShift(state.mcqs, 11, 2);
    expect(nextDay[0]?.mcq.id).toBe('shift-cm-casts-02');
    expect(nextDay[0]?.needsRevisit).toBe(true);
    expect(nextDay[1]?.skill).not.toBe(nextDay[0]?.skill);
    expect(parseAndValidateBackup(JSON.stringify(state))).toEqual({ ok: true, state });
    expect(getWeakSpotItems([clinicalMicroscopySubject], state).map(({ mcq }) => mcq.id))
      .toEqual(['shift-cm-casts-01']);
  });

  it('validates the six cases and stops offering them once answered', () => {
    const state = createDefaultState();
    const cases = LAB_SHIFT_CASES.map(({ mcq }) => mcq);
    expect(new Set(cases.map(({ id }) => id)).size).toBe(6);
    expect(validateSubjectModule({
      ...clinicalMicroscopySubject,
      mcqs: [...clinicalMicroscopySubject.mcqs, ...cases],
    })).toEqual([]);
    for (const mcq of cases) state.mcqs[mcq.id] = recordMcqAttempt(undefined, true);
    expect(planLabShift(state.mcqs, 11, 2)).toEqual([]);
  });

  it('honors limit <= 0 and limit > 2 while preferring distinct skills first', () => {
    const state = createDefaultState();
    expect(planLabShift(state.mcqs, 10, 0)).toEqual([]);
    const three = planLabShift(state.mcqs, 10, 3);
    expect(three).toHaveLength(3);
    expect(new Set(three.map(({ skill }) => skill)).size).toBe(3);
  });
});
