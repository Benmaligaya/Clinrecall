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
          text: 'Hexokinase suffers positive interference from free plasma hemoglobin at 340 nm.',
          isCorrect: false,
          rationale:
            'Automated analyzers use sample blanks or bichromatic wavelengths to correct mild hemolysis; even gross hemolysis does not explain a 148 mg/dL FPG discrepancy as cleanly as hemolysis-induced false-low HbA1c.',
        },
        {
          id: 'B',
          text: 'Shortened RBC survival from hemolytic anemia falsely lowers HbA1c despite true hyperglycemia.',
          isCorrect: true,
          rationale:
            'Reticulocytosis and spherocytosis indicate active hemolysis. Rapid RBC turnover reduces the time hemoglobin circulates in plasma to undergo non-enzymatic glycation, causing a falsely normal/low HbA1c.',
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
          text: 'Glucose oxidase cannot measure glucose in serum separator tubes due to clot activator interference.',
          isCorrect: false,
          rationale:
            'Serum from SST tubes is acceptable for glucose oxidase if separated from cells within 30 minutes of collection.',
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
          text: 'In vitro glycolysis by blood cells decreased glucose by roughly 5–7% per hour.',
          isCorrect: true,
          rationale:
            'Unseparated whole blood in an SST (no NaF antiglycolytic agent) undergoes cellular glycolysis at ~5–7% (7–10 mg/dL) per hour at room temperature, potentially masking impaired glucose tolerance or diabetes.',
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
          text: 'Report AST as 18 U/L because ischemic hepatitis selectively releases cytoplasmic ALT without AST.',
          isCorrect: false,
          rationale:
            'Ischemic hepatitis causes severe hepatocellular necrosis releasing both AST and ALT into the thousands; 18 U/L is an analytical artifact.',
        },
        {
          id: 'B',
          text: 'Perform a 1:10 or 1:20 dilution with saline; massive enzyme activity exhausted NADH/substrate during the lag phase, violating zero-order kinetics.',
          isCorrect: true,
          rationale:
            'When enzyme activity is extraordinarily high, all coenzyme/substrate (NADH) is consumed before the read window finishes, yielding a flat ΔA/min curve and a falsely low result. Diluting the sample restores zero-order kinetics.',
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
    {
      id: 'cc1-q-06',
      lessonId: 'cc1-spectrophotometry',
      vignette:
        'During daily preventive maintenance on a clinical chemistry spectrophotometer, a technologist notes a 35% drop in slope on a 340 nm enzymatic NADH assay. A holmium oxide glass filter scan reveals all certified absorption peaks shifted by +8.0 nm, while detector dark current and lamp intensity pass.',
      labValues: [
        { label: 'Holmium Oxide Peak 1 (361.0 nm)', value: '369.0 nm', refRange: '360.0–362.0 nm', flag: 'H' },
        { label: 'Holmium Oxide Peak 2 (536.3 nm)', value: '544.3 nm', refRange: '535.3–537.3 nm', flag: 'H' },
        { label: 'NADH 340 nm Calibrator Slope', value: '0.195 ΔA/min', refRange: '0.280–0.320 ΔA/min', flag: 'L' },
      ],
      question: 'Which instrument defect best accounts for these quality control findings?',
      options: [
        {
          id: 'A',
          text: 'Wavelength calibration drift in the monochromator causing measurement off the analyte λmax.',
          isCorrect: true,
          rationale:
            'Holmium oxide filters verify wavelength accuracy; a uniform +8.0 nm shift across peaks indicates monochromator (diffraction grating/prism) misalignment, moving measurement off NADH’s 340 nm λmax and reducing sensitivity.',
        },
        {
          id: 'B',
          text: 'Failure of the tungsten-halogen lamp, which is required to emit ultraviolet light below 340 nm.',
          isCorrect: false,
          rationale:
            'Tungsten-halogen lamps cover the visible/near-IR spectrum (340–700+ nm), whereas deuterium or xenon lamps supply UV (<340 nm); additionally, lamp failure lowers baseline energy rather than shifting holmium peaks.',
        },
        {
          id: 'C',
          text: 'Polychromatic stray light entering the cuvette well, shifting holmium oxide peaks to longer wavelengths.',
          isCorrect: false,
          rationale:
            'Stray light causes negative deviation from Beer-Lambert linearity at high absorbances; it does not produce a uniform +8.0 nm wavelength peak shift.',
        },
        {
          id: 'D',
          text: 'Scratched cuvette windows increasing the optical path length from 1.0 cm to 1.2 cm.',
          isCorrect: false,
          rationale:
            'Increasing path length (b) in A = a × b × c raises measured absorbance proportionally and does not shift the wavelength of absorption peaks.',
        },
      ],
    },
    {
      id: 'cc1-q-07',
      lessonId: 'cc1-spectrophotometry',
      vignette:
        'A medical technologist performs a linearity check on a colorimetric salicylate assay at 540 nm using serial dilutions of a high-concentration stock calibrator. Absorbance increases proportionally up to 40 mg/dL, but plateaus below the expected line at 80 and 120 mg/dL. Inspection reveals a cracked optical baffle allowing ambient room light to reach the detector.',
      labValues: [
        { label: '20 mg/dL Standard', value: '0.400 A', refRange: 'Expected 0.400 A', flag: 'N' },
        { label: '40 mg/dL Standard', value: '0.800 A', refRange: 'Expected 0.800 A', flag: 'N' },
        { label: '80 mg/dL Standard', value: '1.280 A', refRange: 'Expected 1.600 A', flag: 'L' },
        { label: '120 mg/dL Standard', value: '1.490 A', refRange: 'Expected 2.400 A', flag: 'L' },
      ],
      question: 'Why did absorbance fall below the Beer-Lambert linear curve at high concentrations?',
      options: [
        {
          id: 'A',
          text: 'The effective cuvette path length shrank at high solute concentrations, decreasing light absorption.',
          isCorrect: false,
          rationale:
            'Cuvette path length is fixed by cuvette geometry (typically 1.0 cm) and does not shrink as analyte concentration increases.',
        },
        {
          id: 'B',
          text: 'Blanking the spectrophotometer with a reagent blank at 100% T inverted the absorbance scale.',
          isCorrect: false,
          rationale:
            'Setting the reagent blank to 100% T (0.000 A) is the correct calibration step and maintains linearity across the working range.',
        },
        {
          id: 'C',
          text: 'Stray light reached the detector without passing through the chromogen, causing negative Beer-Lambert deviation.',
          isCorrect: true,
          rationale:
            'Stray light (unwanted ambient or unabsorbed wavelengths reaching the detector) adds a constant baseline signal that becomes proportionally significant when true transmitted light is very low, flattening absorbance below linearity.',
        },
        {
          id: 'D',
          text: 'Increased molar absorptivity at high concentrations caused a positive deviation from linearity.',
          isCorrect: false,
          rationale:
            'Measured absorbances (1.280 A and 1.490 A) are lower—not higher—than expected (1.600 A and 2.400 A), representing a negative deviation.',
        },
      ],
    },
    {
      id: 'cc1-q-08',
      lessonId: 'cc1-spectrophotometry',
      vignette:
        'An automated wet-chemistry analyzer fails calibration simultaneously on a UV uricase assay at 293 nm and a serum barbiturate method at 240 nm. Visible-spectrum assays including Biuret total protein (540 nm) and Jaffe creatinine (510 nm) pass all QC rules. Instrument energy logs are reviewed.',
      labValues: [
        { label: 'Photometer Energy (540 nm)', value: '98%', refRange: '≥80%', flag: 'N' },
        { label: 'Photometer Energy (405 nm)', value: '94%', refRange: '≥80%', flag: 'N' },
        { label: 'Photometer Energy (293 nm)', value: '3%', refRange: '≥80%', flag: 'L' },
        { label: 'Photometer Energy (240 nm)', value: '1%', refRange: '≥80%', flag: 'L' },
      ],
      question: 'Which component failure explains this wavelength-restricted energy loss?',
      options: [
        {
          id: 'A',
          text: 'Aging tungsten-halogen lamp failing to emit deep UV radiation at 240–293 nm.',
          isCorrect: false,
          rationale:
            'Tungsten-halogen lamps are designed for visible and near-infrared wavelengths (340–700+ nm) and do not serve as the deep-UV source.',
        },
        {
          id: 'B',
          text: 'Contamination of the didymium glass filter used to isolate 240 nm light during patient testing.',
          isCorrect: false,
          rationale:
            'Didymium filters are periodic wavelength-verification QC standards, not the active monochromator or light source used during routine UV patient runs.',
        },
        {
          id: 'C',
          text: 'Potassium dichromate residual carryover selectively absorbing light at 510–540 nm.',
          isCorrect: false,
          rationale:
            'Potassium dichromate checks UV-Vis absorbance linearity; moreover, the energy failure occurred at 240–293 nm while 510–540 nm passed normally.',
        },
        {
          id: 'D',
          text: 'Failure of the deuterium (or xenon) arc lamp supplying UV light below 340 nm.',
          isCorrect: true,
          rationale:
            'Deuterium (or xenon) discharge lamps provide continuous UV output below 340 nm. Lamp failure selectively knocks out deep-UV assays (240 nm, 293 nm) while leaving tungsten-halogen visible assays (510–540 nm) unaffected.',
        },
      ],
    },
    {
      id: 'cc1-q-09',
      lessonId: 'cc1-carbohydrates',
      vignette:
        'A 54-year-old ICU patient receiving high-dose intravenous ascorbic acid (vitamin C) has a gray-top (NaF/K-oxalate) specimen drawn for plasma glucose. A point-of-care glucose oxidase/peroxidase (Trinder) device reads 58 mg/dL, whereas the core laboratory hexokinase assay on the same sample reads 116 mg/dL.',
      labValues: [
        { label: 'Glucose (Glucose Oxidase / Trinder)', value: '58 mg/dL', refRange: '70–99 mg/dL', flag: 'L' },
        { label: 'Glucose (Hexokinase, 340 nm)', value: '116 mg/dL', refRange: '70–99 mg/dL', flag: 'H' },
      ],
      question: 'Which mechanism accounts for the discordant glucose results?',
      options: [
        {
          id: 'A',
          text: 'Ascorbic acid competes with the Trinder chromogen for H₂O₂ in the peroxidase step, falsely lowering glucose oxidase.',
          isCorrect: true,
          rationale:
            'Reducing substances such as ascorbic acid and uric acid scavenge H₂O₂ generated by glucose oxidase before peroxidase can oxidize the chromogen, causing falsely low Trinder results while the hexokinase-G6PD (340 nm) reference method remains unaffected.',
        },
        {
          id: 'B',
          text: 'Sodium fluoride in the gray-top tube selectively inhibits glucose oxidase reagent activity.',
          isCorrect: false,
          rationale:
            'Sodium fluoride inhibits erythrocyte enolase to curb glycolysis; it does not inhibit glucose oxidase in the analytical cuvette.',
        },
        {
          id: 'C',
          text: 'Hexokinase measures both α- and β-D-glucose simultaneously, falsely doubling the true glucose value.',
          isCorrect: false,
          rationale:
            'Hexokinase phosphorylates total D-glucose 1:1 with ATP to generate stoichiometric NADPH at 340 nm, providing the true plasma concentration rather than doubling it.',
        },
        {
          id: 'D',
          text: 'Ascorbic acid absorbs intensely at 340 nm, causing a positive kinetic bias in the hexokinase method.',
          isCorrect: false,
          rationale:
            'Hexokinase is the most specific reference method and uses bichromatic/kinetic blanking; ascorbic acid interferes negatively with peroxidase-coupled glucose oxidase, not positively with hexokinase.',
        },
      ],
    },
    {
      id: 'cc1-q-10',
      lessonId: 'cc1-carbohydrates',
      vignette:
        'A 38-year-old woman with polycystic ovary syndrome undergoes a standard 75-g 2-hour oral glucose tolerance test (OGTT) after an 8-hour fast. Blood was collected in chilled gray-top tubes and centrifuged within 15 minutes.',
      labValues: [
        { label: 'Fasting Plasma Glucose', value: '114 mg/dL', refRange: '70–99 mg/dL', flag: 'H' },
        { label: '2-hr 75 g OGTT Glucose', value: '182 mg/dL', refRange: '<140 mg/dL', flag: 'H' },
        { label: 'HbA1c (NGSP)', value: '6.1%', refRange: '<5.7%', flag: 'H' },
      ],
      question: 'According to ADA diagnostic criteria, how are these findings classified?',
      options: [
        {
          id: 'A',
          text: 'Normal glucose homeostasis, because none of the assays reach overt diabetes thresholds.',
          isCorrect: false,
          rationale:
            'Normal glycemia requires FPG < 100 mg/dL, 2-hr OGTT < 140 mg/dL, and HbA1c < 5.7%; all three values are above normal limits.',
        },
        {
          id: 'B',
          text: 'Overt diabetes mellitus, because all three tests are simultaneously above the reference interval.',
          isCorrect: false,
          rationale:
            'ADA diabetes thresholds require FPG ≥ 126 mg/dL, 2-hr OGTT ≥ 200 mg/dL, or HbA1c ≥ 6.5%; none of these results reach the diabetic cutoffs.',
        },
        {
          id: 'C',
          text: 'Isolated impaired fasting glucose (IFG) only, because the 2-hour OGTT is under 200 mg/dL.',
          isCorrect: false,
          rationale:
            'A 2-hour OGTT between 140 and 199 mg/dL defines impaired glucose tolerance (IGT), so IGT is also present alongside IFG.',
        },
        {
          id: 'D',
          text: 'Prediabetes, fulfilling ADA thresholds for both impaired fasting glucose (IFG) and impaired glucose tolerance (IGT).',
          isCorrect: true,
          rationale:
            'ADA prediabetes criteria include FPG 100–125 mg/dL (IFG), 2-hr 75 g OGTT 140–199 mg/dL (IGT), and HbA1c 5.7–6.4%. This patient meets all three prediabetes ranges.',
        },
      ],
    },
    {
      id: 'cc1-q-11',
      lessonId: 'cc1-enzymology',
      vignette:
        'A 51-year-old man with a long history of heavy alcohol use presents with fatigue, tender hepatomegaly, and mild scleral icterus. Chemistry and hematology panels are obtained on non-hemolyzed specimens.',
      labValues: [
        { label: 'AST', value: '196 U/L', refRange: '10–40 U/L', flag: 'H' },
        { label: 'ALT', value: '72 U/L', refRange: '10–40 U/L', flag: 'H' },
        { label: 'GGT', value: '340 U/L', refRange: '8–61 U/L', flag: 'H' },
        { label: 'ALP', value: '145 U/L', refRange: '40–130 U/L', flag: 'H' },
        { label: 'Total Bilirubin', value: '2.8 mg/dL', refRange: '0.2–1.2 mg/dL', flag: 'H' },
        { label: 'MCV', value: '104.2 fL', refRange: '80.0–100.0 fL', flag: 'H' },
      ],
      question: 'Which diagnosis is most consistent with the AST/ALT ratio and associated markers?',
      options: [
        {
          id: 'A',
          text: 'Acute viral hepatitis, because ALT is selectively cleared faster than AST in viral necrosis.',
          isCorrect: false,
          rationale:
            'Acute viral hepatitis characteristically elevates transaminases into the hundreds or thousands with ALT > AST (De Ritis ratio < 1.0).',
        },
        {
          id: 'B',
          text: 'Alcoholic hepatitis, indicated by an AST/ALT (De Ritis) ratio > 2.0, GGT induction, and macrocytosis.',
          isCorrect: true,
          rationale:
            'An AST/ALT ratio of 2.72 (>2.0) reflects ethanol-induced mitochondrial injury and pyridoxal-5′-phosphate depletion (which suppresses ALT more than AST), paired with microsomal GGT induction and macrocytosis.',
        },
        {
          id: 'C',
          text: 'Extrahepatic biliary obstruction, because GGT is disproportionately higher than ALP.',
          isCorrect: false,
          rationale:
            'Cholestatic biliary obstruction causes marked ALP elevation (typically >3× URL) alongside GGT, rather than an isolated mild ALP bump with AST/ALT > 2.0.',
        },
        {
          id: 'D',
          text: 'In vitro specimen hemolysis, because erythrocytes release predominantly ALT and GGT.',
          isCorrect: false,
          rationale:
            'Hemolysis releases intra-erythrocytic AST, LD, and K+—not ALT or GGT—and cannot account for hyperbilirubinemia or macrocytosis.',
        },
      ],
    },
    {
      id: 'cc1-q-12',
      lessonId: 'cc1-enzymology',
      vignette:
        'A 63-year-old woman admitted with an acute ST-elevation myocardial infarction showed initial normalization of CK-MB by hospital day 3. On hospital day 4, she develops recurrent substernal chest pain and serial cardiac biomarkers are measured.',
      labValues: [
        { label: 'Day 1 cTnI', value: '18.4 ng/mL', refRange: '<0.04 ng/mL', flag: 'H' },
        { label: 'Day 1 CK-MB', value: '64.0 ng/mL', refRange: '<5.0 ng/mL', flag: 'H' },
        { label: 'Day 3 CK-MB', value: '3.8 ng/mL', refRange: '<5.0 ng/mL', flag: 'N' },
        { label: 'Day 4 cTnI', value: '14.2 ng/mL', refRange: '<0.04 ng/mL', flag: 'H' },
        { label: 'Day 4 CK-MB', value: '42.0 ng/mL', refRange: '<5.0 ng/mL', flag: 'H' },
      ],
      question: 'Which biomarker finding on Day 4 most clearly confirms acute myocardial reinfarction?',
      options: [
        {
          id: 'A',
          text: 'The elevated Day 4 cTnI alone, because troponin normally clears completely within 24 hours.',
          isCorrect: false,
          rationale:
            'Cardiac troponin remains elevated for 7–10+ days after the initial infarction, so a persistently elevated Day 4 cTnI (14.2 ng/mL, still trending below Day 1) does not by itself confirm reinfarction.',
        },
        {
          id: 'B',
          text: 'Serum AST concentration, because AST is cardiac-specific and peaks only during reinfarction.',
          isCorrect: false,
          rationale:
            'AST is neither cardiac-specific nor used in modern acute MI diagnosis.',
        },
        {
          id: 'C',
          text: 'The secondary spike in CK-MB on Day 4 after returning to baseline within 48–72 hours.',
          isCorrect: true,
          rationale:
            'Because CK-MB rises at 3–6 hours, peaks at 12–24 hours, and normalizes within 48–72 hours, a sharp secondary rise after Day 3 normalization reliably detects early reinfarction.',
        },
        {
          id: 'D',
          text: 'An LD1/LD2 isoenzyme flip, because LD normalizes within 24 hours after the first infarct.',
          isCorrect: false,
          rationale:
            'Lactate dehydrogenase stays elevated for 7–10+ days after MI (similar to troponin) and lacks the rapid clearance needed to detect Day 4 reinfarction.',
        },
      ],
    },
  ],
};
