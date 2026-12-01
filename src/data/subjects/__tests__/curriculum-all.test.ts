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
import { LAB_SHIFT_CASES } from '../lab-shift-cases';
import { microbiologySubject } from '../microbiology';
import { RESERVE_CASES } from '../reserve-cases';
import { uploadedPdfSubject } from '../uploaded-pdf';
import { uploadedPdfSynovialSubject } from '../uploaded-pdf-synovial';

describe('Full 7-subject MedTech curriculum registry', () => {
  it('contains all 7 subjects in canonical order', () => {
    expect(SUBJECTS).toHaveLength(7);
    expect(SUBJECTS.map((s) => s.meta.id)).toEqual([
      'clinical-chemistry',
      'hematology',
      'clinical-microscopy',
      'immunology-serology',
      'microbiology',
      'uploaded-pdf',
      'uploaded-pdf-synovial',
    ]);
  });

  it('passes validateSubjectModule with zero errors and expected counts for every subject', () => {
    for (const subject of SUBJECTS) {
      expect(validateSubjectModule(subject)).toEqual([]);
      if (subject.meta.id === 'uploaded-pdf') {
        expect(subject.lessons).toHaveLength(4);
        expect(subject.flashcards).toHaveLength(13);
        expect(subject.mcqs).toHaveLength(16);
      } else if (subject.meta.id === 'uploaded-pdf-synovial') {
        expect(subject.lessons).toHaveLength(1);
        expect(subject.flashcards).toHaveLength(3);
        expect(subject.mcqs).toHaveLength(8);
      } else if (subject.meta.id === 'clinical-microscopy') {
        expect(subject.lessons).toHaveLength(3);
        expect(subject.flashcards).toHaveLength(10);
        expect(subject.mcqs).toHaveLength(32);
      } else {
        expect(subject.lessons).toHaveLength(3);
        expect(subject.flashcards).toHaveLength(10);
        expect(subject.mcqs).toHaveLength(12);
      }
    }
  });

  it('enforces globally unique IDs across all 20 lessons, 66 flashcards, and 124 MCQs (main, reserve, and lab shift)', () => {
    const lessonIds = SUBJECTS.flatMap((s) => s.lessons.map((l) => l.id));
    const flashcardIds = SUBJECTS.flatMap((s) => s.flashcards.map((c) => c.id));
    const mainMcqIds = SUBJECTS.flatMap((s) => s.mcqs.map((q) => q.id));
    const reserveMcqIds = Object.values(RESERVE_CASES).flat().map((q) => q.id);
    const labShiftMcqIds = LAB_SHIFT_CASES.map(({ mcq }) => mcq.id);

    expect(lessonIds).toHaveLength(20);
    expect(flashcardIds).toHaveLength(66);
    expect(mainMcqIds).toHaveLength(104);
    expect(reserveMcqIds).toHaveLength(14);
    expect(labShiftMcqIds).toHaveLength(6);

    const allIds = [...lessonIds, ...flashcardIds, ...mainMcqIds, ...reserveMcqIds, ...labShiftMcqIds];
    expect(new Set(allIds).size).toBe(allIds.length);
  });

  it('exposes aggregate helpers getAllFlashcards, getAllMcqs, and getSubjectById', () => {
    const allFlashcards = getAllFlashcards();
    const allMcqs = getAllMcqs();

    expect(allFlashcards).toHaveLength(66);
    expect(allMcqs).toHaveLength(104);
    expect(allMcqs.length).toBeGreaterThan(allFlashcards.length);
    expect(allFlashcards[0]?.subject.id).toBe('clinical-chemistry');
    expect(allMcqs[0]?.subject.id).toBe('clinical-chemistry');

    expect(getSubjectById('clinical-microscopy')?.meta.shortCode).toBe('CM');
    expect(getSubjectById('immunology-serology')?.meta.shortCode).toBe('IS');
    expect(getSubjectById('microbiology')?.meta.shortCode).toBe('MICRO');
    expect(getSubjectById('uploaded-pdf')?.meta.shortCode).toBe('Uploaded PDF');
    expect(getSubjectById('uploaded-pdf-synovial')?.meta.shortCode).toBe('Uploaded PDF');
    expect(getSubjectById('unknown')).toBeUndefined();
  });

  it('configures simulator IDs, accents, and presets for Clinical Microscopy, Immunology & Serology, Microbiology, and Uploaded PDF', () => {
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

    expect(uploadedPdfSubject.meta.shortCode).toBe('Uploaded PDF');
    expect(uploadedPdfSubject.meta.accent).toBe('sky');
    expect(uploadedPdfSubject.lessons.map((l) => l.visualSimId)).toEqual([
      'body-fluids',
      'body-fluids',
      'body-fluids',
      'body-fluids',
    ]);
    expect(uploadedPdfSubject.lessons.map((l) => l.visualPreset)).toEqual([
      'sputum-sweat',
      'amniotic-flm',
      'csf-meningitis',
      'seminal-fluid',
    ]);

    expect(uploadedPdfSynovialSubject.meta.shortCode).toBe('Uploaded PDF');
    expect(uploadedPdfSynovialSubject.meta.accent).toBe('sky');
    expect(uploadedPdfSynovialSubject.lessons.map((l) => l.visualSimId)).toEqual(['body-fluids']);
    expect(uploadedPdfSynovialSubject.lessons.map((l) => l.visualPreset)).toEqual(['synovial-fluid']);
  });

  it('distributes correct MCQ option letters across A-D and includes True/False items in every subject', () => {
    for (const subject of SUBJECTS) {
      const correctIds = subject.mcqs.map(
        (mcq) => mcq.options.find((o) => o.isCorrect)?.id,
      );
      expect(new Set(correctIds)).toEqual(new Set(['A', 'B', 'C', 'D']));
      expect(subject.mcqs.some((mcq) => mcq.options.length === 2)).toBe(true);
      expect(subject.mcqs.some((mcq) => mcq.options.length === 4)).toBe(true);
    }
  });
});
