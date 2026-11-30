import { useCallback, useState } from 'react';

export interface QuestionHint {
  revealed: boolean;
  remaining: number;
  reveal: () => void;
}

export function getHintLimit(questionCount: number) {
  return questionCount > 0 ? Math.max(1, Math.round(questionCount * 0.35)) : 0;
}

export function useQuestionHints(questionCount: number) {
  const [revealedIds, setRevealedIds] = useState<ReadonlySet<string>>(() => new Set());
  const limit = getHintLimit(questionCount);
  const remaining = Math.max(0, limit - revealedIds.size);
  const reset = useCallback(() => setRevealedIds(new Set()), []);

  function forQuestion(id: string): QuestionHint {
    return {
      revealed: revealedIds.has(id),
      remaining,
      reveal: () => setRevealedIds((previous) =>
        previous.has(id) || previous.size >= limit ? previous : new Set([...previous, id])),
    };
  }

  return { forQuestion, reset };
}
