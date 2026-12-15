import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../../App';
import { clinicalChemistrySubject } from '../../data/subjects/clinical-chemistry';
import { getLocalStudyDay } from '../../lib/dailyCases';
import { scheduleFlashcard } from '../../lib/srs';
import {
  createDefaultState,
  exportBackupJson,
  loadStudyState,
  saveStudyState,
} from '../../lib/storage';
import { recordMcqAttempt } from '../../lib/weakSpots';

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.classList.remove('dark');
  window.location.hash = '#/';
});

describe('MedTech Finals Studio Integration', () => {
  it('renders clean Gizmo header with Backup button, compact Daily Goal bar, and tactile 6-subject deck grid without AI hero clutter', () => {
    const today = getLocalStudyDay();
    const seeded = createDefaultState();
    const targetMcq = clinicalChemistrySubject.mcqs[0]!;
    const targetCard = clinicalChemistrySubject.flashcards[0]!;
    seeded.mcqs[targetMcq.id] = recordMcqAttempt(undefined, false);
    seeded.flashcards[targetCard.id] = {
      ...scheduleFlashcard(undefined, 'again', Date.now()),
      dueAt: Date.now() + 86_400_000,
      needsReview: true,
    };
    seeded.xp = 120;
    seeded.dailyXp = 45;
    seeded.dailyXpDay = today;
    seeded.streakDays = 3;
    seeded.lastActiveDay = today;
    saveStudyState(seeded);

    render(<App />);

    expect(screen.getByRole('button', { name: /backup/i })).toBeInTheDocument();
    expect(screen.getByText('Clinical Chemistry 1')).toBeInTheDocument();
    expect(screen.getByText('Hematology 1')).toBeInTheDocument();
    expect(screen.getByText('Clinical Microscopy')).toBeInTheDocument();
    expect(screen.getByText('Immunology & Serology')).toBeInTheDocument();
    expect(screen.getByText('Microbiology / Bacteriology')).toBeInTheDocument();
    expect(screen.getByText('Uploaded PDF: Body Fluids (AUBF)')).toBeInTheDocument();
    expect(screen.getByText('Synovial Fluid & Joint Disorders')).toBeInTheDocument();
    expect(
      screen.getByText('Hematology: Hematopoiesis, Spleen, Marrow, RBC Kinetics & Review'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Hematology II: Intro, Lab Tests, Hb, RBC/WBC, Anemia & Hemoglobinopathies'),
    ).toBeInTheDocument();
    expect(screen.getAllByText('Uploaded PDF')).toHaveLength(4);

    expect(screen.queryByText(/ready for clinical lab mastery/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/3rd-year medtech finals workbench/i)).not.toBeInTheDocument();
    expect(screen.getByText(/daily goal/i)).toBeInTheDocument();
    expect(screen.getByTestId('dashboard-streak')).toHaveTextContent('3 streak');
    expect(screen.getByTestId('dashboard-quiz-action')).toHaveTextContent('Practice Case Quiz (151)');
    expect(screen.getByTestId('dashboard-quiz-action')).toHaveClass('btn-tactile-primary');
    expect(screen.getByTestId('dashboard-tf-action')).toHaveTextContent('True or False (64)');
    expect(screen.getByTestId('dashboard-mc-action')).toHaveTextContent('Multiple Choice (64)');
    expect(screen.getByTestId('dashboard-due-action')).toHaveTextContent('Optional Flashcards (108 due)');
    expect(screen.getByTestId('dashboard-weak-action')).toHaveTextContent('Weak Spots (1)');
    expect(screen.getByRole('link', { name: /clinical chemistry 1/i })).toHaveClass('studio-deck-card', 'border-b-amber-500');
    expect(screen.getByTitle('Total Studio XP: 120 XP')).toHaveTextContent('45 / 100 XP');
  });

  it('reaches full subject progress without studying flashcards and labels remaining reserve cases clearly', () => {
    const seeded = createDefaultState();
    seeded.completedLessons = clinicalChemistrySubject.lessons.map(({ id }) => id);
    for (const { id } of clinicalChemistrySubject.mcqs) {
      seeded.mcqs[id] = recordMcqAttempt(undefined, true);
    }
    saveStudyState(seeded);
    render(<App />);

    expect(screen.getByRole('progressbar', { name: 'Clinical Chemistry 1 progress' }))
      .toHaveAttribute('aria-valuenow', '100');
    expect(screen.getByText(/2 reserve cases left/i)).toBeInTheDocument();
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

  it('renders "Subject not found" with a link back to #/ for unknown subject routes', async () => {
    window.location.hash = '#/subject/unknown-id';
    render(<App />);

    expect(await screen.findByText(/subject not found/i)).toBeInTheDocument();
    const backLink = screen.getByRole('link', { name: /back to dashboard/i });
    expect(backLink).toHaveAttribute('href', '#/');
  });

  it('navigates from Daily Goal bar into global quiz, flashcards & weak spots routes and defaults subject view to Case MCQs', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByTestId('dashboard-quiz-action'));
    expect(await screen.findByText(/global case quiz/i)).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /back to dashboard/i }));
    await user.click(screen.getByTestId('dashboard-tf-action'));
    expect(await screen.findByText(/global true or false/i)).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /back to dashboard/i }));
    await user.click(screen.getByTestId('dashboard-mc-action'));
    expect(await screen.findByText(/global multiple choice/i)).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /back to dashboard/i }));
    await user.click(screen.getByTestId('dashboard-due-action'));
    expect(await screen.findByText(/global due flashcards/i)).toBeInTheDocument();
    expect(screen.getByText(/across all 9 subjects/i)).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /back to dashboard/i }));
    await user.click(screen.getByTestId('dashboard-weak-action'));
    expect(await screen.findByText(/global weak spots drill/i)).toBeInTheDocument();

    await user.click(screen.getAllByRole('link', { name: /back to dashboard/i })[0]!);
    await user.click(screen.getByRole('link', { name: /clinical chemistry 1/i }));

    const mcqsTab = await screen.findByRole('tab', { name: /case mcqs/i });
    expect(mcqsTab).toHaveAttribute('aria-selected', 'true');
    const tfTab = screen.getByRole('tab', { name: /true or false/i });
    const mcTab = screen.getByRole('tab', { name: /multiple choice/i });
    expect(tfTab).toBeInTheDocument();
    expect(mcTab).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /lessons/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /flashcards/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /weak spots/i })).toBeInTheDocument();

    await user.click(tfTab);
    expect(tfTab).toHaveAttribute('aria-selected', 'true');
    expect(await screen.findByText(/true or false · lab concept/i)).toBeInTheDocument();

    await user.click(mcTab);
    expect(mcTab).toHaveAttribute('aria-selected', 'true');
    expect(await screen.findByText(/multiple choice · concept check/i)).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /back to dashboard/i }));
    await user.click(screen.getByRole('link', { name: /synovial fluid & joint disorders/i }));
    const lessonsTab = await screen.findByRole('tab', { name: /lessons/i });
    expect(lessonsTab).toHaveAttribute('aria-selected', 'true');

    await user.click(screen.getByRole('link', { name: /back to dashboard/i }));
    await user.click(
      screen.getByRole('link', {
        name: /hematology: hematopoiesis, spleen, marrow, rbc kinetics & review/i,
      }),
    );
    const hemaPdfLessonsTab = await screen.findByRole('tab', { name: /lessons/i });
    expect(hemaPdfLessonsTab).toHaveAttribute('aria-selected', 'true');

    await user.click(screen.getByRole('link', { name: /back to dashboard/i }));
    await user.click(
      screen.getByRole('link', {
        name: /hematology ii: intro, lab tests, hb, rbc\/wbc, anemia & hemoglobinopathies/i,
      }),
    );
    const hema2PdfLessonsTab = await screen.findByRole('tab', { name: /lessons/i });
    expect(hema2PdfLessonsTab).toHaveAttribute('aria-selected', 'true');
  });

  it('BackupModal opens from StudioHeader, rejects malformed JSON with inline error, and applies valid backup only after confirmation', async () => {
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

    const validState = createDefaultState();
    validState.xp = 350;
    validState.completedLessons = ['cc1-spectrophotometry', 'cc1-enzymology'];
    validState.flashcards['cc1-fc-1'] = scheduleFlashcard(undefined, 'good', 1_700_000_000_000);
    validState.mcqs['cc1-mcq-1'] = recordMcqAttempt(undefined, true);
    validState.updatedAt = 1_700_000_000_000;
    const { content } = exportBackupJson(validState);

    fireEvent.change(pasteArea, { target: { value: content } });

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

      fireEvent.click(within(widget).getByRole('button', { name: /start timer/i }));
      act(() => {
        vi.advanceTimersByTime(3000);
      });
      expect(within(widget).getByText('24:57')).toBeInTheDocument();

      fireEvent.click(within(widget).getByRole('button', { name: /pause timer/i }));
      act(() => {
        vi.advanceTimersByTime(2000);
      });
      expect(within(widget).getByText('24:57')).toBeInTheDocument();

      fireEvent.click(within(widget).getByRole('button', { name: /switch to break/i }));
      expect(within(widget).getByText('05:00')).toBeInTheDocument();

      fireEvent.click(within(widget).getByRole('button', { name: /switch to focus/i }));
      expect(within(widget).getByText('25:00')).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });
});
