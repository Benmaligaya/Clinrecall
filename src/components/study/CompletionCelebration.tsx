import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface CompletionStat {
  label: string;
  value: string;
}

export interface CompletionCelebrationProps {
  title: string;
  subtitle: string;
  stats: CompletionStat[];
  onRestart?: () => void;
  backToDashboard?: boolean;
}

/**
 * Clean clinical end-of-session summary card with metrics and navigation actions.
 */
export function CompletionCelebration({
  title,
  subtitle,
  stats,
  onRestart,
  backToDashboard = true,
}: CompletionCelebrationProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="mx-auto w-full max-w-2xl rounded-lg border border-[#E2E8F0] bg-white p-6 text-center dark:border-[#334155] dark:bg-[#1E293B] sm:p-8"
    >
      <div className="mx-auto inline-flex items-center gap-1.5 rounded-lg border border-emerald-700/25 bg-emerald-700/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        Session Complete
      </div>

      <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
        {title}
      </h2>
      <p className="mx-auto mt-2 max-w-lg text-sm text-[#475569] dark:text-[#94A3B8]">
        {subtitle}
      </p>

      {stats.length > 0 && (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 dark:border-[#334155] dark:bg-[#0F172A]"
            >
              <div className="text-lg font-semibold tabular-nums text-[#0F766E] dark:text-teal-400">
                {stat.value}
              </div>
              <div className="mt-0.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {onRestart && (
          <button
            type="button"
            onClick={onRestart}
            className="btn-tactile-primary text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Practice Again
          </button>
        )}
        {backToDashboard && (
          <Link
            to="/"
            className="btn-tactile-secondary text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Dashboard
          </Link>
        )}
      </div>
    </motion.section>
  );
}
