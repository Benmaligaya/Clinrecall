import type { CaseMCQ, MCQOption } from '../types';

export const SHIFT_SKILLS = {
  casts: { label: 'Urine casts', relatedCases: ['cm-q-03', 'cm-q-08', 'cm-q-10', 'cm-reserve-02'] },
  crystals: { label: 'Urine crystals', relatedCases: ['cm-q-04', 'cm-q-05', 'cm-q-12'] },
  dipstick: { label: 'Dipstick interpretation', relatedCases: ['cm-q-01', 'cm-q-02', 'cm-q-07', 'cm-reserve-01'] },
} as const;

export type ShiftSkill = keyof typeof SHIFT_SKILLS;
export type VisualClue = 'rbc-cast' | 'wbc-cast' | 'envelope' | 'hexagon' | 'heme' | 'ketone';

interface ShiftCase {
  skill: ShiftSkill;
  visual: VisualClue;
  mcq: CaseMCQ;
  evidence: readonly [string, string];
  correctEvidence: 0 | 1;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

function makeCase(
  skill: ShiftSkill,
  visual: VisualClue,
  details: Omit<CaseMCQ, 'lessonId' | 'options'>,
  choices: readonly [string, string, string, string],
  correct: MCQOption['id'],
  rationales: readonly [string, string, string, string],
  evidence: ShiftCase['evidence'],
  correctEvidence: ShiftCase['correctEvidence'],
): ShiftCase {
  const lessonId = skill === 'dipstick' ? 'cm-dipstick-chemistry' :
    skill === 'casts' ? 'cm-urine-casts' : 'cm-urine-crystals';

  return {
    skill, visual, evidence, correctEvidence,
    mcq: {
      ...details, lessonId,
      options: choices.map((text, index) => ({
        id: LETTERS[index]!,
        text,
        isCorrect: LETTERS[index] === correct,
        rationale: rationales[index]!,
      })),
    },
  };
}

export const LAB_SHIFT_CASES = [
  makeCase('casts', 'rbc-cast', {
    id: 'shift-cm-casts-01',
    vignette: 'At the urine sediment bench, the technologist sees a cylindrical structure with several uniform, anucleate red cells embedded inside it. A few free red cells are nearby.',
    question: 'What should the technologist identify in this teaching specimen?',
  }, ['Free red-cell cluster', 'Red blood cell cast', 'White blood cell cast', 'Hyaline cast'], 'B', [
    'Free cells do not share a surrounding cylindrical matrix.',
    'The cylindrical matrix encloses recognizable red cells, so the finding is a red blood cell cast.',
    'A white blood cell cast contains identifiable leukocytes.',
    'A hyaline cast has a nearly clear matrix without these cellular inclusions.',
  ], ['Red cells are embedded in a cylindrical matrix.', 'There are a few free red cells nearby.'], 0),
  makeCase('casts', 'wbc-cast', {
    id: 'shift-cm-casts-02',
    vignette: 'A urine sediment contains a pale cylindrical matrix enclosing several cells with lobed nuclei. Other nucleated cells lie free in the field.',
    question: 'Which finding indicates that leukocytes are part of a cast?',
  }, ['Nuclei in free cells', 'The pale color of the matrix', 'Lobed nuclei inside the cylindrical matrix', 'The number of particles outside the cylinder'], 'C', [
    'Nucleated cells outside the structure do not establish its contents.',
    'The matrix color alone does not identify inclusions.',
    'Lobed nuclei inside the structure point to leukocytes embedded in the cast matrix.',
    'Outside particles can be counted independently of the cast.',
  ], ['The matrix looks pale.', 'Cells with lobed nuclei sit inside its outline.'], 1),
  makeCase('crystals', 'envelope', {
    id: 'shift-cm-crystals-01',
    vignette: 'A teaching slide shows colorless crystals with a square outline and crossed diagonals, like envelopes. The worksheet asks for the best match based on morphology.',
    question: 'Which crystal best matches the envelope shape?',
  }, ['Calcium oxalate dihydrate', 'Cystine', 'Triple phosphate', 'Monosodium urate'], 'A', [
    'Calcium oxalate dihydrate commonly appears as a square envelope with crossed diagonals.',
    'Cystine typically appears as flat hexagonal plates.',
    'Triple phosphate often has a coffin-lid outline.',
    'Monosodium urate is typically needle-shaped.',
  ], ['The structures are colorless.', 'Four corners and crossed diagonals form an envelope.'], 1),
  makeCase('crystals', 'hexagon', {
    id: 'shift-cm-crystals-02',
    vignette: 'A technologist reviews a urine sediment teaching slide and finds similar flat, colorless plates. Each plate has six distinct sides and lacks the crossed lines of an envelope.',
    question: 'Which crystal is the best match among these choices?',
  }, ['Calcium oxalate dihydrate', 'Ammonium biurate', 'Leucine', 'Cystine'], 'D', [
    'The typical dihydrate pattern is a four-sided envelope.',
    'Ammonium biurate commonly has a round, thorny outline.',
    'Leucine is typically round with concentric or radial markings.',
    'Colorless hexagonal plates are the classic teaching morphology of cystine.',
  ], ['Flat plates have six distinct sides.', 'More than one crystal is present.'], 0),
  makeCase('dipstick', 'heme', {
    id: 'shift-cm-dipstick-01',
    vignette: 'A urine strip shows a positive blood pad, but only a few intact red cells are visible under the microscope. The worksheet provides no further pigment testing.',
    question: 'Which interpretation is supported by the two results?',
  }, ['The strip identifies myoglobin specifically.', 'The strip detects heme activity, and its source needs further assessment.', 'The microscopy proves there is no heme in the specimen.', 'The strip directly counts intact red cells.'], 'B', [
    'This result alone cannot distinguish hemoglobin from myoglobin.',
    'The blood pad can react with intact red cells or free heme-containing pigment.',
    'Few intact cells do not rule out heme activity.',
    'The strip reports a chemical reaction. Microscopy observes intact cells.',
  ], ['The pad reacts even though few intact red cells are seen.', 'The two readings use different units.'], 0),
  makeCase('dipstick', 'ketone', {
    id: 'shift-cm-dipstick-02',
    vignette: 'A urine strip has four independently labeled pads. A learner sees a reaction on KET while the others match the quiet controls. The strip insert identifies acetoacetate as the main target of KET.',
    question: 'Which statement can the learner make from this result?',
  }, ['The protein pad measured an increase in albumin.', 'All four pads detected acetoacetate.', 'The strip detected a signal on the pad primarily sensitive to acetoacetate.', 'The strip directly quantified all ketone bodies.'], 'C', [
    'An isolated KET reaction does not provide a protein-pad result.',
    'The pads have different reagents and targets.',
    'The positive result is specific to the KET pad and should be interpreted using the insert.',
    'This teaching strip does not quantify the full ketone panel.',
  ], ['The positive pad reacted first.', 'The insert lists acetoacetate as the main target of KET.'], 1),
] satisfies ShiftCase[];
