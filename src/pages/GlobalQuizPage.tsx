import { ArrowLeft, CheckCircle2, ClipboardList, ListChecks } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DailyCaseQuiz } from '../components/study/DailyCaseQuiz';
import { SUBJECTS } from '../data/subjects';
import type { QuestionMode } from '../data/types';

interface GlobalQuizPageProps {
  mode?: QuestionMode;
}

const TOTAL_LESSONS = SUBJECTS.reduce((sum, s) => sum + s.lessons.length, 0);

const MODE_CONFIG: Record<
  QuestionMode,
  {
    heading: string;
    quizTitle: string;
    subtitle: string;
    batchSize: number;
    icon: typeof ClipboardList;
  }
> = {
  cases: {
    heading: 'Global Case Quiz',
    quizTitle: 'Daily Case Quiz',
    subtitle:
      'Fresh sets of up to 12 clinical case vignettes rotate at local midnight. Reserve questions open when you finish the main bank.',
    batchSize: 12,
    icon: ClipboardList,
  },
  'true-false': {
    heading: 'Global True or False',
    quizTitle: 'True or False Drill',
    subtitle:
      `Fast binary concept checks covering all ${TOTAL_LESSONS} lessons across every MedTech subject and uploaded PDF module.`,
    batchSize: 12,
    icon: CheckCircle2,
  },
  'multiple-choice': {
    heading: 'Global Multiple Choice',
    quizTitle: 'Multiple Choice Drill',
    subtitle:
      `Direct 4-option concept questions covering all ${TOTAL_LESSONS} lessons across every MedTech subject and uploaded PDF module.`,
    batchSize: 12,
    icon: ListChecks,
  },
};

export function GlobalQuizPage({ mode = 'cases' }: GlobalQuizPageProps) {
  const config = MODE_CONFIG[mode];
  const Icon = config.icon;

  return (
    <div className="space-y-6">
      <section className="studio-card mx-auto max-w-4xl p-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B5475] hover:text-[#7C3AED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] dark:text-[#A59EC4] dark:hover:text-[#C4B5FD]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Dashboard
        </Link>
        <div className="mt-2.5 flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#7C3AED]/10 text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <h1 className="text-2xl font-extrabold">{config.heading}</h1>
        </div>
        <p className="mt-1 text-sm text-[#5B5475] dark:text-[#A59EC4]">
          {config.subtitle}
        </p>
      </section>
      <DailyCaseQuiz
        key={mode}
        subjects={SUBJECTS}
        title={config.quizTitle}
        batchSize={config.batchSize}
        mode={mode}
      />
    </div>
  );
}
