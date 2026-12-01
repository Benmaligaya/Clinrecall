import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Layers,
  ListChecks,
  ShieldAlert,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { DailyCaseQuiz } from '../components/study/DailyCaseQuiz';
import { FlashcardDeck } from '../components/study/FlashcardDeck';
import { LabMascot } from '../components/study/LabMascot';
import { LessonView } from '../components/study/LessonView';
import { WeakSpotsDrill } from '../components/study/WeakSpotsDrill';
import { getSubjectById } from '../data/subjects';
import { getAvailableCases } from '../lib/dailyCases';
import { isFlashcardDue } from '../lib/srs';
import { SUBJECT_THEMES } from '../lib/theme';
import { getWeakSpotItems } from '../lib/weakSpots';
import { useStudy } from '../store/StudyContext';

type WorkspaceTab =
  | 'lessons'
  | 'flashcards'
  | 'mcqs'
  | 'true-false'
  | 'multiple-choice'
  | 'weak-spots';
type SubjectDeckMode = 'due' | 'all';

/**
 * Subject workspace hosting Lessons (with simulators), Flashcards, Case MCQs, and Subject Weak Spots.
 */
export function SubjectWorkspacePage() {
  const { subjectId } = useParams<{ subjectId: string }>();
  const { state, stateVersion } = useStudy();
  const isUploadedPdfTopic = Boolean(subjectId?.startsWith('uploaded-pdf'));
  const [activeTab, setActiveTab] = useState<WorkspaceTab>(() =>
    isUploadedPdfTopic ? 'lessons' : 'mcqs'
  );
  const [deckMode, setDeckMode] = useState<SubjectDeckMode>('due');
  const [queueSeedVersion, setQueueSeedVersion] = useState<number>(0);

  const subject = subjectId ? getSubjectById(subjectId) : undefined;
  const subjectList = useMemo(() => (subject ? [subject] : []), [subject]);

  useEffect(() => {
    setActiveTab(subjectId?.startsWith('uploaded-pdf') ? 'lessons' : 'mcqs');
    setDeckMode('due');
    setQueueSeedVersion((v) => v + 1);
  }, [subjectId]);

  const liveDueIds = useMemo(() => {
    if (!subject) return [];
    return subject.flashcards
      .filter((card) => isFlashcardDue(state.flashcards[card.id]))
      .map((card) => card.id);
  }, [state.flashcards, subject]);

  // Snapshot the active deck queue per subject/mode/explicit refresh/backup restore so rating cards does not reset deck progress mid-session.
  const [snapshotDueIds, setSnapshotDueIds] = useState<string[]>(() => liveDueIds);

  useEffect(() => {
    setSnapshotDueIds(liveDueIds);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subjectId, deckMode, queueSeedVersion, stateVersion]);

  const subjectWeakCount = useMemo(
    () => (subject ? getWeakSpotItems(subjectList, state).length : 0),
    [state, subject, subjectList]
  );

  const availableCaseCount = useMemo(
    () => (subject ? getAvailableCases(subjectList, state.mcqs, 0, 'cases').items.length : 0),
    [state.mcqs, subject, subjectList]
  );

  const availableTfCount = useMemo(
    () => (subject ? getAvailableCases(subjectList, state.mcqs, 0, 'true-false').items.length : 0),
    [state.mcqs, subject, subjectList]
  );

  const availableMcCount = useMemo(
    () =>
      subject
        ? getAvailableCases(subjectList, state.mcqs, 0, 'multiple-choice').items.length
        : 0,
    [state.mcqs, subject, subjectList]
  );

  if (!subject) {
    return (
      <div className="studio-card mx-auto max-w-xl p-8 text-center">
        <div className="flex justify-center">
          <LabMascot mood="encourage" size="lg" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-[#1A152E] dark:text-[#F8FAFC]">
          Subject not found
        </h1>
        <p className="mt-2 text-sm text-[#5B5475] dark:text-[#A59EC4]">
          We could not find a MedTech curriculum module matching &ldquo;{subjectId ?? ''}&rdquo;.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="btn-tactile-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const theme = SUBJECT_THEMES[subject.meta.accent];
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

  const tabs: Array<{
    id: WorkspaceTab;
    label: string;
    badge?: string;
    icon: typeof BookOpen;
  }> = [
    {
      id: 'mcqs',
      label: 'Case MCQs',
      badge: `${availableCaseCount}`,
      icon: ClipboardList,
    },
    {
      id: 'true-false',
      label: 'True or False',
      badge: `${availableTfCount > 0 ? availableTfCount : (subject.trueFalse?.length ?? 0)}`,
      icon: CheckCircle2,
    },
    {
      id: 'multiple-choice',
      label: 'Multiple Choice',
      badge: `${availableMcCount > 0 ? availableMcCount : (subject.multipleChoice?.length ?? 0)}`,
      icon: ListChecks,
    },
    {
      id: 'lessons',
      label: 'Lessons',
      badge: `${lessonsDone}/${subject.lessons.length}`,
      icon: BookOpen,
    },
    {
      id: 'flashcards',
      label: 'Flashcards (optional)',
      badge: `${liveDueIds.length} due`,
      icon: Layers,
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
      <section className={`studio-card p-6 ${theme.border}`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B5475] hover:text-[#7C3AED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] dark:text-[#A59EC4] dark:hover:text-[#C4B5FD]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Dashboard
            </Link>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${theme.badge}`}
              >
                {subject.meta.shortCode}
              </span>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#1A152E] dark:text-[#F8FAFC]">
                {subject.meta.name}
              </h1>
            </div>
            <p className="mt-1.5 text-sm text-[#5B5475] dark:text-[#A59EC4]">
              {subject.meta.tagline} ·{' '}
              <span className={`font-semibold ${theme.text}`}>
                {subject.meta.examFocus}
              </span>
            </p>
          </div>

          <LabMascot mood="happy" size="md" />
        </div>

        {/* 4 Mode Tabs */}
        <div
          role="tablist"
          aria-label={`${subject.meta.name} study modes`}
          className="mt-6 flex flex-wrap gap-2 border-t border-[#E5E0F5] pt-4 dark:border-[#2E254B]"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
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
                className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 ${theme.ring} ${
                  active
                    ? 'border-[#7C3AED] bg-[#7C3AED] text-white shadow-sm'
                    : 'border-[#E5E0F5] bg-[#F7F6FB] text-[#1A152E] hover:bg-white dark:border-[#2E254B] dark:bg-[#110E1B] dark:text-[#F8FAFC] dark:hover:bg-[#241D38]'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-white text-[#5B5475] dark:bg-[#1B162B] dark:text-[#A59EC4]'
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
          <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5E0F5] bg-white px-4 py-3 dark:border-[#2E254B] dark:bg-[#1B162B]">
            <span className="text-xs font-semibold text-[#5B5475] dark:text-[#A59EC4]">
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
                className={`rounded-xl px-3 py-1 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] disabled:opacity-40 ${
                  effectiveMode === 'due'
                    ? 'bg-[#7C3AED] text-white'
                    : 'bg-[#F7F6FB] text-[#5B5475] dark:bg-[#110E1B] dark:text-[#A59EC4]'
                }`}
              >
                Due ({liveDueIds.length})
              </button>
              <button
                type="button"
                onClick={() => setDeckMode('all')}
                className={`rounded-xl px-3 py-1 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                  effectiveMode === 'all'
                    ? 'bg-[#7C3AED] text-white'
                    : 'bg-[#F7F6FB] text-[#5B5475] dark:bg-[#110E1B] dark:text-[#A59EC4]'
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
        <DailyCaseQuiz
          key={`${subject.meta.id}:cases`}
          subjects={subjectList}
          title={`${subject.meta.shortCode} Case MCQs`}
          batchSize={4}
          mode="cases"
        />
      )}

      {activeTab === 'true-false' && (
        <DailyCaseQuiz
          key={`${subject.meta.id}:tf`}
          subjects={subjectList}
          title={`${subject.meta.shortCode} True or False`}
          batchSize={Math.max(4, subject.trueFalse?.length ?? 0)}
          mode="true-false"
        />
      )}

      {activeTab === 'multiple-choice' && (
        <DailyCaseQuiz
          key={`${subject.meta.id}:mc`}
          subjects={subjectList}
          title={`${subject.meta.shortCode} Multiple Choice`}
          batchSize={Math.max(4, subject.multipleChoice?.length ?? 0)}
          mode="multiple-choice"
        />
      )}

      {activeTab === 'weak-spots' && (
        <WeakSpotsDrill subjectId={subject.meta.id} />
      )}
    </div>
  );
}
