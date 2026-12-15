import type { CaseMCQ, Flashcard, SubjectMeta, SubjectModule } from '../types';
import { clinicalChemistrySubject } from './clinical-chemistry';
import { clinicalMicroscopySubject } from './clinical-microscopy';
import { hematologySubject } from './hematology';
import { immunologySerologySubject } from './immunology-serology';
import { microbiologySubject } from './microbiology';
import { uploadedPdfSubject } from './uploaded-pdf';
import { uploadedPdfSynovialSubject } from './uploaded-pdf-synovial';
import { uploadedPdfHemaSubject } from './uploaded-pdf-hema';
import { uploadedPdfHema2Subject } from './uploaded-pdf-hema-2';

export const SUBJECTS: SubjectModule[] = [
  clinicalChemistrySubject,
  hematologySubject,
  clinicalMicroscopySubject,
  immunologySerologySubject,
  microbiologySubject,
  uploadedPdfSubject,
  uploadedPdfSynovialSubject,
  uploadedPdfHemaSubject,
  uploadedPdfHema2Subject,
];

export function getSubjectById(id: string): SubjectModule | undefined {
  return SUBJECTS.find((subject) => subject.meta.id === id);
}

export function getAllFlashcards(): Array<{ card: Flashcard; subject: SubjectMeta }> {
  return SUBJECTS.flatMap((subject) =>
    subject.flashcards.map((card) => ({ card, subject: subject.meta })),
  );
}

export function getAllMcqs(): Array<{ mcq: CaseMCQ; subject: SubjectMeta }> {
  return SUBJECTS.flatMap((subject) =>
    subject.mcqs.map((mcq) => ({ mcq, subject: subject.meta })),
  );
}

export function getAllTrueFalse(): Array<{ mcq: CaseMCQ; subject: SubjectMeta }> {
  return SUBJECTS.flatMap((subject) =>
    (subject.trueFalse ?? []).map((mcq) => ({ mcq, subject: subject.meta })),
  );
}

export function getAllMultipleChoice(): Array<{ mcq: CaseMCQ; subject: SubjectMeta }> {
  return SUBJECTS.flatMap((subject) =>
    (subject.multipleChoice ?? []).map((mcq) => ({ mcq, subject: subject.meta })),
  );
}

export {
  clinicalChemistrySubject,
  hematologySubject,
  clinicalMicroscopySubject,
  immunologySerologySubject,
  microbiologySubject,
  uploadedPdfSubject,
  uploadedPdfSynovialSubject,
  uploadedPdfHemaSubject,
  uploadedPdfHema2Subject,
};
