import { useMemo, useState } from 'react';
import { ArrowLeft, FlaskConical } from 'lucide-react';
import { Link } from 'react-router-dom';
import { McqQuestionCard } from '../components/study/CaseMcqRunner';
import { CompletionCelebration } from '../components/study/CompletionCelebration';
import { SpecimenClue } from '../components/study/SpecimenClue';
import { SHIFT_SKILLS } from '../data/subjects/lab-shift-cases';
import { clinicalMicroscopySubject } from '../data/subjects';
import type { MCQOption } from '../data/types';
import { useQuestionHints } from '../hooks/useQuestionHints';
import { getLocalStudyDay } from '../lib/dailyCases';
import { planLabShift } from '../lib/labShift';
import { useStudy } from '../store/StudyContext';

type ShiftCase = ReturnType<typeof planLabShift>[number];
type ShiftStep = { kind: 'case' | 'visual'; entry: ShiftCase };

function ReasoningPrompt({ entry }: { entry: ShiftCase }) {
  const [choice, setChoice] = useState<number | null>(null);
  return (
    <details className="rounded-2xl border border-violet-200 p-4 dark:border-violet-800">
      <summary className="cursor-pointer text-sm font-bold">Which clue mattered most? (optional)</summary>
      <div className="mt-3 flex flex-wrap gap-2">
        {entry.evidence.map((evidence, index) => (
          <button key={evidence} type="button" aria-pressed={choice === index} onClick={() => setChoice(index)}
            className="rounded-xl border border-violet-300 px-3 py-2 text-left text-sm hover:bg-violet-50 aria-pressed:bg-violet-100 dark:border-violet-700 dark:hover:bg-violet-950 dark:aria-pressed:bg-violet-900">
            {evidence}
          </button>
        ))}
      </div>
      {choice !== null && (
        <p className="mt-3 text-sm" role="status">
          {choice === entry.correctEvidence ? 'That’s the decisive clue. ' : 'The stronger clue is the one that directly supports the answer. '}
          {entry.evidence[entry.correctEvidence]}
        </p>
      )}
    </details>
  );
}

export function LabShiftPage() {
  const { state, submitMcqAttempt, awardXp } = useStudy();
  const [steps, setSteps] = useState<ShiftStep[]>([]);
  const { forQuestion, reset: resetHints } = useQuestionHints(steps.length);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<MCQOption['id'] | null>(null);
  const [results, setResults] = useState<Array<{ entry: ShiftCase; correct: boolean }>>([]);
  const [visualCorrect, setVisualCorrect] = useState(false);
  const day = getLocalStudyDay();
  const available = useMemo(() => planLabShift(state.mcqs, day, 2), [state.mcqs, day]);
  const current = steps[index];
  const finished = steps.length > 0 && !current;

  const startShift = (limit: 1 | 2) => {
    const cases = planLabShift(state.mcqs, getLocalStudyDay(), limit);
    const [first, second] = cases;
    if (!first) return;
    const next: ShiftStep[] = [{ kind: 'case', entry: first }, { kind: 'visual', entry: first }];
    if (second) next.push({ kind: 'case', entry: second });
    setSteps(next);
    resetHints();
    setIndex(0);
    setSelected(null);
    setResults([]);
    setVisualCorrect(false);
  };

  const advance = () => {
    setSelected(null);
    setIndex((currentIndex) => currentIndex + 1);
  };

  const improved = results.find(({ entry, correct }) => entry.needsRevisit && correct);
  const missed = results.find(({ correct }) => !correct);
  const nextSkill = missed?.entry.skill ?? available[0]?.skill;

  return (
    <div className="space-y-5">
      <header className="studio-card mx-auto max-w-3xl space-y-2 p-5 sm:p-7">
        <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 dark:text-violet-300">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Dashboard
        </Link>
        <h1 className="flex items-center gap-2 text-2xl font-extrabold">
          <FlaskConical className="h-6 w-6 text-violet-600 dark:text-violet-300" aria-hidden="true" />
          Lab Shift
        </h1>
        <p className="text-sm text-[#5B5475] dark:text-[#A59EC4]">Clinical Microscopy</p>
        {current && <p className="text-sm font-bold">Task {index + 1} of {steps.length} · {SHIFT_SKILLS[current.entry.skill].label}</p>}
      </header>

      {steps.length === 0 && (
        <section className="studio-card mx-auto max-w-3xl space-y-4 p-5 sm:p-7">
          {available.length > 0 ? (
            <>
              <h2 className="text-xl font-extrabold">Choose your shift</h2>
              <p className="text-sm">Solve a fresh case and spot the clue in a specimen diagram. If a skill needs practice, the shift can bring it back in a different case.</p>
              <div className="flex flex-wrap gap-3">
                <button type="button" className="btn-tactile-primary" onClick={() => startShift(1)}>Quick Shift · 2 tasks</button>
                {available.length > 1 && (
                  <button type="button" className="btn-tactile-secondary" onClick={() => startShift(2)}>Full Shift · 3 tasks</button>
                )}
              </div>
            </>
          ) : (
            <>
              <h2 className="text-xl font-extrabold">You’ve answered every Lab Shift case</h2>
              <Link to="/weak-spots" className="btn-tactile-primary">Review Weak Spots</Link>
            </>
          )}
        </section>
      )}

      {current?.kind === 'case' && (
        <div className="mx-auto max-w-3xl">
          <McqQuestionCard
            key={current.entry.mcq.id}
            mcq={current.entry.mcq}
            hint={forQuestion(current.entry.mcq.id)}
            subject={clinicalMicroscopySubject.meta}
            selectedOptionId={selected}
            onSelectOption={(option) => {
              if (selected !== null) return;
              setSelected(option.id);
              submitMcqAttempt(current.entry.mcq.id, option.isCorrect, option.isCorrect ? 15 : 5);
              setResults((previous) => [...previous, { entry: current.entry, correct: option.isCorrect }]);
            }}
            onAdvance={advance}
            actionLabel={index + 1 === steps.length ? 'Finish Shift' : 'Continue'}
            afterAnswer={<ReasoningPrompt entry={current.entry} />}
          />
        </div>
      )}

      {current?.kind === 'visual' && (
        <SpecimenClue
          key={current.entry.mcq.id}
          specimen={current.entry.visual}
          hint={forQuestion(`visual:${current.entry.mcq.id}`)}
          onFinish={(correct) => {
            setVisualCorrect(correct);
            awardXp(correct ? 10 : 5);
            advance();
          }}
        />
      )}

      {finished && (
        <CompletionCelebration
          title="Lab Shift Complete!"
          subtitle={improved
            ? `You solved a fresh case on ${SHIFT_SKILLS[improved.entry.skill].label.toLowerCase()}, a skill you previously missed.`
            : 'You practiced case interpretation and visual recognition.'}
          stats={[
            { label: 'Cases correct', value: `${results.filter(({ correct }) => correct).length}/${results.length}` },
            { label: 'Visual clue', value: visualCorrect ? 'Spotted' : 'Reviewed' },
            { label: 'Practice next', value: nextSkill ? SHIFT_SKILLS[nextSkill].label : 'Weak Spots' },
          ]}
          onRestart={available.length > 0 ? () => setSteps([]) : undefined}
          restartLabel="Choose Another Shift"
        />
      )}
    </div>
  );
}
