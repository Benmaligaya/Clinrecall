import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RefreshCw, ShieldAlert } from 'lucide-react';
import { SUBJECTS } from '../../data/subjects';
import { useQuestionHints } from '../../hooks/useQuestionHints';
import type {
  MCQOption,
  MCQProgress,
  SubjectId,
} from '../../data/types';
import { getWeakSpotItems, type WeakSpotItem } from '../../lib/weakSpots';
import { useStudy } from '../../store/StudyContext';
import { McqQuestionCard } from './CaseMcqRunner';
import { CompletionCelebration } from './CompletionCelebration';
import { StudyStageHeader } from './FlashcardDeck';
import { LabMascot } from './LabMascot';

export interface WeakSpotsDrillProps {
  subjectId?: SubjectId;
}

function formatMcqStreakBadge(progress: MCQProgress | undefined): string {
  if (!progress) return '0/2';
  if (progress.weakStreak === null) {
    return progress.mastered ? '2/2' : '0/2';
  }
  return `${Math.min(progress.weakStreak, 2)}/2`;
}

/**
 * Single-pass Weak Spots recovery drill for missed MCQs.
 */
export function WeakSpotsDrill({ subjectId }: WeakSpotsDrillProps) {
  const { state, stateVersion, submitMcqAttempt } = useStudy();

  const targetSubjects = useMemo(
    () =>
      subjectId
        ? SUBJECTS.filter((subject) => subject.meta.id === subjectId)
        : SUBJECTS,
    [subjectId]
  );

  const liveWeakSpots = useMemo(
    () => getWeakSpotItems(targetSubjects, state),
    [targetSubjects, state]
  );

  const [roundItems, setRoundItems] = useState<WeakSpotItem[]>(() =>
    getWeakSpotItems(targetSubjects, state)
  );
  const { forQuestion, reset: resetHints } = useQuestionHints(roundItems.length);
  const [roundIndex, setRoundIndex] = useState<number>(0);
  const [roundNumber, setRoundNumber] = useState<number>(1);
  const [selectedOptionId, setSelectedOptionId] = useState<MCQOption['id'] | null>(null);
  const [combo, setCombo] = useState<number>(0);
  const [sessionXp, setSessionXp] = useState<number>(0);
  const [roundsCompleted, setRoundsCompleted] = useState<number>(0);

  const prevResetKeyRef = useRef<string>(`${subjectId ?? 'all'}:${stateVersion}`);

  useEffect(() => {
    const resetKey = `${subjectId ?? 'all'}:${stateVersion}`;
    if (prevResetKeyRef.current !== resetKey) {
      prevResetKeyRef.current = resetKey;
      setRoundItems(getWeakSpotItems(targetSubjects, state));
      setRoundIndex(0);
      setRoundNumber(1);
      setSelectedOptionId(null);
      setCombo(0);
      setSessionXp(0);
      setRoundsCompleted(0);
      resetHints();
    }
  }, [subjectId, stateVersion, targetSubjects, state, resetHints]);

  const currentItem = roundItems[roundIndex];
  const roundEnded = roundItems.length === 0 || roundIndex >= roundItems.length;

  const handleStartNextRound = useCallback(() => {
    setRoundItems(liveWeakSpots);
    setRoundIndex(0);
    setRoundNumber((prev) => prev + 1);
    setSelectedOptionId(null);
    resetHints();
  }, [liveWeakSpots, resetHints]);

  const handleSelectMcqOption = useCallback(
    (option: MCQOption) => {
      if (!currentItem || selectedOptionId !== null) {
        return;
      }
      const xpGain = option.isCorrect ? 15 : 5;
      setSelectedOptionId(option.id);
      submitMcqAttempt(currentItem.mcq.id, option.isCorrect, xpGain);
      setSessionXp((prev) => prev + xpGain);
      setCombo((prev) => (option.isCorrect ? prev + 1 : 0));
    },
    [currentItem, selectedOptionId, submitMcqAttempt]
  );

  const handleAdvanceMcq = useCallback(() => {
    const nextIdx = roundIndex + 1;
    setRoundIndex(nextIdx);
    setSelectedOptionId(null);
    if (nextIdx >= roundItems.length) {
      setRoundsCompleted((prev) => prev + 1);
    }
  }, [roundIndex, roundItems.length]);

  if (roundEnded) {
    if (liveWeakSpots.length === 0) {
      return (
        <CompletionCelebration
          title="All Weak Spots Cleared!"
          subtitle="You’ve cleared all your missed cases."
          stats={[
            { label: 'Weak Spots Left', value: '0' },
            { label: 'Rounds Completed', value: String(Math.max(roundsCompleted, roundItems.length > 0 ? 1 : 0)) },
            { label: 'Recovery XP', value: `+${sessionXp} XP` },
          ]}
          backToDashboard={true}
        />
      );
    }

    return (
      <section className="studio-card mx-auto max-w-2xl p-6 text-center sm:p-8">
        <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[#F43F5E]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#F43F5E] dark:bg-[#F43F5E]/20 dark:text-[#FB7185]">
          <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
          Round {roundNumber} Complete
        </div>

        <div className="mt-4 flex justify-center">
          <LabMascot mood="encourage" size="lg" />
        </div>

        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#1A152E] dark:text-[#F8FAFC]">
          {liveWeakSpots.length} Weak Spot{liveWeakSpots.length === 1 ? '' : 's'} Remaining
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#5B5475] dark:text-[#A59EC4]">
          MCQs require 2 consecutive correct answers across separate rounds to graduate. Keep the recovery streak alive!
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {liveWeakSpots.map((item) => (
            <span
              key={`rem-mcq-${item.mcq.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E0F5] bg-[#F7F6FB] px-3 py-1 text-xs font-semibold text-[#1A152E] dark:border-[#2E254B] dark:bg-[#110E1B] dark:text-[#F8FAFC]"
            >
              <span>{item.subject.shortCode} Case</span>
              <span className="rounded-full bg-[#F43F5E]/15 px-2 py-0.5 font-bold text-[#F43F5E] dark:text-[#FB7185]">
                {formatMcqStreakBadge(state.mcqs[item.mcq.id])}
              </span>
            </span>
          ))}
        </div>

        <div className="mt-7">
          <button
            type="button"
            onClick={handleStartNextRound}
            className="btn-tactile-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Start Next Recovery Round
          </button>
        </div>
      </section>
    );
  }

  if (!currentItem) {
    return null;
  }

  const drillTitle = subjectId
    ? `${currentItem.subject.shortCode} Weak Spots · Round ${roundNumber}`
    : `Weak Spots Recovery · Round ${roundNumber}`;

  return (
    <div className="mx-auto w-full max-w-3xl space-y-5">
      <StudyStageHeader
        title={drillTitle}
        subject={currentItem.subject}
        completedCount={roundIndex}
        totalCount={roundItems.length}
        combo={combo}
        xp={state.xp}
        counterLabel={`Item ${roundIndex + 1} of ${roundItems.length}`}
      />

      {/* Round queue overview with live recovery streaks */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#E5E0F5] bg-white px-4 py-3 dark:border-[#2E254B] dark:bg-[#1B162B]">
        <span className="text-xs font-bold uppercase tracking-wider text-[#5B5475] dark:text-[#A59EC4]">
          Round Queue:
        </span>
        {roundItems.map((item, idx) => {
          const isCurrent = idx === roundIndex;
          const liveMcq = state.mcqs[item.mcq.id];
          const badgeText = formatMcqStreakBadge(liveMcq);
          return (
            <span
              key={`q-mcq-${item.mcq.id}`}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${
                isCurrent
                  ? 'border-[#7C3AED] bg-[#7C3AED]/10 text-[#1A152E] dark:border-[#8B5CF6] dark:bg-[#8B5CF6]/20 dark:text-[#F8FAFC]'
                  : 'border-[#E5E0F5] bg-[#F7F6FB] text-[#5B5475] dark:border-[#2E254B] dark:bg-[#110E1B] dark:text-[#A59EC4]'
              }`}
            >
              <span>Case #{idx + 1}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] font-extrabold ${
                  badgeText === '2/2'
                    ? 'bg-[#10B981]/20 text-[#059669] dark:text-[#34D399]'
                    : 'bg-[#F43F5E]/15 text-[#F43F5E] dark:text-[#FB7185]'
                }`}
              >
                {badgeText}
              </span>
            </span>
          );
        })}
      </div>

      {/* Active recovery item */}
      <McqQuestionCard
        mcq={currentItem.mcq}
        hint={forQuestion(currentItem.mcq.id)}
        subject={currentItem.subject}
        selectedOptionId={selectedOptionId}
        onSelectOption={handleSelectMcqOption}
        actionLabel={roundIndex + 1 >= roundItems.length ? 'Finish Round' : 'Next Item'}
        onAdvance={handleAdvanceMcq}
        statusBadge={
          <span className="inline-flex items-center rounded-full bg-[#F43F5E]/15 px-2.5 py-0.5 text-xs font-extrabold text-[#F43F5E] dark:bg-[#F43F5E]/20 dark:text-[#FB7185]">
            Recovery {formatMcqStreakBadge(state.mcqs[currentItem.mcq.id])}
          </span>
        }
      />
    </div>
  );
}
