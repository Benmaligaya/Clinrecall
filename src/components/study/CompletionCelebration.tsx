import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, RotateCcw, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LabMascot } from './LabMascot';

export interface CompletionStat {
  label: string;
  value: string;
}

export interface CompletionCelebrationProps {
  title: string;
  subtitle: string;
  stats: CompletionStat[];
  onRestart?: () => void;
  restartLabel?: string;
  backToDashboard?: boolean;
}

/**
 * Celebratory end-of-session card with LabMascot, summary metrics, and navigation actions.
 */
export function CompletionCelebration({
  title,
  subtitle,
  stats,
  onRestart,
  restartLabel,
  backToDashboard = true,
}: CompletionCelebrationProps) {
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="mx-auto w-full max-w-2xl rounded-3xl border-2 border-[#E5E0F5] bg-white p-6 text-center shadow-lg dark:border-[#2E254B] dark:bg-[#1B162B] sm:p-8"
    >
      <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#059669] dark:bg-[#10B981]/20 dark:text-[#34D399]">
        <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
        Session Complete
      </div>

      <div className="mt-4 flex justify-center">
        <LabMascot mood="excited" size="lg" />
      </div>

      <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#1A152E] dark:text-[#F8FAFC] sm:text-3xl">
        {title}
      </h2>
      <p className="mx-auto mt-2 max-w-lg text-sm text-[#5B5475] dark:text-[#A59EC4]">
        {subtitle}
      </p>

      {stats.length > 0 && (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-3.5 dark:border-[#2E254B] dark:bg-[#110E1B]"
            >
              <div className="text-xl font-extrabold text-[#7C3AED] dark:text-[#A78BFA]">
                {stat.value}
              </div>
              <div className="mt-0.5 text-xs font-medium text-[#5B5475] dark:text-[#A59EC4]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        {onRestart && (
          <button
            type="button"
            onClick={onRestart}
            className="btn-tactile-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            {restartLabel ? (
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            ) : (
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            )}
            {restartLabel ?? 'Practice Again'}
          </button>
        )}
        {backToDashboard && (
          <Link
            to="/"
            className="btn-tactile-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Dashboard
          </Link>
        )}
      </div>
    </motion.section>
  );
}
