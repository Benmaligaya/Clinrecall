import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  FlaskConical,
  Lightbulb,
  SlidersHorizontal,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import type { SubjectModule } from '../../data/types';
import { SUBJECT_THEMES } from '../../lib/theme';
import { useStudy } from '../../store/StudyContext';
import { SimulatorRenderer } from '../simulators/SimulatorRenderer';
import { LabMascot } from './LabMascot';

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
        <LabMascot mood="encourage" size="md" />
        <p className="mt-3 text-sm font-medium text-[#5B5475] dark:text-[#A59EC4]">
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
    <div className="mx-auto w-full max-w-4xl space-y-6">
      {/* Lesson selector pills */}
      <div
        role="tablist"
        aria-label={`${subject.meta.name} lessons`}
        className="flex flex-wrap gap-2.5"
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
              className={`flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-left text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 ${theme.ring} ${
                active
                  ? `${theme.softBg} ${theme.border} ${theme.text} border-2 shadow-sm`
                  : 'border-[#E5E0F5] bg-white text-[#1A152E] hover:bg-[#F7F6FB] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#F8FAFC] dark:hover:bg-[#241D38]'
              }`}
            >
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#7C3AED]/10 text-xs font-bold text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]">
                {idx + 1}
              </span>
              <span>{lesson.title}</span>
              <span className="inline-flex items-center gap-1 text-xs font-medium opacity-75">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {lesson.estimatedMinutes}m
              </span>
              {done && (
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#10B981]"
                  aria-label="Completed"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Lesson header */}
      <div className="studio-card p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${theme.badge}`}>
              {subject.meta.shortCode} · {subject.meta.name}
            </span>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#1A152E] dark:text-[#F8FAFC]">
              {activeLesson.title}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E0F5] bg-[#F7F6FB] px-3 py-1.5 text-xs font-semibold text-[#5B5475] dark:border-[#2E254B] dark:bg-[#110E1B] dark:text-[#A59EC4]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {activeLesson.estimatedMinutes} min read
            </span>
            <LabMascot mood={isCompleted ? 'excited' : 'happy'} size="sm" />
          </div>
        </div>

        {/* Feynman layered sections */}
        <div className="mt-6 space-y-5">
          {/* 1. Plain-English Intuition */}
          <section className="rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-5 dark:border-[#2E254B] dark:bg-[#110E1B]">
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA]">
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
              Plain-English Intuition
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#1A152E] dark:text-[#F8FAFC] sm:text-base">
              {activeLesson.feynmanSummary}
            </p>
          </section>

          {/* 2. Lab Principle */}
          <section className="rounded-2xl border border-[#E5E0F5] bg-white p-5 dark:border-[#2E254B] dark:bg-[#1B162B]">
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#10B981] dark:text-[#34D399]">
              <FlaskConical className="h-4 w-4" aria-hidden="true" />
              Lab Principle
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#1A152E] dark:text-[#F8FAFC] sm:text-base">
              {activeLesson.labPrinciple}
            </p>
          </section>

          {/* 3. Interactive Lab Simulator */}
          <section className="rounded-2xl border-2 border-[#E5E0F5] bg-[#F7F6FB]/60 p-4 dark:border-[#2E254B] dark:bg-[#110E1B]/70 sm:p-5">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#C4B5FD]">
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              Interactive Lab Simulator
            </h3>
            <SimulatorRenderer
              key={activeLesson.id}
              simId={activeLesson.visualSimId}
              preset={activeLesson.visualPreset}
            />
          </section>

          {/* 4. Clinical Correlation */}
          <section className="rounded-2xl border border-[#E5E0F5] bg-white p-5 dark:border-[#2E254B] dark:bg-[#1B162B]">
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#F43F5E] dark:text-[#FB7185]">
              <Stethoscope className="h-4 w-4" aria-hidden="true" />
              Clinical Correlation
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#1A152E] dark:text-[#F8FAFC] sm:text-base">
              {activeLesson.clinicalCorrelation}
            </p>
          </section>

          {/* 5. High-Yield Pearls */}
          <section className={`rounded-2xl border p-5 ${theme.border} ${theme.softBg}`}>
            <h3 className={`flex items-center gap-2 text-sm font-bold uppercase tracking-wider ${theme.text}`}>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              High-Yield Pearls
            </h3>
            <ul className="mt-3 space-y-2">
              {activeLesson.highYieldPearls.map((pearl) => (
                <li
                  key={pearl}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1A152E] dark:text-[#F8FAFC]"
                >
                  <span
                    className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${theme.progressFill}`}
                    aria-hidden="true"
                  />
                  <span>{pearl}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Completion action */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E0F5] pt-5 dark:border-[#2E254B]">
          <div className="text-sm text-[#5B5475] dark:text-[#A59EC4]">
            {isCompleted
              ? 'Mastery checkpoint recorded — review anytime before finals.'
              : 'Ready to lock in this concept? Claim your lesson XP.'}
          </div>
          {isCompleted ? (
            <button
              type="button"
              disabled
              className="btn-tactile-success cursor-default opacity-90"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Lesson Understood
            </button>
          ) : (
            <button
              type="button"
              onClick={handleMarkUnderstood}
              className="btn-tactile-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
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
