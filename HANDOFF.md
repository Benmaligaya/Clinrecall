# MedTech Finals Studio — Comprehensive Project & ChatGPT Review Handoff

**Last Updated:** 2026-11-27  
**Project Root:** `C:\Users\benma\.gemini\antigravity\scratch\medtech-finals-studio\.worktrees\build`  
**Git Branch:** `feat/medtech-studio` (forked from `main` at `19bc8fc`)  
**Status:** Complete & Verified — Ready for external/ChatGPT review or merge to `main`

---

## 1. Executive Summary

**MedTech Finals Studio** is a 100% static, zero-backend, offline-friendly study web application built for a 3rd-year Medical Technology (MedTech) student reviewing for 1st-semester finals. It combines:
- **Quiz-First Active Recall:** 72 board-style clinical Case MCQs (12 per topic, strictly prioritizing MCQs over flashcards) with realistic lab panels and immediate rationales for all 4 options (`A`–`D`).
- **SM-2 Spaced-Repetition Flashcards:** 60 3D-flip flashcards (10 per topic) with `Again / Hard / Good / Easy` scheduling and keyboard shortcuts (`Space`, `1`–`4`).
- **Feynman Concept Lessons + 6 Interactive Animated SVG Simulators:** 18 layered lessons across 6 topics (5 core MedTech majors + 1 dedicated **`Uploaded PDF`** topic built from Prof. Jan Ethan V. Lovendino's 11-page AUBF Body Fluids lecture notes).
- **Unified Weak Spots Recovery Queue:** Missed MCQs enter Weak Spots (`0/2`) and require 2 consecutive correct answers across rounds to graduate; flashcards rated `'again'` enter Weak Spots until rated `'good'` or `'easy'`.
- **Gamified Gizmo/Duolingo-Inspired UI:** Playful purple (`#7C3AED`) primary palette, tactile `border-2 border-b-4` pressable cards/buttons, smiling Erlenmeyer `LabMascot`, compact Daily Goal bar (`XP / 100 XP`, streak counter), 25m/5m Pomodoro timer with Web Audio chime, light/dark modes, and portable JSON progress backup/restore.

---

## 2. Tech Stack & Static GitHub Pages Setup

- **Framework & Runtime:** React `^18.3.1`, TypeScript `^5.7.2` (`"strict": true`, `"noUncheckedIndexedAccess": true`), Vite `^6.0.3`
- **Styling & Motion:** Tailwind CSS `^3.4.16` (`darkMode: 'class'`), Framer Motion `^11.15.0`, Lucide React `^0.468.0`
- **Routing:** `react-router-dom` `^6.28.0` using **`HashRouter`** (`#/`, `#/quiz`, `#/flashcards`, `#/weak-spots`, `#/subject/:subjectId`)
- **Testing & Quality:** Vitest `^2.1.8`, `@testing-library/react` `^16.1.0`, `@testing-library/user-event` `^14.5.2`, `jsdom` `^25.0.1`, ESLint `^9.16.0`
- **Static Hosting Config:**
  - `vite.config.ts` sets `base: './'` so `dist/index.html` emits relative `./assets/...` paths with zero 404s on GitHub Pages project subpaths.
  - `.github/workflows/deploy.yml` runs `npm ci`, `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build`, and deploys `dist/` via `actions/upload-pages-artifact` + `actions/deploy-pages@v4`.
  - Zero external runtime API calls, zero external font CDNs, and zero external audio files.

---

## 3. Complete Source File Map (`src/`)

### Entry, Routing & Styling
- `src/main.tsx` — Pre-paints persisted `dark` class on `<html>` before mounting React.
- `src/App.tsx` — Wraps app in `StudyProvider` + `HashRouter` with routes `/`, `/subject/:subjectId`, `/quiz`, `/flashcards`, `/weak-spots`, and `*` redirect to `/`.
- `src/index.css` — Gizmo light (`#F7F6FB` / `#FFFFFF` / `#E5E0F5`) & dark (`#110E1B` / `#1B162B` / `#2E254B`) CSS variables plus tactile `.studio-card`, `.studio-deck-card`, and `.btn-tactile*` (`border-2 border-b-4 active:translate-y-[2px] active:border-b-2`) classes.
- `tailwind.config.js` — Tailwind `darkMode: 'class'` and font stacks.

### Layout & Pages
- `src/components/layout/StudioHeader.tsx` — Clean single-row header: `MedTech Studio` brand mark, compact 25m/5m Pomodoro timer (`tabular-nums`, Play/Pause/Reset/Mute, focus-complete toast), `Backup` button, and Light/Dark theme toggle.
- `src/components/layout/BackupModal.tsx` — Portable JSON export (`medtech-studio-backup-YYYY-MM-DD.json`) and validated JSON import (file upload or paste) with preview summary and explicit `"Confirm Replace Progress"` confirmation.
- `src/pages/DashboardPage.tsx` — Compact Daily Goal bar (`LabMascot`, `XP / 100 XP` progress bar, streak counter, `Practice Case Quiz`, `Weak Spots`, `Due Cards` tactile buttons) + 6-card **Core MedTech Subjects** tactile deck grid.
- `src/pages/SubjectWorkspacePage.tsx` — Resolves `getSubjectById(subjectId)` (with friendly `"Subject not found"` fallback); renders 4 tabs defaulting to **`Case MCQs`** first (`Case MCQs`, `Lessons`, `Flashcards`, `Weak Spots`).
- `src/pages/GlobalQuizPage.tsx` — Cross-subject `#/quiz` page prioritizing unmastered Case MCQs (`Unmastered` vs `All Cases` toggle, stable queue snapshot).
- `src/pages/GlobalFlashcardsPage.tsx` — Cross-subject `#/flashcards` due queue (`Due Queue` vs `Study All` toggle, stable queue snapshot).
- `src/pages/GlobalWeakSpotsPage.tsx` — Cross-subject `#/weak-spots` remediation page.

### Study Engine & Persistence (`src/lib/`, `src/hooks/`, `src/store/`)
- `src/data/types.ts` — Shared strict TypeScript interfaces (`SubjectId`, `VisualSimId`, `SubjectAccentKey`, `SubjectModule`, `LessonUnit`, `Flashcard`, `CaseMCQ`, `StudyState`, `Rating`).
- `src/lib/theme.ts` — Static Tailwind class map `SUBJECT_THEMES` for `amber`, `crimson`, `teal`, `indigo`, `emerald`, and `sky` (zero dynamic class interpolation).
- `src/lib/srs.ts` — Pure SM-2 scheduler (`scheduleFlashcard`, `formatIntervalPreview`, `isFlashcardDue`):
  - `'again'`: `repetitions = 0`, `dueAt = now + 10m`, `easeFactor = max(1.3, prevEF - 0.2)`, `needsReview = true`
  - `'hard'`: `repetitions = max(1, prevReps)`, `intervalDays = prevReps === 0 ? 1 : max(1, round(prevInterval * 1.2))`, preserves `needsReview`
  - `'good'`: `1d -> 6d -> round(prevInterval * prevEF)`, clears `needsReview = false`
  - `'easy'`: `4d` on rep 1, else `round(next * 1.3)`, clears `needsReview = false`
- `src/lib/weakSpots.ts` — `recordMcqAttempt` (miss sets `weakStreak = 0`; 2 consecutive rights graduate with `weakStreak = null, mastered = true`; miss resets `weakStreak` to `0`) and `getWeakSpotItems`.
- `src/lib/storage.ts` — Safe `localStorage` (`medtech_studio_state_v1`) persistence, corrupted-JSON fallback, and strict `parseAndValidateBackup`.
- `src/hooks/usePomodoro.ts` — 1500s Focus / 300s Break timer + Web Audio API synthesized completion chime.
- `src/store/StudyContext.tsx` — React context provider syncing `<html>.classList` dark mode and persisting `StudyState`.

### Study Mode Components (`src/components/study/`)
- `src/components/study/CaseMcqRunner.tsx` — Case vignette + `LabValuesTable` (`H`/`L`/`N` flags) + immediate 4-option rationales + Combo/XP (`+15` right, `+5` review).
- `src/components/study/FlashcardDeck.tsx` — 3D Framer Motion flip card (`Space` flip, `1`–`4` rate), intra-session `'again'` re-queuing.
- `src/components/study/LessonView.tsx` — Feynman layered sections (*Plain-English Intuition*, *Lab Principle*, *Interactive Lab Simulator*, *Clinical Correlation*, *High-Yield Pearls*) + `+25 XP` mastery button.
- `src/components/study/WeakSpotsDrill.tsx` — Single-pass recovery rounds over `0/2` / `1/2` MCQs and `'again'` flashcards (`Start Next Recovery Round` until `0` remain).
- `src/components/study/CompletionCelebration.tsx` — End-of-session summary card with `LabMascot`.
- `src/components/study/SubjectIcon.tsx` & `LabMascot.tsx` — Custom inline SVG subject icons and smiling flask mascot.
- `src/components/study/studyShortcuts.ts` — Guards global `window` keyboard shortcuts against editable inputs, interactive buttons/links, and open `[role="dialog"]` modals.

### Interactive Animated SVG Simulators (`src/components/simulators/`)
- `SimulatorRenderer.tsx` — Exhaustive `switch (simId)` over all 6 `VisualSimId` values.
- `SpectrophotometrySim.tsx` (`spectrophotometry`) — Beer-Lambert optical bench (`%T = 10^(2-A)`, linearity warning `A > 2.0`) + Michaelis-Menten kinetics curve (`Vmax`, `Km`, Zero-Order Zone).
- `RbcCoagulationSim.tsx` (`rbc-coagulation`) — RBC morphometry (Wintrobe indices, target cells, spherocytes) + keyboard-accessible Coagulation Cascade (`PT` vs `aPTT`, blocked Fibrinogen highlight).
- `UrinalysisSedimentSim.tsx` (`urinalysis-sediment`) — Animated dipstick reagent pads + brightfield/polarized microscopic sediment FOV (casts, oval fat bodies, crystals).
- `ElisaHookSim.tsx` (`elisa-hook`) — Direct/Indirect/Sandwich/Competitive ELISA step animator + Zone of Equivalence / Prozone / Postzone curve.
- `GramBiochemSim.tsx` (`gram-biochem`) — 4-step Gram stain differentiation + Catalase/Coagulase/Oxidase/TSI biochemical bench.
- `BodyFluidsSim.tsx` (`body-fluids`) — Dedicated to the **`Uploaded PDF`** topic: CSF 3-Tube & Meningitis Differential (`1>2>3` Traumatic Tap vs `1=2=3` ICH + Xanthochromia + TB Pellicle + Cryptococcus India Ink), Amniotic FLM & Liley OD 450, and Sputum Macroscopy & Gibson-Cooke Sweat Cl⁻ slider.

---

## 4. Curriculum Inventory (6 Topics · 18 Lessons · 60 Flashcards · 72 Case MCQs)

All modules live under `src/data/subjects/` and pass `validateSubjectModule` (`src/data/validate.ts`):

| # | `id` | `shortCode` | Title | Accent | Simulator | Lessons | Flashcards | Case MCQs |
|---|---|---|---|---|---|---:|---:|---:|
| 1 | `clinical-chemistry` | `CC1` | Clinical Chemistry 1 | `amber` | `spectrophotometry` | 3 | 10 | 12 |
| 2 | `hematology` | `HEMA1` | Hematology 1 | `crimson` | `rbc-coagulation` | 3 | 10 | 12 |
| 3 | `clinical-microscopy` | `CM` | Clinical Microscopy | `teal` | `urinalysis-sediment` | 3 | 10 | 12 |
| 4 | `immunology-serology` | `IS` | Immunology & Serology | `indigo` | `elisa-hook` | 3 | 10 | 12 |
| 5 | `microbiology` | `MICRO` | Microbiology / Bacteriology | `emerald` | `gram-biochem` | 3 | 10 | 12 |
| 6 | `uploaded-pdf` | `Uploaded PDF` | Uploaded PDF: Body Fluids (AUBF) | `sky` | `body-fluids` | 3 | 10 | 12 |

**Source of `uploaded-pdf.ts`:** 11-page AUBF PDF (*Analysis of Urine and Other Body Fluids* by Jan Ethan V. Lovendino, RMT, MSPH) covering Sputum & BAL, Gibson-Cooke Sweat Test, Amniotic Fluid (FLM, Liley OD 450, Fern test, NTDs, hCG bioassays), and Cerebrospinal Fluid (3-tube handling, Traumatic Tap vs ICH, Neubauer WBC & corrections, Beta-2 transferrin, Albumin/IgG indices, Oligoclonal bands, Glucose/Lactate/Glutamine/LDH, Meningitis differential, Limulus Lysate, CDC VDRL).

---

## 5. Verification Status (Verified on `838cb50`)

- `npx.cmd tsc --noEmit` — **Passed** (`0` errors, strict mode)
- `npm.cmd run lint` — **Passed** (`0` errors, `0` warnings)
- `npx.cmd vitest run` — **Passed** (`8` test files, `63/63` tests passing):
  - `src/lib/__tests__/theme.test.ts` (1)
  - `src/data/subjects/__tests__/curriculum-part1.test.ts` (11)
  - `src/data/subjects/__tests__/curriculum-all.test.ts` (6)
  - `src/lib/__tests__/studyEngine.test.ts` (10)
  - `src/components/simulators/__tests__/simulators-part1.test.tsx` (11)
  - `src/components/simulators/__tests__/simulators-part2.test.tsx` (11)
  - `src/components/study/__tests__/studyComponents.test.tsx` (7)
  - `src/pages/__tests__/appIntegration.test.tsx` (6)
- `npm.cmd run build` — **Passed** (`dist/index.html` with relative `./assets/` paths)
- **Live Browser Check (`http://127.0.0.1:4173/`):** Verified Dashboard, `#/quiz`, `#/subject/clinical-chemistry`, `#/subject/uploaded-pdf`, Dark/Light toggle, and all 3 `BodyFluidsSim` tabs with **0 console errors**.

---

## 6. Suggested Review Checklist for ChatGPT

If you paste or upload this project / handoff to ChatGPT for an independent audit, ask it to check:
1. **Clinical & Board Accuracy:** Audit `src/data/subjects/*.ts` (especially `uploaded-pdf.ts` against Prof. Lovendino's 11-page AUBF PDF) for any edge-case reference range discrepancies, typoed mnemonics, or ambiguous distractors across the 72 Case MCQs.
2. **Study Engine Invariants:** Verify `src/lib/srs.ts` (`'again'` 10m + `needsReview=true`, `'hard'` preserving `needsReview` and keeping `repetitions = max(1, prevReps)`), `src/lib/weakSpots.ts` (`0/2 -> 1/2 -> null`), and `src/lib/storage.ts` JSON validation.
3. **Static GitHub Pages Readiness:** Confirm `vite.config.ts` (`base: './'`), `HashRouter` in `src/App.tsx`, and `.github/workflows/deploy.yml` work cleanly on a repository subpath without 404s.
4. **UI/UX & Accessibility:** Review keyboard shortcut scoping (`src/components/study/studyShortcuts.ts`), WCAG light/dark contrast across SVG simulators (`dark:fill-` classes), and `border-2 border-b-4` tactile button consistency.

---

## 7. Local Commands & Adding More Lecture Notes

```powershell
# Install & run locally (Windows PowerShell uses .cmd wrappers)
npm.cmd install
npm.cmd run dev        # Dev server with HMR
npm.cmd run preview    # Serve production dist/ build

# Full verification gate
npx.cmd tsc --noEmit
npm.cmd run lint
npx.cmd vitest run
npm.cmd run build
```

To add more lecture notes later, append entries to the relevant `src/data/subjects/*.ts` file (or add a new module registered in `src/data/subjects/index.ts`), update any exact-count assertions in `curriculum-part1.test.ts` / `curriculum-all.test.ts`, and run the 4-step verification gate above.
