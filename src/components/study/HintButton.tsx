import { Lightbulb } from 'lucide-react';
import type { QuestionHint } from '../../hooks/useQuestionHints';

export function HintButton({ hint, clue }: { hint: QuestionHint; clue: string }) {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={hint.reveal} disabled={hint.remaining === 0 || hint.revealed}
          className="btn-tactile-secondary px-3 py-1.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500">
          <Lightbulb className="h-4 w-4" aria-hidden="true" /> {hint.revealed ? 'Hint revealed' : 'Hint'}
        </button>
        <span className="text-xs text-[#5B5475] dark:text-[#A59EC4]">
          {hint.remaining} {hint.remaining === 1 ? 'hint' : 'hints'} left in this set
        </span>
      </div>
      <div aria-live="polite">
        {hint.revealed && (
          <p className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-950 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-100">{clue}</p>
        )}
      </div>
    </div>
  );
}
