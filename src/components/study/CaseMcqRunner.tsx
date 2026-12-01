import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, CheckCircle2, ClipboardList, XCircle } from 'lucide-react';
import type {
  CaseMCQ,
  LabValueItem,
  MCQOption,
  QuestionMode,
  SubjectMeta,
} from '../../data/types';
import { SUBJECT_THEMES } from '../../lib/theme';
import { CASE_HINTS } from '../../data/subjects/case-hints';
import { useQuestionHints, type QuestionHint } from '../../hooks/useQuestionHints';
import { useStudy } from '../../store/StudyContext';
import { CompletionCelebration } from './CompletionCelebration';
import { StudyStageHeader } from './FlashcardDeck';
import { LabMascot } from './LabMascot';
import { HintButton } from './HintButton';
import { shouldIgnoreGlobalShortcut } from './studyShortcuts';
import './mcqAnswerFeedback.css';

export interface CaseMcqItem {
  mcq: CaseMCQ;
  subject: SubjectMeta;
}

export interface CaseMcqRunnerProps {
  items: CaseMcqItem[];
  title: string;
  questionMode?: QuestionMode;
  completionAction?: { label: string; onClick: () => void } | null;
}

const FLAG_STYLES: Record<NonNullable<LabValueItem['flag']>, string> = {
  H: 'bg-[#F43F5E]/15 text-[#F43F5E] dark:bg-[#F43F5E]/20 dark:text-[#FB7185]',
  L: 'bg-amber-500/15 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
  N: 'bg-[#10B981]/15 text-[#059669] dark:bg-[#10B981]/20 dark:text-[#34D399]',
};

/**
 * Displays clinical laboratory parameters with reference ranges and H/L/N abnormality flags.
 */
export function LabValuesTable({ labValues }: { labValues: LabValueItem[] }) {
  if (labValues.length === 0) return null;

  return (
    <div className="overflow-x-auto rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] dark:border-[#2E254B] dark:bg-[#110E1B]">
      <table className="w-full border-collapse text-left text-xs sm:text-sm">
        <thead>
          <tr className="border-b border-[#E5E0F5] text-[11px] font-bold uppercase tracking-wider text-[#5B5475] dark:border-[#2E254B] dark:text-[#A59EC4]">
            <th className="px-4 py-2.5">Analyte</th>
            <th className="px-4 py-2.5">Result</th>
            <th className="px-4 py-2.5">Reference Range</th>
            <th className="px-4 py-2.5 text-right">Flag</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E5E0F5] dark:divide-[#2E254B]">
          {labValues.map((item, idx) => (
            <tr key={`${item.label}-${item.value}-${idx}`}>
              <td className="px-4 py-2.5 font-semibold text-[#1A152E] dark:text-[#F8FAFC]">
                {item.label}
              </td>
              <td className="px-4 py-2.5 font-mono font-bold text-[#1A152E] dark:text-[#F8FAFC]">
                {item.value}
              </td>
              <td className="px-4 py-2.5 text-[#5B5475] dark:text-[#A59EC4]">
                {item.refRange}
              </td>
              <td className="px-4 py-2.5 text-right">
                {item.flag ? (
                  <span
                    className={`inline-flex min-w-[1.75rem] items-center justify-center rounded-full px-2 py-0.5 text-xs font-extrabold ${FLAG_STYLES[item.flag]}`}
                  >
                    {item.flag}
                  </span>
                ) : (
                  <span className="text-xs text-[#5B5475] dark:text-[#A59EC4]">—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export interface McqQuestionCardProps {
  mcq: CaseMCQ;
  subject: SubjectMeta;
  questionMode?: QuestionMode;
  selectedOptionId: MCQOption['id'] | null;
  onSelectOption: (option: MCQOption) => void;
  actionLabel: string;
  onAdvance: () => void;
  statusBadge?: ReactNode;
  afterAnswer?: ReactNode;
  hint: QuestionHint;
}

/**
 * Interactive question card that reveals rationales for all options immediately upon selection.
 */
export function McqQuestionCard({
  mcq,
  subject,
  questionMode,
  selectedOptionId,
  onSelectOption,
  actionLabel,
  onAdvance,
  statusBadge,
  afterAnswer,
  hint,
}: McqQuestionCardProps) {
  const theme = SUBJECT_THEMES[subject.accent];
  const isAnswered = selectedOptionId !== null;
  const isTrueFalse = questionMode === 'true-false' || mcq.options.length === 2;
  const headerBadgeLabel =
    questionMode === 'true-false' || (questionMode === undefined && isTrueFalse)
      ? 'True or False · Lab Concept'
      : questionMode === 'multiple-choice'
        ? 'Multiple Choice · Concept Check'
        : 'Clinical Case Vignette';
  const hasVignette = mcq.vignette.trim().length > 0;
  const chosenOption = mcq.options.find((opt) => opt.id === selectedOptionId);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (shouldIgnoreGlobalShortcut(event)) return;

      if (!isAnswered) {
        const keyMap: Record<string, number> = {
          '1': 0,
          '2': 1,
          '3': 2,
          '4': 3,
          a: 0,
          b: 1,
          c: 2,
          d: 3,
        };
        const lowerKey = event.key.toLowerCase();
        const idx =
          isTrueFalse && lowerKey === 't'
            ? mcq.options.findIndex((opt) => opt.text.trim().toLowerCase() === 'true')
            : isTrueFalse && lowerKey === 'f'
              ? mcq.options.findIndex((opt) => opt.text.trim().toLowerCase() === 'false')
              : keyMap[lowerKey];
        const targetOption = idx !== undefined && idx >= 0 ? mcq.options[idx] : undefined;
        if (targetOption) {
          event.preventDefault();
          onSelectOption(targetOption);
        }
        return;
      }

      if (event.key === 'Enter') {
        event.preventDefault();
        onAdvance();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAnswered, isTrueFalse, mcq.options, onAdvance, onSelectOption]);

  return (
    <div className="studio-card space-y-5 p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#C4B5FD]">
          <ClipboardList className="h-4 w-4" aria-hidden="true" />
          {headerBadgeLabel}
        </span>
        {statusBadge}
      </div>

      {hasVignette && (
        <p className="text-sm leading-relaxed text-[#1A152E] dark:text-[#F8FAFC] sm:text-base">
          {mcq.vignette}
        </p>
      )}

      {mcq.labValues && mcq.labValues.length > 0 && (
        <LabValuesTable labValues={mcq.labValues} />
      )}

      <h3 className="text-base font-extrabold text-[#1A152E] dark:text-[#F8FAFC] sm:text-lg">
        {mcq.question}
      </h3>

      {!isAnswered && <HintButton hint={hint} clue={CASE_HINTS[mcq.id] ?? 'Identify the finding that most directly distinguishes the choices.'} />}

      {/* Options with immediate rationales after answering */}
      <div className={isTrueFalse ? 'grid gap-3 sm:grid-cols-2' : 'space-y-3'}>
        {mcq.options.map((option) => {
          const isSelected = option.id === selectedOptionId;
          let optionStyle =
            'border-[#E5E0F5] bg-white hover:border-[#7C3AED] hover:bg-[#F7F6FB] dark:border-[#2E254B] dark:bg-[#1B162B] dark:hover:border-[#8B5CF6] dark:hover:bg-[#241D38]';

          if (isAnswered) {
            if (option.isCorrect) {
              optionStyle =
                'border-[#10B981] bg-[#10B981]/10 dark:border-[#10B981] dark:bg-[#10B981]/15';
            } else if (isSelected) {
              optionStyle =
                'border-[#F43F5E] bg-[#F43F5E]/10 dark:border-[#F43F5E] dark:bg-[#F43F5E]/15';
            } else {
              optionStyle =
                'border-[#E5E0F5] bg-[#F7F6FB]/70 dark:border-[#2E254B] dark:bg-[#110E1B]/70';
            }
          }

          return (
            <div
              key={option.id}
              data-answer-feedback={isSelected ? (option.isCorrect ? 'correct' : 'incorrect') : undefined}
              className={`rounded-2xl border-2 transition-colors ${optionStyle}`}
            >
              <button
                type="button"
                disabled={isAnswered}
                onClick={() => onSelectOption(option)}
                className={`flex w-full items-start gap-3 p-4 text-left focus-visible:outline-none focus-visible:ring-2 ${theme.ring} disabled:cursor-default`}
              >
                <span
                  className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                    isAnswered && option.isCorrect
                      ? 'bg-[#10B981] text-white'
                      : isAnswered && isSelected
                        ? 'bg-[#F43F5E] text-white'
                        : 'bg-[#7C3AED]/10 text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]'
                  }`}
                >
                  {option.id}
                </span>
                <span className="flex-1 text-sm font-semibold text-[#1A152E] dark:text-[#F8FAFC]">
                  {option.text}
                </span>
                {isAnswered && option.isCorrect && (
                  <span className="relative mt-0.5 h-5 w-5 shrink-0 text-[#10B981] dark:text-[#34D399]">
                    <CheckCircle2 className="mcq-answer-check h-full w-full" aria-label="Correct option" />
                    {isSelected && (
                      <span className="mcq-answer-sparks" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                      </span>
                    )}
                  </span>
                )}
                {isAnswered && isSelected && !option.isCorrect && (
                  <XCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#F43F5E]"
                    aria-label="Selected incorrect option"
                  />
                )}
              </button>

              {isAnswered && (
                <div className="border-t border-[#E5E0F5]/80 px-4 py-3 text-xs leading-relaxed text-[#5B5475] dark:border-[#2E254B]/80 dark:text-[#A59EC4] sm:text-sm">
                  <span
                    className={`mr-1.5 font-bold ${
                      option.isCorrect
                        ? 'text-[#059669] dark:text-[#34D399]'
                        : isSelected
                          ? 'text-[#F43F5E] dark:text-[#FB7185]'
                          : 'text-[#5B5475] dark:text-[#A59EC4]'
                    }`}
                  >
                    {option.isCorrect
                      ? 'Why Correct:'
                      : isSelected
                        ? 'Your Choice:'
                        : 'Why Incorrect:'}
                  </span>
                  {option.rationale}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {isAnswered && afterAnswer}

      {/* Feedback banner + advance button */}
      {isAnswered && chosenOption && (
        <div
          className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4 ${
            chosenOption.isCorrect
              ? 'border-[#10B981]/40 bg-[#10B981]/10 dark:bg-[#10B981]/15'
              : 'border-[#F43F5E]/40 bg-[#F43F5E]/10 dark:bg-[#F43F5E]/15'
          }`}
        >
          <div className="flex items-center gap-3">
            <LabMascot
              mood={chosenOption.isCorrect ? 'excited' : 'encourage'}
              size="sm"
            />
            <div>
              <div
                className={`text-sm font-extrabold ${
                  chosenOption.isCorrect
                    ? 'text-[#059669] dark:text-[#34D399]'
                    : 'text-[#F43F5E] dark:text-[#FB7185]'
                }`}
              >
                {chosenOption.isCorrect
                  ? 'Spot on! +15 XP'
                  : 'Added to Weak Spots for recovery • +5 XP'}
              </div>
              <div className="text-xs text-[#5B5475] dark:text-[#A59EC4]">
                {isTrueFalse
                  ? 'Review both rationales above before advancing.'
                  : 'Review all four rationales above before advancing.'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onAdvance}
            className="btn-tactile-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            {actionLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * Clinical case MCQ runner with lab panels, immediate 4-option rationales, combo/XP tracking, and celebration.
 */
export function CaseMcqRunner({
  items,
  title,
  questionMode,
  completionAction,
}: CaseMcqRunnerProps) {
  const { state, submitMcqAttempt } = useStudy();
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<MCQOption['id'] | null>(null);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [bestCombo, setBestCombo] = useState<number>(0);
  const [sessionXp, setSessionXp] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const { forQuestion, reset: resetHints } = useQuestionHints(items.length);

  const quizSignature = `${title}::${items.map((item) => item.mcq.id).join('|')}`;
  const prevSignatureRef = useRef<string>(quizSignature);

  useEffect(() => {
    if (prevSignatureRef.current !== quizSignature) {
      prevSignatureRef.current = quizSignature;
      setCurrentIndex(0);
      setSelectedOptionId(null);
      setCorrectCount(0);
      setCombo(0);
      setBestCombo(0);
      setSessionXp(0);
      setIsFinished(false);
      resetHints();
    }
  }, [quizSignature, resetHints]);

  const handleRestart = useCallback(() => {
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setCorrectCount(0);
    setCombo(0);
    setBestCombo(0);
    setSessionXp(0);
    setIsFinished(false);
    resetHints();
  }, [resetHints]);

  const currentItem = items[currentIndex];

  const handleSelectOption = useCallback(
    (option: MCQOption) => {
      if (!currentItem || selectedOptionId !== null) return;

      const xpGain = option.isCorrect ? 15 : 5;
      setSelectedOptionId(option.id);
      submitMcqAttempt(currentItem.mcq.id, option.isCorrect, xpGain);
      setSessionXp((prev) => prev + xpGain);

      if (option.isCorrect) {
        setCorrectCount((prev) => prev + 1);
        setCombo((prev) => {
          const next = prev + 1;
          setBestCombo((best) => Math.max(best, next));
          return next;
        });
      } else {
        setCombo(0);
      }
    },
    [currentItem, selectedOptionId, submitMcqAttempt]
  );

  const handleAdvance = useCallback(() => {
    if (currentIndex + 1 >= items.length) {
      setIsFinished(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
    }
  }, [currentIndex, items.length]);

  if (items.length === 0) {
    const emptyLabel =
      questionMode === 'true-false'
        ? 'No True or False questions available in this quiz.'
        : questionMode === 'multiple-choice'
          ? 'No Multiple Choice questions available in this quiz.'
          : 'No clinical case MCQs available in this quiz.';
    return (
      <div className="studio-card mx-auto max-w-2xl p-8 text-center">
        <LabMascot mood="encourage" size="md" />
        <p className="mt-3 text-sm font-medium text-[#5B5475] dark:text-[#A59EC4]">
          {emptyLabel}
        </p>
      </div>
    );
  }

  const activeMode = questionMode ?? (currentItem?.mcq.options.length === 2 ? 'true-false' : 'cases');
  const itemNoun = activeMode === 'cases' ? 'Case' : 'Question';

  if (isFinished || !currentItem) {
    const accuracy = Math.round((correctCount / items.length) * 100);
    return (
      <CompletionCelebration
        title="Quiz Complete!"
        subtitle={completionAction === null
          ? activeMode === 'cases'
            ? `You scored ${accuracy}% and have answered every main and reserve case in this quiz.`
            : `You scored ${accuracy}% and completed all questions in this quiz.`
          : `You completed ${title} with ${accuracy}% accuracy.`}
        stats={[
          { label: 'Score', value: `${correctCount}/${items.length}` },
          { label: 'Accuracy', value: `${accuracy}%` },
          { label: 'Session XP', value: `+${sessionXp} XP` },
          { label: 'Best Combo', value: `${bestCombo}x` },
        ]}
        onRestart={completionAction === undefined ? handleRestart : completionAction?.onClick}
        restartLabel={completionAction?.label}
        backToDashboard={true}
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-5">
      <StudyStageHeader
        title={title}
        subject={currentItem.subject}
        completedCount={currentIndex + (selectedOptionId ? 1 : 0)}
        totalCount={items.length}
        combo={combo}
        xp={state.xp}
        counterLabel={`${itemNoun} ${currentIndex + 1} of ${items.length}`}
      />

      <McqQuestionCard
        mcq={currentItem.mcq}
        questionMode={questionMode}
        hint={forQuestion(currentItem.mcq.id)}
        subject={currentItem.subject}
        selectedOptionId={selectedOptionId}
        onSelectOption={handleSelectOption}
        actionLabel={currentIndex + 1 >= items.length ? 'Finish Quiz' : `Next ${itemNoun}`}
        onAdvance={handleAdvance}
      />
    </div>
  );
}
