import { useMemo } from 'react';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WeakSpotsDrill } from '../components/study/WeakSpotsDrill';
import { SUBJECTS } from '../data/subjects';
import { getWeakSpotItems } from '../lib/weakSpots';
import { useStudy } from '../store/StudyContext';

/**
 * Cross-subject Weak Spots remediation page unifying missed MCQs and flagged flashcards.
 */
export function GlobalWeakSpotsPage() {
  const { state } = useStudy();
  const weakCount = useMemo(
    () => getWeakSpotItems(SUBJECTS, state).length,
    [state]
  );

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
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#DC2626]/10 text-[#DC2626] dark:bg-red-500/15 dark:text-red-400">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              </span>
              <h1 className="text-xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                Global Weak Spots Drill
              </h1>
            </div>
            <p className="mt-1 text-sm text-[#475569] dark:text-[#94A3B8]">
              Graduate missed MCQs with 2 consecutive correct answers across rounds and clear flagged flashcards with Good or Easy.
            </p>
          </div>

          <span
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold tabular-nums ${
              weakCount > 0
                ? 'border-[#DC2626]/30 bg-[#DC2626]/10 text-[#DC2626] dark:text-red-400'
                : 'border-emerald-700/30 bg-emerald-700/10 text-emerald-700 dark:text-emerald-400'
            }`}
          >
            {weakCount} Active Weak Spot{weakCount === 1 ? '' : 's'}
          </span>
        </div>
      </section>

      <WeakSpotsDrill />
    </div>
  );
}
