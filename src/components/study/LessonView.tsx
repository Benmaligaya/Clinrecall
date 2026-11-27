import { useEffect, useState } from 'react';
import {
  BookmarkCheck,
  CheckCircle2,
  Clock,
  FlaskConical,
  Lightbulb,
  SlidersHorizontal,
  Stethoscope,
} from 'lucide-react';
import type { SubjectModule } from '../../data/types';
import { SUBJECT_THEMES } from '../../lib/theme';
import { useStudy } from '../../store/StudyContext';
import { SimulatorRenderer } from '../simulators/SimulatorRenderer';

export interface LessonViewProps {
  subject: SubjectModule;
}

/**
 * Renders Feynman-layered lessons with an embedded interactive lab simulator and XP completion flow.
 */
export function LessonView({ subject }: LessonViewProps) {
  const { state, markLessonCompleted, awardXp } = useStudy();
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    () => subject.lessons[0]?.id ?? ''
  );

  useEffect(() => {
    if (!subject.lessons.some((lesson) => lesson.id === selectedLessonId)) {
      setSelectedLessonId(subject.lessons[0]?.id ?? '');
    }
  }, [subject, selectedLessonId]);

  const activeLesson =
    subject.lessons.find((lesson) => lesson.id === selectedLessonId) ??
    subject.lessons[0];

  const theme = SUBJECT_THEMES[subject.meta.accent];

  if (!activeLesson) {
    return (
      <div className="studio-card mx-auto max-w-3xl p-8 text-center">
        <p className="text-sm font-medium text-[#475569] dark:text-[#94A3B8]">
          No lessons available for {subject.meta.name}.
        </p>
      </div>
    );
  }

  const isCompleted = state.completedLessons.includes(activeLesson.id);

  const handleMarkUnderstood = () => {
    if (isCompleted) return;
    markLessonCompleted(activeLesson.id);
    awardXp(25);
  };

  return (
    <div className="mx-auto w-full max-w-4xl space-y-5">
      {/* Lesson selector tabs */}
      <div
        role="tablist"
        aria-label={`${subject.meta.name} lessons`}
        className="flex flex-wrap gap-2"
      >
        {subject.lessons.map((lesson, idx) => {
          const active = lesson.id === activeLesson.id;
          const done = state.completedLessons.includes(lesson.id);

          return (
            <button
              key={lesson.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedLessonId(lesson.id)}
              className={`flex items-center gap-2 rounded-lg border px-3.5 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 ${theme.ring} ${
                active
                  ? 'border-[#0F766E] bg-[#0F766E]/10 font-semibold text-[#0F766E] dark:border-teal-400 dark:bg-teal-500/15 dark:text-teal-300'
                  : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F8FAFC] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:bg-[#334155]/60'
              }`}
            >
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-lg bg-[#0F766E]/10 text-xs font-semibold tabular-nums text-[#0F766E] dark:bg-teal-500/20 dark:text-teal-300">
                {idx + 1}
              </span>
              <span>{lesson.title}</span>
              <span className="inline-flex items-center gap-1 text-xs tabular-nums opacity-75">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {lesson.estimatedMinutes}m
              </span>
              {done && (
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-label="Completed"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Lesson body */}
      <div className="studio-card p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-xs font-semibold ${theme.badge}`}>
              {subject.meta.shortCode} · {subject.meta.name}
            </span>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] sm:text-2xl">
              {activeLesson.title}
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium tabular-nums text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#94A3B8]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {activeLesson.estimatedMinutes} min read
          </span>
        </div>

        {/* Feynman layered sections */}
        <div className="mt-6 space-y-4">
          <section className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5 dark:border-[#334155] dark:bg-[#0F172A]">
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F766E] dark:text-teal-400">
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
              Plain-English Intuition
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#0F172A] dark:text-[#F8FAFC] sm:text-base">
              {activeLesson.feynmanSummary}
            </p>
          </section>

          <section className="rounded-lg border border-[#E2E8F0] bg-white p-5 dark:border-[#334155] dark:bg-[#1E293B]">
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F766E] dark:text-teal-400">
              <FlaskConical className="h-4 w-4" aria-hidden="true" />
              Lab Principle
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#0F172A] dark:text-[#F8FAFC] sm:text-base">
              {activeLesson.labPrinciple}
            </p>
          </section>

          <section className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#334155] dark:bg-[#0F172A] sm:p-5">
            <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F766E] dark:text-teal-400">
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              Interactive Lab Simulator
            </h3>
            <SimulatorRenderer
              key={activeLesson.id}
              simId={activeLesson.visualSimId}
              preset={activeLesson.visualPreset}
            />
          </section>

          <section className="rounded-lg border border-[#E2E8F0] bg-white p-5 dark:border-[#334155] dark:bg-[#1E293B]">
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F172A] dark:text-[#F8FAFC]">
              <Stethoscope className="h-4 w-4 text-[#0F766E] dark:text-teal-400" aria-hidden="true" />
              Clinical Correlation
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#0F172A] dark:text-[#F8FAFC] sm:text-base">
              {activeLesson.clinicalCorrelation}
            </p>
          </section>

          <section className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5 dark:border-[#334155] dark:bg-[#0F172A]">
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F766E] dark:text-teal-400">
              <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
              High-Yield Pearls
            </h3>
            <ul className="mt-3 space-y-2">
              {activeLesson.highYieldPearls.map((pearl) => (
                <li
                  key={pearl}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0F172A] dark:text-[#F8FAFC]"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded bg-[#0F766E] dark:bg-teal-400"
                    aria-hidden="true"
                  />
                  <span>{pearl}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Completion action */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-5 dark:border-[#334155]">
          <div className="text-sm text-[#475569] dark:text-[#94A3B8]">
            {isCompleted
              ? 'Mastery checkpoint recorded — review anytime before finals.'
              : 'Ready to lock in this concept? Claim your lesson XP.'}
          </div>
          {isCompleted ? (
            <button
              type="button"
              disabled
              className="btn-tactile-success cursor-default text-sm opacity-90"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Lesson Understood
            </button>
          ) : (
            <button
              type="button"
              onClick={handleMarkUnderstood}
              className="btn-tactile-primary text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Mark Lesson Understood (+25 XP)
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
