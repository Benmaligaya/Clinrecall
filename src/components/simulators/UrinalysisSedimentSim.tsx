import { useState } from 'react';
import { motion } from 'framer-motion';
import { Microscope, Sparkles, TestTube2 } from 'lucide-react';

export interface UrinalysisSedimentSimProps {
  initialPreset?: string;
}

type SpecimenStateId =
  | 'normal'
  | 'uti'
  | 'nephrotic'
  | 'glomerulonephritis'
  | 'acidic-crystals'
  | 'alkaline-crystals';

interface DipstickPad {
  key: string;
  label: string;
  value: string;
  color: string;
  abnormal: boolean;
}

interface SpecimenProfile {
  id: SpecimenStateId;
  label: string;
  badge: string;
  pads: readonly DipstickPad[];
  sedimentCaption: string;
  clinicalPearl: string;
}

const SPECIMEN_PROFILES: readonly SpecimenProfile[] = [
  {
    id: 'normal',
    label: 'Normal',
    badge: 'Clear Yellow · SG 1.015',
    pads: [
      { key: 'le', label: 'LE', value: 'Neg', color: '#FEF3C7', abnormal: false },
      { key: 'nitrite', label: 'Nitrite', value: 'Neg', color: '#F8FAFC', abnormal: false },
      { key: 'protein', label: 'Protein', value: 'Neg', color: '#D9F99D', abnormal: false },
      { key: 'blood', label: 'Blood', value: 'Neg', color: '#FDE047', abnormal: false },
      { key: 'glucose', label: 'Glucose', value: 'Neg', color: '#99F6E4', abnormal: false },
      { key: 'ph', label: 'pH', value: '6.0', color: '#F59E0B', abnormal: false },
    ],
    sedimentCaption: 'Rare hyaline casts and occasional squamous epithelial cells; no pathologic casts or crystals.',
    clinicalPearl: 'Hyaline casts (Tamm-Horsfall mucoprotein) require lowered condenser light or phase-contrast microscopy to visualize.',
  },
  {
    id: 'uti',
    label: 'Acute Bacterial UTI',
    badge: 'Cloudy · Pyuria & Bacteriuria',
    pads: [
      { key: 'le', label: 'LE', value: '+', color: '#A855F7', abnormal: true },
      { key: 'nitrite', label: 'Nitrite', value: '+', color: '#EC4899', abnormal: true },
      { key: 'protein', label: 'Protein', value: 'Trace', color: '#BEF264', abnormal: false },
      { key: 'blood', label: 'Blood', value: 'Trace', color: '#A3E635', abnormal: false },
      { key: 'glucose', label: 'Glucose', value: 'Neg', color: '#99F6E4', abnormal: false },
      { key: 'ph', label: 'pH', value: '7.5', color: '#10B981', abnormal: false },
    ],
    sedimentCaption:
      'Numerous WBCs (neutrophils), rod bacteria, and WBC casts localizing upper-tract pyelonephritis.',
    clinicalPearl: 'Griess nitrite reaction detects Gram-negative nitrate-reducing bacilli after ≥4 h bladder incubation; WBC casts separate pyelonephritis from cystitis.',
  },
  {
    id: 'nephrotic',
    label: 'Nephrotic Syndrome',
    badge: 'Foamy · Heavy Proteinuria',
    pads: [
      { key: 'le', label: 'LE', value: 'Neg', color: '#FEF3C7', abnormal: false },
      { key: 'nitrite', label: 'Nitrite', value: 'Neg', color: '#F8FAFC', abnormal: false },
      { key: 'protein', label: 'Protein', value: '4+', color: '#059669', abnormal: true },
      { key: 'blood', label: 'Blood', value: 'Neg', color: '#FDE047', abnormal: false },
      { key: 'glucose', label: 'Glucose', value: 'Neg', color: '#99F6E4', abnormal: false },
      { key: 'ph', label: 'pH', value: '6.0', color: '#F59E0B', abnormal: false },
    ],
    sedimentCaption:
      'Fatty casts, oval fat bodies (Maltese cross under polarized light), and waxy casts from severe tubular stasis.',
    clinicalPearl: 'Dipstick protein (tetrabromophenol blue) is highly sensitive to albumin; polarize sediment to confirm cholesterol-ester Maltese crosses.',
  },
  {
    id: 'glomerulonephritis',
    label: 'Acute Glomerulonephritis',
    badge: 'Smoky Red-Brown · Hematuria',
    pads: [
      { key: 'le', label: 'LE', value: 'Trace', color: '#E9D5FF', abnormal: false },
      { key: 'nitrite', label: 'Nitrite', value: 'Neg', color: '#F8FAFC', abnormal: false },
      { key: 'protein', label: 'Protein', value: '2+', color: '#10B981', abnormal: true },
      { key: 'blood', label: 'Blood', value: '3+', color: '#047857', abnormal: true },
      { key: 'glucose', label: 'Glucose', value: 'Neg', color: '#99F6E4', abnormal: false },
      { key: 'ph', label: 'pH', value: '6.0', color: '#F59E0B', abnormal: false },
    ],
    sedimentCaption:
      'RBC casts packed with erythrocytes and dysmorphic RBCs (acanthocytes) indicating glomerular capillary bleeding.',
    clinicalPearl: 'RBC casts form as glomerular RBCs pass into distal tubules and become trapped inside uromodulin matrix.',
  },
  {
    id: 'acidic-crystals',
    label: 'Acidic Uric Acid/CaOx',
    badge: 'pH 5.0 · Acidic Crystalluria',
    pads: [
      { key: 'le', label: 'LE', value: 'Neg', color: '#FEF3C7', abnormal: false },
      { key: 'nitrite', label: 'Nitrite', value: 'Neg', color: '#F8FAFC', abnormal: false },
      { key: 'protein', label: 'Protein', value: 'Neg', color: '#D9F99D', abnormal: false },
      { key: 'blood', label: 'Blood', value: 'Trace', color: '#A3E635', abnormal: false },
      { key: 'glucose', label: 'Glucose', value: 'Neg', color: '#99F6E4', abnormal: false },
      { key: 'ph', label: 'pH', value: '5.0', color: '#EA580C', abnormal: true },
    ],
    sedimentCaption:
      'Envelope-shaped calcium oxalate dihydrate crystals and amber rhombic/rosette uric acid crystals in acidic urine.',
    clinicalPearl: 'Uric acid crystals are strongly birefringent under polarized light; massive CaOx monohydrate dumbbells suggest ethylene glycol poisoning.',
  },
  {
    id: 'alkaline-crystals',
    label: 'Alkaline Triple Phosphate',
    badge: 'pH 8.0 · Urease Alkalinization',
    pads: [
      { key: 'le', label: 'LE', value: '+', color: '#A855F7', abnormal: true },
      { key: 'nitrite', label: 'Nitrite', value: '+', color: '#EC4899', abnormal: true },
      { key: 'protein', label: 'Protein', value: 'Trace', color: '#BEF264', abnormal: false },
      { key: 'blood', label: 'Blood', value: 'Trace', color: '#A3E635', abnormal: false },
      { key: 'glucose', label: 'Glucose', value: 'Neg', color: '#99F6E4', abnormal: false },
      { key: 'ph', label: 'pH', value: '8.0', color: '#0284C7', abnormal: true },
    ],
    sedimentCaption:
      'Colorless coffin-lid triple phosphate (struvite) prisms in alkaline urine (pH 8.0) with urease-producing bacilli.',
    clinicalPearl: 'Proteus mirabilis splits urea into ammonia, pushing urine pH > 8.0 and precipitating magnesium ammonium phosphate staghorn calculi.',
  },
];

function presetToSpecimen(initialPreset?: string): SpecimenStateId {
  if (initialPreset === 'urine-casts') return 'glomerulonephritis';
  if (initialPreset === 'urine-crystals') return 'acidic-crystals';
  return 'normal';
}

export function UrinalysisSedimentSim({ initialPreset = 'dipstick-chemistry' }: UrinalysisSedimentSimProps) {
  const [specimenId, setSpecimenId] = useState<SpecimenStateId>(() => presetToSpecimen(initialPreset));
  const [polarized, setPolarized] = useState<boolean>(false);

  const activeSpecimen = SPECIMEN_PROFILES.find((s) => s.id === specimenId) ?? SPECIMEN_PROFILES[0]!;

  return (
    <section
      aria-label="Clinical Microscopy Dipstick and Urine Sediment Simulator"
      className="rounded-lg border border-[#E2E8F0] bg-white p-5 dark:border-[#334155] dark:bg-[#1E293B]"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F766E]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0F766E] dark:bg-[#14B8A6]/20 dark:text-[#2DD4BF]">
            <Microscope className="h-3.5 w-3.5" />
            Clinical Microscopy Interactive Lab
          </span>
          <h3 className="mt-1.5 text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            Chemical Dipstick Strip &amp; Urine Sediment Field
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setPolarized((prev) => !prev)}
          aria-pressed={polarized}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors ${
            polarized
              ? 'border-[#0F766E] bg-[#0F766E] text-white'
              : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#0D9488] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC]'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          Polarized Filter: {polarized ? 'ON' : 'OFF'}
        </button>
      </div>

      {/* Specimen Selector Pills */}
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Specimen Condition Presets">
        {SPECIMEN_PROFILES.map((profile) => {
          const selected = profile.id === activeSpecimen.id;
          return (
            <button
              key={profile.id}
              type="button"
              onClick={() => setSpecimenId(profile.id)}
              className={`rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors ${
                selected
                  ? 'border-[#0F766E] bg-[#0F766E] text-white'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#0D9488] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC]'
              }`}
            >
              {profile.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Dipstick Reagent Strip SVG + Indicators */}
        <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#334155] dark:bg-[#0F172A]">
          <div className="mb-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              <TestTube2 className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF]" />
              Reagent Strip Readout
            </span>
            <span className="rounded-lg bg-[#0F766E]/10 px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-[#0F766E] dark:bg-[#14B8A6]/20 dark:text-[#2DD4BF]">
              {activeSpecimen.badge}
            </span>
          </div>

          <motion.svg
            viewBox="0 0 420 96"
            role="img"
            aria-label={`Urine reagent strip for ${activeSpecimen.label}`}
            className="mb-4 h-24 w-full"
          >
            {/* Plastic reagent strip backbone */}
            <rect x="12" y="24" width="396" height="44" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            {activeSpecimen.pads.map((pad, idx) => {
              const padX = 28 + idx * 62;
              return (
                <g key={pad.key}>
                  <motion.rect
                    x={padX}
                    y="32"
                    width="42"
                    height="28"
                    rx="6"
                    stroke="#94A3B8"
                    strokeWidth="1.2"
                    initial={false}
                    animate={{ fill: pad.color }}
                    transition={{ duration: 0.35 }}
                  />
                  <text x={padX + 21} y="16" textAnchor="middle" className="fill-[#475569] dark:fill-[#94A3B8]" fontSize="10" fontWeight="700">
                    {pad.label}
                  </text>
                  <text x={padX + 21} y="84" textAnchor="middle" className="fill-[#475569] dark:fill-[#94A3B8]" fontSize="10.5" fontWeight="700">
                    {pad.value}
                  </text>
                </g>
              );
            })}
          </motion.svg>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {activeSpecimen.pads.map((pad) => (
              <div
                key={pad.key}
                className={`rounded-lg border px-3 py-2 text-xs font-bold tabular-nums ${
                  pad.abnormal
                    ? 'border-[#DC2626]/40 bg-[#DC2626]/10 text-[#DC2626] dark:text-red-400'
                    : 'border-[#10B981]/30 bg-white text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC]'
                }`}
              >
                {pad.label}: {pad.value}
              </div>
            ))}
          </div>
        </div>

        {/* Microscopic Sediment Field-of-View SVG */}
        <div className="flex flex-col justify-between gap-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#334155] dark:bg-[#0F172A]">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                Microscopic Sediment Field (400× HPF / 100× LPF)
              </span>
              <span className="text-[11px] font-bold text-[#10B981]">
                {polarized ? 'Polarized Birefringence' : 'Brightfield / Low Light'}
              </span>
            </div>

            <motion.svg
              viewBox="0 0 360 200"
              role="img"
              aria-label={`Microscopic urine sediment for ${activeSpecimen.label}`}
              className="h-48 w-full rounded-lg border border-[#E2E8F0] dark:border-[#334155]"
              initial={false}
              animate={{
                backgroundColor: polarized ? '#0F172A' : '#F8FAFC',
              }}
              transition={{ duration: 0.25 }}
            >
              {/* Circular eyepiece field */}
              <circle
                cx="180"
                cy="100"
                r="88"
                fill={polarized ? '#1E293B' : '#FFFFFF'}
                stroke={polarized ? '#0F766E' : '#CBD5E1'}
                strokeWidth="3"
              />

              {activeSpecimen.id === 'normal' && (
                <g>
                  {/* Hyaline cast (low-refractile clear cylinder) */}
                  <motion.rect
                    data-testid="hyaline-cast-rect"
                    x="118"
                    y="72"
                    width="96"
                    height="28"
                    rx="14"
                    fill="#E2E8F0"
                    fillOpacity="0.45"
                    stroke="#94A3B8"
                    strokeDasharray="4 3"
                    strokeWidth="1.5"
                    animate={{ attrY: [72, 75, 72] }}
                    transition={{ duration: 3.5, repeat: Infinity }}
                  />
                  {/* Squamous epithelial cell */}
                  <polygon
                    points="220,120 248,112 256,138 232,150 212,138"
                    fill="#CBD5E1"
                    fillOpacity="0.6"
                    stroke="#64748B"
                    strokeWidth="1.2"
                  />
                  <circle cx="234" cy="131" r="4" fill="#475569" />
                </g>
              )}

              {activeSpecimen.id === 'uti' && (
                <g>
                  {/* WBC Cast */}
                  <rect
                    x="104"
                    y="66"
                    width="118"
                    height="36"
                    rx="16"
                    fill="#CCFBF1"
                    stroke="#0F766E"
                    strokeWidth="2"
                  />
                  {[122, 146, 170, 194, 206].map((cx, i) => (
                    <g key={cx}>
                      <circle cx={cx} cy={i % 2 === 0 ? 80 : 88} r="8" fill="#E2E8F0" stroke="#0F766E" strokeWidth="1.2" />
                      <circle cx={cx - 2} cy={i % 2 === 0 ? 79 : 87} r="2.2" fill="#0F172A" />
                      <circle cx={cx + 2} cy={i % 2 === 0 ? 81 : 89} r="2.2" fill="#0F172A" />
                    </g>
                  ))}
                  {/* Free WBCs & motile rod bacteria */}
                  <circle cx="142" cy="136" r="9" fill="#E2E8F0" stroke="#0F766E" strokeWidth="1.5" />
                  <circle cx="142" cy="136" r="3.5" fill="#0F172A" />
                  <motion.rect
                    data-testid="uti-rod-1"
                    x="196"
                    y="128"
                    width="14"
                    height="4.5"
                    rx="2.2"
                    fill="#DC2626"
                    animate={{ attrX: [196, 206, 196], rotate: [12, -10, 12] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                  />
                  <motion.rect
                    data-testid="uti-rod-2"
                    x="222"
                    y="142"
                    width="14"
                    height="4.5"
                    rx="2.2"
                    fill="#DC2626"
                    animate={{ attrX: [222, 214, 222], rotate: [-20, 8, -20] }}
                    transition={{ duration: 2.1, repeat: Infinity }}
                  />
                </g>
              )}

              {activeSpecimen.id === 'nephrotic' && (
                <g>
                  {/* Fatty cast */}
                  <rect
                    x="108"
                    y="62"
                    width="110"
                    height="34"
                    rx="15"
                    fill="#FEF3C7"
                    stroke="#D97706"
                    strokeWidth="2"
                  />
                  {[126, 144, 162, 180, 198].map((cx, i) => (
                    <circle
                      key={cx}
                      cx={cx}
                      cy={i % 2 === 0 ? 75 : 83}
                      r="6"
                      fill={polarized ? '#34D399' : '#FDE047'}
                      stroke="#B45309"
                      strokeWidth="1.2"
                    />
                  ))}
                  {/* Oval fat body + Maltese cross when polarized */}
                  <circle
                    cx="208"
                    cy="138"
                    r="20"
                    fill={polarized ? '#0F172A' : '#FEF08A'}
                    stroke="#F59E0B"
                    strokeWidth="2"
                  />
                  {polarized ? (
                    <g>
                      <path d="M 194 124 L 222 152 M 222 124 L 194 152" stroke="#34D399" strokeWidth="4" />
                      <circle cx="208" cy="138" r="15" fill="none" stroke="#FBBF24" strokeWidth="2.5" strokeDasharray="7 5" />
                    </g>
                  ) : (
                    <g>
                      <circle cx="202" cy="133" r="5" fill="#F59E0B" />
                      <circle cx="214" cy="141" r="6" fill="#F59E0B" />
                      <circle cx="203" cy="145" r="4" fill="#D97706" />
                    </g>
                  )}
                  {/* Waxy cast fragment */}
                  <path
                    d="M 118 126 L 164 126 L 160 148 L 118 148 Z"
                    fill="#CBD5E1"
                    stroke="#475569"
                    strokeWidth="2"
                  />
                </g>
              )}

              {activeSpecimen.id === 'glomerulonephritis' && (
                <g>
                  {/* RBC Cast */}
                  <rect
                    x="104"
                    y="66"
                    width="122"
                    height="36"
                    rx="16"
                    fill="#FFE4E6"
                    stroke="#DC2626"
                    strokeWidth="2.2"
                  />
                  {[120, 136, 152, 168, 184, 200, 212].map((cx, i) => (
                    <circle
                      key={cx}
                      cx={cx}
                      cy={i % 2 === 0 ? 79 : 88}
                      r="7"
                      fill="#E11D48"
                      stroke="#9F1239"
                      strokeWidth="1"
                    />
                  ))}
                  {/* Dysmorphic acanthocytes */}
                  <g transform="translate(155, 136)">
                    <circle cx="0" cy="0" r="10" fill="#FB7185" stroke="#BE123C" strokeWidth="1.5" />
                    <circle cx="-9" cy="-4" r="3.5" fill="#FB7185" stroke="#BE123C" strokeWidth="1.2" />
                    <circle cx="8" cy="6" r="3" fill="#FB7185" stroke="#BE123C" strokeWidth="1.2" />
                  </g>
                  <g transform="translate(206, 134)">
                    <circle cx="0" cy="0" r="9.5" fill="#FB7185" stroke="#BE123C" strokeWidth="1.5" />
                    <circle cx="9" cy="-3" r="3.5" fill="#FB7185" stroke="#BE123C" strokeWidth="1.2" />
                  </g>
                </g>
              )}

              {activeSpecimen.id === 'acidic-crystals' && (
                <g>
                  {/* Envelope Calcium Oxalate Dihydrate */}
                  <g transform="translate(122, 64)">
                    <rect
                      width="38"
                      height="38"
                      fill={polarized ? '#38BDF8' : '#E2E8F0'}
                      fillOpacity="0.65"
                      stroke="#475569"
                      strokeWidth="2"
                    />
                    <line x1="0" y1="0" x2="38" y2="38" stroke="#334155" strokeWidth="1.8" />
                    <line x1="38" y1="0" x2="0" y2="38" stroke="#334155" strokeWidth="1.8" />
                  </g>
                  <g transform="translate(132, 122)">
                    <rect
                      width="28"
                      height="28"
                      fill={polarized ? '#34D399' : '#E2E8F0'}
                      fillOpacity="0.65"
                      stroke="#475569"
                      strokeWidth="1.8"
                    />
                    <line x1="0" y1="0" x2="28" y2="28" stroke="#334155" strokeWidth="1.5" />
                    <line x1="28" y1="0" x2="0" y2="28" stroke="#334155" strokeWidth="1.5" />
                  </g>
                  {/* Amber Rhombic / Rosette Uric Acid */}
                  <polygon
                    points="214,66 248,88 214,110 180,88"
                    fill={polarized ? '#FDE047' : '#F59E0B'}
                    fillOpacity="0.85"
                    stroke="#B45309"
                    strokeWidth="2"
                  />
                  <polygon
                    points="218,120 242,135 218,150 194,135"
                    fill={polarized ? '#FB7185' : '#D97706'}
                    fillOpacity="0.85"
                    stroke="#92400E"
                    strokeWidth="1.8"
                  />
                </g>
              )}

              {activeSpecimen.id === 'alkaline-crystals' && (
                <g>
                  {/* Coffin-lid Triple Phosphate Prisms */}
                  <g transform="translate(115, 62)">
                    <polygon
                      points="0,20 14,0 76,0 90,20 76,40 14,40"
                      fill={polarized ? '#67E8F9' : '#F1F5F9'}
                      stroke="#475569"
                      strokeWidth="2"
                    />
                    <line x1="14" y1="0" x2="24" y2="20" stroke="#64748B" strokeWidth="1.4" />
                    <line x1="14" y1="40" x2="24" y2="20" stroke="#64748B" strokeWidth="1.4" />
                    <line x1="24" y1="20" x2="66" y2="20" stroke="#64748B" strokeWidth="1.4" />
                    <line x1="76" y1="0" x2="66" y2="20" stroke="#64748B" strokeWidth="1.4" />
                    <line x1="76" y1="40" x2="66" y2="20" stroke="#64748B" strokeWidth="1.4" />
                  </g>
                  <g transform="translate(152, 118) rotate(12)">
                    <polygon
                      points="0,16 12,0 64,0 76,16 64,32 12,32"
                      fill={polarized ? '#2DD4BF' : '#F1F5F9'}
                      stroke="#475569"
                      strokeWidth="1.8"
                    />
                    <line x1="12" y1="0" x2="20" y2="16" stroke="#64748B" strokeWidth="1.2" />
                    <line x1="12" y1="32" x2="20" y2="16" stroke="#64748B" strokeWidth="1.2" />
                    <line x1="20" y1="16" x2="56" y2="16" stroke="#64748B" strokeWidth="1.2" />
                    <line x1="64" y1="0" x2="56" y2="16" stroke="#64748B" strokeWidth="1.2" />
                    <line x1="64" y1="32" x2="56" y2="16" stroke="#64748B" strokeWidth="1.2" />
                  </g>
                </g>
              )}
            </motion.svg>
          </div>

          <div className="space-y-2">
            <div
              data-testid="sediment-caption"
              className="rounded-lg border border-[#0F766E]/25 bg-white p-3 text-xs font-semibold leading-relaxed text-[#0F172A] dark:border-[#14B8A6]/30 dark:bg-[#1E293B] dark:text-[#F8FAFC]"
            >
              {activeSpecimen.sedimentCaption}
            </div>
            <div className="rounded-lg border border-[#E2E8F0] bg-white p-3 text-xs leading-relaxed text-[#475569] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#94A3B8]">
              <strong className="text-[#0F172A] dark:text-[#F8FAFC]">Board Pearl:</strong>{' '}
              {activeSpecimen.clinicalPearl}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
