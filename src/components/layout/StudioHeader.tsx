import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Database,
  FlaskConical,
  Layers,
  Moon,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  Sun,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { SUBJECTS, getAllFlashcards } from '../../data/subjects';
import { usePomodoro } from '../../hooks/usePomodoro';
import { isFlashcardDue } from '../../lib/srs';
import { getWeakSpotItems } from '../../lib/weakSpots';
import { useStudy } from '../../store/StudyContext';
import { LabMascot } from '../study/LabMascot';
import { BackupModal } from './BackupModal';

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Persistent top studio bar with global review pills, XP counter, Pomodoro timer, backup modal, and theme toggle.
 */
export function StudioHeader() {
  const { state, toggleTheme, awardXp, incrementPomodoro } = useStudy();
  const [isBackupOpen, setIsBackupOpen] = useState<boolean>(false);
  const [showFocusToast, setShowFocusToast] = useState<boolean>(false);

  const handleFocusComplete = useCallback(() => {
    incrementPomodoro();
    awardXp(25);
    setShowFocusToast(true);
  }, [awardXp, incrementPomodoro]);

  const {
    mode,
    secondsLeft,
    isRunning,
    muted,
    toggleRun,
    reset,
    switchMode,
    toggleMute,
  } = usePomodoro(handleFocusComplete);

  useEffect(() => {
    if (!showFocusToast) return;
    const id = window.setTimeout(() => setShowFocusToast(false), 6000);
    return () => window.clearTimeout(id);
  }, [showFocusToast]);

  const dueCount = useMemo(() => {
    const allCards = getAllFlashcards();
    return allCards.filter(({ card }) => isFlashcardDue(state.flashcards[card.id])).length;
  }, [state.flashcards]);

  const weakCount = useMemo(
    () => getWeakSpotItems(SUBJECTS, state).length,
    [state]
  );

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E5E0F5] bg-white/95 backdrop-blur-md dark:border-[#2E254B] dark:bg-[#1B162B]/95">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Brand home link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 rounded-2xl px-1.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#7C3AED] text-white shadow-sm">
              <FlaskConical className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-extrabold tracking-tight text-[#1A152E] dark:text-[#F8FAFC] sm:text-base">
                MedTech Studio
              </span>
              <span className="text-[11px] font-semibold text-[#5B5475] dark:text-[#A59EC4]">
                Finals Active Recall
              </span>
            </span>
          </Link>

          {/* Navigation pills + XP */}
          <nav
            aria-label="Global study navigation"
            className="flex flex-wrap items-center gap-2"
          >
            <NavLink
              to="/flashcards"
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                  isActive
                    ? 'border-[#7C3AED] bg-[#7C3AED] text-white'
                    : 'border-[#E5E0F5] bg-[#F7F6FB] text-[#1A152E] hover:border-[#7C3AED]/50 dark:border-[#2E254B] dark:bg-[#110E1B] dark:text-[#F8FAFC]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Layers
                    className={`h-3.5 w-3.5 ${isActive ? 'text-white' : ''}`}
                    aria-hidden="true"
                  />
                  <span>Due Cards</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] font-extrabold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[#7C3AED]/15 text-[#7C3AED] dark:bg-[#8B5CF6]/25 dark:text-[#C4B5FD]'
                    }`}
                  >
                    {dueCount}
                  </span>
                </>
              )}
            </NavLink>

            <NavLink
              to="/weak-spots"
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F43F5E] ${
                  isActive
                    ? 'border-[#F43F5E] bg-[#F43F5E] text-white'
                    : 'border-[#E5E0F5] bg-[#F7F6FB] text-[#1A152E] hover:border-[#F43F5E]/50 dark:border-[#2E254B] dark:bg-[#110E1B] dark:text-[#F8FAFC]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <ShieldAlert
                    className={`h-3.5 w-3.5 ${isActive ? 'text-white' : 'text-[#F43F5E]'}`}
                    aria-hidden="true"
                  />
                  <span>Weak Spots</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] font-extrabold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[#F43F5E]/15 text-[#F43F5E] dark:bg-[#F43F5E]/25 dark:text-[#FB7185]'
                    }`}
                  >
                    {weakCount}
                  </span>
                </>
              )}
            </NavLink>

            <span
              className="inline-flex items-center gap-1 rounded-full bg-[#7C3AED]/10 px-3 py-1.5 text-xs font-extrabold text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]"
              title="Total Studio XP"
            >
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              {state.xp} XP
            </span>
          </nav>

          {/* Pomodoro + Backup + Theme */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Compact Pomodoro Widget */}
            <div
              data-testid="pomodoro-widget"
              className="inline-flex items-center gap-1.5 rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] px-2 py-1 dark:border-[#2E254B] dark:bg-[#110E1B]"
            >
              <div className="inline-flex rounded-xl bg-white p-0.5 dark:bg-[#1B162B]">
                <button
                  type="button"
                  onClick={() => switchMode('focus')}
                  aria-label="Switch to Focus"
                  aria-pressed={mode === 'focus'}
                  className={`rounded-lg px-2 py-0.5 text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                    mode === 'focus'
                      ? 'bg-[#7C3AED] text-white'
                      : 'text-[#5B5475] hover:text-[#1A152E] dark:text-[#A59EC4] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  Focus
                </button>
                <button
                  type="button"
                  onClick={() => switchMode('break')}
                  aria-label="Switch to Break"
                  aria-pressed={mode === 'break'}
                  className={`rounded-lg px-2 py-0.5 text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                    mode === 'break'
                      ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                      : 'text-[#5B5475] hover:text-[#1A152E] dark:text-[#A59EC4] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  Break
                </button>
              </div>

              <span
                className="min-w-[3.1rem] text-center font-mono text-xs font-extrabold text-[#1A152E] dark:text-[#F8FAFC]"
                aria-live="off"
              >
                {formatClock(secondsLeft)}
              </span>

              <button
                type="button"
                onClick={toggleRun}
                aria-label={isRunning ? 'Pause timer' : 'Start timer'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-[#7C3AED] text-white hover:bg-[#8B5CF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
              >
                {isRunning ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={reset}
                aria-label="Reset timer"
                className="inline-flex h-7 w-7 items-center justify-center rounded-xl text-[#5B5475] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] dark:text-[#A59EC4] dark:hover:bg-[#1B162B]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? 'Unmute chime' : 'Mute chime'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-xl text-[#5B5475] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] dark:text-[#A59EC4] dark:hover:bg-[#1B162B]"
              >
                {muted ? (
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Backup Modal Trigger */}
            <button
              type="button"
              onClick={() => setIsBackupOpen(true)}
              aria-label="Open backup and restore modal"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E0F5] bg-white px-3 py-1.5 text-xs font-bold text-[#1A152E] hover:bg-[#F7F6FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#F8FAFC] dark:hover:bg-[#241D38]"
            >
              <Database className="h-3.5 w-3.5 text-[#7C3AED] dark:text-[#A78BFA]" aria-hidden="true" />
              <span>Backup</span>
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                state.theme === 'dark'
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5E0F5] bg-white text-[#1A152E] hover:bg-[#F7F6FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#F8FAFC] dark:hover:bg-[#241D38]"
            >
              {state.theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[#7C3AED]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Focus completion celebration toast */}
      {showFocusToast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl border-2 border-[#10B981] bg-white px-4 py-3 shadow-xl dark:bg-[#1B162B]"
        >
          <LabMascot mood="excited" size="sm" />
          <div>
            <div className="text-sm font-extrabold text-[#059669] dark:text-[#34D399]">
              Focus Block Complete! +25 XP
            </div>
            <div className="text-xs text-[#5B5475] dark:text-[#A59EC4]">
              Take a 5-minute break or jump back into active recall.
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowFocusToast(false)}
            aria-label="Dismiss focus completion toast"
            className="rounded-lg p-1 text-[#5B5475] hover:bg-[#F7F6FB] dark:text-[#A59EC4] dark:hover:bg-[#241D38]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <BackupModal isOpen={isBackupOpen} onClose={() => setIsBackupOpen(false)} />
    </>
  );
}
