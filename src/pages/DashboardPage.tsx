import { useMemo } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Flame,
  Layers,
  ShieldAlert,
  Sparkles,
  Timer,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { LabMascot } from '../components/study/LabMascot';
import { SUBJECTS, getAllFlashcards } from '../data/subjects';
import { isFlashcardDue } from '../lib/srs';
import { SUBJECT_THEMES } from '../lib/theme';
import { getWeakSpotItems } from '../lib/weakSpots';
import { useStudy } from '../store/StudyContext';

/**
 * Main MedTech Finals Studio dashboard with readiness progress, quick review actions, and 5 subject cards.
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
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="studio-card relative overflow-hidden p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-start gap-4 sm:items-center">
            <LabMascot
              mood={metrics.readinessPct >= 60 ? 'excited' : 'happy'}
              size="lg"
            />
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7C3AED]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                3rd-Year MedTech Finals Workbench
              </span>
              <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#1A152E] dark:text-[#F8FAFC] sm:text-3xl">
                Ready for Clinical Lab Mastery
              </h1>
              <p className="mt-1 max-w-2xl text-sm text-[#5B5475] dark:text-[#A59EC4]">
                Feynman lessons with interactive bench simulators, SM-2 spaced repetition, and two-streak Weak Spots recovery across all 5 core subjects.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <div className="rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] px-4 py-2.5 text-center dark:border-[#2E254B] dark:bg-[#110E1B]">
              <div className="text-lg font-extrabold text-[#7C3AED] dark:text-[#C4B5FD]">
                {state.xp} XP
              </div>
              <div className="text-[11px] font-semibold text-[#5B5475] dark:text-[#A59EC4]">
                Total Earned
              </div>
            </div>
            <div className="rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] px-4 py-2.5 text-center dark:border-[#2E254B] dark:bg-[#110E1B]">
              <div className="flex items-center justify-center gap-1 text-lg font-extrabold text-[#10B981]">
                <Timer className="h-4 w-4" aria-hidden="true" />
                {state.pomodoroSessionsCompleted}
              </div>
              <div className="text-[11px] font-semibold text-[#5B5475] dark:text-[#A59EC4]">
                Focus Blocks
              </div>
            </div>
          </div>
        </div>

        {/* Overall Readiness Progress */}
        <div className="mt-6 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
            <span className="text-[#1A152E] dark:text-[#F8FAFC]">
              Overall Finals Readiness ({metrics.readinessPct}%)
            </span>
            <span className="text-[#5B5475] dark:text-[#A59EC4]">
              {metrics.completedLessons}/{metrics.totalLessons} lessons ·{' '}
              {metrics.masteredMcqs}/{metrics.totalMcqs} case MCQs mastered
            </span>
          </div>
          <div
            className="h-3 w-full overflow-hidden rounded-full bg-[#E5E0F5] dark:bg-[#2E254B]"
            role="progressbar"
            aria-valuenow={metrics.readinessPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Overall Finals Readiness"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#10B981] transition-all duration-300"
              style={{ width: `${metrics.readinessPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Quick Action Cards */}
      <section aria-label="Quick study queues" className="grid gap-4 md:grid-cols-2">
        <Link
          to="/flashcards"
          data-testid="dashboard-due-action"
          className="studio-card group flex items-center justify-between gap-4 p-5 transition-all hover:-translate-y-0.5 hover:border-[#7C3AED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
        >
          <div className="flex items-center gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#7C3AED]/10 text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]">
              <Layers className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base font-extrabold text-[#1A152E] dark:text-[#F8FAFC]">
                Global Due Flashcards
              </h2>
              <p className="mt-0.5 text-xs text-[#5B5475] dark:text-[#A59EC4]">
                SM-2 spaced repetition queue across all 5 subjects
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-2xl bg-[#7C3AED] px-3.5 py-1.5 text-lg font-extrabold text-white">
              {metrics.dueCount}
            </span>
            <ArrowRight
              className="h-5 w-5 text-[#5B5475] transition-transform group-hover:translate-x-1 dark:text-[#A59EC4]"
              aria-hidden="true"
            />
          </div>
        </Link>

        <Link
          to="/weak-spots"
          data-testid="dashboard-weak-action"
          className="studio-card group flex items-center justify-between gap-4 p-5 transition-all hover:-translate-y-0.5 hover:border-[#F43F5E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F43F5E]"
        >
          <div className="flex items-center gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F43F5E]/15 text-[#F43F5E] dark:bg-[#F43F5E]/20 dark:text-[#FB7185]">
              <ShieldAlert className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base font-extrabold text-[#1A152E] dark:text-[#F8FAFC]">
                Global Weak Spots Drill
              </h2>
              <p className="mt-0.5 text-xs text-[#5B5475] dark:text-[#A59EC4]">
                2-streak recovery for missed cases &amp; flagged flashcards
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`rounded-2xl px-3.5 py-1.5 text-lg font-extrabold ${
                metrics.weakCount > 0
                  ? 'bg-[#F43F5E] text-white'
                  : 'bg-[#10B981]/15 text-[#059669] dark:text-[#34D399]'
              }`}
            >
              {metrics.weakCount}
            </span>
            <ArrowRight
              className="h-5 w-5 text-[#5B5475] transition-transform group-hover:translate-x-1 dark:text-[#A59EC4]"
              aria-hidden="true"
            />
          </div>
        </Link>
      </section>

      {/* 5 Subject Cards */}
      <section aria-label="MedTech subjects" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold tracking-tight text-[#1A152E] dark:text-[#F8FAFC]">
            Core MedTech Subjects
          </h2>
          <span className="text-xs font-semibold text-[#5B5475] dark:text-[#A59EC4]">
            Select a module to study lessons, simulators, flashcards &amp; cases
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECTS.map((subject) => {
            const theme = SUBJECT_THEMES[subject.meta.accent];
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
                className={`studio-card group flex flex-col justify-between p-5 transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 ${theme.ring} ${theme.border}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${theme.badge}`}
                    >
                      {subject.meta.shortCode}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {weakInSubject > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#F43F5E]/15 px-2 py-0.5 text-[11px] font-bold text-[#F43F5E] dark:text-[#FB7185]">
                          <Flame className="h-3 w-3" aria-hidden="true" />
                          {weakInSubject} weak
                        </span>
                      )}
                      <span className="text-xs font-extrabold text-[#5B5475] dark:text-[#A59EC4]">
                        {subjectPct}%
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3 text-lg font-extrabold tracking-tight text-[#1A152E] dark:text-[#F8FAFC]">
                    {subject.meta.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5B5475] dark:text-[#A59EC4]">
                    {subject.meta.tagline}
                  </p>
                  <p className={`mt-2 text-xs font-semibold ${theme.text}`}>
                    Focus: {subject.meta.examFocus}
                  </p>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#E5E0F5] dark:bg-[#2E254B]">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${theme.progressFill}`}
                      style={{ width: `${subjectPct}%` }}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#5B5475] dark:text-[#A59EC4]">
                    <span className="inline-flex items-center gap-1">
                      <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      {lessonsDone}/{subject.lessons.length} lessons
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {mcqsMastered}/{subject.mcqs.length} MCQs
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
