import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Flame, RotateCw, Sparkles, Tag, Zap } from 'lucide-react';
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
import { LabMascot } from './LabMascot';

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
      'bg-[#F43F5E] text-white border-[#BE123C] hover:bg-[#FB7185] focus-visible:ring-[#F43F5E]',
  },
  {
    rating: 'hard',
    label: 'Hard',
    shortcut: '2',
    classes:
      'bg-amber-500 text-white border-amber-700 hover:bg-amber-400 focus-visible:ring-amber-400',
  },
  {
    rating: 'good',
    label: 'Good',
    shortcut: '3',
    classes:
      'bg-[#7C3AED] text-white border-[#5B21B6] hover:bg-[#8B5CF6] focus-visible:ring-[#8B5CF6]',
  },
  {
    rating: 'easy',
    label: 'Easy',
    shortcut: '4',
    classes:
      'bg-[#10B981] text-white border-[#059669] hover:bg-[#34D399] focus-visible:ring-[#10B981]',
  },
];

/**
 * Returns true if keyboard focus is currently inside a text-entry control.
 */
export function isEditableEventTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tagName = target.tagName;
  if (tagName === 'INPUT' || tagName === 'TEXTAREA' || tagName === 'SELECT') {
    return true;
  }
  return target.isContentEditable;
}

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
 * Distraction-free study stage top bar with subject pill, segmented progress bar, and live Combo/XP pill.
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
          <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${theme.badge}`}>
            {subject.shortCode} · {subject.name}
          </span>
          <h2 className="text-base font-bold text-[#1A152E] dark:text-[#F8FAFC]">
            {title}
          </h2>
          {extraBadge}
        </div>

        <div className="flex items-center gap-2">
          {combo >= 2 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F43F5E]/15 px-3 py-1 text-xs font-extrabold text-[#F43F5E] dark:bg-[#F43F5E]/20 dark:text-[#FB7185]">
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              {combo}x Combo
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-full bg-[#7C3AED]/10 px-3 py-1 text-xs font-extrabold text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]">
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            {xp} XP
          </span>
          <span className="text-xs font-semibold text-[#5B5475] dark:text-[#A59EC4]">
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
              className={`h-2 flex-1 rounded-full transition-colors ${
                filled
                  ? 'bg-[#10B981]'
                  : active
                    ? 'bg-[#8B5CF6]/50 dark:bg-[#8B5CF6]/60'
                    : 'bg-[#E5E0F5] dark:bg-[#2E254B]'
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
      if (isEditableEventTarget(event.target)) {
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
    <div className="space-y-5">
      {/* 3D Flip Card */}
      <div style={{ perspective: '1200px' }}>
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.42, type: 'spring', stiffness: 260, damping: 24 }}
          style={{ transformStyle: 'preserve-3d' }}
          className={`relative min-h-[270px] w-full rounded-3xl border-2 bg-white p-6 shadow-md dark:bg-[#1B162B] sm:p-8 ${theme.border}`}
        >
          {!isFlipped ? (
            <div className="flex min-h-[210px] flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#5B5475] dark:text-[#A59EC4]">
                  Prompt
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {statusBadge}
                  {card.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-full bg-[#F7F6FB] px-2.5 py-0.5 text-[11px] font-semibold text-[#5B5475] dark:bg-[#110E1B] dark:text-[#A59EC4]"
                    >
                      <Tag className="h-3 w-3" aria-hidden="true" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="my-6 text-center">
                <p className="text-lg font-bold leading-relaxed text-[#1A152E] dark:text-[#F8FAFC] sm:text-xl">
                  {card.front}
                </p>
              </div>

              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={onFlip}
                  className={`btn-tactile-primary focus-visible:outline-none focus-visible:ring-2 ${theme.ring}`}
                >
                  <RotateCw className="h-4 w-4" aria-hidden="true" />
                  Flip Card (Space)
                </button>
              </div>
            </div>
          ) : (
            <div
              style={{ transform: 'rotateY(180deg)' }}
              className="flex min-h-[210px] flex-col justify-between"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#10B981] dark:text-[#34D399]">
                  Answer & High-Yield Rationale
                </span>
                <button
                  type="button"
                  onClick={onFlip}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#5B5475] hover:bg-[#F7F6FB] focus-visible:outline-none focus-visible:ring-2 dark:text-[#A59EC4] dark:hover:bg-[#241D38] ${theme.ring}`}
                >
                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Flip Back
                </button>
              </div>

              <div className="my-5 space-y-4">
                <p className="text-base font-semibold leading-relaxed text-[#1A152E] dark:text-[#F8FAFC] sm:text-lg">
                  {card.back}
                </p>

                {card.mnemonic && (
                  <div className="rounded-2xl border border-[#7C3AED]/25 bg-[#7C3AED]/10 px-4 py-3 text-sm text-[#1A152E] dark:border-[#8B5CF6]/40 dark:bg-[#8B5CF6]/15 dark:text-[#F8FAFC]">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#7C3AED] dark:text-[#C4B5FD]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      Mnemonic:
                    </span>{' '}
                    {card.mnemonic}
                  </div>
                )}
              </div>

              <div className="text-center text-xs text-[#5B5475] dark:text-[#A59EC4]">
                Rate recall quality using keys <kbd className="rounded border px-1.5 py-0.5 font-mono">1</kbd>–<kbd className="rounded border px-1.5 py-0.5 font-mono">4</kbd>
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
                className={`btn-tactile flex-col gap-0.5 py-3 focus-visible:outline-none focus-visible:ring-2 ${btn.classes}`}
              >
                <span className="text-sm font-extrabold">
                  {btn.label}{' '}
                  <span className="ml-1 rounded bg-black/15 px-1.5 py-0.5 text-[10px] font-mono">
                    {btn.shortcut}
                  </span>
                </span>
                <span className="text-xs font-medium opacity-90">{interval}</span>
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
        <LabMascot mood="encourage" size="md" />
        <p className="mt-3 text-sm font-medium text-[#5B5475] dark:text-[#A59EC4]">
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
            <span className="inline-flex items-center rounded-full bg-[#F43F5E]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#F43F5E] dark:bg-[#F43F5E]/20 dark:text-[#FB7185]">
              Needs Review
            </span>
          ) : null
        }
      />
    </div>
  );
}
