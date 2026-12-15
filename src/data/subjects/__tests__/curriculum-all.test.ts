import { describe, expect, it } from 'vitest';
import { validateSubjectModule } from '../../validate';
import {
  SUBJECTS,
  getAllFlashcards,
  getAllMcqs,
  getAllMultipleChoice,
  getAllTrueFalse,
  getSubjectById,
} from '../index';
import { clinicalMicroscopySubject } from '../clinical-microscopy';
import { immunologySerologySubject } from '../immunology-serology';
import { LAB_SHIFT_CASES } from '../lab-shift-cases';
import { microbiologySubject } from '../microbiology';
import { RESERVE_CASES } from '../reserve-cases';
import { uploadedPdfSubject } from '../uploaded-pdf';
import { uploadedPdfSynovialSubject } from '../uploaded-pdf-synovial';
import { uploadedPdfHemaSubject } from '../uploaded-pdf-hema';
import { uploadedPdfHema2Subject } from '../uploaded-pdf-hema-2';

describe('Full 9-subject MedTech curriculum registry', () => {
  it('contains all 9 subjects in canonical order', () => {
    expect(SUBJECTS).toHaveLength(9);
    expect(SUBJECTS.map((s) => s.meta.id)).toEqual([
      'clinical-chemistry',
      'hematology',
      'clinical-microscopy',
      'immunology-serology',
      'microbiology',
      'uploaded-pdf',
      'uploaded-pdf-synovial',
      'uploaded-pdf-hema',
      'uploaded-pdf-hema-2',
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
      } else if (subject.meta.id === 'uploaded-pdf-hema') {
        expect(subject.lessons).toHaveLength(5);
        expect(subject.flashcards).toHaveLength(15);
        expect(subject.mcqs).toHaveLength(20);
      } else if (subject.meta.id === 'uploaded-pdf-hema-2') {
        expect(subject.lessons).toHaveLength(7);
        expect(subject.flashcards).toHaveLength(28);
        expect(subject.mcqs).toHaveLength(28);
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

  it('enforces globally unique IDs across all 32 lessons, 109 flashcards, and 304 questions', () => {
    const lessonIds = SUBJECTS.flatMap((s) => s.lessons.map((l) => l.id));
    const flashcardIds = SUBJECTS.flatMap((s) => s.flashcards.map((c) => c.id));
    const mainMcqIds = SUBJECTS.flatMap((s) => s.mcqs.map((q) => q.id));
    const tfIds = SUBJECTS.flatMap((s) => (s.trueFalse ?? []).map((q) => q.id));
    const mcIds = SUBJECTS.flatMap((s) => (s.multipleChoice ?? []).map((q) => q.id));
    const reserveMcqIds = Object.values(RESERVE_CASES).flat().map((q) => q.id);
    const labShiftMcqIds = LAB_SHIFT_CASES.map(({ mcq }) => mcq.id);

    expect(lessonIds).toHaveLength(32);
    expect(flashcardIds).toHaveLength(109);
    expect(mainMcqIds).toHaveLength(152);
    expect(tfIds).toHaveLength(64);
    expect(mcIds).toHaveLength(64);
    expect(reserveMcqIds).toHaveLength(18);
    expect(labShiftMcqIds).toHaveLength(6);

    const allIds = [
      ...lessonIds,
      ...flashcardIds,
      ...mainMcqIds,
      ...tfIds,
      ...mcIds,
      ...reserveMcqIds,
      ...labShiftMcqIds,
    ];
    expect(new Set(allIds).size).toBe(allIds.length);
  });

  it('keeps Case MCQs strictly 4-option clinical vignettes and covers every lesson with 2+ True/False and 2+ Multiple Choice', () => {
    for (const subject of SUBJECTS) {
      for (const mcq of subject.mcqs) {
        expect(mcq.vignette.trim().length).toBeGreaterThan(0);
        expect(mcq.options).toHaveLength(4);
      }

      const tf = subject.trueFalse ?? [];
      const mc = subject.multipleChoice ?? [];
      expect(tf).toHaveLength(subject.lessons.length * 2);
      expect(mc).toHaveLength(subject.lessons.length * 2);

      for (const lesson of subject.lessons) {
        const lessonTf = tf.filter((q) => q.lessonId === lesson.id);
        const lessonMc = mc.filter((q) => q.lessonId === lesson.id);
        expect(lessonTf.length).toBeGreaterThanOrEqual(2);
        expect(lessonMc.length).toBeGreaterThanOrEqual(2);
      }
    }

    expect(getAllTrueFalse()).toHaveLength(64);
    expect(getAllMultipleChoice()).toHaveLength(64);
  });

  it('exposes aggregate helpers getAllFlashcards, getAllMcqs, and getSubjectById', () => {
    const allFlashcards = getAllFlashcards();
    const allMcqs = getAllMcqs();

    expect(allFlashcards).toHaveLength(109);
    expect(allMcqs).toHaveLength(152);
    expect(allMcqs.length).toBeGreaterThan(allFlashcards.length);
    expect(allFlashcards[0]?.subject.id).toBe('clinical-chemistry');
    expect(allMcqs[0]?.subject.id).toBe('clinical-chemistry');

    expect(getSubjectById('clinical-microscopy')?.meta.shortCode).toBe('CM');
    expect(getSubjectById('immunology-serology')?.meta.shortCode).toBe('IS');
    expect(getSubjectById('microbiology')?.meta.shortCode).toBe('MICRO');
    expect(getSubjectById('uploaded-pdf')?.meta.shortCode).toBe('Uploaded PDF');
    expect(getSubjectById('uploaded-pdf-synovial')?.meta.shortCode).toBe('Uploaded PDF');
    expect(getSubjectById('uploaded-pdf-hema')?.meta.shortCode).toBe('Uploaded PDF');
    expect(getSubjectById('uploaded-pdf-hema-2')?.meta.shortCode).toBe('Uploaded PDF');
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

    expect(uploadedPdfHemaSubject.meta.shortCode).toBe('Uploaded PDF');
    expect(uploadedPdfHemaSubject.meta.accent).toBe('sky');
    expect(uploadedPdfHemaSubject.lessons.map((l) => l.visualSimId)).toEqual([
      'rbc-coagulation',
      'rbc-coagulation',
      'rbc-coagulation',
      'rbc-coagulation',
      'rbc-coagulation',
    ]);

    expect(uploadedPdfHema2Subject.meta.shortCode).toBe('Uploaded PDF');
    expect(uploadedPdfHema2Subject.meta.accent).toBe('sky');
    expect(uploadedPdfHema2Subject.lessons.map((l) => l.visualSimId)).toEqual([
      'rbc-coagulation',
      'rbc-coagulation',
      'rbc-coagulation',
      'rbc-coagulation',
      'rbc-coagulation',
      'rbc-coagulation',
      'rbc-coagulation',
    ]);
  });

  it('distributes Case MCQ answers across A-D and balances separated True/False & Multiple Choice banks in every subject', () => {
    for (const subject of SUBJECTS) {
      const correctIds = subject.mcqs.map(
        (mcq) => mcq.options.find((o) => o.isCorrect)?.id,
      );
      expect(new Set(correctIds)).toEqual(new Set(['A', 'B', 'C', 'D']));
      expect(subject.mcqs.every((mcq) => mcq.options.length === 4)).toBe(true);

      const tf = subject.trueFalse ?? [];
      expect(tf.every((q) => q.options.length === 2)).toBe(true);
      expect(new Set(tf.map((q) => q.options.find((o) => o.isCorrect)?.id))).toEqual(
        new Set(['A', 'B']),
      );

      const mc = subject.multipleChoice ?? [];
      expect(mc.every((q) => q.options.length === 4)).toBe(true);
    }
  });
});
