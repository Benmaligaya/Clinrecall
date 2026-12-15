export type SubjectId =
  | 'clinical-chemistry'
  | 'hematology'
  | 'clinical-microscopy'
  | 'immunology-serology'
  | 'microbiology'
  | 'uploaded-pdf'
  | 'uploaded-pdf-synovial'
  | 'uploaded-pdf-hema'
  | 'uploaded-pdf-hema-2';

export type VisualSimId =
  | 'spectrophotometry'
  | 'rbc-coagulation'
  | 'urinalysis-sediment'
  | 'elisa-hook'
  | 'gram-biochem'
  | 'body-fluids';

export type SubjectAccentKey =
  | 'amber'
  | 'crimson'
  | 'teal'
  | 'indigo'
  | 'emerald'
  | 'sky';

export type Rating = 'again' | 'hard' | 'good' | 'easy';

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  shortCode: string;
  tagline: string;
  accent: SubjectAccentKey;
  examFocus: string;
}

export interface LessonUnit {
  id: string;
  title: string;
  estimatedMinutes: number;
  feynmanSummary: string;
  labPrinciple: string;
  clinicalCorrelation: string;
  visualSimId: VisualSimId;
  visualPreset?: string;
  highYieldPearls: string[];
}

export interface Flashcard {
  id: string;
  lessonId: string;
  front: string;
  back: string;
  mnemonic?: string;
  tags: string[];
}

export interface MCQOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
  isCorrect: boolean;
  rationale: string;
}

export interface LabValueItem {
  label: string;
  value: string;
  refRange: string;
  flag?: 'H' | 'L' | 'N';
}

export interface CaseMCQ {
  id: string;
  lessonId: string;
  vignette: string;
  labValues?: LabValueItem[];
  question: string;
  options: MCQOption[];
}

export type QuestionMode = 'cases' | 'true-false' | 'multiple-choice';

export interface SubjectModule {
  meta: SubjectMeta;
  lessons: LessonUnit[];
  flashcards: Flashcard[];
  mcqs: CaseMCQ[];
  trueFalse?: CaseMCQ[];
  multipleChoice?: CaseMCQ[];
}

export interface FlashcardProgress {
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  dueAt: number;
  lastRating?: Rating;
  needsReview: boolean;
}

export interface MCQProgress {
  attempts: number;
  lastCorrect: boolean;
  weakStreak: number | null;
  mastered: boolean;
  lastAttemptDay?: number;
}

export interface StudyState {
  version: 1;
  theme: 'light' | 'dark';
  flashcards: Record<string, FlashcardProgress>;
  mcqs: Record<string, MCQProgress>;
  completedLessons: string[];
  xp: number;
  dailyXp?: number;
  dailyXpDay?: number;
  streakDays?: number;
  lastActiveDay?: number;
  pomodoroSessionsCompleted: number;
  updatedAt: number;
}
