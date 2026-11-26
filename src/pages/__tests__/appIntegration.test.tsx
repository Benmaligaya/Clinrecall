import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../../App';
import { clinicalChemistrySubject } from '../../data/subjects/clinical-chemistry';
import { scheduleFlashcard } from '../../lib/srs';
import {
  createDefaultState,
  exportBackupJson,
  loadStudyState,
  saveStudyState,
} from '../../lib/storage';
import { recordMcqAttempt } from '../../lib/weakSpots';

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
  window.location.hash = '#/';
});

describe('MedTech Finals Studio Integration', () => {
  it('renders Dashboard with all 5 subjects and global Due/Weak Spots counts', () => {
    const seeded = createDefaultState();
    const targetMcq = clinicalChemistrySubject.mcqs[0]!;
    const targetCard = clinicalChemistrySubject.flashcards[0]!;
    // 1 weak MCQ + 1 flashcard scheduled in the future (not due) with needsReview = true
    seeded.mcqs[targetMcq.id] = recordMcqAttempt(undefined, false);
    seeded.flashcards[targetCard.id] = {
      ...scheduleFlashcard(undefined, 'again', Date.now()),
      dueAt: Date.now() + 86_400_000,
      needsReview: true,
    };
    seeded.xp = 120;
    saveStudyState(seeded);

    render(<App />);

    expect(screen.getByText('Clinical Chemistry 1')).toBeInTheDocument();
    expect(screen.getByText('Hematology 1')).toBeInTheDocument();
    expect(screen.getByText('Clinical Microscopy')).toBeInTheDocument();
    expect(screen.getByText('Immunology & Serology')).toBeInTheDocument();
    expect(screen.getByText('Microbiology / Bacteriology')).toBeInTheDocument();

    // 49 of 50 flashcards are currently due (1 was scheduled in the future)
    const dueCard = screen.getByTestId('dashboard-due-action');
    expect(within(dueCard).getByText('49')).toBeInTheDocument();

    // 2 weak spots total (1 missed MCQ + 1 needsReview flashcard)
    const weakCard = screen.getByTestId('dashboard-weak-action');
    expect(within(weakCard).getByText('2')).toBeInTheDocument();

    expect(screen.getByTitle('Total Studio XP')).toHaveTextContent('120 XP');
  });

  it('toggles dark mode on document.documentElement and persists theme to localStorage', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(document.documentElement.classList.contains('dark')).toBe(false);

    const themeBtn = screen.getByRole('button', { name: /switch to dark mode/i });
    await user.click(themeBtn);

    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(loadStudyState().theme).toBe('dark');

    const lightBtn = screen.getByRole('button', { name: /switch to light mode/i });
    await user.click(lightBtn);

    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(loadStudyState().theme).toBe('light');
  });

  it('renders "Subject not found" with a link back to #/ for unknown subject routes', () => {
    window.location.hash = '#/subject/unknown-id';
    render(<App />);

    expect(screen.getByText(/subject not found/i)).toBeInTheDocument();
    const backLink = screen.getByRole('link', { name: /back to dashboard/i });
    expect(backLink).toHaveAttribute('href', '#/');
  });

  it('navigates into a valid subject workspace with 4 study tabs and into global flashcards & weak spots routes', async () => {
    const user = userEvent.setup();
    window.location.hash = '#/subject/clinical-chemistry';
    render(<App />);

    expect(screen.getByRole('tab', { name: /lessons/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /flashcards/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /case mcqs/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /weak spots/i })).toBeInTheDocument();

    const dueCardsLink = screen.getByRole('link', { name: /due cards/i });
    await user.click(dueCardsLink);
    expect(screen.getByText(/global due flashcards/i)).toBeInTheDocument();
    const dueBadge = within(dueCardsLink).getByText('50');
    expect(dueBadge).toHaveClass('bg-white/20', 'text-white');
    expect(dueBadge).not.toHaveClass('text-[#7C3AED]');

    const weakSpotsLink = screen.getByRole('link', { name: /weak spots/i });
    await user.click(weakSpotsLink);
    expect(screen.getByText(/global weak spots/i)).toBeInTheDocument();
    const weakBadge = within(weakSpotsLink).getByText('0');
    expect(weakBadge).toHaveClass('bg-white/20', 'text-white');
    expect(weakBadge).not.toHaveClass('text-[#F43F5E]');
    expect(weakSpotsLink.querySelector('svg')).toHaveClass('text-white');
  });

  it('BackupModal rejects malformed JSON with inline error and applies valid backup only after confirmation', async () => {
    const user = userEvent.setup();
    const initial = createDefaultState();
    initial.xp = 40;
    saveStudyState(initial);

    render(<App />);

    await user.click(screen.getByRole('button', { name: /backup/i }));
    const dialog = screen.getByRole('dialog', { name: /backup/i });
    expect(dialog).toBeInTheDocument();

    const pasteArea = within(dialog).getByLabelText(/paste backup json/i);
    await user.type(pasteArea, '{{bad json');

    expect(within(dialog).getByRole('alert')).toBeInTheDocument();
    expect(loadStudyState().xp).toBe(40);

    // Prepare a valid backup payload with 350 XP and 2 completed lessons
    const validState = createDefaultState();
    validState.xp = 350;
    validState.completedLessons = ['cc1-spectrophotometry', 'cc1-enzymology'];
    validState.flashcards['cc1-fc-1'] = scheduleFlashcard(undefined, 'good', 1_700_000_000_000);
    validState.mcqs['cc1-mcq-1'] = recordMcqAttempt(undefined, true);
    validState.updatedAt = 1_700_000_000_000;
    const { content } = exportBackupJson(validState);

    fireEvent.change(pasteArea, { target: { value: content } });

    // Preview shows summary, but state is NOT replaced yet until confirmation click
    expect(within(dialog).getByText(/350 XP/i)).toBeInTheDocument();
    expect(within(dialog).getByText(/2 lessons/i)).toBeInTheDocument();
    expect(loadStudyState().xp).toBe(40);

    const confirmBtn = within(dialog).getByRole('button', {
      name: /confirm replace progress/i,
    });
    await user.click(confirmBtn);

    expect(loadStudyState().xp).toBe(350);
    expect(loadStudyState().completedLessons).toEqual([
      'cc1-spectrophotometry',
      'cc1-enzymology',
    ]);
    expect(screen.queryByRole('dialog', { name: /backup/i })).not.toBeInTheDocument();
  });

  it('Pomodoro header widget toggles Play/Pause and switches between Focus (25:00) and Break (05:00)', () => {
    vi.useFakeTimers();
    try {
      render(<App />);

      const widget = screen.getByTestId('pomodoro-widget');
      expect(within(widget).getByText('25:00')).toBeInTheDocument();

      // Start Focus timer
      fireEvent.click(within(widget).getByRole('button', { name: /start timer/i }));
      act(() => {
        vi.advanceTimersByTime(3000);
      });
      expect(within(widget).getByText('24:57')).toBeInTheDocument();

      // Pause timer
      fireEvent.click(within(widget).getByRole('button', { name: /pause timer/i }));
      act(() => {
        vi.advanceTimersByTime(2000);
      });
      expect(within(widget).getByText('24:57')).toBeInTheDocument();

      // Switch to Break mode (05:00)
      fireEvent.click(within(widget).getByRole('button', { name: /switch to break/i }));
      expect(within(widget).getByText('05:00')).toBeInTheDocument();

      // Switch back to Focus mode (25:00)
      fireEvent.click(within(widget).getByRole('button', { name: /switch to focus/i }));
      expect(within(widget).getByText('25:00')).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });
});
