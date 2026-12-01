import { useMemo } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  Flame,
  FlaskConical,
  Layers,
  ListChecks,
  ShieldAlert,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { LabMascot } from '../components/study/LabMascot';
import { SubjectIcon } from '../components/study/SubjectIcon';
import {
  SUBJECTS,
  getAllFlashcards,
  getAllMcqs,
  getAllMultipleChoice,
  getAllTrueFalse,
} from '../data/subjects';
import { getAvailableCases, getLocalStudyDay } from '../lib/dailyCases';
import { isFlashcardDue } from '../lib/srs';
import { SUBJECT_THEMES } from '../lib/theme';
import { getWeakSpotItems } from '../lib/weakSpots';
import { useStudy } from '../store/StudyContext';

const DAILY_XP_GOAL = 100;

/**
 * Tactile Gizmo/Duolingo-inspired dashboard prioritizing multiple-choice Case Quizzes over flashcards.
 */
export function DashboardPage() {
  const { state } = useStudy();

  const metrics = useMemo(() => {
    const today = getLocalStudyDay();
    const allCards = getAllFlashcards();
    const dueCount = allCards.filter(({ card }) =>
      isFlashcardDue(state.flashcards[card.id])
    ).length;

    const allMcqs = getAllMcqs();
    const totalMcqs = allMcqs.length;
    const availableCases = getAvailableCases(SUBJECTS, state.mcqs).items.length;

    const totalTf = getAllTrueFalse().length;
    const availableTf = getAvailableCases(SUBJECTS, state.mcqs, 0, 'true-false').items.length;

    const totalMc = getAllMultipleChoice().length;
    const availableMc = getAvailableCases(SUBJECTS, state.mcqs, 0, 'multiple-choice').items.length;

    const weakCount = getWeakSpotItems(SUBJECTS, state).length;

    const hasActivity =
      state.xp > 0 ||
      state.completedLessons.length > 0 ||
      Object.keys(state.flashcards).length > 0 ||
      Object.keys(state.mcqs).length > 0 ||
      state.pomodoroSessionsCompleted > 0;

    // Daily XP resets at local midnight; falls back cleanly for legacy v1 backups without dailyXpDay.
    const todayXp =
      state.dailyXpDay !== undefined
        ? state.dailyXpDay === today
          ? (state.dailyXp ?? 0)
          : 0
        : state.xp;

    // Consecutive-day streak stays active if studied today or yesterday.
    const streakCount =
      state.lastActiveDay !== undefined
        ? state.lastActiveDay === today || state.lastActiveDay === today - 1
          ? (state.streakDays ?? 1)
          : 0
        : hasActivity
          ? 1
          : 0;

    const dailyGoalPct = Math.min(
      100,
      Math.round((todayXp / DAILY_XP_GOAL) * 100)
    );

    const subjectCards = SUBJECTS.map((subject) => {
      const lessonsDone = subject.lessons.filter((lesson) =>
        state.completedLessons.includes(lesson.id)
      ).length;
      const mcqsMastered = subject.mcqs.filter(
        (mcq) => state.mcqs[mcq.id]?.mastered === true
      ).length;
      const available = getAvailableCases([subject], state.mcqs);
      const dueInSubject = subject.flashcards.filter((card) =>
        isFlashcardDue(state.flashcards[card.id])
      ).length;
      const weakInSubject = getWeakSpotItems([subject], state).length;

      const subjectTotal = subject.lessons.length + subject.mcqs.length;
      const subjectPct =
        subjectTotal > 0
          ? Math.round(((lessonsDone + mcqsMastered) / subjectTotal) * 100)
          : 0;

      return {
        subject,
        lessonsDone,
        mcqsMastered,
        remainingCases: available.items.length,
        isReserveRemaining: available.reserve,
        dueInSubject,
        weakInSubject,
        subjectPct,
      };
    });

    return {
      dueCount,
      totalMcqs,
      availableCases,
      totalTf,
      availableTf,
      totalMc,
      availableMc,
      weakCount,
      todayXp,
      streakCount,
      dailyGoalPct,
      subjectCards,
    };
  }, [state]);

  const quizButtonCount = metrics.availableCases;

  return (
    <div className="space-y-6">
      {/* Compact Daily Goal Header Card */}
      <section
        aria-label="Daily study goal and quick review actions"
        className="studio-card px-4 py-3.5 sm:px-5"
      >
        <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
          {/* Mascot + Daily XP Goal Bar + Streak Counter */}
          <div className="flex flex-wrap items-center gap-3 sm:flex-nowrap">
            <LabMascot
              mood={metrics.todayXp >= DAILY_XP_GOAL ? 'excited' : 'happy'}
              size="sm"
            />

            <div className="min-w-[165px] flex-1 space-y-1.5 sm:flex-none">
              <div className="flex items-center justify-between gap-3 text-xs font-extrabold">
                <span className="text-[#1A152E] dark:text-[#F8FAFC]">
                  Daily Goal
                </span>
                <span
                  title={`Total Studio XP: ${state.xp} XP`}
                  className="tabular-nums text-[#7C3AED] dark:text-[#C4B5FD]"
                >
                  {metrics.todayXp} / {DAILY_XP_GOAL} XP
                </span>
              </div>
              <div
                className="h-3 w-full overflow-hidden rounded-full border border-[#E5E0F5] bg-[#F7F6FB] sm:w-40 dark:border-[#2E254B] dark:bg-[#110E1B]"
                role="progressbar"
                aria-valuenow={Math.min(metrics.todayXp, DAILY_XP_GOAL)}
                aria-valuemin={0}
                aria-valuemax={DAILY_XP_GOAL}
                aria-label="Daily XP Goal"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] to-[#10B981] transition-all duration-300"
                  style={{ width: `${metrics.dailyGoalPct}%` }}
                />
              </div>
            </div>

            <div
              data-testid="dashboard-streak"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border-2 border-[#E5E0F5] bg-[#F7F6FB] px-3 py-1.5 text-xs font-extrabold tabular-nums text-[#1A152E] dark:border-[#2E254B] dark:bg-[#110E1B] dark:text-[#F8FAFC]"
            >
              <Flame
                className={`h-4 w-4 ${
                  metrics.streakCount > 0 ? 'text-amber-500' : 'text-[#5B5475] dark:text-[#A59EC4]'
                }`}
                aria-hidden="true"
              />
              <span>{metrics.streakCount} streak</span>
            </div>
          </div>

          {/* Quiz-First Tactile Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/quiz"
              data-testid="dashboard-quiz-action"
              className="btn-tactile-primary px-4 py-2 text-sm tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            >
              <ClipboardList className="h-4 w-4" aria-hidden="true" />
              <span>Practice Case Quiz ({quizButtonCount})</span>
            </Link>

            <Link
              to="/true-false"
              data-testid="dashboard-tf-action"
              className="btn-tactile-secondary px-3.5 py-2 text-sm tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            >
              <CheckCircle2 className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
              <span>
                True or False ({metrics.availableTf > 0 ? metrics.availableTf : metrics.totalTf})
              </span>
            </Link>

            <Link
              to="/multiple-choice"
              data-testid="dashboard-mc-action"
              className="btn-tactile-secondary px-3.5 py-2 text-sm tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            >
              <ListChecks className="h-4 w-4 text-[#7C3AED] dark:text-[#C4B5FD]" aria-hidden="true" />
              <span>
                Multiple Choice ({metrics.availableMc > 0 ? metrics.availableMc : metrics.totalMc})
              </span>
            </Link>

            <Link to="/lab-shift" className="btn-tactile-secondary px-3.5 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500">
              <FlaskConical className="h-4 w-4 text-violet-700 dark:text-violet-300" aria-hidden="true" />
              Lab Shift
            </Link>

            <Link
              to="/weak-spots"
              data-testid="dashboard-weak-action"
              className={`btn-tactile px-3.5 py-2 text-sm tabular-nums focus-visible:outline-none focus-visible:ring-2 ${
                metrics.weakCount > 0
                  ? 'border-[#BE123C] bg-[#F43F5E] text-white hover:bg-[#FB7185] focus-visible:ring-[#F43F5E]'
                  : 'border-[#E5E0F5] bg-white text-[#5B5475] hover:bg-[#F7F6FB] focus-visible:ring-[#8B5CF6] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#A59EC4] dark:hover:bg-[#241D38]'
              }`}
            >
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              <span>Weak Spots ({metrics.weakCount})</span>
            </Link>

            <Link
              to="/flashcards"
              data-testid="dashboard-due-action"
              className="btn-tactile-secondary px-3.5 py-2 text-sm tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            >
              <Layers className="h-4 w-4 text-[#7C3AED] dark:text-[#C4B5FD]" aria-hidden="true" />
              <span>Optional Flashcards ({metrics.dueCount} due)</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Deck-Style Core MedTech Subjects Grid */}
      <section aria-label="MedTech subjects" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-lg font-extrabold tracking-tight text-[#1A152E] dark:text-[#F8FAFC]">
            Core MedTech Subjects
          </h1>
          <span className="text-xs font-bold tabular-nums text-[#5B5475] dark:text-[#A59EC4]">
            {metrics.totalMcqs} case MCQs · {metrics.totalTf} T/F · {metrics.totalMc} MCQs · {metrics.dueCount} due today · {metrics.weakCount} weak spot{metrics.weakCount === 1 ? '' : 's'}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.subjectCards.map(
            ({
              subject,
              lessonsDone,
              mcqsMastered,
              remainingCases,
              isReserveRemaining,
              dueInSubject,
              weakInSubject,
              subjectPct,
            }) => {
              const theme = SUBJECT_THEMES[subject.meta.accent];

              return (
                <Link
                  key={subject.meta.id}
                  to={`/subject/${subject.meta.id}`}
                  className={`studio-deck-card group flex flex-col justify-between p-5 focus-visible:outline-none focus-visible:ring-2 ${theme.ring} ${theme.deckBorder}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${theme.iconBox}`}
                        >
                          <SubjectIcon subjectId={subject.meta.id} className="h-6 w-6" />
                        </span>
                        <div>
                          <span
                            className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-extrabold ${theme.badge}`}
                          >
                            {subject.meta.shortCode}
                          </span>
                          <h2 className="mt-1 text-base font-extrabold tracking-tight text-[#1A152E] dark:text-[#F8FAFC]">
                            {subject.meta.name}
                          </h2>
                        </div>
                      </div>

                      <span className="text-xs font-extrabold tabular-nums text-[#5B5475] dark:text-[#A59EC4]">
                        {subjectPct}%
                      </span>
                    </div>

                    {/* Quiz-first punchy chips */}
                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center rounded-full bg-[#7C3AED]/10 px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]">
                        {remainingCases > 0
                          ? isReserveRemaining
                            ? `${remainingCases} reserve case${remainingCases === 1 ? '' : 's'} left`
                            : `${remainingCases} fresh case${remainingCases === 1 ? '' : 's'} left`
                          : 'All cases answered'}
                      </span>
                      <span className="inline-flex items-center rounded-full bg-[#10B981]/10 px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-[#059669] dark:bg-[#10B981]/20 dark:text-[#34D399]">
                        {subject.trueFalse?.length ?? 0} T/F · {subject.multipleChoice?.length ?? 0} MCQs
                      </span>
                      <span className="inline-flex items-center rounded-full bg-[#F7F6FB] px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-[#5B5475] dark:bg-[#110E1B] dark:text-[#A59EC4]">
                        {dueInSubject} cards due
                      </span>
                      {weakInSubject > 0 && (
                        <span className="inline-flex items-center rounded-full bg-[#F43F5E]/15 px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-[#F43F5E] dark:text-[#FB7185]">
                          {weakInSubject} weak spot{weakInSubject === 1 ? '' : 's'}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    <div
                      role="progressbar"
                      aria-label={`${subject.meta.name} progress`}
                      aria-valuenow={subjectPct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="h-2.5 w-full overflow-hidden rounded-full bg-[#E5E0F5] dark:bg-[#2E254B]"
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${theme.progressFill}`}
                        style={{ width: `${subjectPct}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs font-bold tabular-nums text-[#5B5475] dark:text-[#A59EC4]">
                      <span className="text-[#1A152E] dark:text-[#F8FAFC]">
                        {mcqsMastered}/{subject.mcqs.length} cases
                      </span>
                      <span>
                        {lessonsDone}/{subject.lessons.length} lessons
                      </span>
                    </div>
                  </div>
                </Link>
              );
            }
          )}
        </div>
      </section>
    </div>
  );
}
