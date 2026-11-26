import { describe, expect, it } from 'vitest';
import { validateSubjectModule } from '../../validate';
import {
  SUBJECTS,
  getAllFlashcards,
  getAllMcqs,
  getSubjectById,
} from '../index';
import { clinicalMicroscopySubject } from '../clinical-microscopy';
import { immunologySerologySubject } from '../immunology-serology';
import { microbiologySubject } from '../microbiology';

describe('Full 5-subject MedTech curriculum registry', () => {
  it('contains all 5 major subjects in canonical order', () => {
    expect(SUBJECTS).toHaveLength(5);
    expect(SUBJECTS.map((s) => s.meta.id)).toEqual([
      'clinical-chemistry',
      'hematology',
      'clinical-microscopy',
      'immunology-serology',
      'microbiology',
    ]);
  });

  it('passes validateSubjectModule with zero errors and expected counts for every subject', () => {
    for (const subject of SUBJECTS) {
      expect(validateSubjectModule(subject)).toEqual([]);
      expect(subject.lessons).toHaveLength(3);
      expect(subject.flashcards).toHaveLength(10);
      expect(subject.mcqs).toHaveLength(5);
    }
  });

  it('enforces globally unique IDs across all 15 lessons, 50 flashcards, and 25 MCQs', () => {
    const lessonIds = SUBJECTS.flatMap((s) => s.lessons.map((l) => l.id));
    const flashcardIds = SUBJECTS.flatMap((s) => s.flashcards.map((c) => c.id));
    const mcqIds = SUBJECTS.flatMap((s) => s.mcqs.map((q) => q.id));

    expect(lessonIds).toHaveLength(15);
    expect(flashcardIds).toHaveLength(50);
    expect(mcqIds).toHaveLength(25);

    const allIds = [...lessonIds, ...flashcardIds, ...mcqIds];
    expect(new Set(allIds).size).toBe(allIds.length);
  });

  it('exposes aggregate helpers getAllFlashcards, getAllMcqs, and getSubjectById', () => {
    const allFlashcards = getAllFlashcards();
    const allMcqs = getAllMcqs();

    expect(allFlashcards).toHaveLength(50);
    expect(allMcqs).toHaveLength(25);
    expect(allFlashcards[0]?.subject.id).toBe('clinical-chemistry');
    expect(allMcqs[0]?.subject.id).toBe('clinical-chemistry');

    expect(getSubjectById('clinical-microscopy')?.meta.shortCode).toBe('CM');
    expect(getSubjectById('immunology-serology')?.meta.shortCode).toBe('IS');
    expect(getSubjectById('microbiology')?.meta.shortCode).toBe('MICRO');
    expect(getSubjectById('unknown')).toBeUndefined();
  });

  it('configures simulator IDs, accents, and presets for Clinical Microscopy, Immunology & Serology, and Microbiology', () => {
    expect(clinicalMicroscopySubject.meta.accent).toBe('teal');
    expect(clinicalMicroscopySubject.lessons.map((l) => l.visualSimId)).toEqual([
      'urinalysis-sediment',
      'urinalysis-sediment',
      'urinalysis-sediment',
    ]);
    expect(clinicalMicroscopySubject.lessons.map((l) => l.visualPreset)).toEqual([
      'dipstick-chemistry',
      'urine-casts',
      'urine-crystals',
    ]);

    expect(immunologySerologySubject.meta.accent).toBe('indigo');
    expect(immunologySerologySubject.lessons.map((l) => l.visualSimId)).toEqual([
      'elisa-hook',
      'elisa-hook',
      'elisa-hook',
    ]);
    expect(immunologySerologySubject.lessons.map((l) => l.visualPreset)).toEqual([
      'zone-of-equivalence',
      'elisa-principles',
      'complement-hypersensitivity',
    ]);

    expect(microbiologySubject.meta.accent).toBe('emerald');
    expect(microbiologySubject.lessons.map((l) => l.visualSimId)).toEqual([
      'gram-biochem',
      'gram-biochem',
      'gram-biochem',
    ]);
    expect(microbiologySubject.lessons.map((l) => l.visualPreset)).toEqual([
      'gram-stain',
      'gram-pos-cocci',
      'enterobacterales-biochem',
    ]);
  });

  it('distributes correct MCQ option letters across A-D in each new subject', () => {
    for (const subject of [
      clinicalMicroscopySubject,
      immunologySerologySubject,
      microbiologySubject,
    ]) {
      const correctIds = subject.mcqs.map(
        (mcq) => mcq.options.find((o) => o.isCorrect)?.id,
      );
      expect(new Set(correctIds)).toEqual(new Set(['A', 'B', 'C', 'D']));
    }
  });
});
