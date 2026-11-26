import { useMemo } from 'react';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LabMascot } from '../components/study/LabMascot';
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
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F43F5E]/15 text-[#F43F5E] dark:bg-[#F43F5E]/20 dark:text-[#FB7185]">
                <ShieldAlert className="h-5 w-5" aria-hidden="true" />
              </span>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#1A152E] dark:text-[#F8FAFC]">
                Global Weak Spots Drill
              </h1>
            </div>
            <p className="mt-1 text-sm text-[#5B5475] dark:text-[#A59EC4]">
              Graduate missed MCQs with 2 consecutive correct answers across rounds and clear flagged flashcards with Good or Easy.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold ${
                weakCount > 0
                  ? 'bg-[#F43F5E]/15 text-[#F43F5E] dark:bg-[#F43F5E]/20 dark:text-[#FB7185]'
                  : 'bg-[#10B981]/15 text-[#059669] dark:bg-[#10B981]/20 dark:text-[#34D399]'
              }`}
            >
              {weakCount} Active Weak Spot{weakCount === 1 ? '' : 's'}
            </span>
            <LabMascot mood={weakCount === 0 ? 'excited' : 'encourage'} size="sm" />
          </div>
        </div>
      </section>

      <WeakSpotsDrill />
    </div>
  );
}
