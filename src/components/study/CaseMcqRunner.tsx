import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, CheckCircle2, ClipboardList, XCircle } from 'lucide-react';
import type {
  CaseMCQ,
  LabValueItem,
  MCQOption,
  SubjectMeta,
} from '../../data/types';
import { SUBJECT_THEMES } from '../../lib/theme';
import { useStudy } from '../../store/StudyContext';
import { CompletionCelebration } from './CompletionCelebration';
import { StudyStageHeader } from './FlashcardDeck';
import { shouldIgnoreGlobalShortcut } from './studyShortcuts';

export interface CaseMcqItem {
  mcq: CaseMCQ;
  subject: SubjectMeta;
}

export interface CaseMcqRunnerProps {
  items: CaseMcqItem[];
  title: string;
}

const FLAG_STYLES: Record<NonNullable<LabValueItem['flag']>, string> = {
  H: 'bg-[#DC2626]/10 text-[#DC2626] dark:bg-red-500/15 dark:text-red-400',
  L: 'bg-amber-500/15 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
  N: 'bg-emerald-700/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',
};

/**
 * Displays clinical laboratory parameters with reference ranges and H/L/N abnormality flags.
 */
export function LabValuesTable({ labValues }: { labValues: LabValueItem[] }) {
  if (labValues.length === 0) return null;

  return (
    <div className="overflow-x-auto rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#334155] dark:bg-[#0F172A]">
      <table className="w-full border-collapse text-left text-xs sm:text-sm">
        <thead>
          <tr className="border-b border-[#E2E8F0] text-[11px] font-semibold uppercase tracking-wider text-[#475569] dark:border-[#334155] dark:text-[#94A3B8]">
            <th className="px-4 py-2">Analyte</th>
            <th className="px-4 py-2">Result</th>
            <th className="px-4 py-2">Reference Range</th>
            <th className="px-4 py-2 text-right">Flag</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#334155]">
          {labValues.map((item, idx) => (
            <tr key={`${item.label}-${item.value}-${idx}`}>
              <td className="px-4 py-2 font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                {item.label}
              </td>
              <td className="px-4 py-2 font-mono font-semibold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
                {item.value}
              </td>
              <td className="px-4 py-2 tabular-nums text-[#475569] dark:text-[#94A3B8]">
                {item.refRange}
              </td>
              <td className="px-4 py-2 text-right">
                {item.flag ? (
                  <span
                    className={`inline-flex min-w-[1.75rem] items-center justify-center rounded-lg px-2 py-0.5 text-xs font-semibold tabular-nums ${FLAG_STYLES[item.flag]}`}
                  >
                    {item.flag}
                  </span>
                ) : (
                  <span className="text-xs text-[#475569] dark:text-[#94A3B8]">—</span>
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
  selectedOptionId: MCQOption['id'] | null;
  onSelectOption: (option: MCQOption) => void;
  actionLabel: string;
  onAdvance: () => void;
  statusBadge?: ReactNode;
}

/**
 * Interactive case vignette card that reveals rationales for all 4 options immediately upon selection.
 */
export function McqQuestionCard({
  mcq,
  subject,
  selectedOptionId,
  onSelectOption,
  actionLabel,
  onAdvance,
  statusBadge,
}: McqQuestionCardProps) {
  const theme = SUBJECT_THEMES[subject.accent];
  const isAnswered = selectedOptionId !== null;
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
        const idx = keyMap[event.key.toLowerCase()];
        const targetOption = idx !== undefined ? mcq.options[idx] : undefined;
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
  }, [isAnswered, mcq.options, onAdvance, onSelectOption]);

  return (
    <div className="studio-card space-y-5 p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0F766E] dark:text-teal-400">
          <ClipboardList className="h-4 w-4" aria-hidden="true" />
          Clinical Case Vignette
        </span>
        {statusBadge}
      </div>

      <p className="text-sm leading-relaxed text-[#0F172A] dark:text-[#F8FAFC] sm:text-base">
        {mcq.vignette}
      </p>

      {mcq.labValues && mcq.labValues.length > 0 && (
        <LabValuesTable labValues={mcq.labValues} />
      )}

      <h3 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC] sm:text-lg">
        {mcq.question}
      </h3>

      {/* Options with immediate 4-option rationales after answering */}
      <div className="space-y-2.5">
        {mcq.options.map((option) => {
          const isSelected = option.id === selectedOptionId;
          let optionStyle =
            'border-[#E2E8F0] bg-white hover:border-[#0F766E] hover:bg-[#F8FAFC] dark:border-[#334155] dark:bg-[#1E293B] dark:hover:border-teal-400 dark:hover:bg-[#334155]/40';

          if (isAnswered) {
            if (option.isCorrect) {
              optionStyle =
                'border-emerald-600 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950/30';
            } else if (isSelected) {
              optionStyle =
                'border-[#DC2626] bg-[#DC2626]/5 dark:border-red-500 dark:bg-red-950/30';
            } else {
              optionStyle =
                'border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#334155] dark:bg-[#0F172A]';
            }
          }

          return (
            <div
              key={option.id}
              className={`rounded-lg border transition-colors ${optionStyle}`}
            >
              <button
                type="button"
                disabled={isAnswered}
                onClick={() => onSelectOption(option)}
                className={`flex w-full items-start gap-3 p-3.5 text-left focus-visible:outline-none focus-visible:ring-2 ${theme.ring} disabled:cursor-default`}
              >
                <span
                  className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${
                    isAnswered && option.isCorrect
                      ? 'bg-emerald-700 text-white'
                      : isAnswered && isSelected
                        ? 'bg-[#DC2626] text-white'
                        : 'bg-[#0F766E]/10 text-[#0F766E] dark:bg-teal-500/15 dark:text-teal-300'
                  }`}
                >
                  {option.id}
                </span>
                <span className="flex-1 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                  {option.text}
                </span>
                {isAnswered && option.isCorrect && (
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-label="Correct option"
                  />
                )}
                {isAnswered && isSelected && !option.isCorrect && (
                  <XCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626] dark:text-red-400"
                    aria-label="Selected incorrect option"
                  />
                )}
              </button>

              {isAnswered && (
                <div className="border-t border-[#E2E8F0] px-4 py-2.5 text-xs leading-relaxed text-[#475569] dark:border-[#334155] dark:text-[#94A3B8] sm:text-sm">
                  <span
                    className={`mr-1.5 font-semibold ${
                      option.isCorrect
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : isSelected
                          ? 'text-[#DC2626] dark:text-red-400'
                          : 'text-[#475569] dark:text-[#94A3B8]'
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

      {/* Feedback banner + advance button */}
      {isAnswered && chosenOption && (
        <div
          className={`flex flex-wrap items-center justify-between gap-4 rounded-lg border p-4 ${
            chosenOption.isCorrect
              ? 'border-emerald-600/40 bg-emerald-50 dark:border-emerald-500/40 dark:bg-emerald-950/30'
              : 'border-[#DC2626]/40 bg-[#DC2626]/5 dark:border-red-500/40 dark:bg-red-950/30'
          }`}
        >
          <div>
            <div
              className={`text-sm font-semibold tabular-nums ${
                chosenOption.isCorrect
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-[#DC2626] dark:text-red-400'
              }`}
            >
              {chosenOption.isCorrect
                ? 'Spot on! +15 XP'
                : 'Added to Weak Spots for recovery • +5 XP'}
            </div>
            <div className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Review all four rationales above before advancing.
            </div>
          </div>

          <button
            type="button"
            onClick={onAdvance}
            className="btn-tactile-primary text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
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
export function CaseMcqRunner({ items, title }: CaseMcqRunnerProps) {
  const { state, submitMcqAttempt, awardXp } = useStudy();
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<MCQOption['id'] | null>(null);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [bestCombo, setBestCombo] = useState<number>(0);
  const [sessionXp, setSessionXp] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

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
    }
  }, [quizSignature]);

  const handleRestart = useCallback(() => {
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setCorrectCount(0);
    setCombo(0);
    setBestCombo(0);
    setSessionXp(0);
    setIsFinished(false);
  }, []);

  const currentItem = items[currentIndex];

  const handleSelectOption = useCallback(
    (option: MCQOption) => {
      if (!currentItem || selectedOptionId !== null) return;

      setSelectedOptionId(option.id);
      submitMcqAttempt(currentItem.mcq.id, option.isCorrect);

      const xpGain = option.isCorrect ? 15 : 5;
      awardXp(xpGain);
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
    [awardXp, currentItem, selectedOptionId, submitMcqAttempt]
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
    return (
      <div className="studio-card mx-auto max-w-2xl p-8 text-center">
        <p className="text-sm font-medium text-[#475569] dark:text-[#94A3B8]">
          No clinical case MCQs available in this quiz.
        </p>
      </div>
    );
  }

  if (isFinished || !currentItem) {
    const accuracy = Math.round((correctCount / items.length) * 100);
    return (
      <CompletionCelebration
        title="Quiz Complete!"
        subtitle={`You completed ${title} with ${accuracy}% diagnostic accuracy.`}
        stats={[
          { label: 'Score', value: `${correctCount}/${items.length}` },
          { label: 'Accuracy', value: `${accuracy}%` },
          { label: 'Session XP', value: `+${sessionXp} XP` },
          { label: 'Best Combo', value: `${bestCombo}x` },
        ]}
        onRestart={handleRestart}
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
        counterLabel={`Case ${currentIndex + 1} of ${items.length}`}
      />

      <McqQuestionCard
        mcq={currentItem.mcq}
        subject={currentItem.subject}
        selectedOptionId={selectedOptionId}
        onSelectOption={handleSelectOption}
        actionLabel={currentIndex + 1 >= items.length ? 'Finish Quiz' : 'Next Case'}
        onAdvance={handleAdvance}
      />
    </div>
  );
}
