import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { SubjectModule } from '../../data/types';
import { getAvailableCases, getLocalStudyDay } from '../../lib/dailyCases';
import { useStudy } from '../../store/StudyContext';
import { CaseMcqRunner } from './CaseMcqRunner';

interface DailyCaseQuizProps {
  subjects: readonly SubjectModule[];
  title: string;
  batchSize: number;
}

export function DailyCaseQuiz(props: DailyCaseQuizProps) {
  const { stateVersion } = useStudy();
  const [day, setDay] = useState(getLocalStudyDay);
  const [activeDay, setActiveDay] = useState(getLocalStudyDay);
  const [batch, setBatch] = useState(0);

  useEffect(() => {
    let midnightTimer: number;
    const refreshDay = () => {
      if (document.hidden) return;
      const now = new Date();
      setDay(getLocalStudyDay(now));
      const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      window.clearTimeout(midnightTimer);
      midnightTimer = window.setTimeout(refreshDay, nextMidnight.getTime() - now.getTime());
    };
    refreshDay();
    window.addEventListener('focus', refreshDay);
    document.addEventListener('visibilitychange', refreshDay);
    return () => {
      window.clearTimeout(midnightTimer);
      window.removeEventListener('focus', refreshDay);
      document.removeEventListener('visibilitychange', refreshDay);
    };
  }, []);

  return (
    <DailyCaseBatch
      {...props}
      key={`${activeDay}:${batch}:${stateVersion}`}
      offset={activeDay * props.batchSize}
      onNextSet={() => {
        setActiveDay(day);
        setBatch((current) => current + 1);
      }}
    />
  );
}

function DailyCaseBatch({
  subjects,
  title,
  batchSize,
  offset,
  onNextSet,
}: DailyCaseQuizProps & { offset: number; onNextSet: () => void }) {
  const { state } = useStudy();
  const [set] = useState(() => {
    const available = getAvailableCases(subjects, state.mcqs, offset);
    return { ...available, items: available.items.slice(0, batchSize) };
  });
  const available = useMemo(
    () => getAvailableCases(subjects, state.mcqs),
    [subjects, state.mcqs]
  );

  if (set.items.length === 0) {
    return (
      <section className="studio-card mx-auto max-w-2xl space-y-3 p-6 text-center sm:p-8">
        <h2 className="text-xl font-extrabold">You’ve answered every case</h2>
        <p className="text-sm text-[#5B5475] dark:text-[#A59EC4]">
          You finished the main and reserve questions. You can review any cases you missed in Weak Spots.
        </p>
        <Link to="/weak-spots" className="btn-tactile-primary mt-2">
          Review Weak Spots
        </Link>
      </section>
    );
  }

  const completionAction = available.items.length > 0
    ? {
        label: available.reserve && !set.reserve ? 'Start Reserve Questions' : 'Start Next Set',
        onClick: onNextSet,
      }
    : null;

  return (
    <CaseMcqRunner
      items={set.items}
      title={set.reserve ? `${title} · Reserve Questions` : title}
      completionAction={completionAction}
    />
  );
}
