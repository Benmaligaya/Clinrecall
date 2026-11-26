import { HashRouter, Route, Routes } from 'react-router-dom';

function StudioShellPlaceholder() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 py-12 text-center">
      <div className="studio-card max-w-lg p-8 shadow-sm">
        <span className="inline-block rounded-full bg-[#7C3AED]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#A59EC4]">
          Clinical Studio
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight">
          MedTech Finals Studio
        </h1>
        <p className="mt-2 text-sm text-[#5B5475] dark:text-[#A59EC4]">
          Offline-ready active recall workbench for 3rd-year Medical Technology finals.
        </p>
      </div>
    </main>
  );
}

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="*" element={<StudioShellPlaceholder />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
