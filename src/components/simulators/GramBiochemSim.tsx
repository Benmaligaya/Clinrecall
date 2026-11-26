import { useState } from 'react';
import { motion } from 'framer-motion';
import { Beaker, FlaskRound, Microscope } from 'lucide-react';

export interface GramBiochemSimProps {
  initialPreset?: string;
}

type GramTab = 'gram-stain' | 'biochem-bench';
type GramStepId = 1 | 2 | 3 | 4;
type BiochemTestId = 'catalase' | 'coagulase' | 'oxidase' | 'tsi';
type OrganismId =
  | 'staph-aureus'
  | 'strep-pyogenes'
  | 'e-coli'
  | 'salmonella'
  | 'shigella'
  | 'pseudomonas';

interface GramStepInfo {
  id: GramStepId;
  buttonLabel: string;
  reagentRole: string;
  gramPosColorLabel: string;
  gramNegColorLabel: string;
  gramPosHex: string;
  gramNegHex: string;
  gramNegOuterIntact: boolean;
  mechanismNote: string;
}

const GRAM_STEPS: readonly GramStepInfo[] = [
  {
    id: 1,
    buttonLabel: '1. Crystal Violet',
    reagentRole: 'Primary Stain (1 min)',
    gramPosColorLabel: 'Purple',
    gramNegColorLabel: 'Purple',
    gramPosHex: '#7C3AED',
    gramNegHex: '#7C3AED',
    gramNegOuterIntact: true,
    mechanismNote: 'Crystal violet penetrates both Gram-positive and Gram-negative peptidoglycan layers, staining all cells purple.',
  },
  {
    id: 2,
    buttonLabel: "2. Gram's Iodine",
    reagentRole: 'Mordant (1 min)',
    gramPosColorLabel: 'Purple',
    gramNegColorLabel: 'Purple',
    gramPosHex: '#6D28D9',
    gramNegHex: '#6D28D9',
    gramNegOuterIntact: true,
    mechanismNote: 'Iodine complexes with crystal violet (CV-I), forming a large insoluble dye complex inside the cell wall.',
  },
  {
    id: 3,
    buttonLabel: '3. Acetone-Alcohol Decolorizer',
    reagentRole: 'Differential Decolorizer (Critical Timed Step)',
    gramPosColorLabel: 'Purple',
    gramNegColorLabel: 'Colorless',
    gramPosHex: '#6D28D9',
    gramNegHex: '#E2E8F0',
    gramNegOuterIntact: false,
    mechanismNote:
      'Acetone-alcohol dehydrates thick Gram+ peptidoglycan pores (trapping CV-I = Purple) while dissolving the Gram- outer LPS membrane and washing CV-I out of thin peptidoglycan (= Colorless).',
  },
  {
    id: 4,
    buttonLabel: '4. Safranin Counterstain',
    reagentRole: 'Counterstain (30–60 sec)',
    gramPosColorLabel: 'Purple',
    gramNegColorLabel: 'Pink / Red',
    gramPosHex: '#6D28D9',
    gramNegHex: '#F43F5E',
    gramNegOuterIntact: false,
    mechanismNote:
      'Decolorized Gram- cells absorb pink-red Safranin, whereas Gram+ cells remain deep Purple because CV-I masks the lighter counterstain.',
  },
];

interface OrganismProfile {
  id: OrganismId;
  name: string;
  gramMorphology: string;
  catalase: { positive: boolean; label: string };
  coagulase: { positive: boolean; label: string };
  oxidase: { positive: boolean; label: string };
  tsi: {
    applicable: boolean;
    label: string;
    slantColor: string;
    buttColor: string;
    h2s: boolean;
    gas: boolean;
  };
  pearl: string;
}

const ORGANISMS: readonly OrganismProfile[] = [
  {
    id: 'staph-aureus',
    name: 'Staphylococcus aureus',
    gramMorphology: 'Gram+ cocci in clusters',
    catalase: { positive: true, label: 'Bubbling (+)' },
    coagulase: { positive: true, label: 'Fibrin Clot (+)' },
    oxidase: { positive: false, label: 'Colorless (−)' },
    tsi: {
      applicable: false,
      label: 'N/A (Gram+ Coccus)',
      slantColor: '#FB923C',
      buttColor: '#FB923C',
      h2s: false,
      gas: false,
    },
    pearl: 'Catalase (+) splits 3% H2O2 into O2 bubbles; both slide (clumping factor) and tube (free) coagulase identify S. aureus.',
  },
  {
    id: 'strep-pyogenes',
    name: 'Streptococcus pyogenes',
    gramMorphology: 'Gram+ cocci in chains (Group A)',
    catalase: { positive: false, label: 'No Bubbles (−)' },
    coagulase: { positive: false, label: 'Liquid (−)' },
    oxidase: { positive: false, label: 'Colorless (−)' },
    tsi: {
      applicable: false,
      label: 'N/A (Gram+ Coccus)',
      slantColor: '#FB923C',
      buttColor: '#FB923C',
      h2s: false,
      gas: false,
    },
    pearl: 'Catalase (−) separates Streptococci from Staphylococci; avoid touching blood agar RBCs or RBC peroxidase causes false-positive bubbles.',
  },
  {
    id: 'e-coli',
    name: 'Escherichia coli',
    gramMorphology: 'Gram− rod (Lactose Fermenter)',
    catalase: { positive: true, label: 'Bubbling (+)' },
    coagulase: { positive: false, label: 'Liquid (−)' },
    oxidase: { positive: false, label: 'Colorless (−)' },
    tsi: {
      applicable: true,
      label: 'A/A + Gas, H₂S (−)',
      slantColor: '#FACC15',
      buttColor: '#FACC15',
      h2s: false,
      gas: true,
    },
    pearl: 'Lactose/sucrose + glucose fermentation turns both TSI slant and butt yellow (A/A) with gas cracks; IMViC is (+ + − −).',
  },
  {
    id: 'salmonella',
    name: 'Salmonella enterica',
    gramMorphology: 'Gram− rod (Non-Lactose Fermenter)',
    catalase: { positive: true, label: 'Bubbling (+)' },
    coagulase: { positive: false, label: 'Liquid (−)' },
    oxidase: { positive: false, label: 'Colorless (−)' },
    tsi: {
      applicable: true,
      label: 'K/A + H₂S (+)',
      slantColor: '#EF4444',
      buttColor: '#FACC15',
      h2s: true,
      gas: true,
    },
    pearl: 'Ferments glucose only (K/A: red slant, yellow butt) and reduces thiosulfate to H2S (black FeS precipitate).',
  },
  {
    id: 'shigella',
    name: 'Shigella sonnei',
    gramMorphology: 'Gram− rod (Non-motile NLF)',
    catalase: { positive: true, label: 'Bubbling (+)' },
    coagulase: { positive: false, label: 'Liquid (−)' },
    oxidase: { positive: false, label: 'Colorless (−)' },
    tsi: {
      applicable: true,
      label: 'K/A, No Gas, H₂S (−)',
      slantColor: '#EF4444',
      buttColor: '#FACC15',
      h2s: false,
      gas: false,
    },
    pearl: 'Differentiated from Salmonella by negative H2S, no gas on TSI, non-motility, and urease (−).',
  },
  {
    id: 'pseudomonas',
    name: 'Pseudomonas aeruginosa',
    gramMorphology: 'Gram− rod (Strict Aerobic Non-Fermenter)',
    catalase: { positive: true, label: 'Bubbling (+)' },
    coagulase: { positive: false, label: 'Liquid (−)' },
    oxidase: { positive: true, label: 'Purple Indophenol (+)' },
    tsi: {
      applicable: true,
      label: 'K/NC (Non-Fermenter)',
      slantColor: '#EF4444',
      buttColor: '#EF4444',
      h2s: false,
      gas: false,
    },
    pearl: 'Oxidase-positive (+): cytochrome c oxidase turns TMPD reagent deep purple in <10 s; fails to ferment sugars on TSI (K/NC).',
  },
];

const BIOCHEM_TESTS: ReadonlyArray<{ id: BiochemTestId; label: string }> = [
  { id: 'catalase', label: 'Catalase' },
  { id: 'coagulase', label: 'Coagulase' },
  { id: 'oxidase', label: 'Oxidase' },
  { id: 'tsi', label: 'TSI Slant/Butt' },
];

function getInitialTab(preset?: string): GramTab {
  return preset === 'gram-pos-cocci' || preset === 'enterobacterales-biochem' ? 'biochem-bench' : 'gram-stain';
}

function getInitialOrganism(preset?: string): OrganismId {
  if (preset === 'enterobacterales-biochem') return 'salmonella';
  return 'staph-aureus';
}

function getInitialTest(preset?: string): BiochemTestId {
  if (preset === 'enterobacterales-biochem') return 'tsi';
  return 'catalase';
}

export function GramBiochemSim({ initialPreset = 'gram-stain' }: GramBiochemSimProps) {
  const [activeTab, setActiveTab] = useState<GramTab>(() => getInitialTab(initialPreset));
  const [gramStep, setGramStep] = useState<GramStepId>(1);
  const [organismId, setOrganismId] = useState<OrganismId>(() => getInitialOrganism(initialPreset));
  const [testId, setTestId] = useState<BiochemTestId>(() => getInitialTest(initialPreset));

  const currentGram = GRAM_STEPS.find((s) => s.id === gramStep) ?? GRAM_STEPS[0]!;
  const activeOrg = ORGANISMS.find((o) => o.id === organismId) ?? ORGANISMS[0]!;

  const activeResult = (() => {
    if (testId === 'catalase') {
      return {
        label: activeOrg.catalase.label,
        positive: activeOrg.catalase.positive,
      };
    }
    if (testId === 'coagulase') {
      return {
        label: activeOrg.coagulase.label,
        positive: activeOrg.coagulase.positive,
      };
    }
    if (testId === 'oxidase') {
      return {
        label: activeOrg.oxidase.label,
        positive: activeOrg.oxidase.positive,
      };
    }
    return {
      label: activeOrg.tsi.label,
      positive: activeOrg.tsi.applicable,
    };
  })();

  return (
    <section
      aria-label="Microbiology Gram Stain and Biochemical Bench Simulator"
      className="rounded-3xl border border-[#E5E0F5] bg-white p-5 shadow-sm dark:border-[#2E254B] dark:bg-[#1B162B]"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7C3AED]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]">
            <Microscope className="h-3.5 w-3.5" />
            Microbiology &amp; Bacteriology Lab
          </span>
          <h3 className="mt-1.5 text-lg font-extrabold text-[#1A152E] dark:text-[#F8FAFC]">
            {activeTab === 'gram-stain'
              ? '4-Step Gram Stain Cell Wall Simulator'
              : 'Catalase, Coagulase, Oxidase & TSI Bench'}
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Microbiology Simulation Modes"
          className="inline-flex rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-1 dark:border-[#2E254B] dark:bg-[#110E1B]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'gram-stain'}
            onClick={() => setActiveTab('gram-stain')}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
              activeTab === 'gram-stain'
                ? 'bg-[#7C3AED] text-white shadow-sm'
                : 'text-[#5B5475] hover:text-[#1A152E] dark:text-[#A59EC4] dark:hover:text-white'
            }`}
          >
            4-Step Gram Stain
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'biochem-bench'}
            onClick={() => setActiveTab('biochem-bench')}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
              activeTab === 'biochem-bench'
                ? 'bg-[#7C3AED] text-white shadow-sm'
                : 'text-[#5B5475] hover:text-[#1A152E] dark:text-[#A59EC4] dark:hover:text-white'
            }`}
          >
            Biochemical Bench
          </button>
        </div>
      </div>

      {activeTab === 'gram-stain' ? (
        <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          {/* Side-by-Side Gram+ vs Gram- Animated SVG */}
          <div className="rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-4 dark:border-[#2E254B] dark:bg-[#110E1B]">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#1A152E] dark:text-[#F8FAFC]">
                {currentGram.buttonLabel} ({currentGram.reagentRole})
              </span>
              <div className="flex items-center gap-2">
                <span
                  data-testid="gram-pos-color"
                  className="rounded-full bg-[#7C3AED]/15 px-2.5 py-0.5 text-xs font-extrabold text-[#6D28D9] dark:text-[#C4B5FD]"
                >
                  Gram+: {currentGram.gramPosColorLabel}
                </span>
                <span
                  data-testid="gram-neg-color"
                  className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                    currentGram.gramNegColorLabel === 'Pink / Red'
                      ? 'bg-[#F43F5E]/15 text-[#BE123C] dark:text-[#FDA4AF]'
                      : currentGram.gramNegColorLabel === 'Colorless'
                        ? 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                        : 'bg-[#7C3AED]/15 text-[#6D28D9] dark:text-[#C4B5FD]'
                  }`}
                >
                  Gram−: {currentGram.gramNegColorLabel}
                </span>
              </div>
            </div>

            <motion.svg
              viewBox="0 0 460 220"
              role="img"
              aria-label={`Gram stain step ${currentGram.id}: Gram-positive ${currentGram.gramPosColorLabel}, Gram-negative ${currentGram.gramNegColorLabel}`}
              className="h-56 w-full rounded-xl bg-white/85 dark:bg-[#1B162B]"
            >
              {/* Divider */}
              <line x1="230" y1="16" x2="230" y2="204" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="5 4" />

              {/* Left Panel: Gram-Positive */}
              <text
                x="115"
                y="26"
                textAnchor="middle"
                className="fill-[#6D28D9] dark:fill-[#C4B5FD]"
                fontSize="11.5"
                fontWeight="800"
              >
                Gram-Positive (Thick Peptidoglycan)
              </text>
              {/* Cell Wall Cross Section */}
              <motion.rect
                data-testid="gram-pos-wall"
                x={42}
                y={46}
                width={146}
                height={34}
                rx={8}
                stroke="#4C1D95"
                strokeWidth="2"
                initial={false}
                animate={{ fill: currentGram.gramPosHex }}
                transition={{ duration: 0.3 }}
              />
              <text x="115" y="67" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">
                Thick Peptidoglycan (60–90%)
              </text>
              <rect x="42" y="84" width="146" height="12" rx="4" fill="#FDE047" stroke="#CA8A04" strokeWidth="1" />

              {/* Gram+ Cocci Cluster */}
              {[
                { cx: 95, cy: 144 },
                { cx: 117, cy: 136 },
                { cx: 135, cy: 148 },
                { cx: 108, cy: 162 },
                { cx: 128, cy: 166 },
              ].map((coccus, idx) => (
                <motion.circle
                  key={idx}
                  cx={coccus.cx}
                  cy={coccus.cy}
                  r={11}
                  stroke="#3B0764"
                  strokeWidth="1.5"
                  initial={false}
                  animate={{ fill: currentGram.gramPosHex }}
                  transition={{ duration: 0.3 }}
                />
              ))}
              <text
                x="115"
                y="198"
                textAnchor="middle"
                className="fill-[#475569] dark:fill-[#94A3B8]"
                fontSize="10"
                fontWeight="700"
              >
                Retains CV-I → {currentGram.gramPosColorLabel}
              </text>

              {/* Right Panel: Gram-Negative */}
              <text
                x="345"
                y="26"
                textAnchor="middle"
                className="fill-[#BE123C] dark:fill-[#FB7185]"
                fontSize="11.5"
                fontWeight="800"
              >
                Gram-Negative (Outer LPS + Thin Wall)
              </text>

              {/* Outer LPS Lipid Membrane */}
              <motion.rect
                data-testid="gram-neg-outer-membrane"
                x={272}
                y={44}
                width={146}
                height={14}
                rx={6}
                fill="#0EA5E9"
                stroke="#0369A1"
                strokeWidth="1.5"
                initial={false}
                animate={{
                  opacity: currentGram.gramNegOuterIntact ? 0.95 : 0.2,
                }}
                transition={{ duration: 0.3 }}
              />
              <text
                x="345"
                y="54"
                textAnchor="middle"
                className={
                  currentGram.gramNegOuterIntact ? 'fill-[#0F172A] dark:fill-[#0F172A]' : 'fill-[#0F172A] dark:fill-[#E2E8F0]'
                }
                fontSize="8"
                fontWeight="800"
              >
                {currentGram.gramNegOuterIntact ? 'Outer LPS Membrane' : 'LPS Dissolved by Decolorizer'}
              </text>

              {/* Thin Peptidoglycan */}
              <motion.rect
                data-testid="gram-neg-wall"
                x={272}
                y={64}
                width={146}
                height={14}
                rx={5}
                stroke="#475569"
                strokeWidth="1.5"
                initial={false}
                animate={{ fill: currentGram.gramNegHex }}
                transition={{ duration: 0.3 }}
              />
              <rect x="272" y="84" width="146" height="12" rx="4" fill="#FDE047" stroke="#CA8A04" strokeWidth="1" />

              {/* Gram- Bacilli (Rods) */}
              {[
                { x: 295, y: 134 },
                { x: 348, y: 146 },
                { x: 306, y: 162 },
              ].map((rod, idx) => (
                <motion.rect
                  key={idx}
                  x={rod.x}
                  y={rod.y}
                  width={36}
                  height={14}
                  rx={7}
                  stroke="#64748B"
                  strokeWidth="1.5"
                  initial={false}
                  animate={{ fill: currentGram.gramNegHex }}
                  transition={{ duration: 0.3 }}
                />
              ))}
              <text
                x="345"
                y="198"
                textAnchor="middle"
                className="fill-[#475569] dark:fill-[#94A3B8]"
                fontSize="10"
                fontWeight="700"
              >
                Appearance → {currentGram.gramNegColorLabel}
              </text>
            </motion.svg>
          </div>

          {/* 4-Step Buttons & Pearl */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-4 dark:border-[#2E254B] dark:bg-[#110E1B]">
            <div>
              <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#5B5475] dark:text-[#A59EC4]">
                Gram Stain Reagent Sequence
              </span>
              <div className="grid gap-2">
                {GRAM_STEPS.map((s) => {
                  const active = s.id === gramStep;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setGramStep(s.id)}
                      className={`flex items-center justify-between rounded-xl border-b-4 px-3.5 py-2.5 text-left text-xs font-bold transition-all active:translate-y-0.5 active:border-b-2 ${
                        active
                          ? 'border-[#5B21B6] bg-[#7C3AED] text-white'
                          : 'border-[#E5E0F5] bg-white text-[#1A152E] hover:border-[#8B5CF6] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#F8FAFC]'
                      }`}
                    >
                      <span>{s.buttonLabel}</span>
                      <span className="text-[10.5px] opacity-85">{s.reagentRole.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-[#E5E0F5] bg-white p-3 text-xs leading-relaxed text-[#5B5475] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#A59EC4]">
              <strong className="text-[#1A152E] dark:text-[#F8FAFC]">Mechanism:</strong> {currentGram.mechanismNote}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          {/* Biochemical Test Bench SVG */}
          <div className="rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-4 dark:border-[#2E254B] dark:bg-[#110E1B]">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1A152E] dark:text-[#F8FAFC]">
                <Beaker className="h-4 w-4 text-[#7C3AED]" />
                {activeOrg.name} ({activeOrg.gramMorphology})
              </span>
              <span
                data-testid="biochem-result-badge"
                className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                  activeResult.positive
                    ? 'bg-[#10B981]/15 text-[#047857] dark:text-[#6EE7B7]'
                    : 'bg-[#F43F5E]/15 text-[#BE123C] dark:text-[#FDA4AF]'
                }`}
              >
                {activeResult.label}
              </span>
            </div>

            <motion.svg
              viewBox="0 0 460 215"
              role="img"
              aria-label={`Biochemical test bench for ${activeOrg.name}: ${testId} result ${activeResult.label}`}
              className="h-52 w-full rounded-xl bg-white/85 dark:bg-[#1B162B]"
            >
              {testId === 'catalase' && (
                <g>
                  {/* Glass slide */}
                  <rect x="90" y="66" width="280" height="90" rx="10" fill="#E0F2FE" stroke="#7C3AED" strokeWidth="2.5" />
                  {/* 3% H2O2 drop */}
                  <ellipse cx="230" cy="112" rx="68" ry="28" fill="#BAE6FD" fillOpacity="0.7" stroke="#0284C7" strokeWidth="1.5" />
                  {/* Colony smear */}
                  <ellipse cx="230" cy="116" rx="22" ry="9" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
                  {activeOrg.catalase.positive ? (
                    <g>
                      {[
                        { cx: 205, cy: 102 },
                        { cx: 222, cy: 96 },
                        { cx: 238, cy: 104 },
                        { cx: 254, cy: 98 },
                        { cx: 215, cy: 116 },
                        { cx: 245, cy: 114 },
                      ].map((b, idx) => (
                        <motion.circle
                          key={idx}
                          cx={b.cx}
                          cy={b.cy}
                          r={6}
                          fill="#FFFFFF"
                          stroke="#0EA5E9"
                          strokeWidth="1.5"
                          animate={{ cy: [b.cy + 4, b.cy - 8, b.cy + 4], opacity: [0.6, 1, 0.6] }}
                          transition={{ duration: 1.2, repeat: Infinity, delay: idx * 0.15 }}
                        />
                      ))}
                      <text x="230" y="42" textAnchor="middle" className="fill-[#047857] dark:fill-[#34D399]" fontSize="11.5" fontWeight="800">
                        3% H₂O₂ → Rapid O₂ Bubbling (+)
                      </text>
                    </g>
                  ) : (
                    <text x="230" y="42" textAnchor="middle" className="fill-[#BE123C] dark:fill-[#FB7185]" fontSize="11.5" fontWeight="800">
                      3% H₂O₂ → Clear Drop, No Bubbles (−)
                    </text>
                  )}
                </g>
              )}

              {testId === 'coagulase' && (
                <g>
                  {/* Tilted Rabbit Plasma Tube */}
                  <g transform="rotate(28 230 115)">
                    <rect x="195" y="34" width="70" height="156" rx="35" fill="#F8FAFC" stroke="#7C3AED" strokeWidth="2.5" />
                    {activeOrg.coagulase.positive ? (
                      <rect x="200" y="106" width="60" height="78" rx="26" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />
                    ) : (
                      <path d="M 200 132 L 260 112 L 260 156 Q 230 184 200 156 Z" fill="#FEF08A" />
                    )}
                  </g>
                  <text
                    x="230"
                    y="32"
                    textAnchor="middle"
                    className={
                      activeOrg.coagulase.positive ? 'fill-[#047857] dark:fill-[#34D399]' : 'fill-[#BE123C] dark:fill-[#FB7185]'
                    }
                    fontSize="11.5"
                    fontWeight="800"
                  >
                    {activeOrg.coagulase.positive
                      ? 'Rabbit Plasma Tube: Solid Fibrin Clot (+) Does Not Flow'
                      : 'Rabbit Plasma Tube: Remains Liquid (−) When Tilted'}
                  </text>
                </g>
              )}

              {testId === 'oxidase' && (
                <g>
                  {/* Filter paper strip */}
                  <rect x="105" y="74" width="250" height="72" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
                  <motion.circle
                    cx={230}
                    cy={110}
                    r={24}
                    initial={false}
                    animate={{
                      fill: activeOrg.oxidase.positive ? '#6D28D9' : '#F1F5F9',
                    }}
                    transition={{ duration: 0.3 }}
                  />
                  <text
                    x="230"
                    y="44"
                    textAnchor="middle"
                    className={
                      activeOrg.oxidase.positive ? 'fill-[#6D28D9] dark:fill-[#C4B5FD]' : 'fill-[#475569] dark:fill-[#94A3B8]'
                    }
                    fontSize="11.5"
                    fontWeight="800"
                  >
                    {activeOrg.oxidase.positive
                      ? 'TMPD Reagent Strip → Deep Purple Indophenol (+) in <10 s'
                      : 'TMPD Reagent Strip → Colorless (−)'}
                  </text>
                </g>
              )}

              {testId === 'tsi' && (
                <g>
                  {/* TSI Slant Agar Tube */}
                  <rect x="192" y="28" width="76" height="162" rx="34" fill="#F8FAFC" stroke="#7C3AED" strokeWidth="2.5" />
                  {/* Butt */}
                  <motion.rect
                    x={197}
                    y={114}
                    width={66}
                    height={70}
                    rx={24}
                    initial={false}
                    animate={{ fill: activeOrg.tsi.buttColor }}
                  />
                  {/* Slant */}
                  <motion.polygon
                    points="197,74 263,116 197,120"
                    initial={false}
                    animate={{ fill: activeOrg.tsi.slantColor }}
                  />
                  {/* H2S Black FeS Precipitate */}
                  {activeOrg.tsi.h2s && (
                    <rect x="200" y="116" width="60" height="44" rx="10" fill="#1E293B" fillOpacity="0.88" />
                  )}
                  {/* Gas cracks */}
                  {activeOrg.tsi.gas && (
                    <g stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round">
                      <line x1="210" y1="154" x2="248" y2="148" />
                      <line x1="214" y1="170" x2="244" y2="174" />
                    </g>
                  )}
                  <text x="340" y="92" className="fill-[#475569] dark:fill-[#94A3B8]" fontSize="10.5" fontWeight="700">
                    Slant (O₂)
                  </text>
                  <text x="340" y="150" className="fill-[#475569] dark:fill-[#94A3B8]" fontSize="10.5" fontWeight="700">
                    Butt (Anaerobic)
                  </text>
                  <text
                    x="110"
                    y="112"
                    textAnchor="middle"
                    className="fill-[#1E1B4B] dark:fill-[#F8FAFC]"
                    fontSize="11"
                    fontWeight="800"
                  >
                    {activeOrg.tsi.label}
                  </text>
                </g>
              )}
            </motion.svg>

            {/* 4-Test Profile Summary Strip */}
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {BIOCHEM_TESTS.map((t) => {
                const val =
                  t.id === 'catalase'
                    ? activeOrg.catalase.label
                    : t.id === 'coagulase'
                      ? activeOrg.coagulase.label
                      : t.id === 'oxidase'
                        ? activeOrg.oxidase.label
                        : activeOrg.tsi.label;
                return (
                  <div
                    key={t.id}
                    className="rounded-xl border border-[#E5E0F5] bg-white px-2.5 py-2 text-[11px] dark:border-[#2E254B] dark:bg-[#1B162B]"
                  >
                    <div className="font-bold uppercase text-[#5B5475] dark:text-[#A59EC4]">{t.label}</div>
                    <div className="mt-0.5 font-extrabold text-[#1A152E] dark:text-[#F8FAFC]">{val}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Organism + Test Controls */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-4 dark:border-[#2E254B] dark:bg-[#110E1B]">
            <div className="space-y-4">
              <div>
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#5B5475] dark:text-[#A59EC4]">
                  Select Bench Test
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {BIOCHEM_TESTS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTestId(t.id)}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-xl border-b-4 px-3 py-2 text-xs font-bold transition-all active:translate-y-0.5 active:border-b-2 ${
                        testId === t.id
                          ? 'border-[#5B21B6] bg-[#7C3AED] text-white'
                          : 'border-[#E5E0F5] bg-white text-[#1A152E] hover:border-[#8B5CF6] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#F8FAFC]'
                      }`}
                    >
                      <FlaskRound className="h-3.5 w-3.5" />
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#5B5475] dark:text-[#A59EC4]">
                  Select Organism Isolate
                </span>
                <div className="grid gap-1.5">
                  {ORGANISMS.map((org) => (
                    <button
                      key={org.id}
                      type="button"
                      onClick={() => setOrganismId(org.id)}
                      className={`flex items-center justify-between rounded-xl border-b-4 px-3.5 py-2 text-left text-xs font-bold transition-all active:translate-y-0.5 active:border-b-2 ${
                        organismId === org.id
                          ? 'border-[#5B21B6] bg-[#7C3AED] text-white'
                          : 'border-[#E5E0F5] bg-white text-[#1A152E] hover:border-[#8B5CF6] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#F8FAFC]'
                      }`}
                    >
                      <span>{org.name}</span>
                      <span className="text-[10.5px] opacity-80">{org.gramMorphology.split(' ')[0]}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#E5E0F5] bg-white p-3 text-xs leading-relaxed text-[#5B5475] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#A59EC4]">
              <strong className="text-[#1A152E] dark:text-[#F8FAFC]">Board Pearl:</strong> {activeOrg.pearl}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
