import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ClipboardList, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CaseMcqRunner } from '../components/study/CaseMcqRunner';
import { LabMascot } from '../components/study/LabMascot';
import { getAllMcqs } from '../data/subjects';
import { useStudy } from '../store/StudyContext';

type GlobalQuizMode = 'unmastered' | 'all';

/**
 * Cross-subject Case MCQ quiz prioritizing unmastered cases with automatic fallback to all 60 cases.
 */
export function GlobalQuizPage() {
  const { state } = useStudy();
  const [quizMode, setQuizMode] = useState<GlobalQuizMode>('unmastered');
  const [seedVersion, setSeedVersion] = useState<number>(0);

  const allMcqs = useMemo(() => getAllMcqs(), []);

  const liveUnmasteredIds = useMemo(
    () =>
      allMcqs
        .filter(({ mcq }) => state.mcqs[mcq.id]?.mastered !== true)
        .map(({ mcq }) => mcq.id),
    [allMcqs, state.mcqs]
  );

  // Keep the active queue snapshot stable during a quiz session so answering a case advances smoothly.
  const [snapshotUnmasteredIds, setSnapshotUnmasteredIds] = useState<string[]>(
    () => liveUnmasteredIds
  );

  useEffect(() => {
    setSnapshotUnmasteredIds(liveUnmasteredIds);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quizMode, seedVersion]);

  const effectiveMode: GlobalQuizMode =
    quizMode === 'unmastered' && snapshotUnmasteredIds.length === 0
      ? 'all'
      : quizMode;

  const quizItems = useMemo(() => {
    if (effectiveMode === 'all') {
      return allMcqs;
    }
    const idSet = new Set(snapshotUnmasteredIds);
    return allMcqs.filter(({ mcq }) => idSet.has(mcq.id));
  }, [allMcqs, effectiveMode, snapshotUnmasteredIds]);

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
                <ClipboardList className="h-5 w-5" aria-hidden="true" />
              </span>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#1A152E] dark:text-[#F8FAFC]">
                Global Case Quiz
              </h1>
            </div>
            <p className="mt-1 text-sm tabular-nums text-[#5B5475] dark:text-[#A59EC4]">
              {quizMode === 'unmastered' && snapshotUnmasteredIds.length === 0
                ? `All ${allMcqs.length} cases mastered — practicing full cross-subject quiz bank.`
                : `${liveUnmasteredIds.length} of ${allMcqs.length} case MCQs unmastered across all 5 subjects.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <LabMascot mood="happy" size="sm" />
            <button
              type="button"
              onClick={() => {
                setQuizMode('unmastered');
                setSeedVersion((v) => v + 1);
              }}
              disabled={liveUnmasteredIds.length === 0}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] disabled:opacity-40 ${
                effectiveMode === 'unmastered'
                  ? 'bg-[#7C3AED] text-white'
                  : 'border border-[#E5E0F5] bg-[#F7F6FB] text-[#5B5475] dark:border-[#2E254B] dark:bg-[#110E1B] dark:text-[#A59EC4]'
              }`}
            >
              Unmastered ({liveUnmasteredIds.length})
            </button>
            <button
              type="button"
              onClick={() => setQuizMode('all')}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                effectiveMode === 'all'
                  ? 'bg-[#7C3AED] text-white'
                  : 'border border-[#E5E0F5] bg-[#F7F6FB] text-[#5B5475] dark:border-[#2E254B] dark:bg-[#110E1B] dark:text-[#A59EC4]'
              }`}
            >
              All Cases ({allMcqs.length})
            </button>
            <button
              type="button"
              onClick={() => setSeedVersion((v) => v + 1)}
              aria-label="Refresh quiz queue"
              className="inline-flex items-center gap-1 rounded-xl border border-[#E5E0F5] bg-white px-3 py-2 text-xs font-bold text-[#1A152E] hover:bg-[#F7F6FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#F8FAFC] dark:hover:bg-[#241D38]"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Reload
            </button>
          </div>
        </div>
      </section>

      <CaseMcqRunner
        items={quizItems}
        title={
          effectiveMode === 'unmastered'
            ? 'Unmastered Case Quiz'
            : `All ${allMcqs.length} MedTech Case MCQs`
        }
      />
    </div>
  );
}
