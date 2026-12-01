import { describe, expect, it } from 'vitest';
import type { SubjectModule } from '../../types';
import { validateSubjectModule } from '../../validate';
import { clinicalChemistrySubject } from '../clinical-chemistry';
import { hematologySubject } from '../hematology';

function buildValidModule(): SubjectModule {
  return {
    meta: {
      id: 'clinical-chemistry',
      name: 'Clinical Chemistry 1',
      shortCode: 'CC1',
      tagline: 'Analytical photometry and metabolic diagnostics.',
      accent: 'amber',
      examFocus: 'Beer-Lambert, OGTT, and hepatic/cardiac enzymes.',
    },
    lessons: [
      {
        id: 'test-l1',
        title: 'Spectrophotometry Basics',
        estimatedMinutes: 12,
        feynmanSummary: 'Light absorbed is proportional to analyte concentration.',
        labPrinciple: 'A = abc = 2 - log(%T).',
        clinicalCorrelation: 'Used across automated wet-chemistry analyzers.',
        visualSimId: 'spectrophotometry',
        visualPreset: 'beer-lambert',
        highYieldPearls: ['Linear up to upper analytical limit'],
      },
    ],
    flashcards: [
      {
        id: 'test-fc1',
        lessonId: 'test-l1',
        front: 'What is the Beer-Lambert formula?',
        back: 'A = abc',
        tags: ['photometry'],
      },
    ],
    mcqs: [
      {
        id: 'test-q1',
        lessonId: 'test-l1',
        vignette: 'A tech measures absorbance of a standard.',
        labValues: [
          { label: 'Transmittance', value: '10%', refRange: '0-100%', flag: 'N' },
        ],
        question: 'What is the corresponding absorbance?',
        options: [
          { id: 'A', text: '0.50', isCorrect: false, rationale: 'Would correspond to ~31.6% T.' },
          { id: 'B', text: '1.00', isCorrect: true, rationale: 'A = 2 - log(10) = 2 - 1 = 1.00.' },
          { id: 'C', text: '1.50', isCorrect: false, rationale: 'Would correspond to ~3.16% T.' },
          { id: 'D', text: '2.00', isCorrect: false, rationale: 'Would correspond to 1% T.' },
        ],
      },
    ],
  };
}

describe('validateSubjectModule', () => {
  it('returns an empty error array for a well-formed module', () => {
    expect(validateSubjectModule(buildValidModule())).toEqual([]);
  });

  it('detects an MCQ with two options marked isCorrect: true', () => {
    const mod = buildValidModule();
    const mcq = mod.mcqs[0]!;
    mcq.options[0]!.isCorrect = true;

    const errors = validateSubjectModule(mod);
    expect(errors.some((e) => e.toLowerCase().includes('correct'))).toBe(true);
  });

  it('detects an MCQ with zero options marked isCorrect: true', () => {
    const mod = buildValidModule();
    const mcq = mod.mcqs[0]!;
    mcq.options[1]!.isCorrect = false;

    const errors = validateSubjectModule(mod);
    expect(errors.some((e) => e.toLowerCase().includes('correct'))).toBe(true);
  });

  it('accepts valid 2-option True/False questions and still rejects 3-option questions', () => {
    const mod = buildValidModule();
    const mcq = mod.mcqs[0]!;
    mcq.options = mcq.options.slice(0, 3);
    expect(validateSubjectModule(mod).length).toBeGreaterThan(0);

    mcq.options = [
      { id: 'A', text: 'True', isCorrect: true, rationale: 'A = 2 - log(10) = 1.00.' },
      { id: 'B', text: 'False', isCorrect: false, rationale: 'A 10% transmittance equals 1.00 A.' },
    ];
    expect(validateSubjectModule(mod)).toEqual([]);
  });

  it('detects an MCQ option with an empty rationale', () => {
    const mod = buildValidModule();
    const mcq = mod.mcqs[0]!;
    mcq.options[2]!.rationale = '   ';

    const errors = validateSubjectModule(mod);
    expect(errors.some((e) => e.toLowerCase().includes('rationale'))).toBe(true);
  });

  it('detects invalid lessonId foreign keys on flashcards and MCQs', () => {
    const mod = buildValidModule();
    mod.flashcards[0]!.lessonId = 'nonexistent-lesson';
    mod.mcqs[0]!.lessonId = 'also-missing';

    const errors = validateSubjectModule(mod);
    expect(errors.some((e) => e.includes('nonexistent-lesson'))).toBe(true);
    expect(errors.some((e) => e.includes('also-missing'))).toBe(true);
  });

  it('detects duplicate IDs across lessons, flashcards, and MCQs', () => {
    const mod = buildValidModule();
    mod.flashcards[0]!.id = 'test-l1';

    const errors = validateSubjectModule(mod);
    expect(errors.some((e) => e.toLowerCase().includes('duplicate'))).toBe(true);
  });
});

describe('Clinical Chemistry 1 curriculum module', () => {
  it('passes validateSubjectModule with zero errors and meets required counts', () => {
    expect(validateSubjectModule(clinicalChemistrySubject)).toEqual([]);
    expect(clinicalChemistrySubject.meta.id).toBe('clinical-chemistry');
    expect(clinicalChemistrySubject.meta.shortCode).toBe('CC1');
    expect(clinicalChemistrySubject.meta.accent).toBe('amber');
    expect(clinicalChemistrySubject.lessons).toHaveLength(3);
    expect(clinicalChemistrySubject.flashcards).toHaveLength(10);
    expect(clinicalChemistrySubject.mcqs).toHaveLength(12);
  });

  it('configures spectrophotometry simulator ID and expected presets', () => {
    const presets = clinicalChemistrySubject.lessons.map((l) => l.visualPreset);
    for (const lesson of clinicalChemistrySubject.lessons) {
      expect(lesson.visualSimId).toBe('spectrophotometry');
    }
    expect(presets).toEqual(['beer-lambert', 'glucose-standard', 'michaelis-menten']);
  });
});

describe('Hematology 1 curriculum module', () => {
  it('passes validateSubjectModule with zero errors and meets required counts', () => {
    expect(validateSubjectModule(hematologySubject)).toEqual([]);
    expect(hematologySubject.meta.id).toBe('hematology');
    expect(hematologySubject.meta.shortCode).toBe('HEMA1');
    expect(hematologySubject.meta.accent).toBe('crimson');
    expect(hematologySubject.lessons).toHaveLength(3);
    expect(hematologySubject.flashcards).toHaveLength(10);
    expect(hematologySubject.mcqs).toHaveLength(12);
  });

  it('configures rbc-coagulation simulator ID and expected presets', () => {
    const presets = hematologySubject.lessons.map((l) => l.visualPreset);
    for (const lesson of hematologySubject.lessons) {
      expect(lesson.visualSimId).toBe('rbc-coagulation');
    }
    expect(presets).toEqual(['rbc-morphometry', 'hemoglobinopathy', 'coagulation-cascade']);
  });
});
