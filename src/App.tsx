import { Suspense, lazy } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { StudioHeader } from './components/layout/StudioHeader';
import { DashboardPage } from './pages/DashboardPage';
import { StudyProvider } from './store/StudyContext';

const SubjectWorkspacePage = lazy(() =>
  import('./pages/SubjectWorkspacePage').then((m) => ({ default: m.SubjectWorkspacePage }))
);
const GlobalQuizPage = lazy(() =>
  import('./pages/GlobalQuizPage').then((m) => ({ default: m.GlobalQuizPage }))
);
const LabShiftPage = lazy(() =>
  import('./pages/LabShiftPage').then((m) => ({ default: m.LabShiftPage }))
);
const GlobalFlashcardsPage = lazy(() =>
  import('./pages/GlobalFlashcardsPage').then((m) => ({ default: m.GlobalFlashcardsPage }))
);
const GlobalWeakSpotsPage = lazy(() =>
  import('./pages/GlobalWeakSpotsPage').then((m) => ({ default: m.GlobalWeakSpotsPage }))
);

function PageLoadingFallback() {
  return (
    <div
      role="status"
      className="studio-card mx-auto max-w-2xl p-8 text-center text-sm font-semibold text-[#5B5475] dark:text-[#A59EC4]"
    >
      Loading study module...
    </div>
  );
}

/**
 * Root application shell with persistent StudyContext, HashRouter static navigation, and Gizmo-inspired theme.
 */
export function App() {
  return (
    <StudyProvider>
      <HashRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <div className="min-h-screen bg-[#F7F6FB] text-[#1A152E] transition-colors dark:bg-[#110E1B] dark:text-[#F8FAFC]">
          <StudioHeader />
          <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
            <Suspense fallback={<PageLoadingFallback />}>
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route
                  path="/subject/:subjectId"
                  element={<SubjectWorkspacePage />}
                />
                <Route path="/quiz" element={<GlobalQuizPage mode="cases" />} />
                <Route path="/true-false" element={<GlobalQuizPage mode="true-false" />} />
                <Route path="/multiple-choice" element={<GlobalQuizPage mode="multiple-choice" />} />
                <Route path="/lab-shift" element={<LabShiftPage />} />
                <Route path="/flashcards" element={<GlobalFlashcardsPage />} />
                <Route path="/weak-spots" element={<GlobalWeakSpotsPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </main>
        </div>
      </HashRouter>
    </StudyProvider>
  );
}

export default App;
