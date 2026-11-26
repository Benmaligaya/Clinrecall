import { useState, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { Activity, Droplets, GitBranch } from 'lucide-react';

export interface RbcCoagulationSimProps {
  initialPreset?: string;
}

type RbcTab = 'morphometry' | 'coagulation';

type RbcStateId = 'normocytic' | 'microcytic' | 'macrocytic' | 'target' | 'spherocytes';

interface RbcProfile {
  id: RbcStateId;
  label: string;
  mcv: number;
  mch: number;
  mchc: number;
  thresholdBadge: string;
  badgeTone: 'mint' | 'coral' | 'purple';
  radiusX: number;
  radiusY: number;
  pallorRadius: number;
  cellColor: string;
  isTarget: boolean;
  clinicalNote: string;
}

const RBC_PROFILES: readonly RbcProfile[] = [
  {
    id: 'normocytic',
    label: 'Normocytic / Normochromic',
    mcv: 90,
    mch: 30.0,
    mchc: 33.3,
    thresholdBadge: 'MCV 80–100 fL · Normal',
    badgeTone: 'mint',
    radiusX: 46,
    radiusY: 46,
    pallorRadius: 15,
    cellColor: '#E11D48',
    isTarget: false,
    clinicalNote: 'Normal central pallor (~1/3 cell diameter). Rule of Three holds: RBC × 3 ≈ Hb; Hb × 3 ≈ Hct ± 3%.',
  },
  {
    id: 'microcytic',
    label: 'Microcytic / Hypochromic (IDA)',
    mcv: 68,
    mch: 20.0,
    mchc: 29.4,
    thresholdBadge: 'MCV < 80 fL · Hypochromic',
    badgeTone: 'coral',
    radiusX: 34,
    radiusY: 34,
    pallorRadius: 21,
    cellColor: '#FB7185',
    isTarget: false,
    clinicalNote: 'Iron Deficiency Anemia: depleted iron stores (↓ ferritin, ↑ TIBC) shrink cell volume and widen central pallor.',
  },
  {
    id: 'macrocytic',
    label: 'Macrocytic (Megaloblastic)',
    mcv: 118,
    mch: 38.0,
    mchc: 32.2,
    thresholdBadge: 'MCV > 100 fL · Oval Macrocyte',
    badgeTone: 'purple',
    radiusX: 60,
    radiusY: 50,
    pallorRadius: 16,
    cellColor: '#E11D48',
    isTarget: false,
    clinicalNote: 'Vitamin B12 or Folate deficiency stalls DNA synthesis, yielding oversized oval macrocytes and hypersegmented PMNs.',
  },
  {
    id: 'target',
    label: 'Target Cells / Thalassemia',
    mcv: 64,
    mch: 19.0,
    mchc: 29.7,
    thresholdBadge: 'MCV < 80 fL · Target Cells (Codocytes)',
    badgeTone: 'purple',
    radiusX: 36,
    radiusY: 36,
    pallorRadius: 21,
    cellColor: '#F43F5E',
    isTarget: true,
    clinicalNote: 'β-Thalassemia minor & Hemoglobinopathies (HbC/HbS): redundant membrane creates a central hemoglobin bull’s-eye; Mentzer < 13.',
  },
  {
    id: 'spherocytes',
    label: 'Spherocytes',
    mcv: 84,
    mch: 32.0,
    mchc: 38.1,
    thresholdBadge: 'MCHC > 36 g/dL · No Central Pallor',
    badgeTone: 'coral',
    radiusX: 38,
    radiusY: 38,
    pallorRadius: 0,
    cellColor: '#BE123C',
    isTarget: false,
    clinicalNote: 'Hereditary spherocytosis or warm AIHA: loss of surface area removes central pallor and raises MCHC > 36 g/dL.',
  },
];

type CoagStateId = 'normal' | 'factor-viii' | 'factor-ix' | 'factor-xii' | 'factor-vii' | 'common' | 'vit-k';

interface CoagProfile {
  id: CoagStateId;
  label: string;
  ptStatus: 'Normal' | 'Prolonged';
  apttStatus: 'Normal' | 'Prolonged';
  blockedNodes: readonly string[];
  pathwaySummary: string;
  clinicalPearl: string;
}

const COAG_PROFILES: readonly CoagProfile[] = [
  {
    id: 'normal',
    label: 'Normal (Intact Cascade)',
    ptStatus: 'Normal',
    apttStatus: 'Normal',
    blockedNodes: [],
    pathwaySummary: 'Intrinsic, Extrinsic, and Common pathways intact',
    clinicalPearl: '1:1 mixing studies are unnecessary when both PT (11–13 s) and aPTT (25–35 s) lie within reference intervals.',
  },
  {
    id: 'factor-viii',
    label: 'Factor VIII (Hemophilia A)',
    ptStatus: 'Normal',
    apttStatus: 'Prolonged',
    blockedNodes: ['VIII'],
    pathwaySummary: 'Intrinsic tenase complex impaired',
    clinicalPearl: 'X-linked Hemophilia A: isolated prolonged aPTT that corrects in a 1:1 immediate mixing study unless a Factor VIII inhibitor is present.',
  },
  {
    id: 'factor-ix',
    label: 'Factor IX (Hemophilia B)',
    ptStatus: 'Normal',
    apttStatus: 'Prolonged',
    blockedNodes: ['IX'],
    pathwaySummary: 'Intrinsic pathway (Christmas factor) impaired',
    clinicalPearl: 'Vitamin K-dependent intrinsic factor deficiency: clinically indistinguishable from Hemophilia A without specific factor assays.',
  },
  {
    id: 'factor-xii',
    label: 'Factor XII (Contact)',
    ptStatus: 'Normal',
    apttStatus: 'Prolonged',
    blockedNodes: ['XII'],
    pathwaySummary: 'Contact activation impaired (no bleeding)',
    clinicalPearl: 'Factor XII, prekallikrein, and HMWK markedly prolong aPTT in vitro but do NOT cause clinical bleeding.',
  },
  {
    id: 'factor-vii',
    label: 'Factor VII (Extrinsic)',
    ptStatus: 'Prolonged',
    apttStatus: 'Normal',
    blockedNodes: ['VII'],
    pathwaySummary: 'Extrinsic Tissue Factor-VIIa pathway impaired',
    clinicalPearl: 'Factor VII has the shortest plasma half-life (~4–6 h), so PT/INR is the first coagulation test to prolong in early liver disease or warfarin therapy.',
  },
  {
    id: 'common',
    label: 'Factor X / V / II (Common)',
    ptStatus: 'Prolonged',
    apttStatus: 'Prolonged',
    blockedNodes: ['X', 'V', 'II', 'I'],
    pathwaySummary: 'Common pathway convergence impaired',
    clinicalPearl: 'Deficiencies or inhibitors in Factors X, V, II (prothrombin), or I (fibrinogen) prolong BOTH PT and aPTT.',
  },
  {
    id: 'vit-k',
    label: 'Vitamin K / Warfarin (II, VII, IX, X)',
    ptStatus: 'Prolonged',
    apttStatus: 'Prolonged',
    blockedNodes: ['VII', 'IX', 'X', 'II'],
    pathwaySummary: 'Vitamin K-dependent γ-carboxylation blocked',
    clinicalPearl: 'Affects Factors II, VII, IX, and X (plus Proteins C & S). PT prolongs earliest, followed by aPTT as factor levels fall.',
  },
];

export function RbcCoagulationSim({ initialPreset = 'rbc-morphometry' }: RbcCoagulationSimProps) {
  const initialTab: RbcTab = initialPreset === 'coagulation-cascade' ? 'coagulation' : 'morphometry';
  const initialRbc: RbcStateId = initialPreset === 'hemoglobinopathy' ? 'target' : 'normocytic';

  const [activeTab, setActiveTab] = useState<RbcTab>(initialTab);
  const [rbcId, setRbcId] = useState<RbcStateId>(initialRbc);
  const [coagId, setCoagId] = useState<CoagStateId>('normal');

  const activeRbc = RBC_PROFILES.find((p) => p.id === rbcId) ?? RBC_PROFILES[0]!;
  const activeCoag = COAG_PROFILES.find((p) => p.id === coagId) ?? COAG_PROFILES[0]!;

  const isNodeBlocked = (node: string) => activeCoag.blockedNodes.includes(node);

  const handleNodeKeyDown = (e: KeyboardEvent<SVGGElement>, nextId: CoagStateId) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setCoagId(nextId);
    }
  };

  return (
    <section
      aria-label="Hematology RBC Morphometry and Coagulation Cascade Simulator"
      className="rounded-3xl border border-[#E5E0F5] bg-white p-5 shadow-sm dark:border-[#2E254B] dark:bg-[#1B162B]"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7C3AED]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]">
            <Droplets className="h-3.5 w-3.5" />
            Hematology Interactive Lab
          </span>
          <h3 className="mt-1.5 text-lg font-extrabold text-[#1A152E] dark:text-[#F8FAFC]">
            {activeTab === 'morphometry'
              ? 'RBC Morphometry & Wintrobe Indices'
              : 'Secondary Hemostasis & Coagulation Cascade'}
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Hematology Simulation Modes"
          className="inline-flex rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-1 dark:border-[#2E254B] dark:bg-[#110E1B]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'morphometry'}
            onClick={() => setActiveTab('morphometry')}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
              activeTab === 'morphometry'
                ? 'bg-[#7C3AED] text-white shadow-sm'
                : 'text-[#5B5475] hover:text-[#1A152E] dark:text-[#A59EC4] dark:hover:text-white'
            }`}
          >
            RBC Morphometry
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'coagulation'}
            onClick={() => setActiveTab('coagulation')}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
              activeTab === 'coagulation'
                ? 'bg-[#7C3AED] text-white shadow-sm'
                : 'text-[#5B5475] hover:text-[#1A152E] dark:text-[#A59EC4] dark:hover:text-white'
            }`}
          >
            Coagulation Cascade
          </button>
        </div>
      </div>

      {activeTab === 'morphometry' ? (
        <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
          {/* Animated RBC Microscope Field */}
          <div className="rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-4 dark:border-[#2E254B] dark:bg-[#110E1B]">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#5B5475] dark:text-[#A59EC4]">
                Peripheral Smear View (1000× Oil Immersion)
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                  activeRbc.badgeTone === 'mint'
                    ? 'bg-[#10B981]/15 text-[#047857] dark:text-[#6EE7B7]'
                    : activeRbc.badgeTone === 'coral'
                      ? 'bg-[#F43F5E]/15 text-[#BE123C] dark:text-[#FDA4AF]'
                      : 'bg-[#7C3AED]/15 text-[#7C3AED] dark:text-[#C4B5FD]'
                }`}
              >
                {activeRbc.thresholdBadge}
              </span>
            </div>

            <motion.svg
              viewBox="0 0 420 210"
              role="img"
              aria-label={`Erythrocyte morphology for ${activeRbc.label}, MCV ${activeRbc.mcv} fL`}
              className="h-52 w-full rounded-xl bg-white/80 dark:bg-[#1B162B]"
            >
              {/* Subtle reference microscope grid */}
              <circle cx="210" cy="105" r="92" fill="none" stroke="#E5E0F5" strokeWidth="1.5" strokeDasharray="4 4" />

              {/* Reference normal 7.5 um RBC ring */}
              <circle
                cx="210"
                cy="105"
                r="46"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />
              <text x="210" y="24" textAnchor="middle" className="fill-[#475569] dark:fill-[#94A3B8]" fontSize="10.5" fontWeight="700">
                Dashed Ring = Normal 7.5 µm Reference RBC
              </text>

              {/* Morphed Erythrocyte */}
              <motion.ellipse
                cx={210}
                cy={105}
                initial={false}
                animate={{
                  rx: activeRbc.radiusX,
                  ry: activeRbc.radiusY,
                  fill: activeRbc.cellColor,
                }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              />

              {/* Central Pallor */}
              <motion.circle
                cx={210}
                cy={105}
                fill="#FFF1F2"
                initial={false}
                animate={{
                  r: activeRbc.pallorRadius,
                  opacity: activeRbc.pallorRadius > 0 ? 0.92 : 0,
                }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              />

              {/* Target Cell Central Hemoglobin Bull's-Eye */}
              <motion.circle
                cx={210}
                cy={105}
                fill="#E11D48"
                initial={false}
                animate={{
                  r: activeRbc.isTarget ? 10 : 0,
                  opacity: activeRbc.isTarget ? 1 : 0,
                }}
                transition={{ type: 'spring', stiffness: 240, damping: 20 }}
              />

              {/* Small bystander reference lymphocyte nucleus for size comparison */}
              <circle cx="355" cy="152" r="24" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="1.5" />
              <circle cx="355" cy="152" r="18" fill="#6D28D9" fillOpacity="0.75" />
              <text x="355" y="190" textAnchor="middle" className="fill-[#475569] dark:fill-[#94A3B8]" fontSize="9.5" fontWeight="700">
                Lymphocyte (~8 µm)
              </text>
            </motion.svg>

            {/* Wintrobe Indices Gauges */}
            <div className="mt-3 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-[#E5E0F5] bg-white p-3 dark:border-[#2E254B] dark:bg-[#1B162B]">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#5B5475] dark:text-[#A59EC4]">
                  MCV (80–100)
                </div>
                <div
                  data-testid="mcv-value"
                  className="mt-1 text-lg font-black text-[#7C3AED] dark:text-[#C4B5FD]"
                >
                  {activeRbc.mcv} fL
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#E5E0F5] dark:bg-[#2E254B]">
                  <div
                    className="h-full rounded-full bg-[#7C3AED] transition-all duration-300"
                    style={{ width: `${Math.min(100, (activeRbc.mcv / 130) * 100)}%` }}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-[#E5E0F5] bg-white p-3 dark:border-[#2E254B] dark:bg-[#1B162B]">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#5B5475] dark:text-[#A59EC4]">
                  MCH (27–31)
                </div>
                <div
                  data-testid="mch-value"
                  className="mt-1 text-lg font-black text-[#1A152E] dark:text-[#F8FAFC]"
                >
                  {activeRbc.mch.toFixed(1)} pg
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#E5E0F5] dark:bg-[#2E254B]">
                  <div
                    className="h-full rounded-full bg-[#8B5CF6] transition-all duration-300"
                    style={{ width: `${Math.min(100, (activeRbc.mch / 45) * 100)}%` }}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-[#E5E0F5] bg-white p-3 dark:border-[#2E254B] dark:bg-[#1B162B]">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#5B5475] dark:text-[#A59EC4]">
                  MCHC (32–36)
                </div>
                <div
                  data-testid="mchc-value"
                  className={`mt-1 text-lg font-black ${
                    activeRbc.mchc > 36
                      ? 'text-[#F43F5E]'
                      : activeRbc.mchc < 32
                        ? 'text-[#F59E0B]'
                        : 'text-[#10B981]'
                  }`}
                >
                  {activeRbc.mchc.toFixed(1)} g/dL
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#E5E0F5] dark:bg-[#2E254B]">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      activeRbc.mchc > 36 ? 'bg-[#F43F5E]' : 'bg-[#10B981]'
                    }`}
                    style={{ width: `${Math.min(100, (activeRbc.mchc / 42) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Morphology Selector */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-4 dark:border-[#2E254B] dark:bg-[#110E1B]">
            <div>
              <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#5B5475] dark:text-[#A59EC4]">
                Select Erythrocyte Morphology
              </span>
              <div className="grid gap-2">
                {RBC_PROFILES.map((profile) => {
                  const selected = profile.id === activeRbc.id;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      onClick={() => setRbcId(profile.id)}
                      className={`flex items-center justify-between rounded-xl border-b-4 px-3.5 py-2.5 text-left text-xs font-bold transition-all active:translate-y-0.5 active:border-b-2 ${
                        selected
                          ? 'border-[#5B21B6] bg-[#7C3AED] text-white'
                          : 'border-[#E5E0F5] bg-white text-[#1A152E] hover:border-[#8B5CF6] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#F8FAFC]'
                      }`}
                    >
                      <span>{profile.label}</span>
                      <span className={`text-[11px] ${selected ? 'text-white/90' : 'text-[#5B5475] dark:text-[#A59EC4]'}`}>
                        {profile.mcv} fL
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-[#E5E0F5] bg-white p-3 text-xs leading-relaxed text-[#5B5475] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#A59EC4]">
              <strong className="text-[#1A152E] dark:text-[#F8FAFC]">Clinical Correlation:</strong>{' '}
              {activeRbc.clinicalNote}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          {/* Interactive Coagulation Cascade SVG */}
          <div className="rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-4 dark:border-[#2E254B] dark:bg-[#110E1B]">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B5475] dark:text-[#A59EC4]">
                <GitBranch className="h-3.5 w-3.5 text-[#7C3AED]" />
                Click a pathway node or choose a deficiency
              </span>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-extrabold ${
                    activeCoag.ptStatus === 'Prolonged'
                      ? 'bg-[#F43F5E]/15 text-[#BE123C] dark:text-[#FDA4AF]'
                      : 'bg-[#10B981]/15 text-[#047857] dark:text-[#6EE7B7]'
                  }`}
                >
                  PT: {activeCoag.ptStatus}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-extrabold ${
                    activeCoag.apttStatus === 'Prolonged'
                      ? 'bg-[#F43F5E]/15 text-[#BE123C] dark:text-[#FDA4AF]'
                      : 'bg-[#10B981]/15 text-[#047857] dark:text-[#6EE7B7]'
                  }`}
                >
                  aPTT: {activeCoag.apttStatus}
                </span>
              </div>
            </div>

            <motion.svg
              viewBox="0 0 480 250"
              role="group"
              aria-label={`Interactive coagulation cascade diagram for ${activeCoag.label}: PT ${activeCoag.ptStatus}, aPTT ${activeCoag.apttStatus}`}
              className="h-60 w-full rounded-xl bg-white/80 dark:bg-[#1B162B]"
            >
              {/* Pathway Labels */}
              <text x="112" y="22" textAnchor="middle" className="fill-[#6D28D9] dark:fill-[#C4B5FD]" fontSize="11" fontWeight="800">
                INTRINSIC (aPTT)
              </text>
              <text x="368" y="22" textAnchor="middle" className="fill-[#047857] dark:fill-[#34D399]" fontSize="11" fontWeight="800">
                EXTRINSIC (PT)
              </text>

              {/* Intrinsic connectors */}
              <motion.path
                d="M 112 58 L 112 76 M 112 104 L 112 122 M 148 136 L 204 156"
                fill="none"
                strokeWidth="3"
                initial={false}
                animate={{
                  stroke: activeCoag.apttStatus === 'Prolonged' ? '#F43F5E' : '#8B5CF6',
                }}
              />

              {/* Extrinsic connector */}
              <motion.path
                d="M 368 104 L 276 156"
                fill="none"
                strokeWidth="3"
                initial={false}
                animate={{
                  stroke: activeCoag.ptStatus === 'Prolonged' ? '#F43F5E' : '#10B981',
                }}
              />

              {/* Common pathway connectors */}
              <motion.path
                d="M 240 174 L 240 192 M 240 218 L 240 232"
                fill="none"
                strokeWidth="3"
                initial={false}
                animate={{
                  stroke:
                    isNodeBlocked('X') || isNodeBlocked('V') || isNodeBlocked('II') || isNodeBlocked('I')
                      ? '#F43F5E'
                      : '#7C3AED',
                }}
              />

              {/* Intrinsic Factor XII */}
              <g
                role="button"
                tabIndex={0}
                aria-pressed={coagId === 'factor-xii'}
                aria-label="Factor XII cascade node"
                onClick={() => setCoagId('factor-xii')}
                onKeyDown={(e) => handleNodeKeyDown(e, 'factor-xii')}
                className="cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED] dark:focus-visible:outline-[#C4B5FD]"
              >
                <motion.rect
                  x="68"
                  y="32"
                  width="88"
                  height="26"
                  rx="8"
                  initial={false}
                  animate={{ fill: isNodeBlocked('XII') ? '#F43F5E' : '#7C3AED' }}
                />
                <text x="112" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
                  Factor XII
                </text>
              </g>

              {/* Intrinsic Factor XI */}
              <g>
                <rect x="68" y="78" width="88" height="26" rx="8" fill="#8B5CF6" />
                <text x="112" y="95" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
                  Factor XI
                </text>
              </g>

              {/* Intrinsic Factors IX + VIII */}
              <g
                role="button"
                tabIndex={0}
                aria-pressed={coagId === 'factor-viii'}
                aria-label="Factor IX and VIII Tenase cascade node"
                onClick={() => setCoagId('factor-viii')}
                onKeyDown={(e) => handleNodeKeyDown(e, 'factor-viii')}
                className="cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED] dark:focus-visible:outline-[#C4B5FD]"
              >
                <motion.rect
                  x="56"
                  y="124"
                  width="112"
                  height="28"
                  rx="8"
                  initial={false}
                  animate={{
                    fill: isNodeBlocked('IX') || isNodeBlocked('VIII') ? '#F43F5E' : '#7C3AED',
                  }}
                />
                <text x="112" y="142" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
                  IX + VIII (Tenase)
                </text>
              </g>

              {/* Extrinsic TF + VII */}
              <g
                role="button"
                tabIndex={0}
                aria-pressed={coagId === 'factor-vii'}
                aria-label="Tissue Factor and Factor VII cascade node"
                onClick={() => setCoagId('factor-vii')}
                onKeyDown={(e) => handleNodeKeyDown(e, 'factor-vii')}
                className="cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED] dark:focus-visible:outline-[#C4B5FD]"
              >
                <motion.rect
                  x="306"
                  y="76"
                  width="124"
                  height="28"
                  rx="8"
                  initial={false}
                  animate={{ fill: isNodeBlocked('VII') ? '#F43F5E' : '#10B981' }}
                />
                <text x="368" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
                  Tissue Factor + VII
                </text>
              </g>

              {/* Common X + V */}
              <g
                role="button"
                tabIndex={0}
                aria-pressed={coagId === 'common'}
                aria-label="Common pathway Factor X and V cascade node"
                onClick={() => setCoagId('common')}
                onKeyDown={(e) => handleNodeKeyDown(e, 'common')}
                className="cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED] dark:focus-visible:outline-[#C4B5FD]"
              >
                <motion.rect
                  x="184"
                  y="146"
                  width="112"
                  height="28"
                  rx="8"
                  initial={false}
                  animate={{
                    fill: isNodeBlocked('X') || isNodeBlocked('V') ? '#F43F5E' : '#6D28D9',
                  }}
                />
                <text x="240" y="164" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
                  Common: X + V
                </text>
              </g>

              {/* Prothrombin II -> Thrombin */}
              <g
                role="button"
                tabIndex={0}
                aria-pressed={coagId === 'common'}
                aria-label="Factor II Prothrombin cascade node"
                onClick={() => setCoagId('common')}
                onKeyDown={(e) => handleNodeKeyDown(e, 'common')}
                className="cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED] dark:focus-visible:outline-[#C4B5FD]"
              >
                <motion.rect
                  x="176"
                  y="192"
                  width="128"
                  height="26"
                  rx="8"
                  initial={false}
                  animate={{ fill: isNodeBlocked('II') ? '#F43F5E' : '#7C3AED' }}
                />
                <text x="240" y="209" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
                  II (Prothrombin → IIa)
                </text>
              </g>

              {/* Fibrinogen I -> Fibrin clot */}
              <g
                role="button"
                tabIndex={0}
                aria-pressed={coagId === 'common'}
                aria-label="Factor I Fibrinogen cascade node"
                onClick={() => setCoagId('common')}
                onKeyDown={(e) => handleNodeKeyDown(e, 'common')}
                className="cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED] dark:focus-visible:outline-[#C4B5FD]"
              >
                <motion.rect
                  data-testid="coag-node-fibrinogen"
                  data-blocked={isNodeBlocked('I') ? 'true' : 'false'}
                  x="164"
                  y="228"
                  width="152"
                  height="18"
                  rx="6"
                  initial={false}
                  animate={{ fill: isNodeBlocked('I') ? '#F43F5E' : '#0F172A' }}
                  transition={{ duration: 0.15 }}
                />
                <text x="240" y="240.5" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="700">
                  I (Fibrinogen → Fibrin Clot)
                </text>
              </g>
            </motion.svg>

            <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#E5E0F5] bg-white px-3 py-2 text-xs font-bold text-[#1A152E] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#F8FAFC]">
              <Activity className="h-4 w-4 shrink-0 text-[#7C3AED]" />
              <span>{activeCoag.pathwaySummary}</span>
            </div>
          </div>

          {/* Deficiency Buttons */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-4 dark:border-[#2E254B] dark:bg-[#110E1B]">
            <div>
              <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#5B5475] dark:text-[#A59EC4]">
                Select Factor Deficiency / Anticoagulant
              </span>
              <div className="grid gap-2">
                {COAG_PROFILES.map((profile) => {
                  const selected = profile.id === activeCoag.id;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      onClick={() => setCoagId(profile.id)}
                      className={`flex items-center justify-between rounded-xl border-b-4 px-3.5 py-2 text-left text-xs font-bold transition-all active:translate-y-0.5 active:border-b-2 ${
                        selected
                          ? 'border-[#5B21B6] bg-[#7C3AED] text-white'
                          : 'border-[#E5E0F5] bg-white text-[#1A152E] hover:border-[#8B5CF6] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#F8FAFC]'
                      }`}
                    >
                      <span>{profile.label}</span>
                      <span
                        className={`text-[10.5px] ${
                          selected ? 'text-white/90' : 'text-[#5B5475] dark:text-[#A59EC4]'
                        }`}
                      >
                        {profile.ptStatus === 'Prolonged' && profile.apttStatus === 'Prolonged'
                          ? '↑PT / ↑aPTT'
                          : profile.ptStatus === 'Prolonged'
                            ? '↑PT'
                            : profile.apttStatus === 'Prolonged'
                              ? '↑aPTT'
                              : 'Normal'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-[#E5E0F5] bg-white p-3 text-xs leading-relaxed text-[#5B5475] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#A59EC4]">
              <strong className="text-[#1A152E] dark:text-[#F8FAFC]">Board Pearl:</strong>{' '}
              {activeCoag.clinicalPearl}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
