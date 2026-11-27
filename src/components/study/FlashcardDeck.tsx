import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Bookmark, Flame, RotateCw, Tag } from 'lucide-react';
import type {
  Flashcard,
  FlashcardProgress,
  Rating,
  SubjectMeta,
} from '../../data/types';
import { formatIntervalPreview } from '../../lib/srs';
import { SUBJECT_THEMES } from '../../lib/theme';
import { useStudy } from '../../store/StudyContext';
import { CompletionCelebration } from './CompletionCelebration';
import { shouldIgnoreGlobalShortcut } from './studyShortcuts';

export interface FlashcardDeckItem {
  card: Flashcard;
  subject: SubjectMeta;
}

export interface FlashcardDeckProps {
  items: FlashcardDeckItem[];
  title: string;
}

const RATING_BUTTONS: ReadonlyArray<{
  rating: Rating;
  label: string;
  shortcut: string;
  classes: string;
}> = [
  {
    rating: 'again',
    label: 'Again',
    shortcut: '1',
    classes:
      'bg-[#DC2626] text-white border-[#DC2626] hover:bg-[#B91C1C] focus-visible:ring-[#DC2626]',
  },
  {
    rating: 'hard',
    label: 'Hard',
    shortcut: '2',
    classes:
      'bg-amber-700 text-white border-amber-800 hover:bg-amber-800 focus-visible:ring-amber-600',
  },
  {
    rating: 'good',
    label: 'Good',
    shortcut: '3',
    classes:
      'bg-[#0F766E] text-white border-[#0F766E] hover:bg-[#115E59] focus-visible:ring-[#0F766E]',
  },
  {
    rating: 'easy',
    label: 'Easy',
    shortcut: '4',
    classes:
      'bg-emerald-700 text-white border-emerald-800 hover:bg-emerald-800 focus-visible:ring-emerald-600',
  },
];

export interface StudyStageHeaderProps {
  title: string;
  subject: SubjectMeta;
  completedCount: number;
  totalCount: number;
  combo: number;
  xp: number;
  counterLabel: string;
  extraBadge?: ReactNode;
}

/**
 * Clean clinical study stage top bar with subject tag, segmented progress bar, and tabular-nums metrics.
 */
export function StudyStageHeader({
  title,
  subject,
  completedCount,
  totalCount,
  combo,
  xp,
  counterLabel,
  extraBadge,
}: StudyStageHeaderProps) {
  const theme = SUBJECT_THEMES[subject.accent];
  const segmentCount = Math.max(1, totalCount);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-xs font-semibold ${theme.badge}`}>
            {subject.shortCode} · {subject.name}
          </span>
          <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            {title}
          </h2>
          {extraBadge}
        </div>

        <div className="flex items-center gap-2">
          {combo >= 2 && (
            <span className="inline-flex items-center gap-1 rounded-lg border border-[#0F766E]/30 bg-[#0F766E]/10 px-2.5 py-1 text-xs font-semibold tabular-nums text-[#0F766E] dark:text-teal-400">
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              {combo}x Combo
            </span>
          )}
          <span className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-semibold tabular-nums text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC]">
            {xp} XP
          </span>
          <span className="text-xs font-medium tabular-nums text-[#475569] dark:text-[#94A3B8]">
            {counterLabel}
          </span>
        </div>
      </div>

      {/* Segmented progress bar */}
      <div
        className="flex gap-1.5"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={totalCount}
        aria-valuenow={completedCount}
        aria-label={`${title} progress`}
      >
        {Array.from({ length: segmentCount }, (_, idx) => {
          const filled = idx < completedCount;
          const active = idx === completedCount;
          return (
            <div
              key={idx}
              className={`h-1.5 flex-1 rounded transition-colors ${
                filled
                  ? 'bg-[#0F766E] dark:bg-teal-500'
                  : active
                    ? 'bg-[#0F766E]/40 dark:bg-teal-500/40'
                    : 'bg-[#E2E8F0] dark:bg-[#334155]'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

export interface FlashcardFlipStageProps {
  card: Flashcard;
  subject: SubjectMeta;
  progress: FlashcardProgress | undefined;
  isFlipped: boolean;
  onFlip: () => void;
  onRate: (rating: Rating) => void;
  statusBadge?: ReactNode;
}

/**
 * 3D Framer Motion flip flashcard with keyboard shortcuts (Space flip, 1–4 rate) and SM-2 interval previews.
 */
export function FlashcardFlipStage({
  card,
  subject,
  progress,
  isFlipped,
  onFlip,
  onRate,
  statusBadge,
}: FlashcardFlipStageProps) {
  const theme = SUBJECT_THEMES[subject.accent];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (shouldIgnoreGlobalShortcut(event)) {
        return;
      }
      if (event.code === 'Space') {
        event.preventDefault();
        onFlip();
        return;
      }
      if (!isFlipped) {
        return;
      }
      if (event.key === '1') {
        event.preventDefault();
        onRate('again');
      } else if (event.key === '2') {
        event.preventDefault();
        onRate('hard');
      } else if (event.key === '3') {
        event.preventDefault();
        onRate('good');
      } else if (event.key === '4') {
        event.preventDefault();
        onRate('easy');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFlipped, onFlip, onRate]);

  return (
    <div className="space-y-4">
      {/* 3D Flip Card */}
      <div style={{ perspective: '1200px' }}>
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.35, type: 'spring', stiffness: 260, damping: 24 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative min-h-[260px] w-full rounded-lg border border-[#E2E8F0] bg-white p-6 dark:border-[#334155] dark:bg-[#1E293B] sm:p-7"
        >
          {!isFlipped ? (
            <div className="flex min-h-[200px] flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
                  Prompt
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {statusBadge}
                  {card.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#94A3B8]"
                    >
                      <Tag className="h-3 w-3" aria-hidden="true" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="my-6 text-center">
                <p className="text-lg font-semibold leading-relaxed text-[#0F172A] dark:text-[#F8FAFC] sm:text-xl">
                  {card.front}
                </p>
              </div>

              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={onFlip}
                  className={`btn-tactile-primary text-sm focus-visible:outline-none focus-visible:ring-2 ${theme.ring}`}
                >
                  <RotateCw className="h-4 w-4" aria-hidden="true" />
                  Flip Card (Space)
                </button>
              </div>
            </div>
          ) : (
            <div
              style={{ transform: 'rotateY(180deg)' }}
              className="flex min-h-[200px] flex-col justify-between"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E] dark:text-teal-400">
                  Answer &amp; High-Yield Rationale
                </span>
                <button
                  type="button"
                  onClick={onFlip}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-[#475569] hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 dark:text-[#94A3B8] dark:hover:bg-[#334155] ${theme.ring}`}
                >
                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Flip Back
                </button>
              </div>

              <div className="my-5 space-y-3.5">
                <p className="text-base font-semibold leading-relaxed text-[#0F172A] dark:text-[#F8FAFC] sm:text-lg">
                  {card.back}
                </p>

                {card.mnemonic && (
                  <div className="rounded-lg border border-[#0F766E]/30 bg-[#0F766E]/10 px-4 py-3 text-sm text-[#0F172A] dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-[#F8FAFC]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F766E] dark:text-teal-400">
                      <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                      Mnemonic:
                    </span>{' '}
                    {card.mnemonic}
                  </div>
                )}
              </div>

              <div className="text-center text-xs text-[#475569] dark:text-[#94A3B8]">
                Rate recall quality using keys <kbd className="rounded border border-[#E2E8F0] px-1.5 py-0.5 font-mono dark:border-[#334155]">1</kbd>–<kbd className="rounded border border-[#E2E8F0] px-1.5 py-0.5 font-mono dark:border-[#334155]">4</kbd>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* 4 SM-2 Rating Buttons (revealed when flipped) */}
      {isFlipped && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {RATING_BUTTONS.map((btn) => {
            const interval = formatIntervalPreview(progress, btn.rating);
            return (
              <button
                key={btn.rating}
                type="button"
                onClick={() => onRate(btn.rating)}
                className={`btn-tactile flex-col gap-0.5 py-2.5 focus-visible:outline-none focus-visible:ring-2 ${btn.classes}`}
              >
                <span className="text-sm font-semibold">
                  {btn.label}{' '}
                  <span className="ml-1 rounded bg-black/15 px-1.5 py-0.5 font-mono text-[10px]">
                    {btn.shortcut}
                  </span>
                </span>
                <span className="text-xs font-medium tabular-nums opacity-90">{interval}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/**
 * Centered SM-2 flashcard study stage with intra-session 'again' re-queuing and completion flow.
 */
export function FlashcardDeck({ items, title }: FlashcardDeckProps) {
  const { state, rateFlashcard, awardXp } = useStudy();
  const [queue, setQueue] = useState<FlashcardDeckItem[]>(() => [...items]);
  const [graduatedIds, setGraduatedIds] = useState<string[]>([]);
  const [againCount, setAgainCount] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [bestCombo, setBestCombo] = useState<number>(0);
  const [sessionXp, setSessionXp] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  const deckSignature = `${title}::${items.map((item) => item.card.id).join('|')}`;
  const prevSignatureRef = useRef<string>(deckSignature);

  useEffect(() => {
    if (prevSignatureRef.current !== deckSignature) {
      prevSignatureRef.current = deckSignature;
      setQueue([...items]);
      setGraduatedIds([]);
      setAgainCount(0);
      setCombo(0);
      setBestCombo(0);
      setSessionXp(0);
      setIsFlipped(false);
    }
  }, [deckSignature, items]);

  const handleRestart = useCallback(() => {
    setQueue([...items]);
    setGraduatedIds([]);
    setAgainCount(0);
    setCombo(0);
    setBestCombo(0);
    setSessionXp(0);
    setIsFlipped(false);
  }, [items]);

  const handleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  const currentItem = queue[0];

  const handleRate = useCallback(
    (rating: Rating) => {
      if (!currentItem) return;

      rateFlashcard(currentItem.card.id, rating);

      if (rating === 'again') {
        setAgainCount((prev) => prev + 1);
        setCombo(0);
        setQueue((prev) => {
          const [head, ...rest] = prev;
          return head ? [...rest, head] : rest;
        });
      } else {
        const xpGain = rating === 'hard' ? 5 : 10;
        awardXp(xpGain);
        setSessionXp((prev) => prev + xpGain);
        setCombo((prev) => {
          const next = prev + 1;
          setBestCombo((best) => Math.max(best, next));
          return next;
        });
        setGraduatedIds((prev) =>
          prev.includes(currentItem.card.id) ? prev : [...prev, currentItem.card.id]
        );
        setQueue((prev) => prev.slice(1));
      }

      setIsFlipped(false);
    },
    [awardXp, currentItem, rateFlashcard]
  );

  if (items.length === 0) {
    return (
      <div className="studio-card mx-auto max-w-2xl p-8 text-center">
        <p className="text-sm font-medium text-[#475569] dark:text-[#94A3B8]">
          No flashcards available in this deck yet.
        </p>
      </div>
    );
  }

  if (!currentItem) {
    return (
      <CompletionCelebration
        title="Deck Complete!"
        subtitle={`You cleared all ${items.length} cards in ${title}.`}
        stats={[
          { label: 'Cards Cleared', value: String(items.length) },
          { label: 'Re-queued (Again)', value: String(againCount) },
          { label: 'Session XP', value: `+${sessionXp} XP` },
          { label: 'Best Combo', value: `${bestCombo}x` },
        ]}
        onRestart={handleRestart}
        backToDashboard={true}
      />
    );
  }

  const cardProgress = state.flashcards[currentItem.card.id];

  return (
    <div className="mx-auto w-full max-w-2xl space-y-5">
      <StudyStageHeader
        title={title}
        subject={currentItem.subject}
        completedCount={graduatedIds.length}
        totalCount={items.length}
        combo={combo}
        xp={state.xp}
        counterLabel={`${graduatedIds.length}/${items.length} cleared · ${queue.length} left`}
      />

      <FlashcardFlipStage
        card={currentItem.card}
        subject={currentItem.subject}
        progress={cardProgress}
        isFlipped={isFlipped}
        onFlip={handleFlip}
        onRate={handleRate}
        statusBadge={
          cardProgress?.needsReview ? (
            <span className="inline-flex items-center rounded-lg border border-[#DC2626]/30 bg-[#DC2626]/10 px-2 py-0.5 text-[11px] font-semibold text-[#DC2626] dark:text-red-400">
              Needs Review
            </span>
          ) : null
        }
      />
    </div>
  );
}
