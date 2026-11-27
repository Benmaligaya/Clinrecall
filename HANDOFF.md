# MedTech Finals Studio — Project Handoff

**Status:** Complete — All 8 Implementation Tasks & Verification Gates Passing  
**Target Directory:** `C:\Users\benma\.gemini\antigravity\scratch\medtech-finals-studio`

---

## Key Documents
- **Design Specification:** [2026-11-26-medtech-study-studio-design.md](docs/superpowers/specs/2026-11-26-medtech-study-studio-design.md)
- **Implementation Plan:** [2026-11-26-medtech-study-studio.md](docs/plans/2026-11-26-medtech-study-studio.md)

---

## Milestone Progress
- [x] Phase 1: Brainstorming & Technical Architecture
- [x] Formal Design Spec + Builder Check Review
- [x] Modular Implementation Plan (`docs/plans/`)
- [x] Task 1: Project Scaffolding, GH Pages Config & Theme Tokens
- [x] Task 2: Study Engine (`srs`, `weakSpots`, `storage`, `usePomodoro`, `StudyContext`)
- [x] Task 3: Curriculum Data — Clinical Chemistry 1 & Hematology 1
- [x] Task 4: Curriculum Data — Microscopy, Immunology, Microbiology & Registry
- [x] Task 5: Interactive SVG Simulators — Part 1
- [x] Task 6: Interactive SVG Simulators — Part 2 & `SimulatorRenderer`
- [x] Task 7: Core Study Mode Components & Celebration Flow
- [x] Task 8: Studio Shell, Pomodoro, Backup Modal, Pages & Full Integration

---

## Local Setup & Development

On Windows PowerShell, invoke `npm.cmd` and `npx.cmd`:

1. **Install dependencies:**
   ```powershell
   npm.cmd install
   ```
2. **Start local dev server (HMR):**
   ```powershell
   npm.cmd run dev
   ```
3. **Preview production bundle locally:**
   ```powershell
   npm.cmd run preview
   ```

---

## Verification Gate

Run all four checks before committing or deploying:

```powershell
npx.cmd tsc --noEmit
npm.cmd run lint
npm.cmd test
npm.cmd run build
```

---

## Adding or Editing Lecture Notes & Curriculum Data

All curriculum content lives in typed TypeScript modules under `src/data/subjects/` (`clinical-chemistry.ts`, `hematology.ts`, `clinical-microscopy.ts`, `immunology-serology.ts`, `microbiology.ts`, and `uploaded-pdf.ts`), registered in `src/data/subjects/index.ts`.

1. **Edit or add entries** in the relevant `src/data/subjects/*.ts` file following the interfaces in `src/data/types.ts`:
   - `lessons`: `id`, `title`, `estimatedMinutes`, `feynmanSummary`, `labPrinciple`, `clinicalCorrelation`, `visualSimId` (`'spectrophotometry' | 'rbc-coagulation' | 'urinalysis-sediment' | 'elisa-hook' | 'gram-biochem'`), optional `visualPreset`, and non-empty `highYieldPearls`.
   - `flashcards`: `id`, `lessonId` (must match a lesson in the same module), `front`, `back`, optional `mnemonic`, and non-empty `tags`.
   - `mcqs`: `id`, `lessonId`, `vignette`, optional `labValues`, `question`, and `options` (exactly 4 options `'A'`–`'D'`, non-empty `text` and `rationale` on each, and exactly 1 option with `isCorrect: true`).
2. **Respect `validateSubjectModule` (`src/data/validate.ts`) invariants:**
   - Every required string field and array (`highYieldPearls`, `tags`) must be non-empty.
   - All `lesson.id`, `flashcard.id`, and `mcq.id` values must be globally unique across all 5 subjects.
   - Every `lessonId` foreign key on flashcards and MCQs must exist in that module's `lessons`.
   - Every MCQ must have all 4 option IDs (`'A'`, `'B'`, `'C'`, `'D'`) and exactly one `isCorrect: true`.
3. **Respect `curriculum-all.test.ts` (`src/data/subjects/__tests__/curriculum-all.test.ts`) invariants:**
   - Every subject must cover all four correct option letters `'A'`, `'B'`, `'C'`, and `'D'` across its MCQs.
   - `curriculum-all.test.ts` currently asserts exact starter counts (3 lessons, 10 flashcards, and 12 Case MCQs per subject across 6 modules including `uploaded-pdf`; 18 lessons, 60 flashcards, and 72 Case MCQs total). If you intentionally expand or trim item counts, update those count assertions in `curriculum-all.test.ts` and `curriculum-part1.test.ts` as needed.
4. **Verify after editing:** Run `npx.cmd tsc --noEmit`, `npm.cmd run lint`, and `npm.cmd test`.

---

## GitHub Pages Deployment

Static hosting is configured via `vite.config.ts` (`base: './'`) + `HashRouter` in `src/App.tsx`, and automated by `.github/workflows/deploy.yml`:

1. In your GitHub repository **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Push changes to the `main` branch (or trigger **Deploy MedTech Finals Studio to GitHub Pages** manually via `workflow_dispatch` in the **Actions** tab).
3. The workflow runs `npm ci`, `npx tsc --noEmit`, `npm run lint`, `npm test`, and `npm run build`, then uploads `dist/` and deploys via `actions/deploy-pages@v4`.

---

## Notes & Decisions
- **Builder-Check Resolutions (recorded in spec):**
  1. Global Case Quiz (`#/quiz`), Global Due Flashcards (`#/flashcards`), and Global Weak Spots (`#/weak-spots`) run as cross-subject drill routes reusing `CaseMcqRunner`, `FlashcardDeck`, and `WeakSpotsDrill` with subject accent badges. Subject Workspaces default to the `Case MCQs` tab first.
  2. JSON Backup Import validates schema, displays a preview summary, and replaces `localStorage` state after explicit user confirmation.
  3. Flashcards rated `'again'` re-queue within the active deck session; Weak Spots Drill runs in single-pass rounds so `1/2` MCQs don't repeat immediately back-to-back, with a one-click "Start Next Recovery Round" button until `0` items remain.
