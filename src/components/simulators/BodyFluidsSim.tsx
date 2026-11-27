import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Beaker, Droplets, FlaskConical, ShieldAlert } from 'lucide-react';

export interface BodyFluidsSimProps {
  initialPreset?: string;
}

type BodyFluidsTab = 'csf-meningitis' | 'amniotic-flm' | 'sputum-sweat';

type CsfPresetId =
  | 'normal'
  | 'traumatic-tap'
  | 'ich'
  | 'bacterial'
  | 'tubercular'
  | 'fungal';

type AmnioticSpecimenId = 'normal-365' | 'hdn-zone-3' | 'meconium' | 'maternal-urine';

type SputumId = 'klebsiella' | 'pseudomonas' | 'lobar-pneumonia' | 'chf' | 'bronchiectasis';

interface CsfTubeVisual {
  tubeNumber: 1 | 2 | 3;
  department: string;
  storage: string;
  liquidColor: string;
  liquidOpacity: number;
  supernatantColor: string;
  rbcSedimentHeight: number;
  hasClot: boolean;
  hasPellicle: boolean;
  turbidParticles: boolean;
  yeastHalos: boolean;
}

interface CsfPresetProfile {
  id: CsfPresetId;
  label: string;
  badge: string;
  tone: 'mint' | 'coral' | 'violet';
  tubePatternLabel: string;
  wbc: string;
  glucose: string;
  lactate: string;
  ldh: string;
  diagnosticNote: string;
  tubes: readonly [CsfTubeVisual, CsfTubeVisual, CsfTubeVisual];
}

const CSF_PRESETS: readonly CsfPresetProfile[] = [
  {
    id: 'normal',
    label: 'Normal CSF',
    badge: 'Crystal Clear · Colorless',
    tone: 'mint',
    tubePatternLabel: '1 = 2 = 3 Clear',
    wbc: '0–5 /µL (Adults: ~70% Lymphocytes, ~30% Monocytes)',
    glucose: '45–80 mg/dL (~60–70% of serum glucose)',
    lactate: '10–22 mg/dL (Normal <25 mg/dL)',
    ldh: 'Normal (LD1 > LD2; total CSF LD < Serum)',
    diagnosticNote:
      'Normal CSF is crystal clear and colorless with 15–45 mg/dL protein. Tube 1 (Chem/Sero) is frozen, Tube 2 (Micro) stays at RT, and Tube 3 (Hema) is refrigerated.',
    tubes: [
      {
        tubeNumber: 1,
        department: 'Chem / Sero',
        storage: 'Frozen',
        liquidColor: '#E0F2FE',
        liquidOpacity: 0.45,
        supernatantColor: '#E0F2FE',
        rbcSedimentHeight: 0,
        hasClot: false,
        hasPellicle: false,
        turbidParticles: false,
        yeastHalos: false,
      },
      {
        tubeNumber: 2,
        department: 'Microbiology',
        storage: 'Room Temp (RT)',
        liquidColor: '#E0F2FE',
        liquidOpacity: 0.45,
        supernatantColor: '#E0F2FE',
        rbcSedimentHeight: 0,
        hasClot: false,
        hasPellicle: false,
        turbidParticles: false,
        yeastHalos: false,
      },
      {
        tubeNumber: 3,
        department: 'Hematology',
        storage: 'Refrigerated',
        liquidColor: '#E0F2FE',
        liquidOpacity: 0.45,
        supernatantColor: '#E0F2FE',
        rbcSedimentHeight: 0,
        hasClot: false,
        hasPellicle: false,
        turbidParticles: false,
        yeastHalos: false,
      },
    ],
  },
  {
    id: 'traumatic-tap',
    label: 'Traumatic Tap',
    badge: '1 > 2 > 3 Clearing · Clear Supernatant',
    tone: 'violet',
    tubePatternLabel: '1 > 2 > 3 Clearing Gradient',
    wbc: 'Proportional to peripheral blood (~1 WBC / 700 RBCs)',
    glucose: 'Normal (~60–70% serum)',
    lactate: 'Normal (<25 mg/dL)',
    ldh: 'Minimally altered (follows peripheral blood contamination)',
    diagnosticNote:
      'Uneven blood distribution (Tube 1 darkest → Tube 3 clearest), clear colorless supernatant after centrifugation, fibrin clots may form, and D-dimer is negative.',
    tubes: [
      {
        tubeNumber: 1,
        department: 'Chem / Sero',
        storage: 'Frozen',
        liquidColor: '#E11D48',
        liquidOpacity: 0.85,
        supernatantColor: '#E0F2FE',
        rbcSedimentHeight: 14,
        hasClot: true,
        hasPellicle: false,
        turbidParticles: false,
        yeastHalos: false,
      },
      {
        tubeNumber: 2,
        department: 'Microbiology',
        storage: 'Room Temp (RT)',
        liquidColor: '#FB7185',
        liquidOpacity: 0.65,
        supernatantColor: '#E0F2FE',
        rbcSedimentHeight: 7,
        hasClot: false,
        hasPellicle: false,
        turbidParticles: false,
        yeastHalos: false,
      },
      {
        tubeNumber: 3,
        department: 'Hematology',
        storage: 'Refrigerated',
        liquidColor: '#FECDD3',
        liquidOpacity: 0.48,
        supernatantColor: '#E0F2FE',
        rbcSedimentHeight: 2,
        hasClot: false,
        hasPellicle: false,
        turbidParticles: false,
        yeastHalos: false,
      },
    ],
  },
  {
    id: 'ich',
    label: 'Intracranial Hemorrhage',
    badge: '1 = 2 = 3 Uniform · Xanthochromic',
    tone: 'coral',
    tubePatternLabel: '1 = 2 = 3 Uniform Blood + Xanthochromia',
    wbc: 'Elevated initially; macrophages with erythrophagocytosis / hemosiderin',
    glucose: 'Normal (or mildly decreased later)',
    lactate: 'Mildly elevated (25–35 mg/dL)',
    ldh: 'Elevated LD1–LD3 from lysed erythrocytes',
    diagnosticNote:
      'Uniform blood across Tubes 1 = 2 = 3, yellow xanthochromic supernatant (oxyhemoglobin → bilirubin) after centrifugation, NO clotting, and positive D-dimer.',
    tubes: [
      {
        tubeNumber: 1,
        department: 'Chem / Sero',
        storage: 'Frozen',
        liquidColor: '#DC2626',
        liquidOpacity: 0.86,
        supernatantColor: '#FACC15',
        rbcSedimentHeight: 12,
        hasClot: false,
        hasPellicle: false,
        turbidParticles: false,
        yeastHalos: false,
      },
      {
        tubeNumber: 2,
        department: 'Microbiology',
        storage: 'Room Temp (RT)',
        liquidColor: '#DC2626',
        liquidOpacity: 0.86,
        supernatantColor: '#FACC15',
        rbcSedimentHeight: 12,
        hasClot: false,
        hasPellicle: false,
        turbidParticles: false,
        yeastHalos: false,
      },
      {
        tubeNumber: 3,
        department: 'Hematology',
        storage: 'Refrigerated',
        liquidColor: '#DC2626',
        liquidOpacity: 0.86,
        supernatantColor: '#FACC15',
        rbcSedimentHeight: 12,
        hasClot: false,
        hasPellicle: false,
        turbidParticles: false,
        yeastHalos: false,
      },
    ],
  },
  {
    id: 'bacterial',
    label: 'Bacterial Meningitis',
    badge: 'Turbid / Purulent · PMNs',
    tone: 'coral',
    tubePatternLabel: '1 = 2 = 3 Turbid Purulent',
    wbc: 'Markedly Elevated (>1,000 /µL · Neutrophils / PMNs predominate)',
    glucose: 'Markedly Decreased (<40 mg/dL; <40% serum)',
    lactate: 'Markedly Elevated (>35 mg/dL)',
    ldh: 'Elevated LD4 & LD5 (released from granulocytes / PMNs)',
    diagnosticNote:
      'Cloudy/purulent CSF with elevated protein (>100 mg/dL), low glucose consumed by bacteria and PMNs, high lactate >35 mg/dL, and LD4/LD5 spike.',
    tubes: [
      {
        tubeNumber: 1,
        department: 'Chem / Sero',
        storage: 'Frozen',
        liquidColor: '#FDE68A',
        liquidOpacity: 0.88,
        supernatantColor: '#FEF3C7',
        rbcSedimentHeight: 0,
        hasClot: false,
        hasPellicle: false,
        turbidParticles: true,
        yeastHalos: false,
      },
      {
        tubeNumber: 2,
        department: 'Microbiology',
        storage: 'Room Temp (RT)',
        liquidColor: '#FDE68A',
        liquidOpacity: 0.88,
        supernatantColor: '#FEF3C7',
        rbcSedimentHeight: 0,
        hasClot: false,
        hasPellicle: false,
        turbidParticles: true,
        yeastHalos: false,
      },
      {
        tubeNumber: 3,
        department: 'Hematology',
        storage: 'Refrigerated',
        liquidColor: '#FDE68A',
        liquidOpacity: 0.88,
        supernatantColor: '#FEF3C7',
        rbcSedimentHeight: 0,
        hasClot: false,
        hasPellicle: false,
        turbidParticles: true,
        yeastHalos: false,
      },
    ],
  },
  {
    id: 'tubercular',
    label: 'Tubercular Meningitis',
    badge: 'Pellicle Web Clot · Lymphs & Monos',
    tone: 'coral',
    tubePatternLabel: '1 = 2 = 3 Opalescent + Pellicle Clot',
    wbc: 'Moderately Elevated (25–500 /µL · Lymphocytes & Monocytes)',
    glucose: 'Decreased (<45 mg/dL)',
    lactate: 'Elevated (>25 mg/dL)',
    ldh: 'Moderately Elevated (mixed LD2–LD4)',
    diagnosticNote:
      'High fibrinogen/protein forms a delicate web-like pellicle clot after 12–24 h refrigeration at 4°C; perform Acid-Fast (Ziehl-Neelsen) stain on the pellicle.',
    tubes: [
      {
        tubeNumber: 1,
        department: 'Chem / Sero',
        storage: 'Frozen',
        liquidColor: '#ECFCCB',
        liquidOpacity: 0.68,
        supernatantColor: '#F7FEE7',
        rbcSedimentHeight: 0,
        hasClot: false,
        hasPellicle: true,
        turbidParticles: false,
        yeastHalos: false,
      },
      {
        tubeNumber: 2,
        department: 'Microbiology',
        storage: 'Room Temp (RT)',
        liquidColor: '#ECFCCB',
        liquidOpacity: 0.68,
        supernatantColor: '#F7FEE7',
        rbcSedimentHeight: 0,
        hasClot: false,
        hasPellicle: true,
        turbidParticles: false,
        yeastHalos: false,
      },
      {
        tubeNumber: 3,
        department: 'Hematology',
        storage: 'Refrigerated',
        liquidColor: '#ECFCCB',
        liquidOpacity: 0.68,
        supernatantColor: '#F7FEE7',
        rbcSedimentHeight: 0,
        hasClot: false,
        hasPellicle: true,
        turbidParticles: false,
        yeastHalos: false,
      },
    ],
  },
  {
    id: 'fungal',
    label: 'Fungal / Cryptococcus',
    badge: 'India Ink Halo · Lymphocytes',
    tone: 'violet',
    tubePatternLabel: '1 = 2 = 3 Slightly Hazy',
    wbc: 'Elevated (20–500 /µL · Lymphocytes predominate)',
    glucose: 'Normal to Decreased',
    lactate: 'Elevated (>25 mg/dL)',
    ldh: 'Mildly Elevated (LD2 / LD3)',
    diagnosticNote:
      'Cryptococcus neoformans shows encapsulated budding yeast with a wide clear halo on India Ink (nigrosin) and is confirmed with Cryptococcal Antigen (CrAg) latex/LFA.',
    tubes: [
      {
        tubeNumber: 1,
        department: 'Chem / Sero',
        storage: 'Frozen',
        liquidColor: '#DDD6FE',
        liquidOpacity: 0.6,
        supernatantColor: '#EDE9FE',
        rbcSedimentHeight: 0,
        hasClot: false,
        hasPellicle: false,
        turbidParticles: false,
        yeastHalos: true,
      },
      {
        tubeNumber: 2,
        department: 'Microbiology',
        storage: 'Room Temp (RT)',
        liquidColor: '#DDD6FE',
        liquidOpacity: 0.6,
        supernatantColor: '#EDE9FE',
        rbcSedimentHeight: 0,
        hasClot: false,
        hasPellicle: false,
        turbidParticles: false,
        yeastHalos: true,
      },
      {
        tubeNumber: 3,
        department: 'Hematology',
        storage: 'Refrigerated',
        liquidColor: '#DDD6FE',
        liquidOpacity: 0.6,
        supernatantColor: '#EDE9FE',
        rbcSedimentHeight: 0,
        hasClot: false,
        hasPellicle: false,
        turbidParticles: false,
        yeastHalos: true,
      },
    ],
  },
];

interface AmnioticSpecimenProfile {
  id: AmnioticSpecimenId;
  label: string;
  badge: string;
  tone: 'mint' | 'coral' | 'violet';
  cuvetteColor: string;
  cuvetteOpacity: number;
  wavelengthLabel: string;
  od450Delta: number;
  lileyZone: string;
  lileyZoneIndex: 1 | 2 | 3;
  lsRatio: string;
  amniostatPg: string;
  lamellarBodies: string;
  od650: string;
  clinicalNote: string;
}

const AMNIOTIC_SPECIMENS: readonly AmnioticSpecimenProfile[] = [
  {
    id: 'normal-365',
    label: 'Normal 365 nm',
    badge: 'Zone I · Mature FLM Baseline',
    tone: 'mint',
    cuvetteColor: '#FEF9C3',
    cuvetteOpacity: 0.5,
    wavelengthLabel: 'Linear 365–550 nm Baseline (ΔA450 = 0.02)',
    od450Delta: 0.02,
    lileyZone: 'Liley Zone I (Mild / Normal)',
    lileyZoneIndex: 1,
    lsRatio: 'L/S Ratio >2.0 (2.4 — Mature)',
    amniostatPg: 'Amniostat PG: Positive (+)',
    lamellarBodies: 'Lamellar Bodies >32,000/uL (46,000/uL)',
    od650: 'OD 650 >0.150 (0.195 — Mature)',
    clinicalNote:
      'Normal amniotic fluid is colorless/pale straw and traces a straight baseline from 365 nm to 550 nm. Protect bilirubin specimens from light with amber tubes/foil.',
  },
  {
    id: 'hdn-zone-3',
    label: 'HDN Zone III (OD 450)',
    badge: '450 nm Bilirubin Peak · Severe HDN',
    tone: 'coral',
    cuvetteColor: '#F59E0B',
    cuvetteOpacity: 0.85,
    wavelengthLabel: 'Sharp 450 nm Bilirubin Peak (ΔA450 = 0.34)',
    od450Delta: 0.34,
    lileyZone: 'Liley Zone III (Severe Hemolysis — Intervention)',
    lileyZoneIndex: 3,
    lsRatio: 'L/S Ratio 1.4 (<2.0 — Immature)',
    amniostatPg: 'Amniostat PG: Negative (−)',
    lamellarBodies: 'Lamellar Bodies 14,500/uL (<15,000)',
    od650: 'OD 650 0.088 (<0.150)',
    clinicalNote:
      'Isoimmunized maternal IgG destroys fetal RBCs, raising amniotic bilirubin (450 nm peak). Liley Zone III indicates severe Hemolytic Disease of the Newborn requiring intrauterine transfusion or early delivery.',
  },
  {
    id: 'meconium',
    label: 'Meconium (Dark-Green)',
    badge: 'Fetal Distress · Interference',
    tone: 'coral',
    cuvetteColor: '#15803D',
    cuvetteOpacity: 0.88,
    wavelengthLabel: 'Broad 410–450 nm Interference (Fetal Distress)',
    od450Delta: 0.19,
    lileyZone: 'Liley Zone II (Spectral Interference)',
    lileyZoneIndex: 2,
    lsRatio: 'L/S Ratio >2.0 (Falsely Elevated by Meconium)',
    amniostatPg: 'Amniostat PG: Positive (Unaffected by Meconium)',
    lamellarBodies: 'Lamellar Bodies >32,000/uL (Verify for Meconium)',
    od650: 'OD 650 >0.150 (Falsely ↑ Turbid Interference)',
    clinicalNote:
      'Dark-green meconium signals fetal hypoxia/distress and invalidates L/S ratio and OD 650. Amniostat-FLM (Phosphatidylglycerol) remains reliable because PG is absent in blood and meconium.',
  },
  {
    id: 'maternal-urine',
    label: 'Maternal Urine (Cr >10 mg/dL)',
    badge: 'Contamination · Not Amniotic Fluid',
    tone: 'violet',
    cuvetteColor: '#FDE047',
    cuvetteOpacity: 0.72,
    wavelengthLabel: 'Non-AF Specimen (No Liley Curve Interpretation)',
    od450Delta: 0.04,
    lileyZone: 'Invalid (Maternal Urine Contamination)',
    lileyZoneIndex: 1,
    lsRatio: 'L/S Ratio >2.0 Threshold N/A (Urine)',
    amniostatPg: 'Amniostat PG: Negative / N/A',
    lamellarBodies: 'Lamellar Bodies >32,000/uL N/A (Urine)',
    od650: 'OD 650 >0.150 N/A (Urine)',
    clinicalNote:
      'Differentiate amniotic fluid from maternal urine: Creatinine >10 mg/dL and Urea >30 mg/dL confirm Maternal Urine (Amniotic Fluid has Cr <3.5 mg/dL, Urea <30 mg/dL, and positive Fern/Nitrazine).',
  },
];

interface SputumProfile {
  id: SputumId;
  label: string;
  badge: string;
  tone: 'mint' | 'coral' | 'violet';
  primaryColor: string;
  secondaryColor: string;
  hasLayers: boolean;
  hasPusDots: boolean;
  etiology: string;
  microscopyNote: string;
}

const SPUTUM_PROFILES: readonly SputumProfile[] = [
  {
    id: 'klebsiella',
    label: 'Currant Jelly — Klebsiella',
    badge: 'Thick Mucoid Blood-Tinged',
    tone: 'coral',
    primaryColor: '#9F1239',
    secondaryColor: '#E11D48',
    hasLayers: false,
    hasPusDots: true,
    etiology: 'Klebsiella pneumoniae (Friedländer’s bacillus)',
    microscopyNote:
      'Thick, gelatinous, brick-red "currant jelly" mucoid sputum caused by heavy polysaccharide capsule and necrotizing lobar hemorrhage.',
  },
  {
    id: 'pseudomonas',
    label: 'Bright Green — Pseudomonas',
    badge: 'Pyocyanin + Pyoverdin Pigment',
    tone: 'mint',
    primaryColor: '#10B981',
    secondaryColor: '#059669',
    hasLayers: false,
    hasPusDots: true,
    etiology: 'Pseudomonas aeruginosa (Opportunistic / CF)',
    microscopyNote:
      'Bright green-blue purulent sputum from pyocyanin and pyoverdin pigments with characteristic sweet grape-like (aminoacetophenone) odor.',
  },
  {
    id: 'lobar-pneumonia',
    label: 'Rusty w/ Pus — Lobar Pneumonia',
    badge: 'Prune-Juice / Altered Blood + PMNs',
    tone: 'coral',
    primaryColor: '#B45309',
    secondaryColor: '#FDE68A',
    hasLayers: false,
    hasPusDots: true,
    etiology: 'Streptococcus pneumoniae (Pneumococcal Lobar Pneumonia)',
    microscopyNote:
      'Rusty-brown sputum packed with neutrophils (PMNs) and lysed RBC hemoglobin breakdown products during red/gray hepatization.',
  },
  {
    id: 'chf',
    label: 'Rusty w/o Pus — CHF',
    badge: 'Heart Failure Cells · No Purulence',
    tone: 'violet',
    primaryColor: '#C2410C',
    secondaryColor: '#FDBA74',
    hasLayers: false,
    hasPusDots: false,
    etiology: 'Congestive Heart Failure (CHF) / Pulmonary Edema',
    microscopyNote:
      'Pink/rusty frothy sputum WITHOUT pus; Prussian blue stain highlights hemosiderin-laden alveolar macrophages ("heart failure cells").',
  },
  {
    id: 'bronchiectasis',
    label: '3-Layer — Bronchiectasis/Abscess',
    badge: '3-Layer Sediment + Dittrich’s Plugs',
    tone: 'coral',
    primaryColor: '#E2E8F0',
    secondaryColor: '#94A3B8',
    hasLayers: true,
    hasPusDots: true,
    etiology: 'Bronchiectasis, Lung Abscess, or Gangrene',
    microscopyNote:
      'Separates into 3 layers on standing: (1) top frothy mucus, (2) middle turbid watery serous saliva, (3) bottom thick purulent sediment with foul-smelling Dittrich’s plugs.',
  },
];

function getInitialTab(preset?: string): BodyFluidsTab {
  if (preset === 'amniotic-flm') return 'amniotic-flm';
  if (preset === 'sputum-sweat') return 'sputum-sweat';
  return 'csf-meningitis';
}

export function BodyFluidsSim({ initialPreset = 'csf-meningitis' }: BodyFluidsSimProps) {
  const [activeTab, setActiveTab] = useState<BodyFluidsTab>(() => getInitialTab(initialPreset));
  const [csfPresetId, setCsfPresetId] = useState<CsfPresetId>('normal');
  const [amnioticId, setAmnioticId] = useState<AmnioticSpecimenId>('normal-365');
  const [sputumId, setSputumId] = useState<SputumId>('klebsiella');
  const [sweatChloride, setSweatChloride] = useState<number>(28);

  const activeCsf = CSF_PRESETS.find((c) => c.id === csfPresetId) ?? CSF_PRESETS[0]!;
  const activeAmniotic = AMNIOTIC_SPECIMENS.find((a) => a.id === amnioticId) ?? AMNIOTIC_SPECIMENS[0]!;
  const activeSputum = SPUTUM_PROFILES.find((s) => s.id === sputumId) ?? SPUTUM_PROFILES[0]!;

  // Spectrophotometric Liley OD 450 curve path (viewBox 0 0 280 155)
  const lileyCurvePath = useMemo(() => {
    const left = 36;
    const right = 258;
    const bottom = 124;
    const width = right - left;
    // Map wavelength 365 nm -> 550 nm; peak at 450 nm (t ≈ 0.46)
    const pts: string[] = [];
    for (let i = 0; i <= 40; i += 1) {
      const t = i / 40;
      const x = left + t * width;
      const baseDecline = 0.14 * (1 - t);
      const peakAmp = activeAmniotic.od450Delta * Math.exp(-Math.pow((t - 0.46) / 0.13, 2));
      const y = bottom - Math.min(0.45, baseDecline + peakAmp) * 200;
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [activeAmniotic.od450Delta]);

  const lileyPeakX = 36 + 0.46 * (258 - 36);
  const lileyPeakY = Number(
    (124 - Math.min(0.45, 0.14 * (1 - 0.46) + activeAmniotic.od450Delta) * 200).toFixed(1),
  );

  // Sweat Chloride interpretation
  const sweatStatus = useMemo(() => {
    if (sweatChloride >= 70) {
      return {
        label: '≥70 mEq/L Diagnostic of Cystic Fibrosis (Gibson-Cooke Pilocarpine)',
        shortBadge: 'Diagnostic of CF (≥70 mEq/L)',
        tone: 'coral' as const,
        note: 'Sweat Cl⁻ ≥70 mEq/L (repeated on 2 separate occasions) via Gibson-Cooke pilocarpine iontophoresis confirms CFTR chloride-channel dysfunction.',
      };
    }
    if (sweatChloride >= 40) {
      return {
        label: '40–69 mEq/L Borderline CF',
        shortBadge: 'Borderline CF (40–69 mEq/L)',
        tone: 'violet' as const,
        note: 'Equivocal/Borderline sweat chloride (40–69 mEq/L; infants <6 mo borderline is 30–59 mEq/L). Repeat pilocarpine iontophoresis and order CFTR DNA panel.',
      };
    }
    return {
      label: '<40 mEq/L Normal',
      shortBadge: 'Normal (<40 mEq/L)',
      tone: 'mint' as const,
      note: 'Normal sweat chloride (<40 mEq/L; <30 mEq/L in infants) makes classic Cystic Fibrosis unlikely. Minimum 75 mg sweat weight required for Gibson-Cooke.',
    };
  }, [sweatChloride]);

  // Sweat gauge SVG marker position (10..110 mEq/L across x 24..356)
  const sweatGaugeX = Number((24 + ((sweatChloride - 10) / 100) * 332).toFixed(1));

  return (
    <section
      aria-label="Body Fluids, CSF, Amniotic FLM, and Sputum Sweat Chloride Simulator"
      className="rounded-3xl border border-[#E5E0F5] bg-white p-5 shadow-sm dark:border-[#2E254B] dark:bg-[#1B162B]"
    >
      {/* Header + 3-Tab Switcher */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7C3AED]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]">
            <FlaskConical className="h-3.5 w-3.5" />
            AUBF Body Fluids Lab
          </span>
          <h3 className="mt-1.5 text-lg font-extrabold text-[#1A152E] dark:text-[#F8FAFC]">
            {activeTab === 'csf-meningitis'
              ? 'CSF 3-Tube Distribution & Meningitis Differential'
              : activeTab === 'amniotic-flm'
                ? 'Amniotic Fluid FLM & Liley OD 450 Curve'
                : 'Sputum Macroscopy & Sweat Chloride (CF)'}
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Body Fluids Simulation Modes"
          className="inline-flex flex-wrap rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-1 dark:border-[#2E254B] dark:bg-[#110E1B]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'csf-meningitis'}
            onClick={() => setActiveTab('csf-meningitis')}
            className={`rounded-xl px-3 py-2 text-xs font-bold transition-all ${
              activeTab === 'csf-meningitis'
                ? 'bg-[#7C3AED] text-white shadow-sm'
                : 'text-[#5B5475] hover:text-[#1A152E] dark:text-[#A59EC4] dark:hover:text-white'
            }`}
          >
            CSF 3-Tube &amp; Meningitis
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'amniotic-flm'}
            onClick={() => setActiveTab('amniotic-flm')}
            className={`rounded-xl px-3 py-2 text-xs font-bold transition-all ${
              activeTab === 'amniotic-flm'
                ? 'bg-[#7C3AED] text-white shadow-sm'
                : 'text-[#5B5475] hover:text-[#1A152E] dark:text-[#A59EC4] dark:hover:text-white'
            }`}
          >
            Amniotic FLM &amp; Liley
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'sputum-sweat'}
            onClick={() => setActiveTab('sputum-sweat')}
            className={`rounded-xl px-3 py-2 text-xs font-bold transition-all ${
              activeTab === 'sputum-sweat'
                ? 'bg-[#7C3AED] text-white shadow-sm'
                : 'text-[#5B5475] hover:text-[#1A152E] dark:text-[#A59EC4] dark:hover:text-white'
            }`}
          >
            Sputum &amp; Sweat Cl⁻
          </button>
        </div>
      </div>

      {/* TAB 1: CSF 3-Tube & Meningitis */}
      {activeTab === 'csf-meningitis' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="CSF Clinical Presets">
            {CSF_PRESETS.map((preset) => {
              const selected = preset.id === activeCsf.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setCsfPresetId(preset.id)}
                  className={`rounded-xl border-b-4 px-3.5 py-2 text-xs font-bold transition-all active:translate-y-0.5 active:border-b-2 ${
                    selected
                      ? 'border-[#5B21B6] bg-[#7C3AED] text-white'
                      : 'border-[#E5E0F5] bg-[#F7F6FB] text-[#1A152E] hover:border-[#8B5CF6] dark:border-[#2E254B] dark:bg-[#110E1B] dark:text-[#F8FAFC]'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
            {/* 3-Tube Animated SVG */}
            <div className="rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-4 dark:border-[#2E254B] dark:bg-[#110E1B]">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1A152E] dark:text-[#F8FAFC]">
                  <Beaker className="h-4 w-4 text-[#7C3AED]" />
                  CSF 3-Tube Rack
                </span>
                <span
                  data-testid="csf-tube-pattern"
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                    activeCsf.tone === 'mint'
                      ? 'bg-[#10B981]/15 text-[#047857] dark:text-[#6EE7B7]'
                      : activeCsf.tone === 'coral'
                        ? 'bg-[#F43F5E]/15 text-[#BE123C] dark:text-[#FDA4AF]'
                        : 'bg-[#7C3AED]/15 text-[#6D28D9] dark:text-[#C4B5FD]'
                  }`}
                >
                  {activeCsf.badge}
                </span>
              </div>

              <motion.svg
                viewBox="0 0 460 238"
                role="img"
                aria-label={`Three CSF collection tubes showing ${activeCsf.label}: ${activeCsf.tubePatternLabel}`}
                className="h-60 w-full rounded-xl bg-white/85 dark:bg-[#1B162B]"
              >
                {/* Rack Shelf */}
                <rect x="34" y="182" width="392" height="10" rx="5" fill="#CBD5E1" />

                {activeCsf.tubes.map((tube, idx) => {
                  const tubeX = 76 + idx * 124;
                  const centerX = tubeX + 30;
                  return (
                    <g key={tube.tubeNumber}>
                      {/* Tube Label Above */}
                      <text
                        x={centerX}
                        y="22"
                        textAnchor="middle"
                        className="fill-[#1E1B4B] dark:fill-[#F8FAFC]"
                        fontSize="11"
                        fontWeight="800"
                      >
                        Tube {tube.tubeNumber}
                      </text>
                      <text
                        x={centerX}
                        y="35"
                        textAnchor="middle"
                        className="fill-[#5B5475] dark:fill-[#A59EC4]"
                        fontSize="9.5"
                        fontWeight="700"
                      >
                        {tube.department}
                      </text>

                      {/* Tube Liquid Body (static x/y, animated fill/opacity) */}
                      <motion.rect
                        data-testid={`csf-tube-${tube.tubeNumber}-liquid`}
                        x={tubeX + 4}
                        y={68}
                        width={52}
                        height={112}
                        rx={14}
                        initial={false}
                        animate={{
                          fill: tube.liquidColor,
                          fillOpacity: tube.liquidOpacity,
                        }}
                        transition={{ duration: 0.35 }}
                      />

                      {/* Spun Supernatant Band at Top (shows Clear vs Xanthochromic Yellow for Traumatic vs ICH) */}
                      {(activeCsf.id === 'traumatic-tap' || activeCsf.id === 'ich') && (
                        <motion.rect
                          data-testid={`csf-tube-${tube.tubeNumber}-supernatant`}
                          x={tubeX + 4}
                          y={68}
                          width={52}
                          height={28}
                          rx={6}
                          initial={false}
                          animate={{
                            fill: tube.supernatantColor,
                            fillOpacity: 0.92,
                          }}
                          transition={{ duration: 0.35 }}
                        />
                      )}

                      {/* RBC Button at Bottom for Bloody Taps */}
                      {tube.rbcSedimentHeight > 0 && (
                        <motion.rect
                          x={tubeX + 8}
                          y={180 - tube.rbcSedimentHeight}
                          width={44}
                          height={tube.rbcSedimentHeight}
                          rx={6}
                          fill="#9F1239"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 0.9 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}

                      {/* Traumatic Tap Fibrin Clot */}
                      {tube.hasClot && (
                        <path
                          d={`M ${centerX - 10} 122 Q ${centerX} 110 ${centerX + 9} 126 Q ${centerX} 138 ${centerX - 10} 122 Z`}
                          fill="#881337"
                          fillOpacity="0.85"
                        />
                      )}

                      {/* TB Meningitis Web-Like Pellicle Clot */}
                      {tube.hasPellicle && (
                        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
                          <path
                            d={`M ${centerX - 12} 76 L ${centerX} 102 L ${centerX - 8} 132 L ${centerX + 9} 156`}
                            fill="none"
                            stroke="#65A30D"
                            strokeWidth="2"
                            strokeDasharray="3 2"
                          />
                          <path
                            d={`M ${centerX + 11} 78 L ${centerX} 102 L ${centerX + 10} 134`}
                            fill="none"
                            stroke="#84CC16"
                            strokeWidth="1.5"
                          />
                        </motion.g>
                      )}

                      {/* Bacterial Meningitis Purulent PMNs */}
                      {tube.turbidParticles && (
                        <g>
                          {[
                            { cx: centerX - 12, cy: 96 },
                            { cx: centerX + 10, cy: 112 },
                            { cx: centerX - 6, cy: 135 },
                            { cx: centerX + 12, cy: 152 },
                            { cx: centerX - 10, cy: 162 },
                          ].map((dot, pIdx) => (
                            <motion.circle
                              key={pIdx}
                              cx={dot.cx}
                              cy={dot.cy}
                              r={3.5}
                              fill="#B45309"
                              animate={{ opacity: [0.45, 0.95, 0.45] }}
                              transition={{ duration: 1.6, repeat: Infinity, delay: pIdx * 0.2 }}
                            />
                          ))}
                        </g>
                      )}

                      {/* Fungal Cryptococcus India Ink Halo Indicator */}
                      {tube.yeastHalos && (
                        <g>
                          {[
                            { cx: centerX - 8, cy: 108 },
                            { cx: centerX + 8, cy: 142 },
                          ].map((yDot, yIdx) => (
                            <g key={yIdx}>
                              <circle cx={yDot.cx} cy={yDot.cy} r={8} fill="#FFFFFF" fillOpacity="0.8" stroke="#7C3AED" strokeWidth="1.5" />
                              <circle cx={yDot.cx} cy={yDot.cy} r={3.5} fill="#6D28D9" />
                            </g>
                          ))}
                        </g>
                      )}

                      {/* Glass Tube Rim & Outline */}
                      <rect
                        x={tubeX}
                        y="46"
                        width="60"
                        height="136"
                        rx="18"
                        fill="none"
                        stroke="#7C3AED"
                        strokeWidth="3"
                      />
                      <rect x={tubeX - 4} y="43" width="68" height="7" rx="3.5" fill="#A78BFA" />

                      {/* Storage Tag Below Rack */}
                      <text
                        x={centerX}
                        y="211"
                        textAnchor="middle"
                        className="fill-[#475569] dark:fill-[#CBD5E1]"
                        fontSize="10"
                        fontWeight="800"
                      >
                        {tube.storage}
                      </text>
                    </g>
                  );
                })}

                <text
                  x="230"
                  y="230"
                  textAnchor="middle"
                  className="fill-[#5B5475] dark:fill-[#94A3B8]"
                  fontSize="10"
                  fontWeight="700"
                >
                  {activeCsf.tubePatternLabel}
                </text>
              </motion.svg>
            </div>

            {/* Live Lab Metrics + Key Diagnostic Note */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-4 dark:border-[#2E254B] dark:bg-[#110E1B]">
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-xl border border-[#E5E0F5] bg-white px-3.5 py-2.5 dark:border-[#2E254B] dark:bg-[#1B162B]">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#5B5475] dark:text-[#A59EC4]">
                    WBC Count &amp; Differential
                  </span>
                  <span data-testid="csf-wbc" className="text-xs font-extrabold text-[#1A152E] dark:text-[#F8FAFC]">
                    {activeCsf.wbc}
                  </span>
                </div>
                <div className="rounded-xl border border-[#E5E0F5] bg-white px-3.5 py-2.5 dark:border-[#2E254B] dark:bg-[#1B162B]">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#5B5475] dark:text-[#A59EC4]">
                    CSF Glucose
                  </span>
                  <span data-testid="csf-glucose" className="text-xs font-extrabold text-[#1A152E] dark:text-[#F8FAFC]">
                    {activeCsf.glucose}
                  </span>
                </div>
                <div className="rounded-xl border border-[#E5E0F5] bg-white px-3.5 py-2.5 dark:border-[#2E254B] dark:bg-[#1B162B]">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#5B5475] dark:text-[#A59EC4]">
                    CSF Lactate
                  </span>
                  <span data-testid="csf-lactate" className="text-xs font-extrabold text-[#1A152E] dark:text-[#F8FAFC]">
                    {activeCsf.lactate}
                  </span>
                </div>
                <div className="rounded-xl border border-[#E5E0F5] bg-white px-3.5 py-2.5 dark:border-[#2E254B] dark:bg-[#1B162B]">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#5B5475] dark:text-[#A59EC4]">
                    LDH Isoenzyme Pattern
                  </span>
                  <span data-testid="csf-ldh" className="text-xs font-extrabold text-[#1A152E] dark:text-[#F8FAFC]">
                    {activeCsf.ldh}
                  </span>
                </div>
              </div>

              <div
                data-testid="csf-diagnostic-note"
                className="rounded-xl border border-[#8B5CF6]/30 bg-[#7C3AED]/10 p-3 text-xs leading-relaxed text-[#4C1D95] dark:border-[#8B5CF6]/40 dark:bg-[#8B5CF6]/15 dark:text-[#DDD6FE]"
              >
                <strong>Key Diagnostic Note:</strong> {activeCsf.diagnosticNote}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Amniotic FLM & Liley */}
      {activeTab === 'amniotic-flm' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Amniotic Fluid Specimen Selector">
            {AMNIOTIC_SPECIMENS.map((spec) => {
              const selected = spec.id === activeAmniotic.id;
              return (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => setAmnioticId(spec.id)}
                  className={`rounded-xl border-b-4 px-3.5 py-2 text-xs font-bold transition-all active:translate-y-0.5 active:border-b-2 ${
                    selected
                      ? 'border-[#5B21B6] bg-[#7C3AED] text-white'
                      : 'border-[#E5E0F5] bg-[#F7F6FB] text-[#1A152E] hover:border-[#8B5CF6] dark:border-[#2E254B] dark:bg-[#110E1B] dark:text-[#F8FAFC]'
                  }`}
                >
                  {spec.label}
                </button>
              );
            })}
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
            {/* Cuvette + Spectrophotometric OD 450 vs Liley Zone SVG */}
            <div className="rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-4 dark:border-[#2E254B] dark:bg-[#110E1B]">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1A152E] dark:text-[#F8FAFC]">
                  <Activity className="h-4 w-4 text-[#7C3AED]" />
                  Cuvette &amp; Spectrophotometric ΔA450 Liley Scan
                </span>
                <span
                  data-testid="amniotic-liley-badge"
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                    activeAmniotic.tone === 'mint'
                      ? 'bg-[#10B981]/15 text-[#047857] dark:text-[#6EE7B7]'
                      : activeAmniotic.tone === 'coral'
                        ? 'bg-[#F43F5E]/15 text-[#BE123C] dark:text-[#FDA4AF]'
                        : 'bg-[#7C3AED]/15 text-[#6D28D9] dark:text-[#C4B5FD]'
                  }`}
                >
                  {activeAmniotic.lileyZone}
                </span>
              </div>

              <motion.svg
                viewBox="0 0 460 190"
                role="img"
                aria-label={`Amniotic fluid cuvette and Liley OD 450 scan for ${activeAmniotic.label}`}
                className="h-52 w-full rounded-xl bg-white/85 dark:bg-[#1B162B]"
              >
                {/* Left: Spectrophotometric Cuvette */}
                <g>
                  <text
                    x="74"
                    y="22"
                    textAnchor="middle"
                    className="fill-[#475569] dark:fill-[#CBD5E1]"
                    fontSize="10"
                    fontWeight="800"
                  >
                    Cuvette
                  </text>
                  <motion.rect
                    data-testid="amniotic-cuvette-rect"
                    x={44}
                    y={46}
                    width={60}
                    height={102}
                    rx={6}
                    initial={false}
                    animate={{
                      fill: activeAmniotic.cuvetteColor,
                      fillOpacity: activeAmniotic.cuvetteOpacity,
                    }}
                    transition={{ duration: 0.35 }}
                  />
                  <rect x="42" y="34" width="64" height="116" rx="8" fill="none" stroke="#7C3AED" strokeWidth="3" />
                  <text
                    x="74"
                    y="168"
                    textAnchor="middle"
                    className="fill-[#5B5475] dark:fill-[#94A3B8]"
                    fontSize="9.5"
                    fontWeight="700"
                  >
                    365–550 nm
                  </text>
                </g>

                {/* Right: Spectrophotometric Liley OD 450 Chart (translated via g offset) */}
                <g transform="translate(150, 12)">
                  {/* Liley Zone Bands */}
                  <rect x="36" y="18" width="222" height="32" fill="#F43F5E" fillOpacity="0.14" />
                  <rect x="36" y="50" width="222" height="38" fill="#F59E0B" fillOpacity="0.12" />
                  <rect x="36" y="88" width="222" height="36" fill="#10B981" fillOpacity="0.12" />

                  <text x="252" y="37" textAnchor="end" className="fill-[#BE123C] dark:fill-[#FB7185]" fontSize="9" fontWeight="800">
                    Zone III
                  </text>
                  <text x="252" y="72" textAnchor="end" className="fill-[#B45309] dark:fill-[#FBBF24]" fontSize="9" fontWeight="800">
                    Zone II
                  </text>
                  <text x="252" y="110" textAnchor="end" className="fill-[#047857] dark:fill-[#34D399]" fontSize="9" fontWeight="800">
                    Zone I
                  </text>

                  {/* Axes */}
                  <line x1="36" y1="18" x2="36" y2="124" stroke="#94A3B8" strokeWidth="2" />
                  <line x1="36" y1="124" x2="258" y2="124" stroke="#94A3B8" strokeWidth="2" />

                  {/* 450 nm dashed reference line */}
                  <line
                    x1={lileyPeakX}
                    y1="18"
                    x2={lileyPeakX}
                    y2="124"
                    stroke="#7C3AED"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />

                  {/* Spectral Absorbance Curve */}
                  <path d={lileyCurvePath} fill="none" stroke="#7C3AED" strokeWidth="3" strokeLinecap="round" />

                  {/* Operating 450 nm peak dot */}
                  <motion.circle
                    data-testid="liley-od450-marker"
                    cx={lileyPeakX}
                    cy={lileyPeakY}
                    r={6.5}
                    fill={activeAmniotic.tone === 'mint' ? '#10B981' : activeAmniotic.tone === 'coral' ? '#F43F5E' : '#7C3AED'}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    initial={false}
                    animate={{ cx: lileyPeakX, cy: lileyPeakY }}
                    transition={{ type: 'spring', stiffness: 240, damping: 22 }}
                  />

                  <text
                    x="147"
                    y="142"
                    textAnchor="middle"
                    className="fill-[#475569] dark:fill-[#CBD5E1]"
                    fontSize="9.5"
                    fontWeight="700"
                  >
                    365 nm ← 450 nm (Bilirubin Peak) → 550 nm
                  </text>
                  <text
                    x="147"
                    y="158"
                    textAnchor="middle"
                    className="fill-[#5B5475] dark:fill-[#94A3B8]"
                    fontSize="9"
                    fontWeight="700"
                  >
                    {activeAmniotic.wavelengthLabel}
                  </text>
                </g>
              </motion.svg>
            </div>

            {/* Fetal Lung Maturity (FLM) Readout Panel */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-4 dark:border-[#2E254B] dark:bg-[#110E1B]">
              <div>
                <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#5B5475] dark:text-[#A59EC4]">
                  Fetal Lung Maturity (FLM) Panel
                </span>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                  <div className="rounded-xl border border-[#E5E0F5] bg-white px-3.5 py-2 dark:border-[#2E254B] dark:bg-[#1B162B]">
                    <span className="text-[11px] font-bold text-[#5B5475] dark:text-[#A59EC4]">Lecithin / Sphingomyelin</span>
                    <p data-testid="flm-ls-ratio" className="text-xs font-extrabold text-[#1A152E] dark:text-[#F8FAFC]">
                      {activeAmniotic.lsRatio}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#E5E0F5] bg-white px-3.5 py-2 dark:border-[#2E254B] dark:bg-[#1B162B]">
                    <span className="text-[11px] font-bold text-[#5B5475] dark:text-[#A59EC4]">Phosphatidylglycerol</span>
                    <p data-testid="flm-amniostat" className="text-xs font-extrabold text-[#1A152E] dark:text-[#F8FAFC]">
                      {activeAmniotic.amniostatPg}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#E5E0F5] bg-white px-3.5 py-2 dark:border-[#2E254B] dark:bg-[#1B162B]">
                    <span className="text-[11px] font-bold text-[#5B5475] dark:text-[#A59EC4]">Lamellar Body Count</span>
                    <p data-testid="flm-lamellar" className="text-xs font-extrabold text-[#1A152E] dark:text-[#F8FAFC]">
                      {activeAmniotic.lamellarBodies}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#E5E0F5] bg-white px-3.5 py-2 dark:border-[#2E254B] dark:bg-[#1B162B]">
                    <span className="text-[11px] font-bold text-[#5B5475] dark:text-[#A59EC4]">Microviscosity / Absorbance</span>
                    <p data-testid="flm-od650" className="text-xs font-extrabold text-[#1A152E] dark:text-[#F8FAFC]">
                      {activeAmniotic.od650}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#8B5CF6]/30 bg-[#7C3AED]/10 p-3 text-xs leading-relaxed text-[#4C1D95] dark:border-[#8B5CF6]/40 dark:bg-[#8B5CF6]/15 dark:text-[#DDD6FE]">
                <strong>AUBF Pearl:</strong> {activeAmniotic.clinicalNote}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Sputum & Sweat Cl⁻ */}
      {activeTab === 'sputum-sweat' && (
        <div className="space-y-5">
          {/* Sputum Appearance Selector */}
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Sputum Appearance Presets">
              {SPUTUM_PROFILES.map((sp) => {
                const selected = sp.id === activeSputum.id;
                return (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => setSputumId(sp.id)}
                    className={`rounded-xl border-b-4 px-3.5 py-2 text-xs font-bold transition-all active:translate-y-0.5 active:border-b-2 ${
                      selected
                        ? 'border-[#5B21B6] bg-[#7C3AED] text-white'
                        : 'border-[#E5E0F5] bg-[#F7F6FB] text-[#1A152E] hover:border-[#8B5CF6] dark:border-[#2E254B] dark:bg-[#110E1B] dark:text-[#F8FAFC]'
                    }`}
                  >
                    {sp.label}
                  </button>
                );
              })}
            </div>

            <div className="grid gap-5 lg:grid-cols-[1fr_1.15fr]">
              {/* Sputum Cup SVG */}
              <div className="rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-4 dark:border-[#2E254B] dark:bg-[#110E1B]">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1A152E] dark:text-[#F8FAFC]">
                    <Droplets className="h-4 w-4 text-[#7C3AED]" />
                    Sputum Cup Observation
                  </span>
                  <span className="rounded-full bg-[#7C3AED]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#7C3AED] dark:text-[#C4B5FD]">
                    {activeSputum.badge}
                  </span>
                </div>

                <motion.svg
                  viewBox="0 0 280 170"
                  role="img"
                  aria-label={`Sputum specimen jar showing ${activeSputum.label}`}
                  className="h-40 w-full rounded-xl bg-white/85 dark:bg-[#1B162B]"
                >
                  {activeSputum.hasLayers ? (
                    <g data-testid="sputum-3-layer-group">
                      {/* Layer 1: Top frothy mucus */}
                      <rect x="88" y="44" width="104" height="28" rx="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
                      {/* Layer 2: Middle turbid watery serous layer */}
                      <rect x="88" y="72" width="104" height="32" fill="#CBD5E1" fillOpacity="0.65" />
                      {/* Layer 3: Bottom thick purulent sediment + Dittrich plugs */}
                      <rect x="88" y="104" width="104" height="32" rx="4" fill="#84A98C" fillOpacity="0.9" />
                      <text x="140" y="61" textAnchor="middle" className="fill-[#334155] dark:fill-[#1E293B]" fontSize="8.5" fontWeight="800">
                        1. Frothy Mucus
                      </text>
                      <text x="140" y="91" textAnchor="middle" className="fill-[#334155] dark:fill-[#1E293B]" fontSize="8.5" fontWeight="800">
                        2. Serous Saliva
                      </text>
                      <text x="140" y="123" textAnchor="middle" className="fill-[#1E293B] dark:fill-[#0F172A]" fontSize="8.5" fontWeight="800">
                        3. Purulent + Dittrich
                      </text>
                    </g>
                  ) : (
                    <motion.rect
                      data-testid="sputum-fill-rect"
                      x={88}
                      y={54}
                      width={104}
                      height={82}
                      rx={8}
                      initial={false}
                      animate={{ fill: activeSputum.primaryColor, fillOpacity: 0.85 }}
                      transition={{ duration: 0.35 }}
                    />
                  )}

                  {activeSputum.hasPusDots && !activeSputum.hasLayers && (
                    <g>
                      {[
                        { cx: 112, cy: 76 },
                        { cx: 146, cy: 92 },
                        { cx: 165, cy: 74 },
                        { cx: 126, cy: 114 },
                        { cx: 158, cy: 116 },
                      ].map((dot, idx) => (
                        <circle key={idx} cx={dot.cx} cy={dot.cy} r={4.5} fill={activeSputum.secondaryColor} fillOpacity="0.9" />
                      ))}
                    </g>
                  )}

                  {/* Specimen Jar Outline */}
                  <rect x="84" y="34" width="112" height="106" rx="10" fill="none" stroke="#7C3AED" strokeWidth="3" />
                  <rect x="78" y="24" width="124" height="12" rx="4" fill="#8B5CF6" />

                  <text
                    x="140"
                    y="158"
                    textAnchor="middle"
                    className="fill-[#475569] dark:fill-[#94A3B8]"
                    fontSize="10"
                    fontWeight="700"
                  >
                    {activeSputum.etiology}
                  </text>
                </motion.svg>
              </div>

              {/* Sputum Details + Sweat Cl⁻ Slider */}
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E0F5] bg-[#F7F6FB] p-4 dark:border-[#2E254B] dark:bg-[#110E1B]">
                <div className="rounded-xl border border-[#E5E0F5] bg-white p-3 text-xs leading-relaxed text-[#5B5475] dark:border-[#2E254B] dark:bg-[#1B162B] dark:text-[#A59EC4]">
                  <p data-testid="sputum-etiology" className="font-extrabold text-[#1A152E] dark:text-[#F8FAFC]">
                    {activeSputum.etiology}
                  </p>
                  <p className="mt-1">{activeSputum.microscopyNote}</p>
                </div>

                {/* Sweat Chloride Interactive Slider */}
                <div className="space-y-3 rounded-xl border border-[#E5E0F5] bg-white p-3.5 dark:border-[#2E254B] dark:bg-[#1B162B]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="sweat-cl-slider"
                      className="text-xs font-extrabold text-[#1A152E] dark:text-[#F8FAFC]"
                    >
                      Sweat Cl⁻ (Gibson-Cooke Pilocarpine)
                    </label>
                    <span
                      data-testid="sweat-cl-value"
                      className="rounded-full bg-[#7C3AED]/10 px-2.5 py-0.5 text-xs font-extrabold text-[#7C3AED] dark:text-[#C4B5FD]"
                    >
                      {sweatChloride} mEq/L
                    </span>
                  </div>

                  <input
                    id="sweat-cl-slider"
                    aria-label="Sweat Chloride Concentration"
                    type="range"
                    min={10}
                    max={110}
                    step={1}
                    value={sweatChloride}
                    onChange={(e) => setSweatChloride(Number(e.target.value))}
                    className="w-full accent-[#7C3AED]"
                  />

                  {/* Sweat Chloride Zone Scale SVG */}
                  <motion.svg
                    viewBox="0 0 380 54"
                    role="img"
                    aria-label={`Sweat chloride gauge at ${sweatChloride} mEq/L: ${sweatStatus.shortBadge}`}
                    className="h-14 w-full"
                  >
                    {/* <40 Normal (10..40 = 30% of 332 = 99.6px) */}
                    <rect x="24" y="14" width="100" height="12" rx="4" fill="#10B981" fillOpacity="0.35" />
                    {/* 40..69 Borderline (30% of 332 = 99.6px) */}
                    <rect x="124" y="14" width="99" height="12" fill="#8B5CF6" fillOpacity="0.35" />
                    {/* >=70 CF Diagnostic (40% of 332 = 133px) */}
                    <rect x="223" y="14" width="133" height="12" rx="4" fill="#F43F5E" fillOpacity="0.35" />

                    <motion.circle
                      data-testid="sweat-gauge-marker"
                      cx={sweatGaugeX}
                      cy={20}
                      r={7}
                      fill={sweatStatus.tone === 'mint' ? '#10B981' : sweatStatus.tone === 'coral' ? '#F43F5E' : '#7C3AED'}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      initial={false}
                      animate={{ cx: sweatGaugeX, cy: 20 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                    />

                    <text x="74" y="44" textAnchor="middle" className="fill-[#047857] dark:fill-[#6EE7B7]" fontSize="9.5" fontWeight="800">
                      &lt;40 Normal
                    </text>
                    <text x="173" y="44" textAnchor="middle" className="fill-[#6D28D9] dark:fill-[#C4B5FD]" fontSize="9.5" fontWeight="800">
                      40–69 Borderline
                    </text>
                    <text x="290" y="44" textAnchor="middle" className="fill-[#BE123C] dark:fill-[#FDA4AF]" fontSize="9.5" fontWeight="800">
                      ≥70 CF Diagnostic
                    </text>
                  </motion.svg>

                  <div
                    data-testid="sweat-cl-status"
                    className={`flex items-start gap-2 rounded-xl border px-3 py-2 text-xs font-extrabold ${
                      sweatStatus.tone === 'mint'
                        ? 'border-[#10B981]/40 bg-[#10B981]/10 text-[#047857] dark:text-[#6EE7B7]'
                        : sweatStatus.tone === 'coral'
                          ? 'border-[#F43F5E]/40 bg-[#F43F5E]/10 text-[#BE123C] dark:text-[#FDA4AF]'
                          : 'border-[#7C3AED]/40 bg-[#7C3AED]/10 text-[#6D28D9] dark:text-[#C4B5FD]'
                    }`}
                  >
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    <div>
                      <div>{sweatStatus.label}</div>
                      <div className="mt-0.5 font-semibold opacity-90">{sweatStatus.note}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
