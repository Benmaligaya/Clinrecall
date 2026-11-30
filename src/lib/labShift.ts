import { LAB_SHIFT_CASES, SHIFT_SKILLS, type ShiftSkill } from '../data/subjects/lab-shift-cases';
import type { StudyState } from '../data/types';
import { hasAttemptedCase } from './dailyCases';

const RELATED_CASES_BY_SKILL: Record<ShiftSkill, readonly string[]> = (
  Object.keys(SHIFT_SKILLS) as ShiftSkill[]
).reduce(
  (acc, skill) => {
    acc[skill] = [
      ...SHIFT_SKILLS[skill].relatedCases,
      ...LAB_SHIFT_CASES.filter((entry) => entry.skill === skill).map(({ mcq }) => mcq.id),
    ];
    return acc;
  },
  {} as Record<ShiftSkill, readonly string[]>
);

export function planLabShift(progress: StudyState['mcqs'], day: number, limit: number) {
  if (limit <= 0 || LAB_SHIFT_CASES.length === 0) return [];

  const start = ((day % LAB_SHIFT_CASES.length) + LAB_SHIFT_CASES.length) % LAB_SHIFT_CASES.length;
  const rotated = [...LAB_SHIFT_CASES.slice(start), ...LAB_SHIFT_CASES.slice(0, start)];
  const unseen = rotated.filter(({ mcq }) => !hasAttemptedCase(progress, mcq.id));
  const ranked = unseen.map((entry) => {
    const related = RELATED_CASES_BY_SKILL[entry.skill];
    const needsRevisit = related.some((id) => {
      const previous = progress[id];
      return (
        previous?.weakStreak != null &&
        (previous.lastAttemptDay === undefined || previous.lastAttemptDay < day)
      );
    });
    return { ...entry, needsRevisit };
  });
  ranked.sort((a, b) => Number(b.needsRevisit) - Number(a.needsRevisit));

  const selected: typeof ranked = [];
  const usedSkills = new Set<ShiftSkill>();

  // First pass: maximize distinct skills
  for (const candidate of ranked) {
    if (selected.length >= limit) break;
    if (!usedSkills.has(candidate.skill)) {
      selected.push(candidate);
      usedSkills.add(candidate.skill);
    }
  }

  // Second pass: fill any remaining slots up to limit
  if (selected.length < limit) {
    const selectedIds = new Set(selected.map(({ mcq }) => mcq.id));
    for (const candidate of ranked) {
      if (selected.length >= limit) break;
      if (!selectedIds.has(candidate.mcq.id)) {
        selected.push(candidate);
        selectedIds.add(candidate.mcq.id);
      }
    }
  }

  return selected;
}
