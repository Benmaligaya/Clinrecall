import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RefreshCw, ShieldAlert } from 'lucide-react';
import { SUBJECTS } from '../../data/subjects';
import type {
  MCQOption,
  MCQProgress,
  Rating,
  SubjectId,
} from '../../data/types';
import { getWeakSpotItems, type WeakSpotItem } from '../../lib/weakSpots';
import { useStudy } from '../../store/StudyContext';
import { McqQuestionCard } from './CaseMcqRunner';
import { CompletionCelebration } from './CompletionCelebration';
import { FlashcardFlipStage, StudyStageHeader } from './FlashcardDeck';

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
 * Single-pass Weak Spots recovery drill unifying missed MCQs (0/2 -> 1/2 -> graduated)
 * and 'again' flashcards (Needs Review).
 */
export function WeakSpotsDrill({ subjectId }: WeakSpotsDrillProps) {
  const { state, submitMcqAttempt, rateFlashcard, awardXp } = useStudy();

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
  const [roundIndex, setRoundIndex] = useState<number>(0);
  const [roundNumber, setRoundNumber] = useState<number>(1);
  const [selectedOptionId, setSelectedOptionId] = useState<MCQOption['id'] | null>(null);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [combo, setCombo] = useState<number>(0);
  const [sessionXp, setSessionXp] = useState<number>(0);
  const [roundsCompleted, setRoundsCompleted] = useState<number>(0);

  const prevSubjectRef = useRef<SubjectId | undefined>(subjectId);

  useEffect(() => {
    if (prevSubjectRef.current !== subjectId) {
      prevSubjectRef.current = subjectId;
      setRoundItems(getWeakSpotItems(targetSubjects, state));
      setRoundIndex(0);
      setRoundNumber(1);
      setSelectedOptionId(null);
      setIsFlipped(false);
      setCombo(0);
      setSessionXp(0);
      setRoundsCompleted(0);
    }
  }, [subjectId, targetSubjects, state]);

  const currentItem = roundItems[roundIndex];
  const roundEnded = roundItems.length === 0 || roundIndex >= roundItems.length;

  const handleStartNextRound = useCallback(() => {
    setRoundItems(liveWeakSpots);
    setRoundIndex(0);
    setRoundNumber((prev) => prev + 1);
    setSelectedOptionId(null);
    setIsFlipped(false);
  }, [liveWeakSpots]);

  const handleSelectMcqOption = useCallback(
    (option: MCQOption) => {
      if (!currentItem || currentItem.kind !== 'mcq' || selectedOptionId !== null) {
        return;
      }
      setSelectedOptionId(option.id);
      submitMcqAttempt(currentItem.mcq.id, option.isCorrect);

      const xpGain = option.isCorrect ? 15 : 5;
      awardXp(xpGain);
      setSessionXp((prev) => prev + xpGain);
      setCombo((prev) => (option.isCorrect ? prev + 1 : 0));
    },
    [awardXp, currentItem, selectedOptionId, submitMcqAttempt]
  );

  const handleAdvanceMcq = useCallback(() => {
    const nextIdx = roundIndex + 1;
    setRoundIndex(nextIdx);
    setSelectedOptionId(null);
    if (nextIdx >= roundItems.length) {
      setRoundsCompleted((prev) => prev + 1);
    }
  }, [roundIndex, roundItems.length]);

  const handleRateFlashcard = useCallback(
    (rating: Rating) => {
      if (!currentItem || currentItem.kind !== 'flashcard') return;

      rateFlashcard(currentItem.card.id, rating);

      if (rating === 'again') {
        setCombo(0);
      } else {
        const xpGain = rating === 'hard' ? 5 : 10;
        awardXp(xpGain);
        setSessionXp((prev) => prev + xpGain);
        setCombo((prev) => prev + 1);
      }

      const nextIdx = roundIndex + 1;
      setRoundIndex(nextIdx);
      setIsFlipped(false);
      if (nextIdx >= roundItems.length) {
        setRoundsCompleted((prev) => prev + 1);
      }
    },
    [awardXp, currentItem, rateFlashcard, roundIndex, roundItems.length]
  );

  const handleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  if (roundEnded) {
    if (liveWeakSpots.length === 0) {
      return (
        <CompletionCelebration
          title="All Weak Spots Cleared!"
          subtitle="Zero missed cases or flagged flashcards remain. Your recall recovery is complete."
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
        <div className="mx-auto inline-flex items-center gap-1.5 rounded-lg border border-[#DC2626]/30 bg-[#DC2626]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#DC2626] dark:text-red-400">
          <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
          Round {roundNumber} Complete
        </div>

        <h2 className="mt-4 text-xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
          {liveWeakSpots.length} Weak Spot{liveWeakSpots.length === 1 ? '' : 's'} Remaining
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#475569] dark:text-[#94A3B8]">
          MCQs require 2 consecutive correct answers across separate rounds to graduate.
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {liveWeakSpots.map((item) =>
            item.kind === 'mcq' ? (
              <span
                key={`rem-mcq-${item.mcq.id}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#0F172A] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC]"
              >
                <span>{item.subject.shortCode} Case</span>
                <span className="rounded-lg bg-[#DC2626]/10 px-1.5 py-0.5 font-semibold tabular-nums text-[#DC2626] dark:text-red-400">
                  {formatMcqStreakBadge(state.mcqs[item.mcq.id])}
                </span>
              </span>
            ) : (
              <span
                key={`rem-fc-${item.card.id}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#0F172A] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC]"
              >
                <span>{item.subject.shortCode} Card</span>
                <span className="rounded-lg bg-amber-500/15 px-1.5 py-0.5 font-semibold text-amber-800 dark:text-amber-300">
                  Needs Review
                </span>
              </span>
            )
          )}
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={handleStartNextRound}
            className="btn-tactile-primary text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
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

      {/* Round queue overview with live 0/2, 1/2, Needs Review tags */}
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 dark:border-[#334155] dark:bg-[#1E293B]">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
          Round Queue:
        </span>
        {roundItems.map((item, idx) => {
          const isCurrent = idx === roundIndex;
          if (item.kind === 'mcq') {
            const liveMcq = state.mcqs[item.mcq.id];
            const badgeText = formatMcqStreakBadge(liveMcq);
            return (
              <span
                key={`q-mcq-${item.mcq.id}`}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium ${
                  isCurrent
                    ? 'border-[#0F766E] bg-[#0F766E]/10 text-[#0F172A] dark:border-teal-400 dark:bg-teal-500/15 dark:text-[#F8FAFC]'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#94A3B8]'
                }`}
              >
                <span className="tabular-nums">Case #{idx + 1}</span>
                <span
                  className={`rounded-lg px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                    badgeText === '2/2'
                      ? 'bg-emerald-700/15 text-emerald-700 dark:text-emerald-400'
                      : 'bg-[#DC2626]/10 text-[#DC2626] dark:text-red-400'
                  }`}
                >
                  {badgeText}
                </span>
              </span>
            );
          }

          const liveCard = state.flashcards[item.card.id];
          const needsReview = liveCard?.needsReview ?? true;
          return (
            <span
              key={`q-fc-${item.card.id}`}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium ${
                isCurrent
                  ? 'border-[#0F766E] bg-[#0F766E]/10 text-[#0F172A] dark:border-teal-400 dark:bg-teal-500/15 dark:text-[#F8FAFC]'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#94A3B8]'
              }`}
            >
              <span className="tabular-nums">Card #{idx + 1}</span>
              <span
                className={`rounded-lg px-1.5 py-0.5 text-[11px] font-semibold ${
                  needsReview
                    ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                    : 'bg-emerald-700/15 text-emerald-700 dark:text-emerald-400'
                }`}
              >
                {needsReview ? 'Needs Review' : 'Cleared'}
              </span>
            </span>
          );
        })}
      </div>

      {/* Active recovery item */}
      {currentItem.kind === 'mcq' ? (
        <McqQuestionCard
          mcq={currentItem.mcq}
          subject={currentItem.subject}
          selectedOptionId={selectedOptionId}
          onSelectOption={handleSelectMcqOption}
          actionLabel={roundIndex + 1 >= roundItems.length ? 'Finish Round' : 'Next Item'}
          onAdvance={handleAdvanceMcq}
          statusBadge={
            <span className="inline-flex items-center rounded-lg border border-[#DC2626]/30 bg-[#DC2626]/10 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[#DC2626] dark:text-red-400">
              Recovery {formatMcqStreakBadge(state.mcqs[currentItem.mcq.id])}
            </span>
          }
        />
      ) : (
        <FlashcardFlipStage
          card={currentItem.card}
          subject={currentItem.subject}
          progress={state.flashcards[currentItem.card.id]}
          isFlipped={isFlipped}
          onFlip={handleFlip}
          onRate={handleRateFlashcard}
          statusBadge={
            <span className="inline-flex items-center rounded-lg border border-amber-500/30 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
              {state.flashcards[currentItem.card.id]?.needsReview ?? true
                ? 'Needs Review'
                : 'Cleared'}
            </span>
          }
        />
      )}
    </div>
  );
}
