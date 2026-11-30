import { ArrowLeft, ClipboardList } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DailyCaseQuiz } from '../components/study/DailyCaseQuiz';
import { SUBJECTS } from '../data/subjects';

export function GlobalQuizPage() {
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
            <ClipboardList className="h-5 w-5" aria-hidden="true" />
          </span>
          <h1 className="text-2xl font-extrabold">Global Case Quiz</h1>
        </div>
        <p className="mt-1 text-sm text-[#5B5475] dark:text-[#A59EC4]">
          Fresh sets of up to 12 cases rotate at local midnight. Reserve questions open when you finish the main bank.
        </p>
      </section>
      <DailyCaseQuiz subjects={SUBJECTS} title="Daily Case Quiz" batchSize={12} />
    </div>
  );
}
