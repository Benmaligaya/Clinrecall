import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Eye, FlaskConical, Gauge } from 'lucide-react';

export interface SpectrophotometrySimProps {
  initialPreset?: string;
}

type SimTab = 'beer-lambert' | 'michaelis-menten';

interface WavelengthPreset {
  nm: number;
  label: string;
  assay: string;
  color: string;
}

const WAVELENGTH_PRESETS: readonly WavelengthPreset[] = [
  { nm: 340, label: '340 nm', assay: 'Hexokinase (NADPH)', color: '#0EA5E9' },
  { nm: 405, label: '405 nm', assay: 'ALP / p-NPP', color: '#2563EB' },
  { nm: 505, label: '505 nm', assay: 'Trinder Glucose', color: '#10B981' },
  { nm: 540, label: '540 nm', assay: 'Biuret Protein', color: '#22C55E' },
  { nm: 620, label: '620 nm', assay: 'BCG Albumin', color: '#F97316' },
];

const PATH_LENGTHS = [0.5, 1.0, 2.0] as const;
const VMAX_DEFAULT = 120;
const KM_DEFAULT = 10;

function wavelengthToColor(nm: number): string {
  if (nm < 390) return '#0EA5E9'; // UV representation
  if (nm < 450) return '#2563EB';
  if (nm < 495) return '#06B6D4';
  if (nm < 570) return '#10B981';
  if (nm < 595) return '#EAB308';
  return '#F97316';
}

export function SpectrophotometrySim({ initialPreset = 'beer-lambert' }: SpectrophotometrySimProps) {
  const isGlucosePreset = initialPreset === 'glucose-standard';
  const initialTab: SimTab = initialPreset === 'michaelis-menten' ? 'michaelis-menten' : 'beer-lambert';

  const [activeTab, setActiveTab] = useState<SimTab>(initialTab);
  const [wavelength, setWavelength] = useState<number>(isGlucosePreset ? 340 : 540);
  const [concentration, setConcentration] = useState<number>(isGlucosePreset ? 0.5 : 0.6);
  const [pathLength, setPathLength] = useState<number>(1.0);
  const [substrateConc, setSubstrateConc] = useState<number>(10);

  const lambdaMax = isGlucosePreset ? 340 : 540;

  const { absorbance, transmittancePct, beamColor, isNonLinear, absorptivity } = useMemo(() => {
    const spectralFactor = 0.45 + 0.55 * Math.exp(-Math.pow((wavelength - lambdaMax) / 110, 2));
    const eps = Number(spectralFactor.toFixed(3));
    const abs = eps * pathLength * concentration;
    const pctT = Math.min(100, Math.max(0.01, Math.pow(10, 2 - abs)));
    return {
      absorbance: abs,
      transmittancePct: pctT,
      beamColor: wavelengthToColor(wavelength),
      isNonLinear: abs > 2.0,
      absorptivity: eps,
    };
  }, [wavelength, lambdaMax, pathLength, concentration]);

  const velocity = useMemo(() => {
    return (VMAX_DEFAULT * substrateConc) / (KM_DEFAULT + substrateConc);
  }, [substrateConc]);

  const kineticsRegime = useMemo(() => {
    if (substrateConc >= KM_DEFAULT * 10) {
      return {
        label: 'Zero-Order Kinetics ([S] ≥ 10 × Km)',
        tone: 'mint' as const,
        note: 'Enzyme active sites saturated: rate depends solely on enzyme activity (ideal for clinical assays).',
      };
    }
    if (substrateConc < KM_DEFAULT) {
      return {
        label: 'First-Order Kinetics ([S] < Km)',
        tone: 'coral' as const,
        note: 'Rate is directly proportional to [S]; suitable for substrate quantification, NOT enzyme activity.',
      };
    }
    return {
      label: 'Mixed-Order Transition (Km ≤ [S] < 10 × Km)',
      tone: 'teal' as const,
      note: 'Increasing [S] still boosts velocity; add excess substrate to reach Vmax plateau.',
    };
  }, [substrateConc]);

  // SVG plot coordinates for Michaelis-Menten curve (viewBox 0 0 480 230)
  const plotLeft = 56;
  const plotRight = 446;
  const plotTop = 26;
  const plotBottom = 186;
  const plotWidth = plotRight - plotLeft;
  const plotHeight = plotBottom - plotTop;
  const maxS = 120;

  const curvePath = useMemo(() => {
    const points: string[] = [];
    for (let s = 0; s <= maxS; s += 3) {
      const v = (VMAX_DEFAULT * s) / (KM_DEFAULT + s);
      const x = plotLeft + (s / maxS) * plotWidth;
      const y = plotBottom - (v / VMAX_DEFAULT) * plotHeight;
      points.push(`${s === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return points.join(' ');
  }, [plotHeight, plotWidth]);

  const currentX = plotLeft + (substrateConc / maxS) * plotWidth;
  const currentY = plotBottom - (velocity / VMAX_DEFAULT) * plotHeight;
  const kmX = plotLeft + (KM_DEFAULT / maxS) * plotWidth;
  const halfVmaxY = plotBottom - 0.5 * plotHeight;
  const zeroOrderX = plotLeft + ((KM_DEFAULT * 10) / maxS) * plotWidth;

  const cuvetteWidth = pathLength === 0.5 ? 44 : pathLength === 1.0 ? 74 : 112;
  const cuvetteX = 240 - cuvetteWidth / 2;
  const transmittedOpacity = Math.max(0.08, Math.min(1, transmittancePct / 100));
  const transmittedStroke = Math.max(2, (transmittancePct / 100) * 14);
  const liquidOpacity = Math.min(0.92, 0.16 + absorbance * 0.34);

  return (
    <section
      aria-label="Clinical Chemistry Spectrophotometry and Enzymology Simulator"
      className="rounded-lg border border-[#E2E8F0] bg-white p-5 dark:border-[#334155] dark:bg-[#1E293B]"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F766E]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0F766E] dark:bg-[#14B8A6]/20 dark:text-[#2DD4BF]">
            <FlaskConical className="h-3.5 w-3.5" />
            ClinChem Interactive Lab
          </span>
          <h3 className="mt-1.5 text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            {activeTab === 'beer-lambert'
              ? 'Beer-Lambert Photometer & Chromogen Cuvette'
              : 'Michaelis-Menten Enzyme Kinetics Curve'}
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Clinical Chemistry Simulation Modes"
          className="inline-flex rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1 dark:border-[#334155] dark:bg-[#0F172A]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'beer-lambert'}
            onClick={() => setActiveTab('beer-lambert')}
            className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
              activeTab === 'beer-lambert'
                ? 'bg-[#0F766E] text-white'
                : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
            }`}
          >
            Beer-Lambert Cuvette
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'michaelis-menten'}
            onClick={() => setActiveTab('michaelis-menten')}
            className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
              activeTab === 'michaelis-menten'
                ? 'bg-[#0F766E] text-white'
                : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
            }`}
          >
            Michaelis-Menten
          </button>
        </div>
      </div>

      {activeTab === 'beer-lambert' ? (
        <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          {/* Animated Optical Path SVG */}
          <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#334155] dark:bg-[#0F172A]">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
              <span>
                {isGlucosePreset ? 'Hexokinase Standard Preset (340 nm)' : 'Spectrophotometric Optical Path'}
              </span>
              <span className="rounded-lg bg-[#0F766E]/10 px-2 py-0.5 font-bold tabular-nums text-[#0F766E] dark:bg-[#14B8A6]/20 dark:text-[#2DD4BF]">
                λ = {wavelength} nm · ε = {absorptivity.toFixed(2)}
              </span>
            </div>

            <motion.svg
              viewBox="0 0 480 210"
              role="img"
              aria-label={`Spectrophotometer optical bench at ${wavelength} nm, path length ${pathLength} cm, absorbance ${absorbance.toFixed(2)}`}
              className="h-52 w-full"
              initial={{ opacity: 0.85 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
            >
              {/* Optical bench rail */}
              <rect x="18" y="168" width="444" height="10" rx="5" fill="#CBD5E1" className="dark:fill-[#334155]" />

              {/* Light source */}
              <rect x="20" y="64" width="52" height="72" rx="12" fill="#0F172A" stroke="#0F766E" strokeWidth="2.5" />
              <text x="46" y="96" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="700">
                Lamp
              </text>
              <text x="46" y="112" textAnchor="middle" fill="#2DD4BF" fontSize="9">
                {wavelength < 380 ? 'D₂ UV' : 'Tungsten'}
              </text>

              {/* Monochromator prism */}
              <polygon points="108,58 148,100 108,142" fill="#0D9488" fillOpacity="0.25" stroke="#0D9488" strokeWidth="2" />
              <text x="122" y="156" textAnchor="middle" className="fill-[#475569] dark:fill-[#94A3B8]" fontSize="10" fontWeight="600">
                Monochromator
              </text>

              {/* Incident beam I0 */}
              <motion.path
                d={`M 72 100 L ${cuvetteX} 100`}
                stroke={beamColor}
                strokeWidth="14"
                strokeLinecap="round"
                initial={false}
                animate={{ stroke: beamColor }}
                transition={{ duration: 0.25 }}
              />
              <text x={(72 + cuvetteX) / 2} y="82" textAnchor="middle" className="fill-[#475569] dark:fill-[#94A3B8]" fontSize="12" fontWeight="700">
                I₀ (100%)
              </text>

              {/* Animated photon pulse entering */}
              <motion.circle
                cx={76}
                cy={100}
                r={4}
                fill="#FFFFFF"
                initial={{ cx: 76 }}
                animate={{ cx: [76, cuvetteX - 4] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
              />

              {/* Cuvette container */}
              <motion.rect
                data-testid="cuvette-rect"
                x={cuvetteX}
                y="46"
                width={cuvetteWidth}
                height="112"
                rx="8"
                fill="#FFFFFF"
                fillOpacity="0.45"
                stroke="#0F766E"
                strokeWidth="2.5"
                initial={false}
                animate={{ attrX: cuvetteX, width: cuvetteWidth }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              />

              {/* Chromogen solution inside cuvette */}
              <motion.rect
                data-testid="chromogen-rect"
                x={cuvetteX + 4}
                y="60"
                width={cuvetteWidth - 8}
                height="94"
                rx="4"
                initial={false}
                animate={{
                  attrX: cuvetteX + 4,
                  width: cuvetteWidth - 8,
                  fill: beamColor,
                  fillOpacity: liquidOpacity,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              />
              <text x="240" y="38" textAnchor="middle" className="fill-[#475569] dark:fill-[#94A3B8]" fontSize="11" fontWeight="700">
                Cuvette (b = {pathLength.toFixed(1)} cm)
              </text>

              {/* Transmitted beam I */}
              <motion.path
                d={`M ${cuvetteX + cuvetteWidth} 100 L 404 100`}
                stroke={beamColor}
                strokeLinecap="round"
                initial={false}
                animate={{
                  stroke: beamColor,
                  strokeWidth: transmittedStroke,
                  opacity: transmittedOpacity,
                }}
                transition={{ duration: 0.25 }}
              />
              <text
                x={(cuvetteX + cuvetteWidth + 404) / 2}
                y="82"
                textAnchor="middle"
                className="fill-[#475569] dark:fill-[#94A3B8]"
                fontSize="12"
                fontWeight="700"
              >
                I ({transmittancePct.toFixed(1)}%)
              </text>

              {/* Photodetector */}
              <rect x="404" y="64" width="56" height="72" rx="12" fill="#0F172A" stroke="#10B981" strokeWidth="2.5" />
              <text x="432" y="96" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="700">
                Detector
              </text>
              <text x="432" y="113" textAnchor="middle" fill="#34D399" fontSize="10" fontWeight="700">
                {absorbance.toFixed(2)} A
              </text>
            </motion.svg>

            {/* Live Absorbance & %T Readouts */}
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-[#E2E8F0] bg-white p-3 dark:border-[#334155] dark:bg-[#1E293B]">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
                  Absorbance (A = εbc)
                </div>
                <div
                  data-testid="absorbance-value"
                  className="mt-1 text-xl font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]"
                >
                  {absorbance.toFixed(3)} A
                </div>
              </div>
              <div className="rounded-lg border border-[#E2E8F0] bg-white p-3 dark:border-[#334155] dark:bg-[#1E293B]">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
                  Transmittance (%T)
                </div>
                <div
                  data-testid="transmittance-value"
                  className="mt-1 text-xl font-bold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]"
                >
                  {transmittancePct.toFixed(1)}%
                </div>
              </div>
              <div className="col-span-2 flex items-center sm:col-span-1">
                {isNonLinear ? (
                  <div className="flex w-full items-center gap-2 rounded-lg border border-[#DC2626]/40 bg-[#DC2626]/10 px-3 py-2.5 text-xs font-bold text-[#DC2626] dark:text-red-400">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-[#DC2626] dark:text-red-400" />
                    <span>Linearity Warning: A &gt; 2.0 (Dilute sample)</span>
                  </div>
                ) : (
                  <div className="flex w-full items-center gap-2 rounded-lg border border-[#10B981]/40 bg-[#10B981]/10 px-3 py-2.5 text-xs font-bold text-[#047857] dark:text-[#6EE7B7]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                    <span>Linear Range (A ≤ 2.0)</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Interactive Photometer Controls */}
          <div className="flex flex-col justify-between gap-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#334155] dark:bg-[#0F172A]">
            <div className="space-y-4">
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  <label htmlFor="spec-wavelength">Wavelength (λ)</label>
                  <span className="tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">{wavelength} nm</span>
                </div>
                <input
                  id="spec-wavelength"
                  aria-label="Wavelength in nanometers"
                  type="range"
                  min={340}
                  max={620}
                  step={5}
                  value={wavelength}
                  onChange={(e) => setWavelength(Number(e.target.value))}
                  className="w-full accent-[#0F766E]"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {WAVELENGTH_PRESETS.map((preset) => (
                    <button
                      key={preset.nm}
                      type="button"
                      onClick={() => setWavelength(preset.nm)}
                      className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold tabular-nums transition-colors ${
                        wavelength === preset.nm
                          ? 'border-[#0F766E] bg-[#0F766E] text-white'
                          : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#0D9488] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#94A3B8]'
                      }`}
                      title={preset.assay}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  <label htmlFor="spec-concentration">Analyte Concentration (c)</label>
                  <span className="tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">{concentration.toFixed(2)} mmol/L</span>
                </div>
                <input
                  id="spec-concentration"
                  aria-label="Analyte Concentration"
                  type="range"
                  min={0}
                  max={3}
                  step={0.05}
                  value={concentration}
                  onChange={(e) => setConcentration(Number(e.target.value))}
                  className="w-full accent-[#0F766E]"
                />
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  Cuvette Path Length (b)
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {PATH_LENGTHS.map((len) => (
                    <button
                      key={len}
                      type="button"
                      onClick={() => setPathLength(len)}
                      className={`rounded-lg border px-3 py-2 text-xs font-bold tabular-nums transition-colors ${
                        pathLength === len
                          ? 'border-[#0F766E] bg-[#0F766E] text-white'
                          : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#0D9488] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC]'
                      }`}
                    >
                      {len.toFixed(1)} cm
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-[#E2E8F0] bg-white p-3 text-xs leading-relaxed text-[#475569] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#94A3B8]">
              <strong className="text-[#0F172A] dark:text-[#F8FAFC]">Board Pearl:</strong>{' '}
              <code>A = 2 − log(%T)</code> and <code>%T = 10^(2−A)</code>. At <code>A &gt; 2.0</code> (&lt;1% T), stray
              light causes negative deviation—dilute the specimen and multiply by the dilution factor.
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          {/* Michaelis-Menten SVG Hyperbola */}
          <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#334155] dark:bg-[#0F172A]">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
              <span>Reaction Velocity (V₀) vs. Substrate [S]</span>
              <span className="inline-flex items-center gap-1 font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                <Eye className="h-3.5 w-3.5" />
                Vmax = {VMAX_DEFAULT} IU/L · Km = {KM_DEFAULT} mmol/L
              </span>
            </div>

            <motion.svg
              viewBox="0 0 480 230"
              role="img"
              aria-label={`Michaelis-Menten curve showing Vmax ${VMAX_DEFAULT} IU/L, Km ${KM_DEFAULT} mmol/L, and current velocity ${velocity.toFixed(1)} IU/L`}
              className="h-56 w-full"
              initial={{ opacity: 0.9 }}
              animate={{ opacity: 1 }}
            >
              {/* Zero-order saturation highlight region */}
              <rect
                x={zeroOrderX}
                y={plotTop}
                width={plotRight - zeroOrderX}
                height={plotHeight}
                fill="#10B981"
                fillOpacity="0.1"
              />
              <text x={zeroOrderX + 8} y={plotBottom - 10} className="fill-[#047857] dark:fill-[#34D399]" fontSize="9.5" fontWeight="700">
                Zero-Order Zone
              </text>

              {/* Axes */}
              <line x1={plotLeft} y1={plotBottom} x2={plotRight} y2={plotBottom} stroke="#94A3B8" strokeWidth="2" />
              <line x1={plotLeft} y1={plotTop} x2={plotLeft} y2={plotBottom} stroke="#94A3B8" strokeWidth="2" />

              {/* Vmax asymptote */}
              <line
                x1={plotLeft}
                y1={plotTop}
                x2={plotRight}
                y2={plotTop}
                stroke="#DC2626"
                strokeWidth="1.75"
                strokeDasharray="6 4"
              />
              <text x={plotLeft + 8} y={plotTop - 6} className="fill-[#DC2626] dark:fill-red-400" fontSize="11" fontWeight="700">
                Vmax ({VMAX_DEFAULT} IU/L)
              </text>

              {/* Km markers */}
              <line
                x1={plotLeft}
                y1={halfVmaxY}
                x2={kmX}
                y2={halfVmaxY}
                stroke="#0D9488"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <line
                x1={kmX}
                y1={halfVmaxY}
                x2={kmX}
                y2={plotBottom}
                stroke="#0D9488"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <circle cx={kmX} cy={halfVmaxY} r={4.5} fill="#0D9488" />
              <text x={kmX + 6} y={halfVmaxY + 14} className="fill-[#0F766E] dark:fill-[#2DD4BF]" fontSize="10.5" fontWeight="700">
                Km = {KM_DEFAULT} (½ Vmax)
              </text>

              {/* Hyperbolic curve */}
              <motion.path
                d={curvePath}
                fill="none"
                stroke="#0F766E"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={{ opacity: 0.3 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
              />

              {/* Live operating point */}
              <motion.circle
                cx={currentX}
                cy={currentY}
                r={7}
                fill="#10B981"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                initial={false}
                animate={{ cx: currentX, cy: currentY }}
                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              />

              {/* Axis titles */}
              <text x={(plotLeft + plotRight) / 2} y={214} textAnchor="middle" className="fill-[#475569] dark:fill-[#94A3B8]" fontSize="11" fontWeight="700">
                Substrate Concentration [S] (mmol/L)
              </text>
              <text
                x={18}
                y={(plotTop + plotBottom) / 2}
                textAnchor="middle"
                className="fill-[#475569] dark:fill-[#94A3B8]"
                fontSize="11"
                fontWeight="700"
                transform={`rotate(-90 18 ${(plotTop + plotBottom) / 2})`}
              >
                V₀ (IU/L)
              </text>
            </motion.svg>

            <div className="mt-3 grid grid-cols-3 gap-3">
              <div className="rounded-lg border border-[#E2E8F0] bg-white p-3 dark:border-[#334155] dark:bg-[#1E293B]">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
                  Velocity (V₀)
                </div>
                <div
                  data-testid="velocity-value"
                  className="mt-1 text-lg font-bold tabular-nums text-[#10B981]"
                >
                  {velocity.toFixed(1)} IU/L
                </div>
              </div>
              <div className="rounded-lg border border-[#E2E8F0] bg-white p-3 dark:border-[#334155] dark:bg-[#1E293B]">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
                  Vmax Ceiling
                </div>
                <div className="mt-1 text-lg font-bold tabular-nums text-[#DC2626] dark:text-red-400">{VMAX_DEFAULT} IU/L</div>
              </div>
              <div className="rounded-lg border border-[#E2E8F0] bg-white p-3 dark:border-[#334155] dark:bg-[#1E293B]">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
                  Km Constant
                </div>
                <div className="mt-1 text-lg font-bold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                  {KM_DEFAULT} mmol/L
                </div>
              </div>
            </div>
          </div>

          {/* Michaelis-Menten Controls */}
          <div className="flex flex-col justify-between gap-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#334155] dark:bg-[#0F172A]">
            <div className="space-y-4">
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  <label htmlFor="mm-substrate">Substrate Concentration [S]</label>
                  <span className="tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">{substrateConc} mmol/L</span>
                </div>
                <input
                  id="mm-substrate"
                  aria-label="Substrate Concentration [S]"
                  type="range"
                  min={0}
                  max={maxS}
                  step={2}
                  value={substrateConc}
                  onChange={(e) => setSubstrateConc(Number(e.target.value))}
                  className="w-full accent-[#0F766E]"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[
                    { label: '0.5× Km', val: 5 },
                    { label: '1× Km', val: 10 },
                    { label: '5× Km', val: 50 },
                    { label: '10× Km (Zero-Order)', val: 100 },
                  ].map((btn) => (
                    <button
                      key={btn.val}
                      type="button"
                      onClick={() => setSubstrateConc(btn.val)}
                      className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold tabular-nums transition-colors ${
                        substrateConc === btn.val
                          ? 'border-[#0F766E] bg-[#0F766E] text-white'
                          : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#0D9488] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#94A3B8]'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className={`rounded-lg border p-3 ${
                  kineticsRegime.tone === 'mint'
                    ? 'border-[#10B981]/40 bg-[#10B981]/10 text-[#047857] dark:text-[#6EE7B7]'
                    : kineticsRegime.tone === 'coral'
                      ? 'border-[#DC2626]/40 bg-[#DC2626]/10 text-[#DC2626] dark:text-red-400'
                      : 'border-[#0D9488]/40 bg-[#0D9488]/10 text-[#0F766E] dark:text-[#2DD4BF]'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold">
                  <Gauge className="h-4 w-4 shrink-0" />
                  <span>{kineticsRegime.label}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed opacity-90">{kineticsRegime.note}</p>
              </div>
            </div>

            <div className="rounded-lg border border-[#E2E8F0] bg-white p-3 text-xs leading-relaxed text-[#475569] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#94A3B8]">
              <strong className="text-[#0F172A] dark:text-[#F8FAFC]">Equation:</strong>{' '}
              <code>V₀ = (Vmax × [S]) / (Km + [S])</code>. When <code>[S] = Km</code>, velocity equals exactly half of{' '}
              <code>Vmax</code> ({(VMAX_DEFAULT / 2).toFixed(0)} IU/L).
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
