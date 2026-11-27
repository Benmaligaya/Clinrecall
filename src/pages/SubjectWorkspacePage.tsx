import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ClipboardList,
  Layers,
  ShieldAlert,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { CaseMcqRunner } from '../components/study/CaseMcqRunner';
import { FlashcardDeck } from '../components/study/FlashcardDeck';
import { LessonView } from '../components/study/LessonView';
import { WeakSpotsDrill } from '../components/study/WeakSpotsDrill';
import { getSubjectById } from '../data/subjects';
import { isFlashcardDue } from '../lib/srs';
import { getWeakSpotItems } from '../lib/weakSpots';
import { useStudy } from '../store/StudyContext';

type WorkspaceTab = 'lessons' | 'flashcards' | 'mcqs' | 'weak-spots';
type SubjectDeckMode = 'due' | 'all';

/**
 * Subject workspace hosting Lessons (with simulators), Flashcards, Case MCQs, and Subject Weak Spots.
 */
export function SubjectWorkspacePage() {
  const { subjectId } = useParams<{ subjectId: string }>();
  const { state } = useStudy();
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('lessons');
  const [deckMode, setDeckMode] = useState<SubjectDeckMode>('due');
  const [queueSeedVersion, setQueueSeedVersion] = useState<number>(0);

  const subject = subjectId ? getSubjectById(subjectId) : undefined;

  useEffect(() => {
    setActiveTab('lessons');
    setDeckMode('due');
    setQueueSeedVersion((v) => v + 1);
  }, [subjectId]);

  const liveDueIds = useMemo(() => {
    if (!subject) return [];
    return subject.flashcards
      .filter((card) => isFlashcardDue(state.flashcards[card.id]))
      .map((card) => card.id);
  }, [state.flashcards, subject]);

  // Snapshot the active deck queue per subject/mode/explicit refresh so rating cards does not reset deck progress mid-session.
  const [snapshotDueIds, setSnapshotDueIds] = useState<string[]>(() => liveDueIds);

  useEffect(() => {
    setSnapshotDueIds(liveDueIds);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subjectId, deckMode, queueSeedVersion]);

  const subjectWeakCount = useMemo(
    () => (subject ? getWeakSpotItems([subject], state).length : 0),
    [state, subject]
  );

  if (!subject) {
    return (
      <div className="studio-card mx-auto max-w-xl p-8 text-center">
        <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#94A3B8]">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
          Subject not found
        </h1>
        <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8]">
          We could not find a MedTech curriculum module matching &ldquo;{subjectId ?? ''}&rdquo;.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="btn-tactile-primary text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const lessonsDone = subject.lessons.filter((lesson) =>
    state.completedLessons.includes(lesson.id)
  ).length;

  const effectiveMode: SubjectDeckMode =
    deckMode === 'due' && snapshotDueIds.length === 0 ? 'all' : deckMode;

  const deckItems =
    effectiveMode === 'due'
      ? subject.flashcards
          .filter((card) => snapshotDueIds.includes(card.id))
          .map((card) => ({ card, subject: subject.meta }))
      : subject.flashcards.map((card) => ({ card, subject: subject.meta }));

  const mcqItems = subject.mcqs.map((mcq) => ({
    mcq,
    subject: subject.meta,
  }));

  const tabs: Array<{
    id: WorkspaceTab;
    label: string;
    badge?: string;
    icon: typeof BookOpen;
  }> = [
    {
      id: 'lessons',
      label: 'Lessons',
      badge: `${lessonsDone}/${subject.lessons.length}`,
      icon: BookOpen,
    },
    {
      id: 'flashcards',
      label: 'Flashcards',
      badge: `${liveDueIds.length} due`,
      icon: Layers,
    },
    {
      id: 'mcqs',
      label: 'Case MCQs',
      badge: `${subject.mcqs.length}`,
      icon: ClipboardList,
    },
    {
      id: 'weak-spots',
      label: 'Weak Spots',
      badge: `${subjectWeakCount}`,
      icon: ShieldAlert,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Subject Header */}
      <section className="studio-card p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#0F766E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] dark:text-[#94A3B8] dark:hover:text-teal-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Dashboard
            </Link>
            <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 text-xs font-semibold text-[#0F766E] dark:border-[#334155] dark:bg-[#0F172A] dark:text-teal-400">
                {subject.meta.shortCode}
              </span>
              <h1 className="text-xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] sm:text-2xl">
                {subject.meta.name}
              </h1>
            </div>
            <p className="mt-1 text-sm text-[#475569] dark:text-[#94A3B8]">
              {subject.meta.tagline} ·{' '}
              <span className="font-medium text-[#0F766E] dark:text-teal-400">
                {subject.meta.examFocus}
              </span>
            </p>
          </div>
        </div>

        {/* 4 Mode Tabs */}
        <div
          role="tablist"
          aria-label={`${subject.meta.name} study modes`}
          className="mt-5 flex flex-wrap gap-2 border-t border-[#E2E8F0] pt-4 dark:border-[#334155]"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            const isWeakTab = tab.id === 'weak-spots';
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  if (tab.id === 'flashcards') {
                    setQueueSeedVersion((v) => v + 1);
                  }
                  setActiveTab(tab.id);
                }}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] sm:text-sm ${
                  active
                    ? isWeakTab
                      ? 'border-[#DC2626] bg-[#DC2626] text-white'
                      : 'border-[#0F766E] bg-[#0F766E] text-white'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:bg-white dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC] dark:hover:bg-[#334155]/60'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`rounded-lg px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                      active
                        ? 'bg-white/20 text-white'
                        : isWeakTab && subjectWeakCount > 0
                          ? 'bg-[#DC2626]/10 text-[#DC2626] dark:text-red-400'
                          : 'bg-white text-[#475569] dark:bg-[#1E293B] dark:text-[#94A3B8]'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Mode Stage */}
      {activeTab === 'lessons' && <LessonView subject={subject} />}

      {activeTab === 'flashcards' && (
        <div className="space-y-4">
          <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 dark:border-[#334155] dark:bg-[#1E293B]">
            <span className="text-xs font-medium tabular-nums text-[#475569] dark:text-[#94A3B8]">
              {deckMode === 'due' && snapshotDueIds.length === 0
                ? 'All scheduled cards caught up — practicing full deck.'
                : `${snapshotDueIds.length} card${snapshotDueIds.length === 1 ? '' : 's'} due right now`}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setDeckMode('due');
                  setQueueSeedVersion((v) => v + 1);
                }}
                disabled={liveDueIds.length === 0}
                className={`rounded-lg px-3 py-1 text-xs font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] disabled:opacity-40 ${
                  effectiveMode === 'due'
                    ? 'bg-[#0F766E] text-white'
                    : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#94A3B8]'
                }`}
              >
                Due ({liveDueIds.length})
              </button>
              <button
                type="button"
                onClick={() => setDeckMode('all')}
                className={`rounded-lg px-3 py-1 text-xs font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                  effectiveMode === 'all'
                    ? 'bg-[#0F766E] text-white'
                    : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#94A3B8]'
                }`}
              >
                All ({subject.flashcards.length})
              </button>
            </div>
          </div>

          <FlashcardDeck
            items={deckItems}
            title={
              effectiveMode === 'due'
                ? `${subject.meta.shortCode} Due Flashcards`
                : `${subject.meta.shortCode} All Flashcards`
            }
          />
        </div>
      )}

      {activeTab === 'mcqs' && (
        <CaseMcqRunner
          items={mcqItems}
          title={`${subject.meta.shortCode} Case MCQs`}
        />
      )}

      {activeTab === 'weak-spots' && (
        <WeakSpotsDrill subjectId={subject.meta.id} />
      )}
    </div>
  );
}
