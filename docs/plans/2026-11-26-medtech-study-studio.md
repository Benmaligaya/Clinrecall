# MedTech Finals Studio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 100% static, offline-ready "Clinical Studio" review web app for a 3rd-year MedTech student studying 5 first-semester majors, deployable to GitHub Pages.

**Architecture:** Vite + React 18 + TypeScript (strict) SPA using `HashRouter` and `base: './'` so GitHub Pages subpath hosting never 404s. Curriculum data is isolated in typed `src/data/subjects/` modules consumed by decoupled Feynman lesson, SM-2 flashcard, clinical case MCQ, Weak Spots recovery, and interactive Framer Motion SVG simulator components, persisted via versioned `localStorage` with JSON snapshot export/import.

**Tech Stack:** Vite, React 18, TypeScript, Tailwind CSS (`darkMode: 'class'`), Framer Motion, React Router (`HashRouter`), Lucide React, Vitest + React Testing Library + jsdom.

**Spec:** `docs/superpowers/specs/2026-11-26-medtech-study-studio-design.md`

## Global Constraints

- 100% static client-side output in `dist/`; `vite.config.ts` MUST set `base: './'`; routing MUST use `HashRouter`.
- Zero runtime external API calls or external audio/font network dependencies that break offline rendering (Web Audio API chime with graceful fallback).
- TypeScript strict mode (`"strict": true`) must pass with zero errors (`npx tsc --noEmit`).
- Static Tailwind class map only (`src/lib/theme.ts`): NEVER use dynamic string interpolation like ``bg-${color}-500``.
- Gizmo-inspired color palette: Light (`#F7F6FB` bg, `#FFFFFF` card, `#E5E0F5` border, `#1A152E` text, `#5B5475` muted), Dark (`#110E1B` charcoal-violet bg, `#1B162B` plum card, `#2E254B` border, `#F8FAFC` text, `#A59EC4` muted), Electric Purple primary (`#7C3AED` / `#8B5CF6`), Mint success (`#10B981`), Coral alert (`#F43F5E`), chunky tactile buttons, XP tracking, and a friendly SVG `LabMascot`.
- Starter curriculum MUST include all 5 majors (`clinical-chemistry`, `hematology`, `clinical-microscopy`, `immunology-serology`, `microbiology`), each with 3 lessons, 10 flashcards, and 5 board-style case MCQs (4 options `A`–`D`, 1 `isCorrect: true`, non-empty `rationale` on every option).
- SM-2 flashcard `'again'` sets `dueAt = now + 10m` and `needsReview = true`; `'hard'` preserves existing `needsReview` without clearing it; only `'good'` or `'easy'` sets `needsReview = false`.
- Missed MCQ sets `weakStreak = 0`; answering right increments `weakStreak` and graduates (`weakStreak = null`, `mastered = true`) only when `weakStreak >= 2`.
- Verification gates after edits: `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build`.

## Review Focus

1. Corrupted `localStorage` JSON or malformed imported backup JSON -> safely falls back to default `StudyState` on boot and rejects invalid imports with an inline error without mutating stored state (tested in Task 2).
2. Flashcard rated `'again'` then `'hard'` -> `needsReview` remains `true` and card stays in Weak Spots until rated `'good'` or `'easy'` (tested in Task 2 & Task 7).
3. Weak-Spot MCQ answered right once (`weakStreak: 1`) then missed again -> resets `weakStreak` back to `0` rather than graduating (tested in Task 2).
4. Curriculum data integrity across all 5 majors -> unique IDs, valid `lessonId` references, 4 options `A`–`D` with exactly 1 correct option and 4 non-empty rationales per MCQ (tested in Tasks 3 & 4).
5. Unknown subject route `#/subject/nonexistent` -> renders accessible "Subject not found" state with navigation back to `#/` rather than throwing (tested in Task 8).

---

### Task 1: Project Scaffolding, GitHub Pages Config & Theme Tokens

**Files:**
- Create: `package.json`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `vite.config.ts`, `tailwind.config.js`, `postcss.config.js`, `eslint.config.js`, `index.html`
- Create: `.github/workflows/deploy.yml`
- Create: `src/index.css`, `src/main.tsx`, `src/App.tsx` (minimal shell)
- Create: `src/data/types.ts`
- Create: `src/lib/theme.ts`
- Test: `src/lib/__tests__/theme.test.ts`

**Interfaces:**
- Produces in `src/data/types.ts`: `SubjectId`, `VisualSimId`, `SubjectAccentKey`, `SubjectMeta`, `LessonUnit`, `Flashcard`, `MCQOption`, `CaseMCQ`, `SubjectModule`, `FlashcardProgress`, `MCQProgress`, `StudyState`, `Rating` (`'again' | 'hard' | 'good' | 'easy'`).
- Produces in `src/lib/theme.ts`: `SUBJECT_THEMES: Record<SubjectAccentKey, SubjectThemeClasses>` with static Tailwind classes (`badge`, `border`, `softBg`, `text`, `ring`, `button`, `progressFill`).

- [ ] **Step 1: Initialize project workspace and install dependencies**
  Create `medtech-finals-studio` package configuration with React 18, Vite, TypeScript (strict), Tailwind CSS, Framer Motion, `react-router-dom`, `lucide-react`, and dev dependencies (`vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`, `eslint`, `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`). Configure `vite.config.ts` with `base: './'` and Vitest (`environment: 'jsdom'`, `setupFiles: './src/test/setup.ts'`).

- [ ] **Step 2: Configure `.github/workflows/deploy.yml` and base styles**
  Create `.github/workflows/deploy.yml` to run `npm ci`, `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build`, and deploy `dist/` via `actions/upload-pages-artifact` + `actions/deploy-pages` on push to `main` and `workflow_dispatch`. Add warm light (`#FAF8F5`) and dark (`#0F1419`) base variables/classes in `src/index.css`.

- [ ] **Step 3: Write the failing test for `SUBJECT_THEMES` and type invariants**
  In `src/lib/__tests__/theme.test.ts`, assert every `SubjectAccentKey` (`amber`, `crimson`, `teal`, `indigo`, `emerald`) maps to non-empty static class strings with no `${` template tokens.

- [ ] **Step 4: Run test to verify it fails**
  Run: `npx vitest run src/lib/__tests__/theme.test.ts`
  Expected: FAIL (`theme.ts` not found).

- [ ] **Step 5: Implement `src/data/types.ts` and `src/lib/theme.ts`**
  Define all exact interfaces from Spec Section 5 & Section 7 in `src/data/types.ts` and static Tailwind token objects in `src/lib/theme.ts`.

- [ ] **Step 6: Verify tests, typecheck, lint, and build**
  Run: `npx vitest run src/lib/__tests__/theme.test.ts && npx tsc --noEmit && npm run lint && npm run build`
  Expected: PASS across all 4 checks and `dist/index.html` emitted with relative `./` paths.

- [ ] **Step 7: Commit**
  ```bash
  git init && git add . && git commit -m "chore: scaffold static Vite studio, GH Pages workflow, types, and theme tokens"
  ```

---

### Task 2: Evidence-Based Study Engine (`srs`, `weakSpots`, `storage`, `usePomodoro`, `StudyContext`)

**Files:**
- Create: `src/lib/srs.ts`
- Create: `src/lib/weakSpots.ts`
- Create: `src/lib/storage.ts`
- Create: `src/hooks/usePomodoro.ts`
- Create: `src/store/StudyContext.tsx`
- Test: `src/lib/__tests__/studyEngine.test.ts`

**Interfaces:**
- Consumes: `FlashcardProgress`, `MCQProgress`, `StudyState`, `Rating`, `SubjectModule` from `src/data/types.ts`.
- Produces in `src/lib/srs.ts`: `scheduleFlashcard(prev: FlashcardProgress | undefined, rating: Rating, now?: number): FlashcardProgress`, `formatIntervalPreview(prev: FlashcardProgress | undefined, rating: Rating): string`, `isFlashcardDue(progress: FlashcardProgress | undefined, now?: number): boolean`.
- Produces in `src/lib/weakSpots.ts`: `recordMcqAttempt(prev: MCQProgress | undefined, isCorrect: boolean): MCQProgress`, `getWeakSpotItems(subjects: SubjectModule[], state: StudyState): WeakSpotItem[]`.
- Produces in `src/lib/storage.ts`: `STORAGE_KEY = 'medtech_studio_state_v1'`, `createDefaultState(): StudyState`, `loadStudyState(): StudyState`, `saveStudyState(state: StudyState): void`, `exportBackupJson(state: StudyState, date?: Date): { filename: string; content: string }`, `parseAndValidateBackup(rawJson: string): { ok: true; state: StudyState } | { ok: false; error: string }`.
- Produces in `src/hooks/usePomodoro.ts`: `usePomodoro(onFocusComplete: () => void)` returning `{ mode, secondsLeft, isRunning, muted, toggleRun, reset, switchMode, toggleMute }`.
- Produces in `src/store/StudyContext.tsx`: `StudyProvider`, `useStudy()`.

- [ ] **Step 1: Write failing tests in `src/lib/__tests__/studyEngine.test.ts`**
  Cover:
  - `test_srs_again_sets_10m_and_needs_review`: `'again'` sets `repetitions=0`, `dueAt=now+600_000`, `needsReview=true`.
  - `test_srs_hard_does_not_clear_needs_review`: rating `'again'` then `'hard'` keeps `needsReview=true`; rating `'good'` or `'easy'` clears `needsReview=false`.
  - `test_srs_interval_progression`: `'good'` progresses `1d -> 6d -> round(6 * easeFactor)`.
  - `test_weak_spots_mcq_lifecycle`: wrong sets `weakStreak=0`; 1st right sets `weakStreak=1` (still weak); miss resets `weakStreak=0`; two consecutive rights graduate (`weakStreak=null`, `mastered=true`).
  - `test_storage_corrupted_localstorage_fallback`: invalid JSON in `localStorage` returns `createDefaultState()` without throwing.
  - `test_backup_validation_rejects_malformed_and_accepts_valid`: rejects wrong `version`, non-object `flashcards`, and round-trips valid `exportBackupJson` output.

- [ ] **Step 2: Run tests to verify failure**
  Run: `npx vitest run src/lib/__tests__/studyEngine.test.ts`
  Expected: FAIL (modules missing).

- [ ] **Step 3: Implement `srs.ts`, `weakSpots.ts`, `storage.ts`, `usePomodoro.ts`, and `StudyContext.tsx`**
  Implement exact SM-2, Weak Spots recovery, snapshot validation, Web Audio API gentle chime (guarded when `AudioContext` is absent), and React context syncing `<html>.classList.toggle('dark', state.theme === 'dark')`.

- [ ] **Step 4: Run tests, typecheck, and lint**
  Run: `npx vitest run src/lib/__tests__/studyEngine.test.ts && npx tsc --noEmit && npm run lint`
  Expected: PASS.

- [ ] **Step 5: Commit**
  ```bash
  git add src/lib/ src/hooks/ src/store/ && git commit -m "feat: implement SM-2 SRS, weak spots engine, storage backup, and study context"
  ```

---

### Task 3: Curriculum Data — Clinical Chemistry 1 & Hematology 1

**Files:**
- Create: `src/data/validate.ts`
- Create: `src/data/subjects/clinical-chemistry.ts`
- Create: `src/data/subjects/hematology.ts`
- Test: `src/data/subjects/__tests__/curriculum-part1.test.ts`

**Interfaces:**
- Consumes: `SubjectModule` from `src/data/types.ts`.
- Produces in `src/data/validate.ts`: `validateSubjectModule(mod: SubjectModule): string[]` (returns list of violation strings; empty array means valid).
- Produces: `clinicalChemistrySubject: SubjectModule`, `hematologySubject: SubjectModule`.

- [ ] **Step 1: Write failing validation tests in `src/data/subjects/__tests__/curriculum-part1.test.ts`**
  Assert `validateSubjectModule` catches malformed MCQs (e.g., 2 correct answers or empty rationale), and assert both `clinicalChemistrySubject` and `hematologySubject` pass `validateSubjectModule`, with `lessons.length === 3`, `flashcards.length === 10`, `mcqs.length === 5`, unique IDs, and valid `lessonId` references.

- [ ] **Step 2: Run test to verify failure**
  Run: `npx vitest run src/data/subjects/__tests__/curriculum-part1.test.ts`
  Expected: FAIL.

- [ ] **Step 3: Implement `validate.ts`, `clinical-chemistry.ts`, and `hematology.ts`**
  Author rich, board-accurate 3rd-year MedTech content:
  - Clinical Chemistry 1 (`amber`, `spectrophotometry`): Beer-Lambert Law & Spectrophotometry; Carbohydrate Metabolism & OGTT/HbA1c; Clinical Enzymology (AST/ALT, ALP, CK-MB/Troponin).
  - Hematology 1 (`crimson`, `rbc-coagulation`): Erythropoiesis & RBC Indices (MCV/MCH/MCHC/RDW); Microcytic vs. Macrocytic Anemias & Hemoglobinopathies; Hemostasis & Coagulation Cascade (PT/INR vs. aPTT).

- [ ] **Step 4: Verify tests and typecheck**
  Run: `npx vitest run src/data/subjects/__tests__/curriculum-part1.test.ts && npx tsc --noEmit`
  Expected: PASS.

- [ ] **Step 5: Commit**
  ```bash
  git add src/data/ && git commit -m "feat: add Clinical Chemistry 1 and Hematology 1 curriculum data and validator"
  ```

---

### Task 4: Curriculum Data — Microscopy, Immunology & Microbiology + Registry

**Files:**
- Create: `src/data/subjects/clinical-microscopy.ts`
- Create: `src/data/subjects/immunology-serology.ts`
- Create: `src/data/subjects/microbiology.ts`
- Create: `src/data/subjects/index.ts`
- Test: `src/data/subjects/__tests__/curriculum-all.test.ts`

**Interfaces:**
- Consumes: `SubjectModule` from `src/data/types.ts`, `validateSubjectModule` from `src/data/validate.ts`, and all 5 subject modules.
- Produces in `src/data/subjects/index.ts`: `SUBJECTS: SubjectModule[]`, `getSubjectById(id: string): SubjectModule | undefined`, `getAllFlashcards()`, `getAllMcqs()`.

- [ ] **Step 1: Write failing test in `src/data/subjects/__tests__/curriculum-all.test.ts`**
  Assert `SUBJECTS` has length 5, no duplicate IDs across all lessons/flashcards/MCQs globally, every subject passes `validateSubjectModule` with `3` lessons, `10` flashcards, `5` MCQs (`50` flashcards & `25` MCQs total), and `getSubjectById('unknown')` returns `undefined`.

- [ ] **Step 2: Run test to verify failure**
  Run: `npx vitest run src/data/subjects/__tests__/curriculum-all.test.ts`
  Expected: FAIL.

- [ ] **Step 3: Implement the 3 remaining subject modules and `src/data/subjects/index.ts`**
  - Clinical Microscopy (`teal`, `urinalysis-sediment`): Physical/Chemical Dipstick Analysis; Microscopic Urine Sediment & Casts; Urine Crystals by pH & Renal Profiles.
  - Immunology & Serology (`indigo`, `elisa-hook`): Ag-Ab Kinetics & Zone of Equivalence; Immunoassays (ELISA, IFA, Agglutination); Complement & Hypersensitivity.
  - Microbiology / Bacteriology (`emerald`, `gram-biochem`): Gram Stain & Cell Wall Architecture; Gram-Positive Cocci (Catalase, Coagulase, Hemolysis); Enterobacterales & Non-Fermenters (TSI, IMViC, Oxidase).

- [ ] **Step 4: Verify all tests, typecheck, and lint**
  Run: `npx vitest run && npx tsc --noEmit && npm run lint`
  Expected: PASS.

- [ ] **Step 5: Commit**
  ```bash
  git add src/data/ && git commit -m "feat: add Microscopy, Immunology, Microbiology curricula and subject registry"
  ```

---

### Task 5: Interactive SVG Simulators — Part 1 (ClinChem, Hematology, Microscopy)

**Files:**
- Create: `src/components/simulators/SpectrophotometrySim.tsx`
- Create: `src/components/simulators/RbcCoagulationSim.tsx`
- Create: `src/components/simulators/UrinalysisSedimentSim.tsx`
- Test: `src/components/simulators/__tests__/simulators-part1.test.tsx`

**Interfaces:**
- Produces:
  - `SpectrophotometrySim({ initialPreset?: string })`
  - `RbcCoagulationSim({ initialPreset?: string })`
  - `UrinalysisSedimentSim({ initialPreset?: string })`

- [ ] **Step 1: Write failing component interaction tests in `src/components/simulators/__tests__/simulators-part1.test.tsx`**
  Assert:
  - `SpectrophotometrySim`: changing concentration updates Absorbance (`A`) & `%T` readout; switching to Michaelis-Menten tab displays `Vmax`/`Km` controls.
  - `RbcCoagulationSim`: switching to Microcytic/Hypochromic updates MCV < 80 fL readout; switching to Coagulation tab and toggling Factor VIII highlights prolonged `aPTT` with normal `PT`.
  - `UrinalysisSedimentSim`: selecting `Acute Bacterial UTI` updates dipstick indicators (`LE +`, `Nitrite +`) and microscopic view caption.

- [ ] **Step 2: Run tests to verify failure**
  Run: `npx vitest run src/components/simulators/__tests__/simulators-part1.test.tsx`
  Expected: FAIL.

- [ ] **Step 3: Implement `SpectrophotometrySim.tsx`, `RbcCoagulationSim.tsx`, and `UrinalysisSedimentSim.tsx`**
  Build crisp Framer Motion animated `<svg>` simulators with clear interactive controls, accessible labels, and light/dark mode contrast.

- [ ] **Step 4: Run tests, typecheck, and lint**
  Run: `npx vitest run src/components/simulators/__tests__/simulators-part1.test.tsx && npx tsc --noEmit && npm run lint`
  Expected: PASS.

- [ ] **Step 5: Commit**
  ```bash
  git add src/components/simulators/ && git commit -m "feat: build Spectrophotometry, RBC/Coagulation, and Urinalysis SVG simulators"
  ```

---

### Task 6: Interactive SVG Simulators — Part 2 (Immunology, Microbiology) & `SimulatorRenderer`

**Files:**
- Create: `src/components/simulators/ElisaHookSim.tsx`
- Create: `src/components/simulators/GramBiochemSim.tsx`
- Create: `src/components/simulators/SimulatorRenderer.tsx`
- Test: `src/components/simulators/__tests__/simulators-part2.test.tsx`

**Interfaces:**
- Consumes: `VisualSimId` from `src/data/types.ts` and all 5 simulator components.
- Produces: `ElisaHookSim({ initialPreset?: string })`, `GramBiochemSim({ initialPreset?: string })`, `SimulatorRenderer({ simId: VisualSimId; preset?: string })`.

- [ ] **Step 1: Write failing interaction tests in `src/components/simulators/__tests__/simulators-part2.test.tsx`**
  Assert:
  - `ElisaHookSim`: advancing ELISA steps reveals substrate color change; switching to Zone of Equivalence and setting low dilution/high antibody titer labels `Prozone (False Negative)`.
  - `GramBiochemSim`: stepping through `Decolorizer` differentiates Gram+ (`Purple`) vs Gram- (`Colorless`), and `Safranin` turns Gram- `Pink/Red`; Biochemical Bench toggles Catalase `Bubbling (+)`.
  - `SimulatorRenderer`: renders the matching simulator for all 5 `VisualSimId` values.

- [ ] **Step 2: Run tests to verify failure**
  Run: `npx vitest run src/components/simulators/__tests__/simulators-part2.test.tsx`
  Expected: FAIL.

- [ ] **Step 3: Implement `ElisaHookSim.tsx`, `GramBiochemSim.tsx`, and `SimulatorRenderer.tsx`**
  Use Framer Motion transitions for antibody binding, color development, stain retention, and reagent reactions.

- [ ] **Step 4: Run tests, typecheck, and lint**
  Run: `npx vitest run src/components/simulators/__tests__/simulators-part2.test.tsx && npx tsc --noEmit && npm run lint`
  Expected: PASS.

- [ ] **Step 5: Commit**
  ```bash
  git add src/components/simulators/ && git commit -m "feat: build ELISA/Hook and Gram/Biochem SVG simulators and SimulatorRenderer"
  ```

---

### Task 7: Core Study Mode Components & Celebration Flow

**Files:**
- Create: `src/components/study/LabMascot.tsx`
- Create: `src/components/study/CompletionCelebration.tsx`
- Create: `src/components/study/LessonView.tsx`
- Create: `src/components/study/FlashcardDeck.tsx`
- Create: `src/components/study/CaseMcqRunner.tsx`
- Create: `src/components/study/WeakSpotsDrill.tsx`
- Test: `src/components/study/__tests__/studyComponents.test.tsx`

**Interfaces:**
- Consumes: `useStudy()` from `StudyContext.tsx`, `SimulatorRenderer`, `SUBJECT_THEMES`, `formatIntervalPreview`.
- Produces:
  - `LessonView({ subject: SubjectModule })`
  - `FlashcardDeck({ items: Array<{ card: Flashcard; subject: SubjectMeta }>; title: string })`
  - `CaseMcqRunner({ items: Array<{ mcq: CaseMCQ; subject: SubjectMeta }>; title: string })`
  - `WeakSpotsDrill({ subjectId?: SubjectId })`
  - `CompletionCelebration({ title: string; subtitle: string; stats: Array<{ label: string; value: string }>; onRestart?: () => void; backToDashboard?: boolean })`
  - `LabMascot({ mood?: 'happy' | 'excited' | 'encourage'; size?: 'sm' | 'md' | 'lg' })`

- [ ] **Step 1: Write failing tests in `src/components/study/__tests__/studyComponents.test.tsx`**
  Assert:
  - `FlashcardDeck`: flipping card reveals `back` and 4 SM-2 buttons; pressing `Again` re-queues card in current session and sets `needsReview=true`; pressing `Hard` keeps `needsReview=true`; finishing all cards shows `CompletionCelebration`.
  - `CaseMcqRunner`: selecting an option immediately reveals all 4 rationales (correct + distractors).
  - `WeakSpotsDrill`: displays both missed MCQs (`0/2`) and `'again'` flashcards; answering MCQ right once updates badge to `1/2` and shows "Start Next Recovery Round" until cleared to `0`, then renders `CompletionCelebration`.

- [ ] **Step 2: Run tests to verify failure**
  Run: `npx vitest run src/components/study/__tests__/studyComponents.test.tsx`
  Expected: FAIL.

- [ ] **Step 3: Implement all 5 study components**
  Include keyboard shortcuts in `FlashcardDeck` (`Space` to flip, `1`–`4` to rate when flipped, ignored while typing in inputs), subject accent badge pills for cross-subject reuse, and smooth Framer Motion 3D card flip.

- [ ] **Step 4: Run tests, typecheck, and lint**
  Run: `npx vitest run src/components/study/__tests__/studyComponents.test.tsx && npx tsc --noEmit && npm run lint`
  Expected: PASS.

- [ ] **Step 5: Commit**
  ```bash
  git add src/components/study/ && git commit -m "feat: add LessonView, 3D FlashcardDeck, CaseMcqRunner, WeakSpotsDrill, and Celebration"
  ```

---

### Task 8: Studio Shell, Pomodoro Widget, Backup Modal, Pages & Full Integration

**Files:**
- Create: `src/components/layout/StudioHeader.tsx`
- Create: `src/components/layout/BackupModal.tsx`
- Create: `src/pages/DashboardPage.tsx`
- Create: `src/pages/SubjectWorkspacePage.tsx`
- Create: `src/pages/GlobalFlashcardsPage.tsx`
- Create: `src/pages/GlobalWeakSpotsPage.tsx`
- Modify: `src/App.tsx`, `src/main.tsx`
- Test: `src/pages/__tests__/appIntegration.test.tsx`

**Interfaces:**
- Consumes: `StudyProvider`, `useStudy`, `usePomodoro`, `SUBJECTS`, `getSubjectById`, study mode components.
- Produces: Full routed app (`#/`, `#/subject/:subjectId`, `#/flashcards`, `#/weak-spots`, plus fallback).

- [ ] **Step 1: Write failing integration tests in `src/pages/__tests__/appIntegration.test.tsx`**
  Assert:
  - Dashboard renders all 5 subjects (`Clinical Chemistry 1`, `Hematology 1`, `Clinical Microscopy`, `Immunology & Serology`, `Microbiology / Bacteriology`) and global Due/Weak Spots counts.
  - Clicking theme toggle toggles `'dark'` class on `document.documentElement` and persists to `localStorage`.
  - Navigating to `#/subject/unknown-id` renders `"Subject not found"` with a link back to `#/`.
  - `BackupModal` rejects malformed JSON with an inline error and applies valid backup JSON only after user confirmation.
  - Pomodoro header widget toggles Play/Pause and switches Focus (`25:00`) / Break (`05:00`).

- [ ] **Step 2: Run tests to verify failure**
  Run: `npx vitest run src/pages/__tests__/appIntegration.test.tsx`
  Expected: FAIL.

- [ ] **Step 3: Implement `StudioHeader.tsx`, `BackupModal.tsx`, the 4 pages, and wire `HashRouter` in `src/App.tsx`**
  Ensure warm paper light mode & dark mode styling, responsive layout, clean subject tab switching (`Lessons`, `Flashcards`, `Case MCQs`, `Weak Spots`), and Pomodoro completion toast/banner.

- [ ] **Step 4: Run complete verification gate**
  Run: `npx tsc --noEmit && npm run lint && npx vitest run && npm run build`
  Expected: Zero TypeScript errors, zero lint errors, all unit/component/integration tests passing, and clean static `dist/` build.

- [ ] **Step 5: Commit and finalize `HANDOFF.md`**
  Update `HANDOFF.md` with setup, verification results, how to add lecture notes in `src/data/subjects/`, and GitHub Pages deployment steps, then commit:
  ```bash
  git add src/ HANDOFF.md && git commit -m "feat: complete MedTech Finals Studio UI, routing, Pomodoro, and backup modal"
  ```
