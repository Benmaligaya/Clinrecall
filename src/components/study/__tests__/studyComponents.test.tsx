import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { useState, type ReactNode } from 'react';
import { StudyProvider } from '../../../store/StudyContext';
import { createDefaultState, loadStudyState, saveStudyState } from '../../../lib/storage';
import { scheduleFlashcard } from '../../../lib/srs';
import { recordMcqAttempt } from '../../../lib/weakSpots';
import { clinicalChemistrySubject } from '../../../data/subjects/clinical-chemistry';
import type { CaseMCQ, Flashcard, SubjectMeta } from '../../../data/types';
import { FlashcardDeck } from '../FlashcardDeck';
import { CaseMcqRunner } from '../CaseMcqRunner';
import { WeakSpotsDrill } from '../WeakSpotsDrill';
import { LessonView } from '../LessonView';

function ensureLocalStorage(): Storage {
  const existing = window.localStorage;
  if (existing && typeof existing.getItem === 'function') {
    return existing;
  }
  const store = new Map<string, string>();
  const memoryStorage: Storage = {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
  };
  Object.defineProperty(window, 'localStorage', {
    value: memoryStorage,
    configurable: true,
    writable: true,
  });
  return memoryStorage;
}

beforeAll(() => {
  ensureLocalStorage();
});

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.classList.remove('dark');
});

function renderWithProviders(ui: ReactNode) {
  return render(
    <MemoryRouter>
      <StudyProvider>{ui}</StudyProvider>
    </MemoryRouter>
  );
}

const TEST_SUBJECT: SubjectMeta = {
  id: 'clinical-chemistry',
  name: 'Clinical Chemistry 1',
  shortCode: 'CC1',
  tagline: 'Photometry & enzymes',
  accent: 'amber',
  examFocus: 'Beer-Lambert & enzymes',
};

const TEST_CARDS: Array<{ card: Flashcard; subject: SubjectMeta }> = [
  {
    card: {
      id: 'test-fc-1',
      lessonId: 'cc1-spectrophotometry',
      front: 'What is the Beer-Lambert transmittance formula?',
      back: 'A = 2 - log(%T)',
      mnemonic: '10% T equals 1.00 A',
      tags: ['spectrophotometry'],
    },
    subject: TEST_SUBJECT,
  },
  {
    card: {
      id: 'test-fc-2',
      lessonId: 'cc1-enzymology',
      front: 'Which kinetics order is required for enzyme activity assays?',
      back: 'Zero-order kinetics ([S] >> Km)',
      tags: ['enzymology'],
    },
    subject: TEST_SUBJECT,
  },
];

const TEST_MCQS: Array<{ mcq: CaseMCQ; subject: SubjectMeta }> = [
  {
    mcq: {
      id: 'test-mcq-1',
      lessonId: 'cc1-spectrophotometry',
      vignette: 'A spectrophotometer reading drops below expected linearity at high analyte concentration.',
      labValues: [
        { label: 'Absorbance', value: '2.35', refRange: '0.10–2.00', flag: 'H' },
        { label: 'Blank', value: '0.00', refRange: '0.00', flag: 'N' },
      ],
      question: 'Which factor most commonly causes negative Beer-Lambert deviation?',
      options: [
        {
          id: 'A',
          text: 'Stray light reaching the detector',
          isCorrect: true,
          rationale: 'Stray light adds unabsorbed photons at the detector, flattening absorbance.',
        },
        {
          id: 'B',
          text: 'Using a matched 1.0 cm quartz cuvette',
          isCorrect: false,
          rationale: 'Matched cuvettes improve precision and do not induce negative deviation.',
        },
        {
          id: 'C',
          text: 'Zeroing with a reagent blank',
          isCorrect: false,
          rationale: 'Reagent blanking corrects background chromogen absorbance properly.',
        },
        {
          id: 'D',
          text: 'Selecting lambda max for measurement',
          isCorrect: false,
          rationale: 'Measuring at lambda max maximizes sensitivity and Beer-Lambert linearity.',
        },
      ],
    },
    subject: TEST_SUBJECT,
  },
  {
    mcq: {
      id: 'test-mcq-2',
      lessonId: 'cc1-carbohydrates',
      vignette: 'An unspun SST tube sits at room temperature for 3 hours.',
      question: 'What happens to plasma glucose?',
      options: [
        {
          id: 'A',
          text: 'Decreases ~5–7% per hour via glycolysis',
          isCorrect: true,
          rationale: 'Cellular glycolysis consumes glucose in unseparated whole blood.',
        },
        {
          id: 'B',
          text: 'Increases due to RBC lysis',
          isCorrect: false,
          rationale: 'RBCs consume glucose rather than releasing it.',
        },
        {
          id: 'C',
          text: 'Remains completely unchanged',
          isCorrect: false,
          rationale: 'Without NaF or prompt separation, glucose drops steadily.',
        },
        {
          id: 'D',
          text: 'Converts irreversibly to glycogen',
          isCorrect: false,
          rationale: 'Mature RBCs lack glycogen synthesis machinery for net serum storage.',
        },
      ],
    },
    subject: TEST_SUBJECT,
  },
];

describe('FlashcardDeck', () => {
  it('reveals back and 4 SM-2 buttons on flip, re-queues Again cards, preserves needsReview on Hard, and shows CompletionCelebration', async () => {
    const user = userEvent.setup();
    renderWithProviders(<FlashcardDeck items={TEST_CARDS} title="CC1 Flashcards" />);

    expect(screen.getByText(TEST_CARDS[0]!.card.front)).toBeInTheDocument();
    expect(screen.queryByText(TEST_CARDS[0]!.card.back)).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /again/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /flip card/i }));

    expect(screen.getByText(TEST_CARDS[0]!.card.back)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /again/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /hard/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /good/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /easy/i })).toBeInTheDocument();

    // Rate card 1 as Again -> re-queues to back and sets needsReview = true
    await user.click(screen.getByRole('button', { name: /again/i }));
    expect(loadStudyState().flashcards['test-fc-1']?.needsReview).toBe(true);

    // Card 2 appears next
    expect(screen.getByText(TEST_CARDS[1]!.card.front)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /flip card/i }));
    await user.click(screen.getByRole('button', { name: /good/i }));
    expect(loadStudyState().flashcards['test-fc-2']?.needsReview).toBe(false);

    // Re-queued Card 1 returns; rating Hard preserves needsReview = true and completes deck
    expect(screen.getByText(TEST_CARDS[0]!.card.front)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /flip card/i }));
    await user.click(screen.getByRole('button', { name: /hard/i }));
    expect(loadStudyState().flashcards['test-fc-1']?.needsReview).toBe(true);

    await waitFor(() => {
      expect(screen.getByText(/deck complete/i)).toBeInTheDocument();
    });
  });

  it('supports Space to flip and 1-4 rating shortcuts while ignoring inputs', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <div>
        <input aria-label="Scratch note" />
        <FlashcardDeck items={[TEST_CARDS[0]!]} title="Shortcut Deck" />
      </div>
    );

    const input = screen.getByLabelText('Scratch note');
    await user.click(input);
    await user.keyboard(' ');
    expect(screen.queryByText(TEST_CARDS[0]!.card.back)).not.toBeInTheDocument();

    input.blur();
    await user.keyboard(' ');
    expect(screen.getByText(TEST_CARDS[0]!.card.back)).toBeInTheDocument();

    await user.keyboard('3');
    expect(loadStudyState().flashcards['test-fc-1']?.needsReview).toBe(false);
    expect(screen.getByText(/deck complete/i)).toBeInTheDocument();
  });

  it('ignores Space and 1-4 shortcuts when focused on a button or when a dialog is open', async () => {
    const user = userEvent.setup();

    function DeckWithDialogHarness() {
      const [dialogOpen, setDialogOpen] = useState(false);
      return (
        <div>
          <button type="button">Outside Button</button>
          <button type="button" onClick={() => setDialogOpen(true)}>
            Open Dialog
          </button>
          <button type="button" onClick={() => setDialogOpen(false)}>
            Close Dialog
          </button>
          {dialogOpen && (
            <div role="dialog" aria-modal="true" aria-label="Mock Modal">
              Modal Open
            </div>
          )}
          <FlashcardDeck items={[TEST_CARDS[0]!]} title="Guarded Deck" />
        </div>
      );
    }

    renderWithProviders(<DeckWithDialogHarness />);

    const outsideBtn = screen.getByRole('button', { name: /outside button/i });
    outsideBtn.focus();
    await user.keyboard(' ');
    expect(screen.queryByText(TEST_CARDS[0]!.card.back)).not.toBeInTheDocument();

    // Open dialog -> Space on document.body must be ignored
    await user.click(screen.getByRole('button', { name: /open dialog/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    (document.activeElement as HTMLElement | null)?.blur();
    await user.keyboard(' ');
    expect(screen.queryByText(TEST_CARDS[0]!.card.back)).not.toBeInTheDocument();

    // Close dialog -> Space flips card
    await user.click(screen.getByRole('button', { name: /close dialog/i }));
    (document.activeElement as HTMLElement | null)?.blur();
    await user.keyboard(' ');
    expect(screen.getByText(TEST_CARDS[0]!.card.back)).toBeInTheDocument();

    // Focus on Flip Back button -> pressing '3' must NOT rate the card
    const flipBackBtn = screen.getByRole('button', { name: /flip back/i });
    flipBackBtn.focus();
    await user.keyboard('3');
    expect(screen.queryByText(/deck complete/i)).not.toBeInTheDocument();

    // Open dialog while flipped -> pressing '3' on document.body must NOT rate the card
    await user.click(screen.getByRole('button', { name: /open dialog/i }));
    (document.activeElement as HTMLElement | null)?.blur();
    await user.keyboard('3');
    expect(screen.queryByText(/deck complete/i)).not.toBeInTheDocument();
  });
});

describe('CaseMcqRunner', () => {
  it('immediately displays rationales for all 4 options upon selection and shows combo/XP and completion', async () => {
    const user = userEvent.setup();
    renderWithProviders(<CaseMcqRunner items={TEST_MCQS} title="CC1 Case Quiz" />);

    expect(screen.getByText('Absorbance')).toBeInTheDocument();
    expect(screen.getByText('H')).toBeInTheDocument();

    // Select an incorrect option on Q1
    await user.click(screen.getByRole('button', { name: /matched 1\.0 cm quartz cuvette/i }));

    // All 4 rationales immediately visible
    for (const opt of TEST_MCQS[0]!.mcq.options) {
      expect(screen.getByText(opt.rationale)).toBeInTheDocument();
    }
    expect(loadStudyState().xp).toBe(5);

    await user.click(screen.getByRole('button', { name: /next case/i }));

    // Answer Q2 correctly
    await user.click(screen.getByRole('button', { name: /decreases ~5–7% per hour/i }));
    for (const opt of TEST_MCQS[1]!.mcq.options) {
      expect(screen.getByText(opt.rationale)).toBeInTheDocument();
    }
    expect(loadStudyState().xp).toBe(20);

    await user.click(screen.getByRole('button', { name: /finish quiz/i }));
    expect(screen.getByText(/quiz complete/i)).toBeInTheDocument();
  });

  it('ignores 1-4 and Enter shortcuts when focused on a button or when a dialog is open', async () => {
    const user = userEvent.setup();

    function McqWithDialogHarness() {
      const [dialogOpen, setDialogOpen] = useState(false);
      return (
        <div>
          <button type="button" onClick={() => setDialogOpen((v) => !v)}>
            Toggle Dialog
          </button>
          {dialogOpen && (
            <div role="dialog" aria-modal="true" aria-label="Mock Modal">
              Modal Open
            </div>
          )}
          <CaseMcqRunner items={TEST_MCQS} title="Guarded MCQ Quiz" />
        </div>
      );
    }

    renderWithProviders(<McqWithDialogHarness />);

    const toggleBtn = screen.getByRole('button', { name: /toggle dialog/i });
    toggleBtn.focus();
    await user.keyboard('1');
    expect(screen.queryByText(TEST_MCQS[0]!.mcq.options[0]!.rationale)).not.toBeInTheDocument();

    // Open dialog -> 1-4 on document.body must be ignored
    await user.click(toggleBtn);
    toggleBtn.blur();
    await user.keyboard('1');
    expect(screen.queryByText(TEST_MCQS[0]!.mcq.options[0]!.rationale)).not.toBeInTheDocument();

    // Close dialog -> '1' selects option A
    await user.click(toggleBtn);
    toggleBtn.blur();
    await user.keyboard('1');
    expect(screen.getByText(TEST_MCQS[0]!.mcq.options[0]!.rationale)).toBeInTheDocument();

    // Open dialog while answered -> Enter on document.body must NOT advance
    await user.click(toggleBtn);
    toggleBtn.blur();
    await user.keyboard('{Enter}');
    expect(screen.getByText(TEST_MCQS[0]!.mcq.question)).toBeInTheDocument();

    // Close dialog, focus Next Case button, press Enter -> advances exactly 1 case (no double-advance)
    await user.click(toggleBtn);
    const nextBtn = screen.getByRole('button', { name: /next case/i });
    nextBtn.focus();
    await user.keyboard('{Enter}');
    expect(screen.getByText(TEST_MCQS[1]!.mcq.question)).toBeInTheDocument();
    expect(screen.queryByText(/quiz complete/i)).not.toBeInTheDocument();
  });
});

describe('WeakSpotsDrill', () => {
  it('displays missed MCQs (0/2) and again flashcards, runs single-pass rounds, updates to 1/2, offers Start Next Recovery Round, and celebrates at 0 remaining', async () => {
    const user = userEvent.setup();
    const initial = createDefaultState();
    const targetMcq = clinicalChemistrySubject.mcqs[0]!;
    const targetCard = clinicalChemistrySubject.flashcards[0]!;
    const correctOpt = targetMcq.options.find((o) => o.isCorrect)!;

    initial.mcqs[targetMcq.id] = recordMcqAttempt(undefined, false);
    initial.flashcards[targetCard.id] = scheduleFlashcard(undefined, 'again', Date.now() - 1000);
    saveStudyState(initial);

    renderWithProviders(<WeakSpotsDrill subjectId="clinical-chemistry" />);

    // Displays both missed MCQ (0/2) and 'again' flashcard (Needs Review)
    expect(screen.getByText('0/2')).toBeInTheDocument();
    expect(screen.getByText(/needs review/i)).toBeInTheDocument();
    expect(screen.getByText(targetMcq.question)).toBeInTheDocument();

    // Answer MCQ right once -> updates badge to 1/2
    await user.click(screen.getByRole('button', { name: new RegExp(correctOpt.text.slice(0, 24).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i') }));
    expect(screen.getByText('1/2')).toBeInTheDocument();

    // Advance to the flashcard in the same single-pass round (MCQ is NOT repeated immediately back-to-back)
    await user.click(screen.getByRole('button', { name: /next item/i }));
    expect(screen.getByText(targetCard.front)).toBeInTheDocument();

    // Flip and rate Good to clear the flashcard weak spot
    await user.click(screen.getByRole('button', { name: /flip card/i }));
    await user.click(screen.getByRole('button', { name: /good/i }));

    // Round 1 ends -> 1/2 MCQ remains -> Start Next Recovery Round shown
    const nextRoundBtn = screen.getByRole('button', { name: /start next recovery round/i });
    expect(nextRoundBtn).toBeInTheDocument();
    await user.click(nextRoundBtn);

    // Round 2 has the 1/2 MCQ
    expect(screen.getByText('1/2')).toBeInTheDocument();
    expect(screen.getByText(targetMcq.question)).toBeInTheDocument();

    // Answer right a second time -> clears Weak Spots -> Finish Round renders CompletionCelebration
    await user.click(screen.getByRole('button', { name: new RegExp(correctOpt.text.slice(0, 24).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i') }));
    await user.click(screen.getByRole('button', { name: /finish round/i }));

    expect(screen.getByText(/all weak spots cleared/i)).toBeInTheDocument();
    expect(loadStudyState().mcqs[targetMcq.id]?.weakStreak).toBeNull();
    expect(loadStudyState().flashcards[targetCard.id]?.needsReview).toBe(false);
  });
});

describe('LessonView', () => {
  it('renders Feynman sections, Interactive Lab Simulator, and awards +25 XP on Mark Lesson Understood', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LessonView subject={clinicalChemistrySubject} />);

    expect(screen.getByText(/plain-english intuition/i)).toBeInTheDocument();
    expect(screen.getByText(/lab principle/i)).toBeInTheDocument();
    expect(screen.getByText(/interactive lab simulator/i)).toBeInTheDocument();
    expect(screen.getByText(/clinical correlation/i)).toBeInTheDocument();
    expect(screen.getByText(/high-yield pearls/i)).toBeInTheDocument();

    const markBtn = screen.getByRole('button', { name: /mark lesson understood \(\+25 xp\)/i });
    await user.click(markBtn);

    expect(loadStudyState().xp).toBe(25);
    expect(loadStudyState().completedLessons).toContain(clinicalChemistrySubject.lessons[0]!.id);
    expect(screen.getByRole('button', { name: /lesson understood/i })).toBeDisabled();
  });
});
