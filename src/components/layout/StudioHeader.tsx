import { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  FlaskConical,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePomodoro } from '../../hooks/usePomodoro';
import { useStudy } from '../../store/StudyContext';
import { BackupModal } from './BackupModal';

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Clean persistent clinical top bar: brand title, Pomodoro timer, Backup modal trigger, and theme toggle.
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

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white dark:border-[#334155] dark:bg-[#1E293B]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          {/* Brand home link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 rounded-lg px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F766E] text-white">
              <FlaskConical className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="flex items-baseline gap-2">
              <span className="text-sm font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] sm:text-base">
                MedTech Studio
              </span>
              <span className="hidden text-xs font-medium text-[#64748B] dark:text-[#94A3B8] sm:inline">
                Clinical Review
              </span>
            </span>
          </Link>

          {/* Pomodoro + Backup + Theme */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Compact Pomodoro Widget */}
            <div
              data-testid="pomodoro-widget"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1 dark:border-[#334155] dark:bg-[#0F172A]"
            >
              <div className="inline-flex rounded-lg border border-[#E2E8F0] bg-white p-0.5 dark:border-[#334155] dark:bg-[#1E293B]">
                <button
                  type="button"
                  onClick={() => switchMode('focus')}
                  aria-label="Switch to Focus"
                  aria-pressed={mode === 'focus'}
                  className={`rounded-lg px-2 py-0.5 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                    mode === 'focus'
                      ? 'bg-[#0F766E] text-white'
                      : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  Focus
                </button>
                <button
                  type="button"
                  onClick={() => switchMode('break')}
                  aria-label="Switch to Break"
                  aria-pressed={mode === 'break'}
                  className={`rounded-lg px-2 py-0.5 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                    mode === 'break'
                      ? 'bg-[#0F766E] text-white'
                      : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  Break
                </button>
              </div>

              <span
                className="min-w-[3.2rem] text-center font-mono text-xs font-semibold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]"
                aria-live="off"
              >
                {formatClock(secondsLeft)}
              </span>

              <button
                type="button"
                onClick={toggleRun}
                aria-label={isRunning ? 'Pause timer' : 'Start timer'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F766E] text-white hover:bg-[#115E59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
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
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-[#475569] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:text-[#94A3B8] dark:hover:bg-[#1E293B]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? 'Unmute chime' : 'Mute chime'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-[#475569] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:text-[#94A3B8] dark:hover:bg-[#1E293B]"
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
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:bg-[#334155]/60"
            >
              <Database className="h-3.5 w-3.5 text-[#0F766E] dark:text-teal-400" aria-hidden="true" />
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
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:bg-[#334155]/60"
            >
              {state.theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Focus completion toast */}
      {showFocusToast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-lg border border-[#0F766E] bg-white px-4 py-3 dark:bg-[#1E293B]"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0F766E] dark:text-teal-400" aria-hidden="true" />
          <div>
            <div className="text-sm font-semibold text-[#0F766E] dark:text-teal-400 tabular-nums">
              Focus Block Complete (+25 XP)
            </div>
            <div className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Take a 5-minute break or resume active recall.
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowFocusToast(false)}
            aria-label="Dismiss focus completion toast"
            className="rounded-lg p-1 text-[#475569] hover:bg-[#F8FAFC] dark:text-[#94A3B8] dark:hover:bg-[#334155]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <BackupModal isOpen={isBackupOpen} onClose={() => setIsBackupOpen(false)} />
    </>
  );
}
