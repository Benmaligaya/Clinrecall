import { useMemo } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  Layers,
  ShieldAlert,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SUBJECTS, getAllFlashcards } from '../data/subjects';
import { isFlashcardDue } from '../lib/srs';
import { getWeakSpotItems } from '../lib/weakSpots';
import { useStudy } from '../store/StudyContext';

/**
 * Compact clinical dashboard: horizontal readiness/action strip followed immediately by the 5 Core MedTech Subjects grid.
 */
export function DashboardPage() {
  const { state } = useStudy();

  const metrics = useMemo(() => {
    const allCards = getAllFlashcards();
    const dueCount = allCards.filter(({ card }) =>
      isFlashcardDue(state.flashcards[card.id])
    ).length;

    const weakItems = getWeakSpotItems(SUBJECTS, state);
    const weakCount = weakItems.length;

    let totalLessons = 0;
    let completedLessons = 0;
    let totalMcqs = 0;
    let masteredMcqs = 0;
    let totalCards = 0;
    let masteredCards = 0;

    for (const subject of SUBJECTS) {
      totalLessons += subject.lessons.length;
      completedLessons += subject.lessons.filter((lesson) =>
        state.completedLessons.includes(lesson.id)
      ).length;

      totalMcqs += subject.mcqs.length;
      masteredMcqs += subject.mcqs.filter(
        (mcq) => state.mcqs[mcq.id]?.mastered === true
      ).length;

      totalCards += subject.flashcards.length;
      masteredCards += subject.flashcards.filter((card) => {
        const p = state.flashcards[card.id];
        return p !== undefined && p.repetitions > 0 && !p.needsReview;
      }).length;
    }

    const totalItems = totalLessons + totalMcqs + totalCards;
    const completedItems = completedLessons + masteredMcqs + masteredCards;
    const readinessPct =
      totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

    return {
      dueCount,
      weakCount,
      totalLessons,
      completedLessons,
      totalMcqs,
      masteredMcqs,
      readinessPct,
    };
  }, [state]);

  return (
    <div className="space-y-6">
      {/* Compact Horizontal Summary Strip */}
      <section
        aria-label="Finals readiness and quick actions"
        className="studio-card px-4 py-3.5 sm:px-5"
      >
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <div className="space-y-1">
              <div className="flex flex-wrap items-baseline gap-2 text-sm text-[#0F172A] dark:text-[#F8FAFC]">
                <span className="font-semibold">
                  Finals Readiness:{' '}
                  <span className="tabular-nums text-[#0F766E] dark:text-teal-400">
                    {metrics.readinessPct}%
                  </span>
                </span>
                <span className="text-xs font-medium tabular-nums text-[#475569] dark:text-[#94A3B8]">
                  ({metrics.completedLessons}/{metrics.totalLessons} lessons ·{' '}
                  {metrics.masteredMcqs}/{metrics.totalMcqs} cases)
                </span>
              </div>
              <div
                className="h-1.5 w-56 max-w-full overflow-hidden rounded-lg bg-[#E2E8F0] dark:bg-[#334155]"
                role="progressbar"
                aria-valuenow={metrics.readinessPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Finals Readiness"
              >
                <div
                  className="h-full rounded-lg bg-[#0F766E] transition-all duration-300 dark:bg-teal-500"
                  style={{ width: `${metrics.readinessPct}%` }}
                />
              </div>
            </div>

            <div
              title="Total Studio XP"
              className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold tabular-nums text-[#0F172A] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC]"
            >
              {state.xp} XP
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/flashcards"
              data-testid="dashboard-due-action"
              className="inline-flex items-center gap-2 rounded-lg border border-[#0F766E] bg-[#0F766E] px-3.5 py-2 text-xs font-semibold tabular-nums text-white transition-colors hover:bg-[#115E59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:border-[#0D9488] dark:bg-[#0D9488] dark:hover:bg-[#0F766E]"
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Review Due Cards ({metrics.dueCount})</span>
            </Link>

            <Link
              to="/weak-spots"
              data-testid="dashboard-weak-action"
              className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                metrics.weakCount > 0
                  ? 'border-[#DC2626] bg-[#DC2626]/5 text-[#DC2626] hover:bg-[#DC2626]/10 focus-visible:ring-[#DC2626] dark:border-red-500/60 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20'
                  : 'border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F8FAFC] focus-visible:ring-[#0F766E] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#94A3B8] dark:hover:bg-[#334155]/60'
              }`}
            >
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Drill Weak Spots ({metrics.weakCount})</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Core MedTech Subjects Grid */}
      <section aria-label="MedTech subjects" className="space-y-3.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-lg font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            Core MedTech Subjects
          </h1>
          <span className="text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
            Select a module for Feynman lessons, bench simulators, flashcards &amp; case MCQs
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECTS.map((subject) => {
            const lessonsDone = subject.lessons.filter((lesson) =>
              state.completedLessons.includes(lesson.id)
            ).length;
            const mcqsMastered = subject.mcqs.filter(
              (mcq) => state.mcqs[mcq.id]?.mastered === true
            ).length;
            const dueInSubject = subject.flashcards.filter((card) =>
              isFlashcardDue(state.flashcards[card.id])
            ).length;
            const weakInSubject = getWeakSpotItems([subject], state).length;

            const subjectTotal =
              subject.lessons.length +
              subject.mcqs.length +
              subject.flashcards.length;
            const subjectCardsMastered = subject.flashcards.filter((card) => {
              const p = state.flashcards[card.id];
              return p !== undefined && p.repetitions > 0 && !p.needsReview;
            }).length;
            const subjectPct =
              subjectTotal > 0
                ? Math.round(
                    ((lessonsDone + mcqsMastered + subjectCardsMastered) /
                      subjectTotal) *
                      100
                  )
                : 0;

            return (
              <Link
                key={subject.meta.id}
                to={`/subject/${subject.meta.id}`}
                className="studio-card group flex flex-col justify-between p-5 transition-colors hover:border-[#0F766E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:hover:border-teal-500"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-xs font-semibold tabular-nums text-[#0F766E] dark:border-[#334155] dark:bg-[#0F172A] dark:text-teal-400">
                      {subject.meta.shortCode}
                    </span>

                    <div className="flex items-center gap-2">
                      {weakInSubject > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-lg border border-[#DC2626]/30 bg-[#DC2626]/10 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-[#DC2626] dark:text-red-400">
                          {weakInSubject} weak
                        </span>
                      )}
                      <span className="text-xs font-semibold tabular-nums text-[#475569] dark:text-[#94A3B8]">
                        {subjectPct}%
                      </span>
                    </div>
                  </div>

                  <h2 className="mt-3 text-base font-semibold tracking-tight text-[#0F172A] group-hover:text-[#0F766E] dark:text-[#F8FAFC] dark:group-hover:text-teal-400">
                    {subject.meta.name}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {subject.meta.tagline}
                  </p>
                  <p className="mt-2 text-xs font-medium text-[#0F766E] dark:text-teal-400">
                    Focus: {subject.meta.examFocus}
                  </p>
                </div>

                <div className="mt-4 space-y-2.5">
                  <div className="h-1.5 w-full overflow-hidden rounded-lg bg-[#E2E8F0] dark:bg-[#334155]">
                    <div
                      className="h-full rounded-lg bg-[#0F766E] transition-all duration-300 dark:bg-teal-500"
                      style={{ width: `${subjectPct}%` }}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium tabular-nums text-[#475569] dark:text-[#94A3B8]">
                    <span className="inline-flex items-center gap-1">
                      <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      {lessonsDone}/{subject.lessons.length} lessons
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {mcqsMastered}/{subject.mcqs.length} cases
                    </span>
                    <span>{dueInSubject} due</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
