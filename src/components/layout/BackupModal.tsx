import { useEffect, useId, useRef, useState, type ChangeEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileJson,
  Upload,
  X,
} from 'lucide-react';
import type { StudyState } from '../../data/types';
import { exportBackupJson, parseAndValidateBackup } from '../../lib/storage';
import { useStudy } from '../../store/StudyContext';

export interface BackupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Modal for exporting current StudyState as dated JSON and validating/previewing backup imports.
 */
export function BackupModal({ isOpen, onClose }: BackupModalProps) {
  const { state, replaceState } = useStudy();
  const titleId = useId();
  const textareaId = useId();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [rawJson, setRawJson] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [previewState, setPreviewState] = useState<StudyState | null>(null);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      return;
    }

    setRawJson('');
    setError(null);
    setPreviewState(null);
    setExportNotice(null);
    previousFocusRef.current?.focus();
    previousFocusRef.current = null;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleValidateInput = (text: string) => {
    setRawJson(text);
    if (text.trim() === '') {
      setError(null);
      setPreviewState(null);
      return;
    }

    const result = parseAndValidateBackup(text);
    if (!result.ok) {
      setError(result.error);
      setPreviewState(null);
      return;
    }

    setError(null);
    setPreviewState(result.state);
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const content = await file.text();
      handleValidateInput(content);
    } catch {
      setError('Could not read the selected backup file.');
      setPreviewState(null);
    } finally {
      event.target.value = '';
    }
  };

  const handleDownloadBackup = () => {
    const { filename, content } = exportBackupJson(state);
    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setExportNotice(`Downloaded ${filename}`);
  };

  const handleConfirmReplace = () => {
    if (!previewState) return;
    replaceState(previewState);
    onClose();
  };

  const previewDate = previewState
    ? new Date(previewState.updatedAt).toLocaleString()
    : '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-xl rounded-3xl border-2 border-[#E5E0F5] bg-white p-6 shadow-2xl dark:border-[#2E254B] dark:bg-[#1B162B]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#7C3AED]/10 text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]">
              <FileJson className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id={titleId}
                className="text-lg font-extrabold text-[#1A152E] dark:text-[#F8FAFC]"
              >
                Backup & Restore Progress
              </h2>
              <p className="text-xs text-[#5B5475] dark:text-[#A59EC4]">
                Export a portable JSON snapshot or restore from a previous backup.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close backup modal"
            className="rounded-xl p-1.5 text-[#5B5475] hover:bg-[#F7F6FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] dark:text-[#A59EC4] dark:hover:bg-[#241D38]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Export section */}
        <div className="mt-5 rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-4 dark:border-[#2E254B] dark:bg-[#110E1B]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-[#1A152E] dark:text-[#F8FAFC]">
                Export Current Studio State
              </h3>
              <p className="text-xs text-[#5B5475] dark:text-[#A59EC4]">
                {state.xp} XP · {state.completedLessons.length} lessons ·{' '}
                {Object.keys(state.flashcards).length} flashcards ·{' '}
                {Object.keys(state.mcqs).length} MCQs
              </p>
            </div>
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="btn-tactile-primary text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download JSON Backup
            </button>
          </div>
          {exportNotice && (
            <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-[#059669] dark:text-[#34D399]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              {exportNotice}
            </p>
          )}
        </div>

        {/* Import section */}
        <div className="mt-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor={textareaId}
              className="text-sm font-bold text-[#1A152E] dark:text-[#F8FAFC]"
            >
              Paste Backup JSON
            </label>
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleFileChange}
                className="hidden"
                aria-label="Upload backup JSON file"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn-tactile-secondary px-3 py-1.5 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                Choose JSON File
              </button>
            </div>
          </div>

          <textarea
            id={textareaId}
            rows={4}
            value={rawJson}
            onChange={(event) => handleValidateInput(event.target.value)}
            placeholder='{"version": 1, "theme": "light", ...}'
            className="w-full rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-3 font-mono text-xs text-[#1A152E] placeholder:text-[#5B5475]/60 focus:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/40 dark:border-[#2E254B] dark:bg-[#110E1B] dark:text-[#F8FAFC] dark:placeholder:text-[#A59EC4]/50"
          />

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-2xl border border-[#F43F5E]/40 bg-[#F43F5E]/10 px-3.5 py-2.5 text-xs font-semibold text-[#F43F5E] dark:bg-[#F43F5E]/15 dark:text-[#FB7185]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {previewState && (
            <div className="space-y-3 rounded-2xl border border-[#10B981]/40 bg-[#10B981]/10 p-4 dark:bg-[#10B981]/15">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#059669] dark:text-[#34D399]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Valid Backup Preview
              </div>
              <dl className="grid grid-cols-2 gap-2 text-xs text-[#1A152E] dark:text-[#F8FAFC] sm:grid-cols-3">
                <div>
                  <dt className="text-[#5B5475] dark:text-[#A59EC4]">Saved Date</dt>
                  <dd className="font-semibold">{previewDate}</dd>
                </div>
                <div>
                  <dt className="text-[#5B5475] dark:text-[#A59EC4]">Total XP</dt>
                  <dd className="font-bold">{previewState.xp} XP</dd>
                </div>
                <div>
                  <dt className="text-[#5B5475] dark:text-[#A59EC4]">Completed</dt>
                  <dd className="font-semibold">
                    {previewState.completedLessons.length} lessons
                  </dd>
                </div>
                <div>
                  <dt className="text-[#5B5475] dark:text-[#A59EC4]">Flashcards</dt>
                  <dd className="font-semibold">
                    {Object.keys(previewState.flashcards).length} cards
                  </dd>
                </div>
                <div>
                  <dt className="text-[#5B5475] dark:text-[#A59EC4]">Case MCQs</dt>
                  <dd className="font-semibold">
                    {Object.keys(previewState.mcqs).length} MCQs
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-tactile-secondary px-3.5 py-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmReplace}
                  className="btn-tactile-success px-4 py-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
                >
                  Confirm Replace Progress
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
