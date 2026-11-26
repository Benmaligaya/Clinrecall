import type { SubjectModule } from '../types';

export const clinicalChemistrySubject: SubjectModule = {
  meta: {
    id: 'clinical-chemistry',
    name: 'Clinical Chemistry 1',
    shortCode: 'CC1',
    tagline: 'Photometric instrumentation, carbohydrate diagnostics, and clinical enzymology.',
    accent: 'amber',
    examFocus: 'Beer-Lambert calculations, ADA diabetes criteria, OGTT/HbA1c pitfalls, and hepatic vs. cardiac enzyme profiles.',
  },
  lessons: [
    {
      id: 'cc1-spectrophotometry',
      title: 'Spectrophotometry & Beer-Lambert Law',
      estimatedMinutes: 14,
      feynmanSummary:
        'Imagine shining a flashlight through colored juice: the darker the drink or the wider the glass, the less light comes out the other side. Spectrophotometers measure the exact fraction of monochromatic light absorbed by a chromogen so we can convert light loss into analyte concentration.',
      labPrinciple:
        'Beer-Lambert Law states that absorbance (A) is directly proportional to molar absorptivity (a), path length (b, typically 1.0 cm), and analyte concentration (c): A = a × b × c = 2 - log(%T). Standard unknown calculation uses C_unknown = (A_unknown / A_standard) × C_standard after zeroing with a reagent blank.',
      clinicalCorrelation:
        'Deviation from Beer-Lambert linearity occurs at high analyte concentrations (necessitating sample dilution), polychromatic stray light, or turbidity/lipemia/hemolysis. Selecting the wavelength of maximum absorbance (λmax) maximizes sensitivity and minimizes spectral interference.',
      visualSimId: 'spectrophotometry',
      visualPreset: 'beer-lambert',
      highYieldPearls: [
        'A = 2 - log(%T); 10% T = 1.00 A, 1% T = 2.00 A, 100% T = 0.00 A.',
        'Tungsten-halogen lamps cover visible/near-IR (340–700+ nm); deuterium or xenon lamps supply UV (<340 nm).',
        'Stray light causes negative deviation (falsely low absorbance) at high concentrations.',
        'Didymium or holmium oxide filters verify wavelength accuracy; potassium dichromate checks absorbance linearity.',
      ],
    },
    {
      id: 'cc1-carbohydrates',
      title: 'Carbohydrate Metabolism, OGTT & HbA1c Diagnostics',
      estimatedMinutes: 16,
      feynmanSummary:
        'Glucose is the body’s primary fuel, tightly balanced by insulin (lowers blood glucose) and counter-regulatory hormones like glucagon, epinephrine, and cortisol (raise it). Fasting glucose gives a morning snapshot, OGTT stress-tests insulin response, and HbA1c acts as a 2–3 month memory of average glycemia.',
      labPrinciple:
        'Reference enzymatic assays use hexokinase (coupled to G6PD generating NADPH at 340 nm—most specific) or glucose oxidase (coupled to Trinder peroxidase chromogen; susceptible to ascorbate/uric acid interference). Whole blood loses ~5–7% glucose per hour at room temperature via glycolysis unless collected in sodium fluoride/potassium oxalate (gray top).',
      clinicalCorrelation:
        'ADA diagnostic thresholds for diabetes mellitus: Fasting plasma glucose (FPG) ≥ 126 mg/dL (7.0 mmol/L), 2-hr 75 g OGTT ≥ 200 mg/dL (11.1 mmol/L), HbA1c ≥ 6.5% (NGSP/DCCT), or random plasma glucose ≥ 200 mg/dL with classic symptoms. Conditions shortening RBC lifespan (hemolytic anemia, acute hemorrhage) falsely lower HbA1c.',
      visualSimId: 'spectrophotometry',
      visualPreset: 'glucose-standard',
      highYieldPearls: [
        'Hexokinase (340 nm) is the reference method; glucose oxidase measures β-D-glucose specifically (mutarotase converts α to β).',
        'Gray-top tubes contain NaF (inhibits enolase) + K-oxalate; glycolysis still lowers glucose during the first 1–2 hours before NaF takes full effect unless iced.',
        'Prediabetes: FPG 100–125 mg/dL (IFG), 2-hr OGTT 140–199 mg/dL (IGT), or HbA1c 5.7–6.4%.',
        'Fructosamine reflects glycemic control over 2–3 weeks when hemoglobinopathies or shortened RBC survival invalidate HbA1c.',
      ],
    },
    {
      id: 'cc1-enzymology',
      title: 'Clinical Enzymology & Cardiac/Hepatobiliary Markers',
      estimatedMinutes: 18,
      feynmanSummary:
        'Enzymes are protein catalysts inside cells; when tissues are injured or obstructed, those enzymes spill into plasma. Because we measure catalytic activity rather than mass, we flood the reaction with excess substrate (zero-order kinetics) so reaction rate depends strictly on how much enzyme is present.',
      labPrinciple:
        'In Michaelis-Menten kinetics, when [S] >> Km (typically ≥ 10 × Km), enzyme sites are saturated and velocity reaches Vmax (zero-order kinetics—required for clinical assays). When [S] < Km, velocity is proportional to [S] (first-order kinetics, used for substrate measurement). One International Unit (IU/L) converts 1 µmol of substrate per minute.',
      clinicalCorrelation:
        'AST/ALT (De Ritis) ratio > 2.0 classically points to alcoholic hepatitis (often with elevated GGT and MCV), whereas ALT > AST (ratio < 1.0) characterizes acute viral or nonalcoholic hepatocellular injury. Cholestatic obstruction elevates both ALP and GGT (confirming hepatic origin vs. bone ALP). For acute MI, cTnI/cTnT rise in 3–6 h, peak 12–24 h, and stay elevated 7–10 days, while CK-MB normalizes in 48–72 h.',
      visualSimId: 'spectrophotometry',
      visualPreset: 'michaelis-menten',
      highYieldPearls: [
        'Zero-order kinetics ([S] >> Km) is mandatory during enzyme activity measurement; substrate depletion causes falsely low results (requires dilution).',
        'Hemolysis markedly elevates LD (LD1/LD2 flip), AST, and K+ due to high intra-erythrocytic concentration.',
        'GGT is elevated in hepatobiliary disease and chronic ethanol induction, but remains normal in isolated bone disorders (Paget disease, osteomalacia).',
        'High-sensitivity cardiac troponin (hs-cTn) is the gold-standard biomarker for myocardial necrosis; CK-MB helps detect early reinfarction.',
      ],
    },
  ],
  flashcards: [
    {
      id: 'cc1-fc-01',
      lessonId: 'cc1-spectrophotometry',
      front: 'Convert 25% transmittance (%T) to absorbance (A) using the Beer-Lambert relationship.',
      back: 'A = 2 - log(25) ≈ 2 - 1.398 = 0.602. Every halving of %T adds log(2) ≈ 0.301 to absorbance (50% T = 0.301 A; 25% T = 0.602 A).',
      mnemonic: 'Halving %T adds +0.301 A; 10% T = 1.000 A; 1% T = 2.000 A.',
      tags: ['spectrophotometry', 'calculations', 'beer-lambert'],
    },
    {
      id: 'cc1-fc-02',
      lessonId: 'cc1-spectrophotometry',
      front: 'Which spectrophotometer component isolates a narrow band of wavelengths, and which quality-control filter checks wavelength accuracy?',
      back: 'The monochromator (diffraction grating, prism, or interference filter) isolates the target wavelength. Holmium oxide (UV-Vis) or didymium glass filters verify wavelength accuracy.',
      mnemonic: 'Holmium/Didymium = wavelength dial; Dichromate = absorbance linearity.',
      tags: ['instrumentation', 'qc', 'spectrophotometry'],
    },
    {
      id: 'cc1-fc-03',
      lessonId: 'cc1-spectrophotometry',
      front: 'How does stray light affect absorbance readings at high analyte concentrations?',
      back: 'Stray light reaches the detector without passing through the chromogen, causing a negative deviation from Beer-Lambert Law (falsely low absorbance and underestimated concentration).',
      tags: ['spectrophotometry', 'interferences'],
    },
    {
      id: 'cc1-fc-04',
      lessonId: 'cc1-carbohydrates',
      front: 'What is the reference method for plasma glucose, and which coupled reaction is measured?',
      back: 'The Hexokinase method: hexokinase phosphorylates glucose to G6P using ATP; G6PD then oxidizes G6P while reducing NADP+ to NADPH, measured as an increase in absorbance at 340 nm.',
      mnemonic: 'Hexokinase = Hero reference method (340 nm NADPH).',
      tags: ['glucose', 'methodology', 'carbohydrates'],
    },
    {
      id: 'cc1-fc-05',
      lessonId: 'cc1-carbohydrates',
      front: 'How does sodium fluoride (gray-top tube) preserve glucose, and what is its preanalytical limitation?',
      back: 'Fluoride inhibits enolase in the glycolytic pathway. Because enolase inhibition takes 1–2 hours to complete, unchilled whole blood still loses glucose initially unless placed in an ice slurry or centrifuged promptly.',
      tags: ['preanalytical', 'glucose', 'specimen-handling'],
    },
    {
      id: 'cc1-fc-06',
      lessonId: 'cc1-carbohydrates',
      front: 'State the four ADA criteria for diagnosing diabetes mellitus.',
      back: '1) FPG ≥ 126 mg/dL (≥8 h fast), 2) 2-hr 75 g OGTT ≥ 200 mg/dL, 3) HbA1c ≥ 6.5%, or 4) Random plasma glucose ≥ 200 mg/dL with classic hyperglycemic symptoms.',
      mnemonic: '126 Fasting, 200 Two-hour/Random, 6.5 A1c.',
      tags: ['diabetes', 'ada-criteria', 'diagnostics'],
    },
    {
      id: 'cc1-fc-07',
      lessonId: 'cc1-carbohydrates',
      front: 'When is HbA1c unreliable, and which alternative test monitors glycemic control over 2–3 weeks?',
      back: 'HbA1c is falsely low in hemolytic anemia, recent transfusion, or acute blood loss (shortened RBC lifespan) and altered by some hemoglobin variants. Fructosamine (glycated albumin/protein) reflects 2–3 weeks of glycemia.',
      tags: ['hba1c', 'fructosamine', 'interferences'],
    },
    {
      id: 'cc1-fc-08',
      lessonId: 'cc1-enzymology',
      front: 'Why must clinical enzyme assays operate under zero-order kinetics, and what happens if patient enzyme activity is extremely high?',
      back: 'Under zero-order kinetics ([S] >> Km), reaction velocity depends solely on enzyme concentration. Extremely high enzyme activity rapidly depletes substrate, shifting to first-order kinetics and giving falsely low activity unless diluted.',
      mnemonic: 'Zero-order = Zero dependence on [S] (substrate saturated).',
      tags: ['enzymology', 'kinetics', 'michaelis-menten'],
    },
    {
      id: 'cc1-fc-09',
      lessonId: 'cc1-enzymology',
      front: 'How do you distinguish hepatobiliary ALP elevation from bone-derived ALP elevation?',
      back: 'Measure GGT (or 5′-nucleotidase): both ALP and GGT rise together in cholestatic hepatobiliary disease, whereas GGT remains normal in bone disorders (Paget disease, bone growth, osteomalacia).',
      tags: ['liver', 'alp', 'ggt', 'enzymology'],
    },
    {
      id: 'cc1-fc-10',
      lessonId: 'cc1-enzymology',
      front: 'Compare the temporal kinetics of cardiac troponin (cTnI/cTnT) versus CK-MB following acute myocardial infarction.',
      back: 'Both rise at ~3–6 hours and peak near 12–24 hours, but CK-MB returns to baseline in 48–72 hours (useful to detect reinfarction), while troponin stays elevated 7–10+ days and has far higher myocardial specificity.',
      tags: ['cardiac-markers', 'troponin', 'ck-mb'],
    },
  ],
  mcqs: [
    {
      id: 'cc1-q-01',
      lessonId: 'cc1-spectrophotometry',
      vignette:
        'A medical technologist assays a serum total protein sample using the Biuret method at 540 nm. After blanking with reagent blank at 100% T, the 6.0 g/dL standard reads 50.0% T and the patient specimen reads 25.0% T.',
      labValues: [
        { label: 'Blank %T', value: '100.0%', refRange: '100% T', flag: 'N' },
        { label: 'Standard (6.0 g/dL) %T', value: '50.0%', refRange: 'Linear range', flag: 'N' },
        { label: 'Patient %T', value: '25.0%', refRange: 'Linear range', flag: 'N' },
      ],
      question: 'Assuming Beer-Lambert linearity, what is the patient’s serum total protein concentration?',
      options: [
        {
          id: 'A',
          text: '3.0 g/dL',
          isCorrect: false,
          rationale:
            '3.0 g/dL mistakenly divides concentration linearly by %T (25/50 × 6.0). Transmittance is logarithmic, not linear with concentration.',
        },
        {
          id: 'B',
          text: '6.0 g/dL',
          isCorrect: false,
          rationale:
            '6.0 g/dL would require the patient sample to have the same absorbance (50.0% T) as the standard.',
        },
        {
          id: 'C',
          text: '9.0 g/dL',
          isCorrect: false,
          rationale:
            '9.0 g/dL corresponds to an absorbance of 1.5 × 0.301 = 0.452 (~35.3% T), not 25.0% T.',
        },
        {
          id: 'D',
          text: '12.0 g/dL',
          isCorrect: true,
          rationale:
            'A_std = 2 - log(50) = 0.301 and A_pat = 2 - log(25) = 0.602. Therefore C_pat = (0.602 / 0.301) × 6.0 g/dL = 12.0 g/dL.',
        },
      ],
    },
    {
      id: 'cc1-q-02',
      lessonId: 'cc1-carbohydrates',
      vignette:
        'A 46-year-old male undergoes routine screening. He fasted for 10 hours before phlebotomy, and his physician ordered both fasting plasma glucose (hexokinase) and HbA1c. A CBC performed concurrently reveals a reticulocyte count of 7.8% and spherocytes on the peripheral smear.',
      labValues: [
        { label: 'Fasting Plasma Glucose', value: '148 mg/dL', refRange: '70–99 mg/dL', flag: 'H' },
        { label: 'HbA1c (HPLC)', value: '5.5%', refRange: '<5.7%', flag: 'N' },
        { label: 'Hemoglobin', value: '9.6 g/dL', refRange: '13.5–17.5 g/dL', flag: 'L' },
        { label: 'Reticulocytes', value: '7.8%', refRange: '0.5–2.0%', flag: 'H' },
      ],
      question: 'Which statement best explains the discordant fasting glucose and HbA1c results?',
      options: [
        {
          id: 'A',
          text: 'Shortened RBC survival from hemolytic anemia falsely lowers HbA1c despite true hyperglycemia.',
          isCorrect: true,
          rationale:
            'Reticulocytosis and spherocytosis indicate active hemolysis. Rapid RBC turnover reduces the time hemoglobin circulates in plasma to undergo non-enzymatic glycation, causing a falsely normal/low HbA1c.',
        },
        {
          id: 'B',
          text: 'Hexokinase suffers positive interference from free plasma hemoglobin at 340 nm.',
          isCorrect: false,
          rationale:
            'Automated analyzers use sample blanks or bichromatic wavelengths to correct mild hemolysis; even gross hemolysis does not explain a 148 mg/dL FPG discrepancy as cleanly as hemolysis-induced false-low HbA1c.',
        },
        {
          id: 'C',
          text: 'The patient has impaired fasting glucose only and does not meet diabetes risk criteria.',
          isCorrect: false,
          rationale:
            'FPG ≥ 126 mg/dL meets the ADA hyperglycemia threshold for diabetes (requiring repeat confirmation), well above the 100–125 mg/dL IFG range.',
        },
        {
          id: 'D',
          text: 'Reticulocytes consume glucose in vitro inside gray-top tubes, falsely raising FPG.',
          isCorrect: false,
          rationale:
            'In vitro glycolysis lowers—never raises—plasma glucose.',
        },
      ],
    },
    {
      id: 'cc1-q-03',
      lessonId: 'cc1-carbohydrates',
      vignette:
        'A 29-year-old asymptomatic woman completes a 75-g 2-hour oral glucose tolerance test. Two SST tubes were drawn, left uncapped on the phlebotomy tray for 3 hours at room temperature before centrifugation, and analyzed by glucose oxidase.',
      labValues: [
        { label: 'Fasting Plasma Glucose (delayed spin)', value: '88 mg/dL', refRange: '70–99 mg/dL', flag: 'N' },
        { label: '2-hr OGTT Glucose (delayed spin)', value: '124 mg/dL', refRange: '<140 mg/dL', flag: 'N' },
      ],
      question: 'What preanalytical error occurred, and how did it alter the measured glucose values?',
      options: [
        {
          id: 'A',
          text: 'In vitro glycolysis by blood cells decreased glucose by roughly 5–7% per hour.',
          isCorrect: true,
          rationale:
            'Unseparated whole blood in an SST (no NaF antiglycolytic agent) undergoes cellular glycolysis at ~5–7% (7–10 mg/dL) per hour at room temperature, potentially masking impaired glucose tolerance or diabetes.',
        },
        {
          id: 'B',
          text: 'Evaporation of serum water concentrated glucose, causing falsely elevated results.',
          isCorrect: false,
          rationale:
            'Leaving blood unspun with RBCs in contact causes net glucose consumption via glycolysis far exceeding minor surface evaporation.',
        },
        {
          id: 'C',
          text: 'Glucose oxidase cannot measure glucose in serum separator tubes due to clot activator interference.',
          isCorrect: false,
          rationale:
            'Serum from SST tubes is acceptable for glucose oxidase if separated from cells within 30 minutes of collection.',
        },
        {
          id: 'D',
          text: 'Mutarotation converted β-D-glucose to α-D-glucose, blocking the reaction completely.',
          isCorrect: false,
          rationale:
            'Commercial glucose oxidase reagents include mutarotase or standardized equilibration time; mutarotation would not selectively depend on delayed centrifugation.',
        },
      ],
    },
    {
      id: 'cc1-q-04',
      lessonId: 'cc1-enzymology',
      vignette:
        'A 58-year-old man presents with scleral icterus, right upper quadrant discomfort, and pruritus. Chemistry panel results are flagged by the analyzer autoverification rules.',
      labValues: [
        { label: 'Total Bilirubin', value: '5.4 mg/dL', refRange: '0.2–1.2 mg/dL', flag: 'H' },
        { label: 'Direct Bilirubin', value: '4.1 mg/dL', refRange: '0.0–0.3 mg/dL', flag: 'H' },
        { label: 'ALP', value: '492 U/L', refRange: '40–130 U/L', flag: 'H' },
        { label: 'GGT', value: '360 U/L', refRange: '8–61 U/L', flag: 'H' },
        { label: 'ALT', value: '74 U/L', refRange: '10–40 U/L', flag: 'H' },
        { label: 'AST', value: '62 U/L', refRange: '10–40 U/L', flag: 'H' },
      ],
      question: 'Which pathophysiologic pattern best matches these laboratory findings?',
      options: [
        {
          id: 'A',
          text: 'Extrahepatic or intrahepatic cholestasis (biliary obstruction)',
          isCorrect: true,
          rationale:
            'Markedly elevated ALP accompanied by concordant elevation of GGT and predominantly conjugated (direct) hyperbilirubinemia with mild transaminase elevation is classic for cholestatic hepatobiliary obstruction.',
        },
        {
          id: 'B',
          text: 'Paget disease of bone',
          isCorrect: false,
          rationale:
            'Paget disease raises bone-isoenzyme ALP dramatically, but GGT and conjugated bilirubin remain normal.',
        },
        {
          id: 'C',
          text: 'Acute viral hepatitis',
          isCorrect: false,
          rationale:
            'Acute viral hepatitis produces massive transaminase elevations (ALT/AST often >500–1000 U/L, ALT > AST) with only mild-to-moderate ALP elevation.',
        },
        {
          id: 'D',
          text: 'Intravascular hemolytic anemia',
          isCorrect: false,
          rationale:
            'Hemolysis produces unconjugated (indirect) hyperbilirubinemia and elevated LD/AST without marked ALP and GGT elevation.',
        },
      ],
    },
    {
      id: 'cc1-q-05',
      lessonId: 'cc1-enzymology',
      vignette:
        'An automated chemistry analyzer flags an AST kinetic assay with a "substrate depletion" error on a patient with fulminant ischemic hepatitis. The initial undiluted reading reported AST = 18 U/L despite a visibly elevated ALT of 2,400 U/L.',
      labValues: [
        { label: 'AST (undiluted, flagged)', value: '18 U/L', refRange: '10–40 U/L', flag: 'N' },
        { label: 'ALT (1:10 dilution)', value: '2,400 U/L', refRange: '10–40 U/L', flag: 'H' },
      ],
      question: 'What is the immediate corrective action, and why did the undiluted AST read falsely normal?',
      options: [
        {
          id: 'A',
          text: 'Perform a 1:10 or 1:20 dilution with saline; massive enzyme activity exhausted NADH/substrate during the lag phase, violating zero-order kinetics.',
          isCorrect: true,
          rationale:
            'When enzyme activity is extraordinarily high, all coenzyme/substrate (NADH) is consumed before the read window finishes, yielding a flat ΔA/min curve and a falsely low result. Diluting the sample restores zero-order kinetics.',
        },
        {
          id: 'B',
          text: 'Report AST as 18 U/L because ischemic hepatitis selectively releases cytoplasmic ALT without AST.',
          isCorrect: false,
          rationale:
            'Ischemic hepatitis causes severe hepatocellular necrosis releasing both AST and ALT into the thousands; 18 U/L is an analytical artifact.',
        },
        {
          id: 'C',
          text: 'Incubate the reaction for twice as long without diluting so more product accumulates.',
          isCorrect: false,
          rationale:
            'Extending incubation after substrate depletion worsens first-order error and cannot recover lost initial velocity.',
        },
        {
          id: 'D',
          text: 'Add pyridoxal-5′-phosphate (P5P) inhibitor to slow down the reaction rate.',
          isCorrect: false,
          rationale:
            'P5P is a cofactor (not an inhibitor) for aminotransferases; reducing enzyme concentration via dilution is the standard corrective step.',
        },
      ],
    },
  ],
};
