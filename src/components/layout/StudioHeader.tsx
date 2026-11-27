import { useCallback, useEffect, useState } from 'react';
import {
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
import { LabMascot } from '../study/LabMascot';
import { BackupModal } from './BackupModal';

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Clean persistent Gizmo studio top bar: brand mark, tactile Pomodoro timer, Backup modal trigger, and theme toggle.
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
      <header className="sticky top-0 z-40 border-b-2 border-[#E5E0F5] bg-white/95 backdrop-blur-md dark:border-[#2E254B] dark:bg-[#1B162B]/95">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          {/* Brand home link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 rounded-xl px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-b-4 border-[#5B21B6] bg-[#7C3AED] text-white">
              <FlaskConical className="h-4 w-4" aria-hidden="true" />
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

          {/* Pomodoro + Backup + Theme */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Compact Tactile Pomodoro Widget */}
            <div
              data-testid="pomodoro-widget"
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#E5E0F5] bg-[#F7F6FB] px-2 py-1 dark:border-[#2E254B] dark:bg-[#110E1B]"
            >
              <div className="inline-flex rounded-lg bg-white p-0.5 dark:bg-[#1B162B]">
                <button
                  type="button"
                  onClick={() => switchMode('focus')}
                  aria-label="Switch to Focus"
                  aria-pressed={mode === 'focus'}
                  className={`rounded-md px-2 py-0.5 text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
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
                  className={`rounded-md px-2 py-0.5 text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                    mode === 'break'
                      ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                      : 'text-[#5B5475] hover:text-[#1A152E] dark:text-[#A59EC4] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  Break
                </button>
              </div>

              <span
                className="min-w-[3.2rem] text-center font-mono text-xs font-extrabold tabular-nums text-[#1A152E] dark:text-[#F8FAFC]"
                aria-live="off"
              >
                {formatClock(secondsLeft)}
              </span>

              <button
                type="button"
                onClick={toggleRun}
                aria-label={isRunning ? 'Pause timer' : 'Start timer'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border-2 border-b-[3px] border-[#5B21B6] bg-[#7C3AED] text-white transition-all hover:bg-[#8B5CF6] active:translate-y-[1px] active:border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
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
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-[#5B5475] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] dark:text-[#A59EC4] dark:hover:bg-[#1B162B]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? 'Unmute chime' : 'Mute chime'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-[#5B5475] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] dark:text-[#A59EC4] dark:hover:bg-[#1B162B]"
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
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-b-4 border-[#E5E0F5] bg-white px-3 py-1.5 text-xs font-bold text-[#1A152E] transition-all hover:bg-[#F7F6FB] active:translate-y-[2px] active:border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#F8FAFC] dark:hover:bg-[#241D38]"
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-b-4 border-[#E5E0F5] bg-white text-[#1A152E] transition-all hover:bg-[#F7F6FB] active:translate-y-[2px] active:border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#F8FAFC] dark:hover:bg-[#241D38]"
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
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl border-2 border-b-4 border-[#10B981] bg-white px-4 py-3 dark:bg-[#1B162B]"
        >
          <LabMascot mood="excited" size="sm" />
          <div>
            <div className="text-sm font-extrabold tabular-nums text-[#059669] dark:text-[#34D399]">
              Focus Block Complete! +25 XP
            </div>
            <div className="text-xs text-[#5B5475] dark:text-[#A59EC4]">
              5-minute break unlocked.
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
