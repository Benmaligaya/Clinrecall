import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, FlaskConical, Layers, ShieldAlert } from 'lucide-react';

export interface ElisaHookSimProps {
  initialPreset?: string;
}

type ElisaTab = 'elisa-animator' | 'zone-of-equivalence';
type ElisaFormat = 'direct' | 'indirect' | 'sandwich' | 'competitive';
type ElisaStep = 1 | 2 | 3 | 4;

interface FormatMeta {
  id: ElisaFormat;
  label: string;
  step1Label: string;
  step2Label: string;
  step3Label: string;
  step4Label: string;
  signalRelation: string;
  clinicalExample: string;
}

const FORMAT_CONFIGS: readonly FormatMeta[] = [
  {
    id: 'direct',
    label: 'Direct',
    step1Label: 'Target antigen adsorbed directly onto polystyrene microwell',
    step2Label: 'Blocking buffer applied (no separate primary unlabeled Ab step needed)',
    step3Label: 'Enzyme-labeled (HRP) antigen-specific primary antibody binds directly',
    step4Label: 'TMB chromogenic substrate converted to yellow product (450 nm)',
    signalRelation: 'Direct: Signal ∝ [Antigen] (fastest format, fewer wash steps)',
    clinicalExample: 'Rapid antigen detection or immunohistochemical tissue staining.',
  },
  {
    id: 'indirect',
    label: 'Indirect',
    step1Label: 'Known purified antigen coated onto solid-phase microwell',
    step2Label: 'Patient serum added; primary anti-analyte antibody binds antigen',
    step3Label: 'Enzyme-labeled (HRP) anti-human IgG/IgM secondary conjugate binds primary Ab',
    step4Label: 'TMB chromogenic substrate turns yellow; multiple conjugates amplify signal',
    signalRelation: 'Direct: Signal ∝ [Patient Antibody] (high sensitivity via secondary amplification)',
    clinicalExample: 'HIV screening, Lyme/Syphilis EIA, and autoimmune ANA antibody detection.',
  },
  {
    id: 'sandwich',
    label: 'Sandwich',
    step1Label: 'Capture monoclonal antibody coated onto solid-phase microwell',
    step2Label: 'Patient sample added; target antigen with ≥2 epitopes binds capture Ab',
    step3Label: 'Enzyme-labeled detection antibody binds second epitope, forming Ab-Ag-Ab sandwich',
    step4Label: 'Chromogenic substrate develops strong yellow signal proportional to analyte',
    signalRelation: 'Direct: Signal ∝ [Antigen] (high specificity; susceptible to high-dose hook in 1-step assays)',
    clinicalExample: 'Serum β-hCG, cardiac troponin I/T, TSH, and PSA quantification.',
  },
  {
    id: 'competitive',
    label: 'Competitive',
    step1Label: 'Limiting number of capture antibodies coated onto solid-phase microwell',
    step2Label: 'Unlabeled patient analyte competes with tracer for limited binding sites',
    step3Label: 'Enzyme-labeled antigen tracer occupies only remaining unoccupied antibody sites',
    step4Label: 'Inverse readout: high analyte blocks tracer (low color); low analyte yields high color',
    signalRelation: 'Inverse: Signal ∝ 1 / [Analyte] (maximal color at zero analyte concentration)',
    clinicalExample: 'Small-molecule haptens with a single epitope: free T4, cortisol, therapeutic drugs.',
  },
];

const STEP_BUTTONS: ReadonlyArray<{ step: ElisaStep; title: string; shortLabel: string }> = [
  { step: 1, title: '1. Antigen/Capture Coat', shortLabel: '1. Coat' },
  { step: 2, title: '2. Sample / Primary Ab', shortLabel: '2. Sample / 1° Ab' },
  { step: 3, title: '3. Enzyme-Linked Conjugate', shortLabel: '3. Enzyme Conjugate' },
  { step: 4, title: '4. Chromogenic Substrate', shortLabel: '4. Chromogenic Substrate' },
];

function getInitialTab(preset?: string): ElisaTab {
  return preset === 'zone-of-equivalence' ? 'zone-of-equivalence' : 'elisa-animator';
}

function getInitialFormat(preset?: string): ElisaFormat {
  if (preset === 'elisa-principles') return 'sandwich';
  if (preset === 'complement-hypersensitivity') return 'indirect';
  return 'sandwich';
}

export function ElisaHookSim({ initialPreset = 'elisa-principles' }: ElisaHookSimProps) {
  const [activeTab, setActiveTab] = useState<ElisaTab>(() => getInitialTab(initialPreset));
  const [format, setFormat] = useState<ElisaFormat>(() => getInitialFormat(initialPreset));
  const [step, setStep] = useState<ElisaStep>(1);
  const [competitiveHighAnalyte, setCompetitiveHighAnalyte] = useState<boolean>(true);
  const [antibodyLevel, setAntibodyLevel] = useState<number>(50);

  const activeFormat = FORMAT_CONFIGS.find((cfg) => cfg.id === format) ?? FORMAT_CONFIGS[2]!;
  const isComplementPreset = initialPreset === 'complement-hypersensitivity';

  const currentStepDescription = useMemo(() => {
    if (step === 1) return activeFormat.step1Label;
    if (step === 2) return activeFormat.step2Label;
    if (step === 3) return activeFormat.step3Label;
    return activeFormat.step4Label;
  }, [activeFormat, step]);

  const elisaSignalState = useMemo(() => {
    if (step < 4) {
      return {
        developed: false,
        tone: 'neutral' as const,
        label: `Pending Step 4 — ${STEP_BUTTONS[step - 1]?.title ?? 'Prepare Well'}`,
        wellFill: '#E0E7FF',
        wellOpacity: 0.35,
      };
    }

    if (format === 'competitive') {
      if (competitiveHighAnalyte) {
        return {
          developed: true,
          tone: 'coral' as const,
          label: 'Inverse Signal Suppressed — High Patient Analyte Displaced Enzyme Tracer',
          wellFill: '#FEF9C3',
          wellOpacity: 0.4,
        };
      }
      return {
        developed: true,
        tone: 'mint' as const,
        label: 'Inverse Signal: Color Developed (High Absorbance at Zero/Low Analyte)',
        wellFill: '#FACC15',
        wellOpacity: 0.88,
      };
    }

    return {
      developed: true,
      tone: 'mint' as const,
      label: 'Positive Signal: Color Developed (450 nm Yellow Chromogen)',
      wellFill: '#FACC15',
      wellOpacity: 0.9,
    };
  }, [competitiveHighAnalyte, format, step]);

  // Zone of Equivalence calculations (0..100 antibody level; 29..71 = Equivalence)
  const zoneState = useMemo(() => {
    if (antibodyLevel >= 72) {
      return {
        id: 'prozone' as const,
        badge: 'Prozone (False Negative) — Antibody Excess',
        shortTitle: 'Prozone (Ab Excess — False Negative)',
        tone: 'coral' as const,
        summary:
          'Excess free antibody saturates every antigenic epitope individually, preventing multi-antigen lattice bridges.',
        remedy: 'Action: Perform serial serum dilutions (e.g., 1:2 to 1:64) to restore equivalence.',
      };
    }
    if (antibodyLevel <= 28) {
      return {
        id: 'postzone' as const,
        badge: 'Postzone (False Negative) — Antigen Excess',
        shortTitle: 'Postzone (Ag Excess — False Negative)',
        tone: 'coral' as const,
        summary:
          'Excess soluble antigen saturates both Fab arms of every antibody (or both capture + label Ab in 1-step sandwich assays: High-Dose Hook Effect).',
        remedy: 'Action: Dilute specimen (1:10 / 1:100) and repeat to unmask true elevated titer.',
      };
    }
    return {
      id: 'equivalence' as const,
      badge: 'Zone of Equivalence (Optimal Lattice)',
      shortTitle: 'Zone of Equivalence (Optimal Lattice)',
      tone: 'mint' as const,
      summary:
        'Optimal antigen-to-antibody ratio allows multivalent cross-linking into a large, visible precipitate or strong sandwich signal.',
      remedy: 'Peak lattice stability: true positive agglutination / precipitation readout.',
    };
  }, [antibodyLevel]);

  // Precipitin bell curve geometry (viewBox 0 0 420 185)
  const plotLeft = 44;
  const plotRight = 386;
  const plotTop = 26;
  const plotBottom = 148;
  const plotWidth = plotRight - plotLeft;
  const plotHeight = plotBottom - plotTop;

  const precipitinCurvePath = useMemo(() => {
    const pts: string[] = [];
    for (let xVal = 0; xVal <= 100; xVal += 2) {
      const yNorm = Math.exp(-Math.pow((xVal - 50) / 21, 2));
      const px = plotLeft + (xVal / 100) * plotWidth;
      const py = plotBottom - yNorm * plotHeight;
      pts.push(`${xVal === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [plotHeight, plotWidth]);

  const markerNorm = Math.exp(-Math.pow((antibodyLevel - 50) / 21, 2));
  const markerX = Number((plotLeft + (antibodyLevel / 100) * plotWidth).toFixed(1));
  const markerY = Number((plotBottom - markerNorm * plotHeight).toFixed(1));

  return (
    <section
      aria-label="Immunology ELISA and Zone of Equivalence Simulator"
      className="rounded-3xl border border-[#E5E0F5] bg-white p-5 shadow-sm dark:border-[#2E254B] dark:bg-[#1B162B]"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7C3AED]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]">
            <FlaskConical className="h-3.5 w-3.5" />
            Immunology &amp; Serology Lab
          </span>
          <h3 className="mt-1.5 text-lg font-extrabold text-[#1A152E] dark:text-[#F8FAFC]">
            {activeTab === 'elisa-animator'
              ? 'ELISA Format & Microwell Signal Animator'
              : 'Lattice Theory & Zone of Equivalence Curve'}
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Immunology Simulation Modes"
          className="inline-flex rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-1 dark:border-[#2E254B] dark:bg-[#110E1B]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'elisa-animator'}
            onClick={() => setActiveTab('elisa-animator')}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
              activeTab === 'elisa-animator'
                ? 'bg-[#7C3AED] text-white shadow-sm'
                : 'text-[#5B5475] hover:text-[#1A152E] dark:text-[#A59EC4] dark:hover:text-white'
            }`}
          >
            ELISA Step Animator
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'zone-of-equivalence'}
            onClick={() => setActiveTab('zone-of-equivalence')}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
              activeTab === 'zone-of-equivalence'
                ? 'bg-[#7C3AED] text-white shadow-sm'
                : 'text-[#5B5475] hover:text-[#1A152E] dark:text-[#A59EC4] dark:hover:text-white'
            }`}
          >
            Zone of Equivalence
          </button>
        </div>
      </div>

      {isComplementPreset && (
        <div className="mb-4 flex items-start gap-2 rounded-2xl border border-[#8B5CF6]/30 bg-[#7C3AED]/10 px-3.5 py-2.5 text-xs text-[#4C1D95] dark:border-[#8B5CF6]/40 dark:bg-[#8B5CF6]/15 dark:text-[#DDD6FE]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED] dark:text-[#C4B5FD]" />
          <span>
            <strong>Complement &amp; Hypersensitivity Context:</strong> Antibody-antigen immune complexes fix{' '}
            <strong>C1qrs → C3b → C5b–C9 (MAC)</strong> in Type II/III hypersensitivity, while solid-phase immunoassays
            isolate specific IgG/IgM/IgE binding without complement interference (56°C heat inactivation).
          </span>
        </div>
      )}

      {activeTab === 'elisa-animator' ? (
        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          {/* Microwell Binding SVG */}
          <div className="rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-4 dark:border-[#2E254B] dark:bg-[#110E1B]">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1A152E] dark:text-[#F8FAFC]">
                <Layers className="h-3.5 w-3.5 text-[#7C3AED]" />
                {activeFormat.label} ELISA — Step {step} of 4
              </span>
              <span className="rounded-full bg-[#7C3AED]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#7C3AED] dark:text-[#C4B5FD]">
                {format === 'competitive' ? 'Inverse Signal' : 'Direct Signal'}
              </span>
            </div>

            <motion.svg
              viewBox="0 0 460 220"
              role="img"
              aria-label={`${activeFormat.label} ELISA microwell at step ${step}: ${currentStepDescription}`}
              className="h-56 w-full rounded-xl bg-white/85 dark:bg-[#1B162B]"
            >
              {/* Chromogen reaction solution fill */}
              <motion.rect
                x={92}
                y={56}
                width={276}
                height={128}
                rx={16}
                initial={false}
                animate={{
                  fill: elisaSignalState.wellFill,
                  fillOpacity: elisaSignalState.wellOpacity,
                }}
                transition={{ duration: 0.35 }}
              />

              {/* Polystyrene microwell U-wall */}
              <path
                d="M 88 38 L 88 164 Q 88 188 112 188 L 348 188 Q 372 188 372 164 L 372 38"
                fill="none"
                stroke="#7C3AED"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* Step 1: Solid-phase coat */}
              {format === 'sandwich' || format === 'competitive' ? (
                <g>
                  {[145, 230, 315].map((cx) => (
                    <g key={cx}>
                      {/* Capture Y-antibody anchored to bottom */}
                      <path
                        d={`M ${cx} 186 L ${cx} 164 M ${cx} 164 L ${cx - 12} 150 M ${cx} 164 L ${cx + 12} 150`}
                        fill="none"
                        stroke="#6D28D9"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                    </g>
                  ))}
                </g>
              ) : (
                <g>
                  {[145, 230, 315].map((cx) => (
                    <circle key={cx} cx={cx} cy={174} r={11} fill="#8B5CF6" stroke="#FFFFFF" strokeWidth="2" />
                  ))}
                </g>
              )}

              {/* Step 2: Sample / Primary Ab */}
              {step >= 2 && (
                <g>
                  {format === 'sandwich' &&
                    [145, 230, 315].map((cx) => (
                      <motion.circle
                        key={cx}
                        cx={cx}
                        cy={146}
                        r={10}
                        fill="#10B981"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                      />
                    ))}

                  {format === 'indirect' &&
                    [145, 230, 315].map((cx) => (
                      <motion.path
                        key={cx}
                        d={`M ${cx} 136 L ${cx} 152 M ${cx} 152 L ${cx - 10} 163 M ${cx} 152 L ${cx + 10} 163`}
                        fill="none"
                        stroke="#0EA5E9"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      />
                    ))}

                  {format === 'competitive' &&
                    [145, 230, 315].map((cx, idx) =>
                      competitiveHighAnalyte || idx === 1 ? (
                        <motion.circle
                          key={cx}
                          cx={cx}
                          cy={146}
                          r={10}
                          fill="#10B981"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                        />
                      ) : null,
                    )}

                  {format === 'direct' && (
                    <text
                      x="230"
                      y="138"
                      textAnchor="middle"
                      className="fill-[#475569] dark:fill-[#94A3B8]"
                      fontSize="10.5"
                      fontWeight="700"
                    >
                      Well Blocked (BSA/Casein)
                    </text>
                  )}
                </g>
              )}

              {/* Step 3: Enzyme-Linked Conjugate (HRP) */}
              {step >= 3 && (
                <g>
                  {format === 'direct' &&
                    [145, 230, 315].map((cx) => (
                      <g key={cx}>
                        <path
                          d={`M ${cx} 130 L ${cx} 150 M ${cx} 150 L ${cx - 10} 162 M ${cx} 150 L ${cx + 10} 162`}
                          fill="none"
                          stroke="#F43F5E"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                        <circle cx={cx} cy={123} r={9} fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />
                        <text x={cx} y={126} textAnchor="middle" fill="#1E1B4B" fontSize="7.5" fontWeight="800">
                          E
                        </text>
                      </g>
                    ))}

                  {format === 'indirect' &&
                    [145, 230, 315].map((cx) => (
                      <g key={cx}>
                        <path
                          d={`M ${cx} 102 L ${cx} 122 M ${cx} 122 L ${cx - 10} 134 M ${cx} 122 L ${cx + 10} 134`}
                          fill="none"
                          stroke="#F43F5E"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                        <circle cx={cx} cy={95} r={9} fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />
                        <text x={cx} y={98} textAnchor="middle" fill="#1E1B4B" fontSize="7.5" fontWeight="800">
                          E
                        </text>
                      </g>
                    ))}

                  {format === 'sandwich' &&
                    [145, 230, 315].map((cx) => (
                      <g key={cx}>
                        <path
                          d={`M ${cx} 104 L ${cx} 124 M ${cx} 124 L ${cx - 10} 136 M ${cx} 124 L ${cx + 10} 136`}
                          fill="none"
                          stroke="#F43F5E"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                        <circle cx={cx} cy={97} r={9} fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />
                        <text x={cx} y={100} textAnchor="middle" fill="#1E1B4B" fontSize="7.5" fontWeight="800">
                          E
                        </text>
                      </g>
                    ))}

                  {format === 'competitive' &&
                    [145, 230, 315].map((cx, idx) =>
                      !competitiveHighAnalyte && idx !== 1 ? (
                        <g key={cx}>
                          <circle cx={cx} cy={146} r={10} fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
                          <text x={cx} y={149} textAnchor="middle" fill="#1E1B4B" fontSize="8" fontWeight="800">
                            E
                          </text>
                        </g>
                      ) : null,
                    )}
                </g>
              )}

              {/* Step 4: Chromogen Conversion Sparkles */}
              {step === 4 && !(format === 'competitive' && competitiveHighAnalyte) && (
                <g>
                  {[
                    { cx: 135, cy: 76 },
                    { cx: 200, cy: 68 },
                    { cx: 268, cy: 74 },
                    { cx: 326, cy: 80 },
                  ].map((dot, idx) => (
                    <motion.circle
                      key={idx}
                      cx={dot.cx}
                      cy={dot.cy}
                      r={5}
                      fill="#EAB308"
                      animate={{ opacity: [0.35, 1, 0.35], r: [4, 7, 4] }}
                      transition={{ duration: 1.4, repeat: Infinity, delay: idx * 0.2 }}
                    />
                  ))}
                  <text
                    x="230"
                    y="54"
                    textAnchor="middle"
                    className="fill-[#92400E] dark:fill-[#FDE047]"
                    fontSize="11"
                    fontWeight="800"
                  >
                    TMB + H₂O₂ → Yellow Chromogen (450 nm)
                  </text>
                </g>
              )}

              <text
                x="230"
                y="208"
                textAnchor="middle"
                className="fill-[#475569] dark:fill-[#94A3B8]"
                fontSize="10.5"
                fontWeight="700"
              >
                Polystyrene Solid-Phase Microwell · Wash cycles remove unbound reagents
              </text>
            </motion.svg>

            {/* Live Signal Status */}
            <div
              data-testid="elisa-signal-status"
              className={`mt-3 flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-extrabold ${
                elisaSignalState.tone === 'mint'
                  ? 'border-[#10B981]/40 bg-[#10B981]/10 text-[#047857] dark:text-[#6EE7B7]'
                  : elisaSignalState.tone === 'coral'
                    ? 'border-[#F43F5E]/40 bg-[#F43F5E]/10 text-[#BE123C] dark:text-[#FDA4AF]'
                    : 'border-[#E5E0F5] bg-white text-[#5B5475] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#A59EC4]'
              }`}
            >
              {elisaSignalState.developed ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertTriangle className="h-4 w-4 shrink-0" />
              )}
              <span>{elisaSignalState.label}</span>
            </div>
          </div>

          {/* Controls: Format + Steps */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-4 dark:border-[#2E254B] dark:bg-[#110E1B]">
            <div className="space-y-4">
              <div>
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#5B5475] dark:text-[#A59EC4]">
                  ELISA Assay Format
                </span>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
                  {FORMAT_CONFIGS.map((cfg) => (
                    <button
                      key={cfg.id}
                      type="button"
                      onClick={() => setFormat(cfg.id)}
                      className={`rounded-xl border-b-4 px-3 py-2 text-xs font-bold transition-all active:translate-y-0.5 active:border-b-2 ${
                        format === cfg.id
                          ? 'border-[#5B21B6] bg-[#7C3AED] text-white'
                          : 'border-[#E5E0F5] bg-white text-[#1A152E] hover:border-[#8B5CF6] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#F8FAFC]'
                      }`}
                    >
                      {cfg.label}
                    </button>
                  ))}
                </div>
              </div>

              {format === 'competitive' && (
                <div className="flex items-center justify-between rounded-xl border border-[#E5E0F5] bg-white px-3 py-2 text-xs dark:border-[#2E254B] dark:bg-[#1B162B]">
                  <span className="font-bold text-[#1A152E] dark:text-[#F8FAFC]">Sample Analyte Level:</span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setCompetitiveHighAnalyte(true)}
                      className={`rounded-lg px-2.5 py-1 font-bold ${
                        competitiveHighAnalyte
                          ? 'bg-[#F43F5E] text-white'
                          : 'bg-[#F7F6FB] text-[#5B5475] dark:bg-[#110E1B] dark:text-[#A59EC4]'
                      }`}
                    >
                      High Analyte
                    </button>
                    <button
                      type="button"
                      onClick={() => setCompetitiveHighAnalyte(false)}
                      className={`rounded-lg px-2.5 py-1 font-bold ${
                        !competitiveHighAnalyte
                          ? 'bg-[#10B981] text-white'
                          : 'bg-[#F7F6FB] text-[#5B5475] dark:bg-[#110E1B] dark:text-[#A59EC4]'
                      }`}
                    >
                      Zero / Low
                    </button>
                  </div>
                </div>
              )}

              <div>
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#5B5475] dark:text-[#A59EC4]">
                  Assay Sequence Steps
                </span>
                <div className="grid gap-2">
                  {STEP_BUTTONS.map((btn) => {
                    const active = step === btn.step;
                    const completed = step > btn.step;
                    return (
                      <button
                        key={btn.step}
                        type="button"
                        onClick={() => setStep(btn.step)}
                        className={`flex items-center justify-between rounded-xl border-b-4 px-3.5 py-2 text-left text-xs font-bold transition-all active:translate-y-0.5 active:border-b-2 ${
                          active
                            ? 'border-[#5B21B6] bg-[#7C3AED] text-white'
                            : completed
                              ? 'border-[#10B981]/50 bg-[#10B981]/10 text-[#047857] dark:text-[#6EE7B7]'
                              : 'border-[#E5E0F5] bg-white text-[#1A152E] hover:border-[#8B5CF6] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#F8FAFC]'
                        }`}
                      >
                        <span>{btn.title}</span>
                        <span className="text-[10.5px] opacity-85">
                          {active ? 'Active' : completed ? 'Done' : 'Pending'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-2.5 flex gap-2">
                  <button
                    type="button"
                    disabled={step === 1}
                    onClick={() => setStep((prev) => (prev > 1 ? ((prev - 1) as ElisaStep) : 1))}
                    className="flex-1 rounded-xl border border-[#E5E0F5] bg-white px-3 py-1.5 text-xs font-bold text-[#1A152E] disabled:opacity-40 dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#F8FAFC]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={step === 4}
                    onClick={() => setStep((prev) => (prev < 4 ? ((prev + 1) as ElisaStep) : 4))}
                    className="flex-1 rounded-xl bg-[#7C3AED] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-40"
                  >
                    Next Step
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#E5E0F5] bg-white p-3 text-xs leading-relaxed text-[#5B5475] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#A59EC4]">
              <p>
                <strong className="text-[#1A152E] dark:text-[#F8FAFC]">Step Detail:</strong> {currentStepDescription}
              </p>
              <p className="mt-1.5">
                <strong className="text-[#1A152E] dark:text-[#F8FAFC]">Signal Rule:</strong> {activeFormat.signalRelation}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          {/* Zone of Equivalence Precipitin Curve + Lattice SVG */}
          <div className="space-y-4 rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-4 dark:border-[#2E254B] dark:bg-[#110E1B]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#1A152E] dark:text-[#F8FAFC]">
                Marrack’s Lattice &amp; Precipitin Curve
              </span>
              <span
                data-testid="zone-status-badge"
                className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                  zoneState.tone === 'mint'
                    ? 'bg-[#10B981]/15 text-[#047857] dark:text-[#6EE7B7]'
                    : 'bg-[#F43F5E]/15 text-[#BE123C] dark:text-[#FDA4AF]'
                }`}
              >
                {zoneState.badge}
              </span>
            </div>

            {/* Precipitin Bell Curve SVG */}
            <motion.svg
              viewBox="0 0 420 185"
              role="img"
              aria-label={`Precipitin curve at antibody concentration ${antibodyLevel}%: ${zoneState.badge}`}
              className="h-44 w-full rounded-xl bg-white/85 dark:bg-[#1B162B]"
            >
              {/* Zone shading bands */}
              <rect
                x={plotLeft}
                y={plotTop}
                width={plotWidth * 0.28}
                height={plotHeight}
                fill="#F43F5E"
                fillOpacity="0.08"
              />
              <rect
                x={plotLeft + plotWidth * 0.28}
                y={plotTop}
                width={plotWidth * 0.44}
                height={plotHeight}
                fill="#10B981"
                fillOpacity="0.1"
              />
              <rect
                x={plotLeft + plotWidth * 0.72}
                y={plotTop}
                width={plotWidth * 0.28}
                height={plotHeight}
                fill="#F43F5E"
                fillOpacity="0.08"
              />

              <text x={plotLeft + plotWidth * 0.14} y={40} textAnchor="middle" className="fill-[#BE123C] dark:fill-[#FB7185]" fontSize="9.5" fontWeight="800">
                Postzone
              </text>
              <text x={plotLeft + plotWidth * 0.5} y={40} textAnchor="middle" className="fill-[#047857] dark:fill-[#34D399]" fontSize="9.5" fontWeight="800">
                Equivalence
              </text>
              <text x={plotLeft + plotWidth * 0.86} y={40} textAnchor="middle" className="fill-[#BE123C] dark:fill-[#FB7185]" fontSize="9.5" fontWeight="800">
                Prozone
              </text>

              {/* Axes */}
              <line x1={plotLeft} y1={plotBottom} x2={plotRight} y2={plotBottom} stroke="#94A3B8" strokeWidth="2" />
              <line x1={plotLeft} y1={plotTop} x2={plotLeft} y2={plotBottom} stroke="#94A3B8" strokeWidth="2" />

              {/* Precipitin bell curve */}
              <path d={precipitinCurvePath} fill="none" stroke="#7C3AED" strokeWidth="3.5" strokeLinecap="round" />

              {/* Operating point */}
              <motion.circle
                data-testid="equivalence-point"
                cx={markerX}
                cy={markerY}
                r={7}
                fill={zoneState.tone === 'mint' ? '#10B981' : '#F43F5E'}
                stroke="#FFFFFF"
                strokeWidth="2.5"
                initial={false}
                animate={{ cx: markerX, cy: markerY }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              />

              <text
                x={(plotLeft + plotRight) / 2}
                y={170}
                textAnchor="middle"
                className="fill-[#475569] dark:fill-[#94A3B8]"
                fontSize="10.5"
                fontWeight="700"
              >
                Increasing Antibody Concentration (← Diluted · Undiluted Serum →)
              </text>
            </motion.svg>

            {/* Molecular Lattice SVG */}
            <motion.svg
              viewBox="0 0 420 135"
              role="img"
              aria-label={`Molecular lattice visualization for ${zoneState.shortTitle}`}
              className="h-32 w-full rounded-xl bg-white/85 dark:bg-[#1B162B]"
            >
              {zoneState.id === 'equivalence' && (
                <g>
                  {/* Optimal cross-linked lattice */}
                  <line x1="120" y1="66" x2="210" y2="42" stroke="#10B981" strokeWidth="3" />
                  <line x1="210" y1="42" x2="300" y2="66" stroke="#10B981" strokeWidth="3" />
                  <line x1="120" y1="66" x2="210" y2="92" stroke="#10B981" strokeWidth="3" />
                  <line x1="210" y1="92" x2="300" y2="66" stroke="#10B981" strokeWidth="3" />
                  {[
                    { cx: 120, cy: 66 },
                    { cx: 210, cy: 42 },
                    { cx: 210, cy: 92 },
                    { cx: 300, cy: 66 },
                  ].map((ag, idx) => (
                    <circle key={idx} cx={ag.cx} cy={ag.cy} r={11} fill="#7C3AED" stroke="#FFFFFF" strokeWidth="2" />
                  ))}
                  <text x="210" y="122" textAnchor="middle" className="fill-[#047857] dark:fill-[#34D399]" fontSize="10.5" fontWeight="800">
                    Multivalent Ag-Ab Cross-Linked Lattice → Visible Clump / Signal
                  </text>
                </g>
              )}

              {zoneState.id === 'prozone' && (
                <g>
                  {/* Excess Ab surrounding each isolated Ag */}
                  {[110, 210, 310].map((cx) => (
                    <g key={cx}>
                      <circle cx={cx} cy={58} r={10} fill="#7C3AED" />
                      <line x1={cx - 20} y1={58} x2={cx - 10} y2={58} stroke="#F43F5E" strokeWidth="2.5" />
                      <line x1={cx + 10} y1={58} x2={cx + 20} y2={58} stroke="#F43F5E" strokeWidth="2.5" />
                      <line x1={cx} y1={38} x2={cx} y2={48} stroke="#F43F5E" strokeWidth="2.5" />
                      <line x1={cx} y1={68} x2={cx} y2={78} stroke="#F43F5E" strokeWidth="2.5" />
                    </g>
                  ))}
                  <text x="210" y="118" textAnchor="middle" className="fill-[#BE123C] dark:fill-[#FB7185]" fontSize="10.5" fontWeight="800">
                    Antibody Excess: Every Epitope Blocked — No Lattice Bridge Forms
                  </text>
                </g>
              )}

              {zoneState.id === 'postzone' && (
                <g>
                  {/* Few Ab saturated by free Ag */}
                  {[145, 275].map((cx) => (
                    <g key={cx}>
                      <path
                        d={`M ${cx} 76 L ${cx} 58 M ${cx} 58 L ${cx - 14} 46 M ${cx} 58 L ${cx + 14} 46`}
                        fill="none"
                        stroke="#7C3AED"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                      <circle cx={cx - 18} cy={42} r={8} fill="#F43F5E" />
                      <circle cx={cx + 18} cy={42} r={8} fill="#F43F5E" />
                    </g>
                  ))}
                  {[75, 210, 345].map((cx) => (
                    <circle key={cx} cx={cx} cy={84} r={7} fill="#FB7185" fillOpacity="0.8" />
                  ))}
                  <text x="210" y="118" textAnchor="middle" className="fill-[#BE123C] dark:fill-[#FB7185]" fontSize="10.5" fontWeight="800">
                    Antigen Excess: Free Antigen Saturates Fab Arms (High-Dose Hook)
                  </text>
                </g>
              )}
            </motion.svg>
          </div>

          {/* Titer Slider & Presets */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-4 dark:border-[#2E254B] dark:bg-[#110E1B]">
            <div className="space-y-4">
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-[#1A152E] dark:text-[#F8FAFC]">
                  <label htmlFor="ab-titer-slider">Antibody Concentration / Titer</label>
                  <span className="text-[#7C3AED] dark:text-[#C4B5FD]">{antibodyLevel}% Ab</span>
                </div>
                <input
                  id="ab-titer-slider"
                  aria-label="Antibody Concentration"
                  type="range"
                  min={5}
                  max={100}
                  step={1}
                  value={antibodyLevel}
                  onChange={(e) => setAntibodyLevel(Number(e.target.value))}
                  className="w-full accent-[#7C3AED]"
                />
              </div>

              <div className="grid gap-2">
                {[
                  { label: 'Postzone (High Ag Excess)', val: 12 },
                  { label: 'Zone of Equivalence (Optimal 1:16)', val: 50 },
                  { label: 'Prozone (Undiluted High Ab Excess)', val: 92 },
                ].map((preset) => (
                  <button
                    key={preset.val}
                    type="button"
                    onClick={() => setAntibodyLevel(preset.val)}
                    className={`rounded-xl border-b-4 px-3.5 py-2 text-left text-xs font-bold transition-all active:translate-y-0.5 active:border-b-2 ${
                      Math.abs(antibodyLevel - preset.val) <= 10
                        ? 'border-[#5B21B6] bg-[#7C3AED] text-white'
                        : 'border-[#E5E0F5] bg-white text-[#1A152E] hover:border-[#8B5CF6] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#F8FAFC]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#E5E0F5] bg-white p-3 text-xs leading-relaxed text-[#5B5475] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#A59EC4]">
              <p>
                <strong className="text-[#1A152E] dark:text-[#F8FAFC]">Mechanism:</strong> {zoneState.summary}
              </p>
              <p className="mt-1.5 font-semibold text-[#7C3AED] dark:text-[#C4B5FD]">{zoneState.remedy}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
