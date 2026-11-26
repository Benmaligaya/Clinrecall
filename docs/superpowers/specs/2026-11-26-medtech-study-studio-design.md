# MedTech Finals Studio — Design Specification

**Date:** 2026-11-26  
**Target User:** 3rd-Year Medical Technology (MedTech) Student preparing for 1st-Semester Finals  
**Project Root:** `medtech-finals-studio/`

---

## 1. Intent & Why

Reviewing for 3rd-year MedTech finals spans five dense laboratory sciences at once. Reading static notes leads to passive recognition rather than diagnostic recall. **MedTech Finals Studio** is a 100% static, zero-backend "Clinical Studio" web application that turns those five majors into an interactive visual workbench:

- **Feynman Concept Breakdowns** simplify complex laboratory principles before linking them to clinical correlations.
- **Custom Animated SVG Simulators** let the student manipulate variables (concentration, cell indices, urine pH, antibody titers, Gram stain steps) and watch diagnostic outcomes respond live.
- **Evidence-Based Active Recall** pairs SM-2 spaced-repetition flashcards with board-style clinical case MCQs (immediate rationales for both correct and incorrect options).
- **Auto-Collected Weak Spots Queue + Pomodoro Focus Timer** guarantees missed concepts resurface until mastered, inside a focused 25m/5m study rhythm with full `localStorage` persistence and JSON backup.
- **Modular Curriculum Data** isolates all lessons, flashcards, MCQs, and simulator presets inside `src/data/subjects/` so real lecture notes can be dropped in later without editing UI code.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- 100% static single-page application deployable to GitHub Pages (`base: './'`, `HashRouter`, `.github/workflows/deploy.yml`).
- Rich starter curriculum across all 5 majors: **3 lessons, 10 flashcards, and 5 board-style case MCQs per subject** (15 lessons, 50 flashcards, 25 MCQs total).
- 5 distinct, interactive Framer Motion SVG simulators tailored to each subject.
- Full SM-2 flashcard scheduling, all-option MCQ rationales, unified Weak Spots queue (missed MCQs until answered right twice + "Again" flashcards until rated "Good" or "Easy"), Pomodoro timer with synthesized audio chime, and JSON progress export/import.
- Dual-theme "Clinical Studio" UI (warm paper light mode + low-glare dark lab mode) with subject-coded accents and celebratory completion states.

### Non-Goals
- Server-side rendering (SSR), API routes, external databases, or user authentication.
- Runtime AI generation or in-browser PDF/DOCX lecture-note parsing.
- Multi-device cloud sync (JSON export/import handles portability).

### Anti-Goals
- Broken asset paths or 404s when hosted on a GitHub Pages repository subpath.
- Dynamic Tailwind class interpolation (e.g., ``bg-${color}-500``) that breaks under Tailwind production purging.
- Losing study state on browser refresh or crashing on corrupted `localStorage`/imported JSON.
- Generic placeholder content instead of accurate, board-relevant MedTech material.

---

## 3. Tech Stack & Constraints

- **Framework & Build:** Vite + React 18 + TypeScript (strict mode)
- **Styling & Motion:** Tailwind CSS (`darkMode: 'class'`) + Framer Motion + `lucide-react`
- **Routing:** `react-router-dom` using `HashRouter`
- **Testing & Verification:** Vitest + `@testing-library/react` + `jsdom`, `tsc --noEmit`, ESLint, `npm run build`
- **Static Deployment:** `vite.config.ts` configured with `base: './'`; `.github/workflows/deploy.yml` runs typecheck, lint, test, build, and `actions/deploy-pages` on push to `main` (and manual `workflow_dispatch`).
- **Offline/Zero-Backend Rule:** Zero runtime external API calls. Audio chimes use Web Audio API synthesis with graceful fallback. Typography uses clean CSS font stacks so the app renders crisply offline.

---

## 4. Approaches Considered

### Option A — Vite + React + TypeScript + Tailwind + Framer Motion (Selected)
- **Pros:** Minimal build pipeline, `base: './'` + `HashRouter` works out of the box on any GitHub Pages subpath (`username.github.io/repo-name/`) or custom domain without 404s, fast local dev HMR when editing `src/data/subjects/`, smaller static bundle.
- **Trade-offs:** URLs include `#/` (e.g., `#/subject/hematology`), which is harmless for a personal study studio.

### Option B — Next.js App Router (`output: 'export'`) (Rejected)
- **Pros:** File-system routing.
- **Trade-offs:** Requires `generateStaticParams`, `trailingSlash: true`, `images: { unoptimized: true }`, and hardcoded repo-specific `basePath` configuration to avoid broken asset links on GitHub Pages. Unnecessary complexity for a client-only app.

---

## 5. Modular Data Schema (`src/data/`)

All curriculum data lives in `src/data/subjects/` and implements strict interfaces in `src/data/types.ts`:

```ts
export type SubjectId =
  | 'clinical-chemistry'
  | 'hematology'
  | 'clinical-microscopy'
  | 'immunology-serology'
  | 'microbiology';

export type VisualSimId =
  | 'spectrophotometry'
  | 'rbc-coagulation'
  | 'urinalysis-sediment'
  | 'elisa-hook'
  | 'gram-biochem';

export type SubjectAccentKey = 'amber' | 'crimson' | 'teal' | 'indigo' | 'emerald';

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  shortCode: string; // e.g., 'CC1', 'HEMA1', 'CM', 'IS', 'MICRO'
  tagline: string;
  accent: SubjectAccentKey;
  examFocus: string;
}

export interface LessonUnit {
  id: string;
  title: string;
  estimatedMinutes: number;
  feynmanSummary: string;       // Plain-English intuition / analogy
  labPrinciple: string;         // Core analytical or physiological mechanism
  clinicalCorrelation: string;  // Diagnostic interpretation & disease states
  visualSimId: VisualSimId;
  visualPreset?: string;        // Initial simulator mode/preset for this lesson
  highYieldPearls: string[];    // Concise board-exam bullets
}

export interface Flashcard {
  id: string;
  lessonId: string;
  front: string;
  back: string;
  mnemonic?: string;
  tags: string[];
}

export interface MCQOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
  isCorrect: boolean;
  rationale: string; // Shown for EVERY option after answering
}

export interface CaseMCQ {
  id: string;
  lessonId: string;
  vignette: string;
  labValues?: { label: string; value: string; refRange: string; flag?: 'H' | 'L' | 'N' }[];
  question: string;
  options: MCQOption[]; // Exactly 4 options, exactly 1 with isCorrect: true
}

export interface SubjectModule {
  meta: SubjectMeta;
  lessons: LessonUnit[];
  flashcards: Flashcard[];
  mcqs: CaseMCQ[];
}
```

`src/data/subjects/index.ts` exports `SUBJECTS: SubjectModule[]` and `getSubjectById(id: string): SubjectModule | undefined`.

### Starter Curriculum Map (5 Subjects × 3 Lessons, 10 Flashcards, 5 MCQs)
1. **Clinical Chemistry 1 (`clinical-chemistry`, `amber`)**:
   - Lessons: *Spectrophotometry & Beer-Lambert Law*, *Carbohydrate Metabolism & Diabetes Diagnostics*, *Clinical Enzymology (AST/ALT/ALP/CK-MB/Troponin)*
2. **Hematology 1 (`hematology`, `crimson`)**:
   - Lessons: *Erythropoiesis, RBC Indices & Peripheral Smear Morphology*, *Hemoglobinopathies & Microcytic vs. Macrocytic Anemias*, *Hemostasis & the Coagulation Cascade (PT vs. aPTT)*
3. **Clinical Microscopy / Urinalysis (`clinical-microscopy`, `teal`)**:
   - Lessons: *Physical Properties & Reagent Strip Chemistry*, *Microscopic Urine Sediment & Cast Formation*, *Urine Crystals by pH & Renal Pathology Profiles*
4. **Immunology & Serology (`immunology-serology`, `indigo`)**:
   - Lessons: *Antigen-Antibody Kinetics & Zone of Equivalence (Prozone/Postzone)*, *Immunoassay Principles (ELISA, IFA, Latex Agglutination)*, *Complement Cascade & Gell-Coombs Hypersensitivity*
5. **Microbiology / Bacteriology (`microbiology`, `emerald`)**:
   - Lessons: *Gram Stain Mechanism & Bacterial Cell Wall Architecture*, *Gram-Positive Cocci Workup (Catalase, Coagulase, Hemolysis)*, *Enterobacterales & Non-Fermenters (TSI, IMViC, Oxidase)*

---

## 6. Interactive SVG Simulators (`src/components/simulators/`)

`SimulatorRenderer.tsx` routes `visualSimId` + `visualPreset` to five bespoke interactive SVG components:

1. **`SpectrophotometrySim.tsx` (`spectrophotometry`)**:
   - Tabs: *Beer-Lambert Cuvette* (wavelength, concentration, and path-length sliders animate light beam photon attenuation through an SVG cuvette and calculate live `%T` and `Absorbance = εbc` with linearity warning above `A = 2.0`) and *Michaelis-Menten Kinetics* (substrate concentration slider showing `Km` vs `Vmax` plateau).
2. **`RbcCoagulationSim.tsx` (`rbc-coagulation`)**:
   - Tabs: *RBC Morphometry* (select Microcytic/Hypochromic, Normocytic/Normochromic, Macrocytic, or Spherocyte to morph SVG RBC diameter, central pallor zone, and live MCV/MCH/MCHC readouts) and *Coagulation Cascade* (clickable Intrinsic, Extrinsic, and Common pathway nodes highlighting factor deficiencies and live PT vs. aPTT prolongation indicators).
3. **`UrinalysisSedimentSim.tsx` (`urinalysis-sediment`)**:
   - Specimen presets (*Normal*, *Acute Bacterial UTI*, *Nephrotic Syndrome*, *Acute Glomerulonephritis*, *Alkaline vs. Acidic Crystal State*) animate SVG dipstick reagent pad color shifts (LE, Nitrite, Protein, Blood, Glucose, Ketones, pH) and render an animated microscopic FOV showing matching RBC/WBC/waxy casts, oval fat bodies, or calcium oxalate vs. triple phosphate crystals.
4. **`ElisaHookSim.tsx` (`elisa-hook`)**:
   - Tabs: *ELISA Step Animator* (switch Direct / Indirect / Sandwich ELISA and step through Antigen coat → Primary Ab → Enzyme-linked Secondary Ab → Chromogenic substrate color change) and *Zone of Equivalence Curve* (antibody titer slider moving across Prozone, Equivalence, and Postzone with live lattice formation SVG).
5. **`GramBiochemSim.tsx` (`gram-biochem`)**:
   - Tabs: *4-Step Gram Stain* (step through Crystal Violet → Gram's Iodine → Acetone-Alcohol Decolorizer → Safranin comparing Gram+ thick peptidoglycan vs. Gram- thin wall + outer membrane) and *Biochemical Bench* (interactive Catalase `H2O2` bubbling, Coagulase clot, Oxidase purple strip, and TSI slant/butt reaction selector).

---

## 7. Evidence-Based Study Engine (`src/lib/` & `src/store/`)

### State Persistence & Schema (`src/lib/storage.ts`)
- Stored under `localStorage` key `medtech_studio_state_v1`.
- Shape:
  ```ts
  export interface FlashcardProgress {
    repetitions: number;
    intervalDays: number;
    easeFactor: number;
    dueAt: number; // epoch ms
    lastRating?: 'again' | 'hard' | 'good' | 'easy';
    needsReview: boolean; // true when rated 'again', cleared on 'good' or 'easy'
  }

  export interface MCQProgress {
    attempts: number;
    lastCorrect: boolean;
    weakStreak: number | null; // 0 when missed, increments on right answer, null when >= 2 (graduated)
    mastered: boolean;
  }

  export interface StudyState {
    version: 1;
    theme: 'light' | 'dark';
    flashcards: Record<string, FlashcardProgress>;
    mcqs: Record<string, MCQProgress>;
    completedLessons: string[]; // lesson IDs marked understood
    xp: number;               // Gamified XP earned across lessons, flashcards & MCQs
    pomodoroSessionsCompleted: number;
    updatedAt: number;
  }
  ```
- **JSON Export/Import (Snapshot Replace with Confirmation):** Exports current `StudyState` as `medtech-studio-backup-YYYY-MM-DD.json`. Import parses JSON, validates `version === 1` and record types safely, rejects malformed payloads with an inline error message, displays a preview summary (backup timestamp, completed lessons, flashcard/MCQ counts) and asks for confirmation before **replacing** current `localStorage` state.

### Spaced-Repetition Algorithm (`src/lib/srs.ts`)
- Pure function `scheduleFlashcard(prev: FlashcardProgress | undefined, rating: Rating, now?: number): FlashcardProgress`
- Rules:
  - `'again'`: `repetitions = 0`, `intervalDays = 0`, `easeFactor = max(1.3, prevEF - 0.2)`, `dueAt = now + 10 * 60_000`, `needsReview = true`.
  - `'hard'`: `repetitions = max(1, prevReps)`, `intervalDays = prevReps === 0 ? 1 : Math.max(1, Math.round(prevInterval * 1.2))`, `easeFactor = max(1.3, prevEF - 0.15)`, `dueAt = now + intervalDays * 86_400_000`, `needsReview = prev?.needsReview ?? false` (does **not** clear `needsReview`).
  - `'good'`: `repetitions = prevReps + 1`, `intervalDays = repetitions === 1 ? 1 : repetitions === 2 ? 6 : Math.round(prevInterval * prevEF)`, `easeFactor = prevEF`, `dueAt = now + intervalDays * 86_400_000`, `needsReview = false`.
  - `'easy'`: `repetitions = prevReps + 1`, `intervalDays = repetitions === 1 ? 4 : Math.round((repetitions === 2 ? 6 : prevInterval * prevEF) * 1.3)`, `easeFactor = prevEF + 0.15`, `dueAt = now + intervalDays * 86_400_000`, `needsReview = false`.
- Helper `formatIntervalPreview(prev, rating)` displays exact human-readable intervals on the 4 rating buttons (e.g., `10m`, `1d`, `6d`, `4d`).

### Weak Spots Engine (`src/lib/weakSpots.ts`)
- Pure function `recordMcqAttempt(prev: MCQProgress | undefined, isCorrect: boolean): MCQProgress`
  - On wrong answer (`!isCorrect`): `weakStreak = 0`, `lastCorrect = false`, `mastered = false`.
  - On right answer (`isCorrect`):
    - If `prev?.weakStreak !== null && prev?.weakStreak !== undefined`: increment `nextStreak = prev.weakStreak + 1`; if `nextStreak >= 2`, graduate (`weakStreak = null`, `mastered = true`), else keep `weakStreak = nextStreak`.
    - Otherwise: `weakStreak = null`, `mastered = true`.
- Unified Weak Spots selector `getWeakSpotItems(subjects, state)`:
  - Returns all MCQs with `weakStreak !== null` (showing `0/2` or `1/2` recovery progress) AND all flashcards with `needsReview === true`.

### Pomodoro Timer (`src/hooks/usePomodoro.ts`)
- Persistent header widget accessible from every route.
- 25-minute Focus (`1500s`) / 5-minute Break (`300s`) countdown with Play/Pause, Reset, Mode Toggle, and Mute/Unmute Web Audio chime.
- Completing a Focus block increments `pomodoroSessionsCompleted` and triggers a celebratory notification banner.

---

## 8. UI/UX Direction (Gizmo-Inspired Gamified Clinical Studio)

Inspired by the **Gizmo** study app (`gizmo.ai`), combining playful Gen-Z gamified polish with high-focus MedTech laboratory clarity:

- **Color Architecture:**
  - **Brand Primary:** Electric/Vibrant Purple (`#7C3AED` / `#8B5CF6`) for primary CTAs, active nav pills, progress bars, XP/streak highlights, and tactile 3D-lip buttons.
  - **Feedback Accents:** Bright Mint/Emerald (`#10B981` / `#34D399`) for correct answers, streaks, and mastery; Soft Coral/Rose (`#F43F5E` / `#FB7185`) for missed answers without harsh anxiety.
  - **Light Mode:** Crisp cool-lilac off-white canvas (`#F7F6FB`), pure white elevated rounded cards (`#FFFFFF`), soft lavender border (`#E5E0F5`), primary ink `#1A152E`, muted ink `#5B5475`.
  - **Dark Mode:** Deep charcoal-violet base (`#110E1B`, never harsh `#000000`), elevated plum cards (`#1B162B`), glowing violet border (`#2E254B`), primary ink `#F8FAFC`, muted ink `#A59EC4`.
- **Static Accent Map (`src/lib/theme.ts`):** Explicit Tailwind class objects keyed by `SubjectAccentKey` (`amber`, `crimson`, `teal`, `indigo`, `emerald`) for subject badges, borders, and card headers inside the cohesive purple Gizmo shell.
- **Gamified Polish & Tactile Interactions:**
  - Chunky tactile rounded-2xl/3xl cards and pressable action buttons (`border-b-4` depth press feel) with snappy Framer Motion spring physics.
  - Live **Study XP & Answer Combo** indicator (`+10 XP`, `2x/3x Combo` streak badge) tracked cleanly in `StudyState` (`xp: number`, `streakDays` or session combo) and friendly **Lab Buddy SVG Mascot** (`LabMascot.tsx`) greeting on the Dashboard, encouraging empty states, and celebrating deck completions.
  - Distraction-free centered stage in Flashcards, Case MCQs, and Weak Spots drills with a segmented top progress bar.
- **Routes & Layout (`HashRouter`):**
  - Persistent top Studio Header: App logo/home link (`#/`), Global Due Flashcards pill (`#/flashcards`), Global Weak Spots badge (`#/weak-spots`), XP pill, Pomodoro compact timer widget, JSON Backup button, Light/Dark theme toggle.
  - **Dashboard (`#/`):** Lab Mascot greeting banner, XP & overall readiness bar, quick-action cards (Global Due Flashcards, Global Weak Spots Drill), 5 subject cards with completion/mastery indicators.
  - **Subject Workspace (`#/subject/:subjectId`):** Subject header + 4 tabs (`Lessons`, `Flashcards`, `Case MCQs`, `Weak Spots`).
  - **Global Cross-Subject Drills (`#/flashcards` & `#/weak-spots`):** Reuse the exact same `FlashcardDeck` and `WeakSpotsDrill` components with items tagged by `SubjectMeta` so each card/question displays its subject accent badge.
  - **Session Queue Semantics:**
    - *Flashcards (`FlashcardDeck`):* Cards rated `'again'` are re-queued to the back of the active session until rated `'hard'`, `'good'`, or `'easy'`, while immediately persisting `needsReview = true` and `dueAt = now + 10m` in `localStorage`.
    - *Weak Spots (`WeakSpotsDrill`):* Runs in clean single-pass rounds over the current Weak Spots items so a `1/2` MCQ is never asked immediately back-to-back. Answering an MCQ right (`0/2 → 1/2`) updates its progress badge; when items remain at `1/2` or `'again'` at the end of a round, the summary offers a one-click **"Start Next Recovery Round"** button. `CompletionCelebration` fires with the Lab Mascot when all queued items in a Flashcard/MCQ session complete or when Weak Spots reaches `0` remaining items.

---

## 9. Decisions Left to the Builder

- Exact responsive grid breakpoints, spacing, and card micro-interactions.
- Specific SVG coordinates, animations, and color swatches inside the 5 simulator components.
- Exact clinical reference range formatting and keyboard shortcut hints (`Space`, `1–4`).
