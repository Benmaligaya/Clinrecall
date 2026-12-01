import type { CaseMCQ, MCQOption, SubjectModule } from './types';

const MCQ_OPTION_IDS: ReadonlyArray<MCQOption['id']> = ['A', 'B', 'C', 'D'];
const TF_OPTION_IDS: ReadonlyArray<MCQOption['id']> = ['A', 'B'];

function isBlank(value: string | undefined): boolean {
  return !value || value.trim().length === 0;
}

interface ValidateMcqOptions {
  requireVignette?: boolean;
  requiredOptionCount?: 2 | 4;
}

function validateMcq(
  mcq: CaseMCQ,
  lessonIds: ReadonlySet<string>,
  opts: ValidateMcqOptions = {},
): string[] {
  const { requireVignette = true, requiredOptionCount } = opts;
  const errors: string[] = [];
  const prefix = `MCQ "${mcq.id || '<missing-id>'}"`;

  if (isBlank(mcq.id)) {
    errors.push('MCQ has an empty id.');
  }
  if (isBlank(mcq.lessonId) || !lessonIds.has(mcq.lessonId)) {
    errors.push(`${prefix} references invalid lessonId "${mcq.lessonId}".`);
  }
  if (requireVignette && isBlank(mcq.vignette)) {
    errors.push(`${prefix} has an empty vignette.`);
  }
  if (isBlank(mcq.question)) {
    errors.push(`${prefix} has an empty question.`);
  }

  const isTrueFalse = mcq.options.length === 2;
  const isFourChoice = mcq.options.length === 4;
  if (requiredOptionCount !== undefined && mcq.options.length !== requiredOptionCount) {
    errors.push(`${prefix} must have exactly ${requiredOptionCount} options (found ${mcq.options.length}).`);
  } else if (!isTrueFalse && !isFourChoice) {
    errors.push(`${prefix} must have either 2 (True/False) or 4 (A-D) options (found ${mcq.options.length}).`);
  }

  const seenLetters = new Set<string>();
  let correctCount = 0;

  for (const option of mcq.options) {
    seenLetters.add(option.id);
    if (option.isCorrect) {
      correctCount += 1;
    }
    if (isBlank(option.text)) {
      errors.push(`${prefix} option ${option.id} has empty text.`);
    }
    if (isBlank(option.rationale)) {
      errors.push(`${prefix} option ${option.id} has an empty rationale.`);
    }
  }

  const requiredLetters = isTrueFalse ? TF_OPTION_IDS : MCQ_OPTION_IDS;
  for (const letter of requiredLetters) {
    if (!seenLetters.has(letter)) {
      errors.push(`${prefix} is missing option "${letter}".`);
    }
  }

  if (correctCount !== 1) {
    errors.push(
      `${prefix} must have exactly 1 correct option (found ${correctCount}).`,
    );
  }

  return errors;
}

/**
 * Validates structural and referential integrity of a curriculum SubjectModule.
 * Returns an empty array when the module is valid.
 */
export function validateSubjectModule(mod: SubjectModule): string[] {
  const errors: string[] = [];

  if (isBlank(mod.meta.id)) errors.push('Subject meta.id must not be empty.');
  if (isBlank(mod.meta.name)) errors.push('Subject meta.name must not be empty.');
  if (isBlank(mod.meta.shortCode)) errors.push('Subject meta.shortCode must not be empty.');
  if (isBlank(mod.meta.tagline)) errors.push('Subject meta.tagline must not be empty.');
  if (isBlank(mod.meta.accent)) errors.push('Subject meta.accent must not be empty.');
  if (isBlank(mod.meta.examFocus)) errors.push('Subject meta.examFocus must not be empty.');

  if (mod.lessons.length === 0) {
    errors.push('Subject must contain at least one lesson.');
  }

  const seenIds = new Set<string>();
  const lessonIds = new Set<string>();

  const registerId = (id: string, kind: string): void => {
    if (isBlank(id)) return;
    if (seenIds.has(id)) {
      errors.push(`Duplicate ID "${id}" detected (${kind}).`);
    } else {
      seenIds.add(id);
    }
  };

  for (const lesson of mod.lessons) {
    registerId(lesson.id, 'lesson');
    if (!isBlank(lesson.id)) {
      lessonIds.add(lesson.id);
    } else {
      errors.push('Lesson has an empty id.');
    }

    const label = `Lesson "${lesson.id || '<missing-id>'}"`;
    if (isBlank(lesson.title)) errors.push(`${label} has an empty title.`);
    if (lesson.estimatedMinutes <= 0) {
      errors.push(`${label} estimatedMinutes must be positive.`);
    }
    if (isBlank(lesson.feynmanSummary)) {
      errors.push(`${label} has an empty feynmanSummary.`);
    }
    if (isBlank(lesson.labPrinciple)) {
      errors.push(`${label} has an empty labPrinciple.`);
    }
    if (isBlank(lesson.clinicalCorrelation)) {
      errors.push(`${label} has an empty clinicalCorrelation.`);
    }
    if (isBlank(lesson.visualSimId)) {
      errors.push(`${label} has an empty visualSimId.`);
    }
    if (lesson.highYieldPearls.length === 0 || lesson.highYieldPearls.some(isBlank)) {
      errors.push(`${label} must have non-empty highYieldPearls.`);
    }
  }

  for (const card of mod.flashcards) {
    registerId(card.id, 'flashcard');
    const label = `Flashcard "${card.id || '<missing-id>'}"`;
    if (isBlank(card.id)) errors.push('Flashcard has an empty id.');
    if (isBlank(card.lessonId) || !lessonIds.has(card.lessonId)) {
      errors.push(`${label} references invalid lessonId "${card.lessonId}".`);
    }
    if (isBlank(card.front)) errors.push(`${label} has an empty front.`);
    if (isBlank(card.back)) errors.push(`${label} has an empty back.`);
    if (card.tags.length === 0 || card.tags.some(isBlank)) {
      errors.push(`${label} must have at least one non-empty tag.`);
    }
  }

  for (const mcq of mod.mcqs) {
    registerId(mcq.id, 'mcq');
    errors.push(...validateMcq(mcq, lessonIds));
  }

  for (const tf of mod.trueFalse ?? []) {
    registerId(tf.id, 'true-false');
    errors.push(...validateMcq(tf, lessonIds, { requireVignette: false, requiredOptionCount: 2 }));
  }

  for (const mc of mod.multipleChoice ?? []) {
    registerId(mc.id, 'multiple-choice');
    errors.push(...validateMcq(mc, lessonIds, { requireVignette: false, requiredOptionCount: 4 }));
  }

  return errors;
}
