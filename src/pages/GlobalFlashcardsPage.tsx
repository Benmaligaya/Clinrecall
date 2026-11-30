import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Layers, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FlashcardDeck } from '../components/study/FlashcardDeck';
import { LabMascot } from '../components/study/LabMascot';
import { SUBJECTS, getAllFlashcards } from '../data/subjects';
import { isFlashcardDue } from '../lib/srs';
import { useStudy } from '../store/StudyContext';

type GlobalDeckMode = 'due' | 'all';

/**
 * Cross-subject SM-2 due flashcards queue with automatic fallback to study all cards when 0 are due.
 */
export function GlobalFlashcardsPage() {
  const { state, stateVersion } = useStudy();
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
  }, [deckMode, seedVersion, stateVersion]);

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
      <section className="studio-card mx-auto max-w-4xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B5475] hover:text-[#7C3AED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] dark:text-[#A59EC4] dark:hover:text-[#C4B5FD]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Dashboard
            </Link>
            <div className="mt-2.5 flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#7C3AED]/10 text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </span>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#1A152E] dark:text-[#F8FAFC]">
                Global Due Flashcards
              </h1>
            </div>
            <p className="mt-1 text-sm text-[#5B5475] dark:text-[#A59EC4]">
              {deckMode === 'due' && snapshotDueIds.length === 0
                ? `Zero cards currently due — practicing all ${allCards.length} cross-subject flashcards.`
                : `${liveDueIds.length} of ${allCards.length} flashcards currently due across all ${SUBJECTS.length} subjects.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <LabMascot mood="happy" size="sm" />
            <button
              type="button"
              onClick={() => {
                setDeckMode('due');
                setSeedVersion((v) => v + 1);
              }}
              disabled={liveDueIds.length === 0}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] disabled:opacity-40 ${
                effectiveMode === 'due'
                  ? 'bg-[#7C3AED] text-white'
                  : 'border border-[#E5E0F5] bg-[#F7F6FB] text-[#5B5475] dark:border-[#2E254B] dark:bg-[#110E1B] dark:text-[#A59EC4]'
              }`}
            >
              Due Queue ({liveDueIds.length})
            </button>
            <button
              type="button"
              onClick={() => setDeckMode('all')}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                effectiveMode === 'all'
                  ? 'bg-[#7C3AED] text-white'
                  : 'border border-[#E5E0F5] bg-[#F7F6FB] text-[#5B5475] dark:border-[#2E254B] dark:bg-[#110E1B] dark:text-[#A59EC4]'
              }`}
            >
              Study All ({allCards.length})
            </button>
            <button
              type="button"
              onClick={() => setSeedVersion((v) => v + 1)}
              aria-label="Refresh due queue"
              className="inline-flex items-center gap-1 rounded-xl border border-[#E5E0F5] bg-white px-3 py-2 text-xs font-bold text-[#1A152E] hover:bg-[#F7F6FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#F8FAFC] dark:hover:bg-[#241D38]"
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
