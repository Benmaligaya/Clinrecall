import { useState } from 'react';
import type { VisualClue } from '../../data/subjects/lab-shift-cases';
import type { QuestionHint } from '../../hooks/useQuestionHints';
import { HintButton } from './HintButton';

const VISUAL_HINTS: Record<VisualClue, string> = {
  'rbc-cast': 'Compare what surrounds the cells in each region.',
  'wbc-cast': 'Trace the outline around the groups of cells.',
  envelope: 'Check both the outline and any lines drawn inside it.',
  hexagon: 'Count the sides of each shape before making your choice.',
  heme: 'Compare the printed pad labels for blood and ketones.',
  ketone: 'Use the pad labels. The diagram’s colors are illustrative.',
};

const CLUES = {
  'rbc-cast': {
    question: 'Which region contains red cells embedded inside a cast?',
    labels: ['Cells inside a rounded cylinder', 'Free round cells'],
    correct: 'A',
    detail: 'The cylinder is the cast matrix. Free red cells outside it lack that surrounding outline.',
  },
  'wbc-cast': {
    question: 'Which region contains leukocytes inside a cast?',
    labels: ['A free cell with a lobed nucleus', 'Lobed nuclei inside a rounded cylinder'],
    correct: 'B',
    detail: 'Look for lobed nuclei within the cast boundary. The free cell provides a comparison.',
  },
  envelope: {
    question: 'Which region shows the four-sided envelope pattern?',
    labels: ['A plate with six sides', 'A square crystal with crossed diagonals'],
    correct: 'B',
    detail: 'The crossed diagonals form the envelope pattern. A flat six-sided plate has a different outline.',
  },
  hexagon: {
    question: 'Which region shows the six-sided plate?',
    labels: ['A flat plate with six edges', 'A square crystal with crossed diagonals'],
    correct: 'A',
    detail: 'Count the edges on the flat plate. The neighboring envelope has four edges and crossed diagonals.',
  },
  heme: {
    question: 'Which region shows the pad that tests for heme activity?',
    labels: ['The pad marked BLD', 'The pad marked KET'],
    correct: 'A',
    detail: 'BLD is the blood pad. Its reaction indicates heme activity and does not distinguish its source.',
  },
  ketone: {
    question: 'Which region shows the pad to read for acetoacetate on this teaching strip?',
    labels: ['The pad marked BLD', 'The pad marked KET'],
    correct: 'B',
    detail: 'KET is the ketone pad on this strip and primarily responds to acetoacetate. Use the strip insert when interpreting actual results.',
  },
} as const;

function CastSample({ enclosed, whiteCells }: { enclosed: boolean; whiteCells: boolean }) {
  return (
    <g>
      {enclosed && <rect x="12" y="30" width="116" height="42" rx="19" fill={whiteCells ? '#EDE9FE' : '#FFE4E6'} stroke={whiteCells ? '#7C3AED' : '#BE123C'} strokeWidth="2.5" />}
      {[38, 68, 98].map((x, index) => {
        const y = index === 1 ? 55 : 45;
        return (
          <g key={x}>
            <circle cx={x} cy={y} r="9" fill={whiteCells ? '#DDD6FE' : '#FDA4AF'} stroke={whiteCells ? '#6D28D9' : '#BE123C'} strokeWidth="1.5" />
            {whiteCells ? (
              <path d={`M${x - 4} ${y}q0 -5 4 -3q4 -2 5 2q0 4 -4 3q-4 2 -5 -2`} fill="#5B21B6" />
            ) : <circle cx={x} cy={y} r="3.5" fill="#FFE4E6" />}
          </g>
        );
      })}
    </g>
  );
}

function Specimen({ specimen, region }: { specimen: VisualClue; region: 'A' | 'B' }) {
  const correct = CLUES[specimen].correct === region;
  if (specimen === 'rbc-cast' || specimen === 'wbc-cast') {
    return <CastSample enclosed={correct} whiteCells={specimen === 'wbc-cast'} />;
  }
  if (specimen === 'heme' || specimen === 'ketone') {
    return (
      <g>
        <rect x="15" y="32" width="110" height="42" rx="8" fill="#E2E8F0" />
        <rect x="52" y="35" width="36" height="36" rx="6" fill={correct ? (region === 'A' ? '#047857' : '#9D174D') : '#B45309'} />
        <text x="70" y="58" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">{region === 'A' ? 'BLD' : 'KET'}</text>
      </g>
    );
  }
  const showEnvelope = specimen === 'envelope' ? correct : !correct;
  return showEnvelope ? (
    <g fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2.5">
      <rect x="49" y="33" width="41" height="41" rx="1" />
      <path d="M49 33L90 74M90 33L49 74" />
    </g>
  ) : (
    <polygon points="70,27 95,40 95,66 70,79 45,66 45,40" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="2.5" />
  );
}

interface SpecimenClueProps {
  specimen: VisualClue;
  hint: QuestionHint;
  onFinish: (correct: boolean) => void;
}

export function SpecimenClue({ specimen, hint, onFinish }: SpecimenClueProps) {
  const [selected, setSelected] = useState<'A' | 'B' | null>(null);
  const clue = CLUES[specimen];

  return (
    <section className="studio-card mx-auto max-w-3xl space-y-4 p-5 sm:p-7" aria-labelledby="specimen-title">
      <h2 id="specimen-title" className="text-xl font-extrabold">Spot the Clue</h2>
      <p className="text-sm font-semibold">{clue.question}</p>
      {selected === null && <HintButton hint={hint} clue={VISUAL_HINTS[specimen]} />}
      <div className="grid grid-cols-2 gap-3">
        {(['A', 'B'] as const).map((region, index) => {
          const correct = selected !== null && region === clue.correct;
          return (
            <button
              key={region}
              type="button"
              disabled={selected !== null}
              onClick={() => setSelected(region)}
              aria-label={`Region ${region}. ${clue.labels[index]}${correct ? '. Correct region' : ''}`}
              className={`rounded-2xl border-2 p-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${correct ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950' : selected === region ? 'border-rose-500 bg-rose-50 dark:bg-rose-950' : 'border-violet-200 hover:border-violet-500 dark:border-violet-700'}`}
            >
              <svg viewBox="0 0 140 105" className="w-full rounded-xl bg-slate-50 dark:bg-[#141024]" aria-hidden="true">
                <Specimen specimen={specimen} region={region} />
              </svg>
              <span className="block p-1 text-xs font-bold">Region {region}{correct ? ' · Correct clue' : ''}</span>
              {selected !== null && <span className="block px-1 text-xs">{clue.labels[index]}</span>}
            </button>
          );
        })}
      </div>
      <p className="text-xs text-[#5B5475] dark:text-[#A59EC4]">Teaching diagrams</p>
      {selected !== null && (
        <div className="space-y-3">
          <p role="status" className="text-sm">
            <strong>{selected === clue.correct ? 'You spotted it. ' : `Look at Region ${clue.correct}. `}</strong>
            {clue.detail}
          </p>
          <button type="button" className="btn-tactile-primary" onClick={() => onFinish(selected === clue.correct)}>
            Continue
          </button>
        </div>
      )}
    </section>
  );
}
