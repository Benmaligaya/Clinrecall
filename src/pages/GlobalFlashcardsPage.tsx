import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Layers, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FlashcardDeck } from '../components/study/FlashcardDeck';
import { getAllFlashcards } from '../data/subjects';
import { isFlashcardDue } from '../lib/srs';
import { useStudy } from '../store/StudyContext';

type GlobalDeckMode = 'due' | 'all';

/**
 * Cross-subject SM-2 due flashcards queue with automatic fallback to study all cards when 0 are due.
 */
export function GlobalFlashcardsPage() {
  const { state } = useStudy();
  const [deckMode, setDeckMode] = useState<GlobalDeckMode>('due');
  const [seedVersion, setSeedVersion] = useState<number>(0);

  const allCards = useMemo(() => getAllFlashcards(), []);

  const liveDueIds = useMemo(
    () =>
      allCards
        .filter(({ card }) => isFlashcardDue(state.flashcards[card.id]))
        .map(({ card }) => card.id),
    [allCards, state.flashcards]
  );

  // Keep the active queue snapshot stable during a session so rating cards advances smoothly to completion.
  const [snapshotDueIds, setSnapshotDueIds] = useState<string[]>(() => liveDueIds);

  useEffect(() => {
    setSnapshotDueIds(liveDueIds);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deckMode, seedVersion]);

  const effectiveMode: GlobalDeckMode =
    deckMode === 'due' && snapshotDueIds.length === 0 ? 'all' : deckMode;

  const deckItems = useMemo(() => {
    if (effectiveMode === 'all') {
      return allCards;
    }
    const idSet = new Set(snapshotDueIds);
    return allCards.filter(({ card }) => idSet.has(card.id));
  }, [allCards, effectiveMode, snapshotDueIds]);

  return (
    <div className="space-y-6">
      <section className="studio-card mx-auto max-w-4xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#0F766E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:text-[#94A3B8] dark:hover:text-teal-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Dashboard
            </Link>
            <div className="mt-2 flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F766E]/10 text-[#0F766E] dark:bg-teal-500/15 dark:text-teal-400">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </span>
              <h1 className="text-xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                Global Due Flashcards
              </h1>
            </div>
            <p className="mt-1 text-sm tabular-nums text-[#475569] dark:text-[#94A3B8]">
              {deckMode === 'due' && snapshotDueIds.length === 0
                ? `Zero cards currently due — practicing all ${allCards.length} cross-subject flashcards.`
                : `${liveDueIds.length} of ${allCards.length} flashcards currently due across all 5 subjects.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setDeckMode('due');
                setSeedVersion((v) => v + 1);
              }}
              disabled={liveDueIds.length === 0}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] disabled:opacity-40 ${
                effectiveMode === 'due'
                  ? 'bg-[#0F766E] text-white'
                  : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#94A3B8]'
              }`}
            >
              Due Queue ({liveDueIds.length})
            </button>
            <button
              type="button"
              onClick={() => setDeckMode('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                effectiveMode === 'all'
                  ? 'bg-[#0F766E] text-white'
                  : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#94A3B8]'
              }`}
            >
              Study All ({allCards.length})
            </button>
            <button
              type="button"
              onClick={() => setSeedVersion((v) => v + 1)}
              aria-label="Refresh due queue"
              className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:bg-[#334155]/60"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Reload
            </button>
          </div>
        </div>
      </section>

      <FlashcardDeck
        items={deckItems}
        title={
          effectiveMode === 'due'
            ? 'Global Due Deck'
            : `All ${allCards.length} MedTech Flashcards`
        }
      />
    </div>
  );
}
