import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { StudioHeader } from './components/layout/StudioHeader';
import { DashboardPage } from './pages/DashboardPage';
import { GlobalFlashcardsPage } from './pages/GlobalFlashcardsPage';
import { GlobalQuizPage } from './pages/GlobalQuizPage';
import { GlobalWeakSpotsPage } from './pages/GlobalWeakSpotsPage';
import { SubjectWorkspacePage } from './pages/SubjectWorkspacePage';
import { StudyProvider } from './store/StudyContext';

/**
 * Root application shell with persistent StudyContext, HashRouter static navigation, and Gizmo-inspired theme.
 */
export function App() {
  return (
    <StudyProvider>
      <HashRouter>
        <div className="min-h-screen bg-[#F7F6FB] text-[#1A152E] transition-colors dark:bg-[#110E1B] dark:text-[#F8FAFC]">
          <StudioHeader />
          <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route
                path="/subject/:subjectId"
                element={<SubjectWorkspacePage />}
              />
              <Route path="/quiz" element={<GlobalQuizPage />} />
              <Route path="/flashcards" element={<GlobalFlashcardsPage />} />
              <Route path="/weak-spots" element={<GlobalWeakSpotsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </HashRouter>
    </StudyProvider>
  );
}

export default App;
