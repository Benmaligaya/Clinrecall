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
        'A technologist measures serum total protein at 540 nm using the Biuret method (A = 2 − log(%T), where log 50 ≈ 1.70 and log 25 ≈ 1.40). After setting the reagent blank to 100% T, the 6.0 g/dL standard reads 50.0% T and the patient sample reads 25.0% T.',
      labValues: [
        { label: 'Reagent Blank', value: '100.0% T', refRange: '0.00 A', flag: 'N' },
        { label: 'Standard (6.0 g/dL)', value: '50.0% T', refRange: 'Linear range', flag: 'N' },
        { label: 'Patient Sample', value: '25.0% T', refRange: 'Linear range', flag: 'N' },
      ],
      question: 'Using Beer-Lambert Law (C_pat = [A_pat / A_std] × C_std), what is the patient’s serum total protein?',
      options: [
        {
          id: 'A',
          text: '3.0 g/dL',
          isCorrect: false,
          rationale:
            '3.0 g/dL incorrectly uses %T directly (25 / 50 × 6.0). Concentration is proportional to absorbance, not transmittance.',
        },
        {
          id: 'B',
          text: '6.0 g/dL',
          isCorrect: false,
          rationale:
            '6.0 g/dL would mean the patient sample had the same absorbance (50.0% T) as the standard.',
        },
        {
          id: 'C',
          text: '9.0 g/dL',
          isCorrect: false,
          rationale:
            '9.0 g/dL would correspond to 1.5 times the standard absorbance (0.45 A), whereas 25.0% T gives double the absorbance.',
        },
        {
          id: 'D',
          text: '12.0 g/dL',
          isCorrect: true,
          rationale:
            'Converting %T to absorbance gives A_std = 2 − 1.70 = 0.30 and A_pat = 2 − 1.40 = 0.60. Thus C_pat = (0.60 / 0.30) × 6.0 = 12.0 g/dL.',
        },
      ],
    },
    {
      id: 'cc1-q-02',
      lessonId: 'cc1-carbohydrates',
      vignette:
        'A 46-year-old man with active hemolytic anemia (anemia, high reticulocytes, and spherocytes) has routine diabetes screening after a 10-hour fast. His fasting plasma glucose is clearly elevated, yet his HbA1c is normal.',
      labValues: [
        { label: 'Fasting Plasma Glucose', value: '148 mg/dL', refRange: '70–99 mg/dL', flag: 'H' },
        { label: 'HbA1c (HPLC)', value: '5.5%', refRange: '<5.7%', flag: 'N' },
        { label: 'Hemoglobin', value: '9.6 g/dL', refRange: '13.5–17.5 g/dL', flag: 'L' },
        { label: 'Reticulocytes', value: '7.8%', refRange: '0.5–2.0%', flag: 'H' },
      ],
      question: 'Why is the patient’s HbA1c normal despite an elevated fasting plasma glucose?',
      options: [
        {
          id: 'A',
          text: 'The hexokinase method always reads falsely high when hemoglobin is low.',
          isCorrect: false,
          rationale:
            'Hexokinase is the reference method for plasma glucose and is not falsely elevated by anemia.',
        },
        {
          id: 'B',
          text: 'Shortened RBC lifespan in hemolytic anemia falsely lowers HbA1c.',
          isCorrect: true,
          rationale:
            'Because red blood cells are destroyed early, hemoglobin spends less time circulating in plasma to become glycated, making HbA1c appear falsely low.',
        },
        {
          id: 'C',
          text: 'A fasting glucose of 148 mg/dL is still within the normal post-fasting range.',
          isCorrect: false,
          rationale:
            'A fasting plasma glucose ≥ 126 mg/dL meets the ADA diagnostic threshold for diabetes (with repeat confirmation), well above normal (<100 mg/dL).',
        },
        {
          id: 'D',
          text: 'Excess reticulocytes release glucose in vitro, falsely raising fasting glucose.',
          isCorrect: false,
          rationale:
            'Blood cells consume—never release—glucose in vitro via glycolysis, which would lower glucose rather than raise it.',
        },
      ],
    },
    {
      id: 'cc1-q-03',
      lessonId: 'cc1-carbohydrates',
      vignette:
        'A 29-year-old woman completes a 75-g 2-hour OGTT. Her blood was drawn into plain serum separator tubes (no glycolytic inhibitor) and left uncentrifuged at room temperature for 3 hours with cells still in contact with the serum before testing.',
      labValues: [
        { label: 'Fasting Glucose (3-hr delayed spin)', value: '88 mg/dL', refRange: '70–99 mg/dL', flag: 'N' },
        { label: '2-hr OGTT Glucose (3-hr delayed spin)', value: '124 mg/dL', refRange: '<140 mg/dL', flag: 'N' },
      ],
      question: 'What preanalytical error occurred, and how did it affect the glucose results?',
      options: [
        {
          id: 'A',
          text: 'Serum separator gel binds glucose permanently, making serum unusable for glucose testing.',
          isCorrect: false,
          rationale:
            'SST serum is acceptable for glucose testing as long as it is centrifuged promptly (within 30 minutes) to separate serum from cells.',
        },
        {
          id: 'B',
          text: 'Water evaporation concentrated the specimen, causing falsely high glucose values.',
          isCorrect: false,
          rationale:
            'In an unspun tube with cells present, cellular glycolysis lowers glucose far more than any trace evaporation could concentrate it.',
        },
        {
          id: 'C',
          text: 'In vitro glycolysis by blood cells lowered glucose by about 5–7% per hour.',
          isCorrect: true,
          rationale:
            'Without prompt centrifugation or sodium fluoride (gray-top tube), blood cells keep metabolizing glucose at ~5–7% per hour at room temperature, causing falsely low results.',
        },
        {
          id: 'D',
          text: 'Clot formation converted glucose into glycogen, halting the glucose oxidase assay.',
          isCorrect: false,
          rationale:
            'Clotting does not convert plasma glucose into glycogen; the drop is caused by ongoing cellular glycolysis.',
        },
      ],
    },
    {
      id: 'cc1-q-04',
      lessonId: 'cc1-enzymology',
      vignette:
        'A 58-year-old man presents with jaundice, right upper quadrant discomfort, and itching. His liver panel shows a marked rise in ALP, GGT, and direct bilirubin, with only mild increases in ALT and AST.',
      labValues: [
        { label: 'Total Bilirubin', value: '5.4 mg/dL', refRange: '0.2–1.2 mg/dL', flag: 'H' },
        { label: 'Direct Bilirubin', value: '4.1 mg/dL', refRange: '0.0–0.3 mg/dL', flag: 'H' },
        { label: 'ALP', value: '500 U/L', refRange: '40–130 U/L', flag: 'H' },
        { label: 'GGT', value: '360 U/L', refRange: '8–61 U/L', flag: 'H' },
        { label: 'ALT', value: '65 U/L', refRange: '10–40 U/L', flag: 'H' },
        { label: 'AST', value: '55 U/L', refRange: '10–40 U/L', flag: 'H' },
      ],
      question: 'Which pattern best matches these laboratory results?',
      options: [
        {
          id: 'A',
          text: 'Cholestasis / biliary obstruction',
          isCorrect: true,
          rationale:
            'Markedly elevated ALP (~4× upper limit) paired with elevated GGT (~6× upper limit) and predominantly direct (conjugated) bilirubin is the hallmark of hepatobiliary cholestasis.',
        },
        {
          id: 'B',
          text: 'Paget disease of bone',
          isCorrect: false,
          rationale:
            'Bone disorders raise bone ALP dramatically, but GGT and direct bilirubin stay normal.',
        },
        {
          id: 'C',
          text: 'Acute viral hepatitis',
          isCorrect: false,
          rationale:
            'Acute viral hepatitis causes massive transaminase elevations (ALT and AST often >500–1,000 U/L) rather than a predominantly ALP/GGT rise.',
        },
        {
          id: 'D',
          text: 'Intravascular hemolytic anemia',
          isCorrect: false,
          rationale:
            'Hemolysis elevates unconjugated (indirect) bilirubin and LD without causing marked elevations in ALP, GGT, and direct bilirubin.',
        },
      ],
    },
    {
      id: 'cc1-q-05',
      lessonId: 'cc1-enzymology',
      vignette:
        'A patient with severe acute liver injury has a diluted ALT of 2,400 U/L. However, the analyzer flags the undiluted kinetic AST assay with a "substrate depletion" error and prints a deceptively normal reading of 18 U/L.',
      labValues: [
        { label: 'AST (undiluted, flagged)', value: '18 U/L', refRange: '10–40 U/L', flag: 'N' },
        { label: 'ALT (1:10 dilution)', value: '2,400 U/L', refRange: '10–40 U/L', flag: 'H' },
      ],
      question: 'Why did the undiluted AST read falsely normal, and what is the correct next step?',
      options: [
        {
          id: 'A',
          text: 'Report AST as 18 U/L because acute liver injury releases only ALT.',
          isCorrect: false,
          rationale:
            'Severe hepatocellular necrosis releases both AST and ALT in large amounts; 18 U/L is an analytical error.',
        },
        {
          id: 'B',
          text: 'Dilute the specimen and re-run; extremely high AST consumed all NADH/substrate early, violating zero-order kinetics.',
          isCorrect: true,
          rationale:
            'When enzyme activity is massive, substrate/NADH is used up before the read window begins, leaving a flat slope and a falsely low result. Diluting restores zero-order kinetics.',
        },
        {
          id: 'C',
          text: 'Incubate the same undiluted tube twice as long so more product can form.',
          isCorrect: false,
          rationale:
            'Once substrate is exhausted, incubating longer cannot restore zero-order reaction rate.',
        },
        {
          id: 'D',
          text: 'Add pyridoxal-5′-phosphate (P5P) to inhibit the excess AST activity.',
          isCorrect: false,
          rationale:
            'P5P is a cofactor (not an inhibitor) for aminotransferases; sample dilution is the standard fix for substrate depletion.',
        },
      ],
    },
    {
      id: 'cc1-q-06',
      lessonId: 'cc1-spectrophotometry',
      vignette:
        'During morning QC on a spectrophotometer, a 340 nm NADH assay shows a sharp drop in sensitivity. Lamp intensity and detector dark current pass, but a holmium oxide filter scan (wavelength accuracy check) shows every peak shifted by +10.0 nm.',
      labValues: [
        { label: 'Holmium Oxide Peak 1 (361 nm)', value: '371.0 nm', refRange: '360.0–362.0 nm', flag: 'H' },
        { label: 'Holmium Oxide Peak 2 (536 nm)', value: '546.0 nm', refRange: '535.0–537.0 nm', flag: 'H' },
        { label: 'NADH 340 nm Calibrator Slope', value: '0.195 ΔA/min', refRange: '0.280–0.320 ΔA/min', flag: 'L' },
      ],
      question: 'Which instrument problem best explains these QC findings?',
      options: [
        {
          id: 'A',
          text: 'Monochromator wavelength calibration drift shifting measurement off the analyte λmax.',
          isCorrect: true,
          rationale:
            'Holmium oxide filters verify wavelength accuracy. A uniform +10 nm shift points to monochromator misalignment, moving the beam off NADH’s 340 nm peak and lowering absorbance.',
        },
        {
          id: 'B',
          text: 'Burned-out tungsten-halogen lamp.',
          isCorrect: false,
          rationale:
            'Lamp intensity passed QC, and a weak lamp reduces light energy rather than shifting holmium oxide peaks by +10 nm.',
        },
        {
          id: 'C',
          text: 'Stray room light leaking into the cuvette compartment.',
          isCorrect: false,
          rationale:
            'Stray light flattens linearity at high absorbances; it does not produce a uniform wavelength shift across certified peaks.',
        },
        {
          id: 'D',
          text: 'Wider cuvette path length increasing light absorption.',
          isCorrect: false,
          rationale:
            'Increasing path length (b) raises absorbance across the board and does not shift the wavelength of absorption peaks.',
        },
      ],
    },
    {
      id: 'cc1-q-07',
      lessonId: 'cc1-spectrophotometry',
      vignette:
        'During a linearity check at 540 nm, absorbance rises linearly at 20 and 40 mg/dL, but reads falsely low (plateaus below the expected Beer-Lambert line) at 80 and 120 mg/dL. Inspection reveals a cracked cover letting room light reach the detector.',
      labValues: [
        { label: '20 mg/dL Standard', value: '0.40 A', refRange: 'Expected 0.40 A', flag: 'N' },
        { label: '40 mg/dL Standard', value: '0.80 A', refRange: 'Expected 0.80 A', flag: 'N' },
        { label: '80 mg/dL Standard', value: '1.25 A', refRange: 'Expected 1.60 A', flag: 'L' },
        { label: '120 mg/dL Standard', value: '1.50 A', refRange: 'Expected 2.40 A', flag: 'L' },
      ],
      question: 'Why did absorbance fall below the expected linear curve at high concentrations?',
      options: [
        {
          id: 'A',
          text: 'High solute concentration shrank the cuvette path length.',
          isCorrect: false,
          rationale:
            'Cuvette path length is a fixed physical dimension (typically 1.0 cm) and does not change with concentration.',
        },
        {
          id: 'B',
          text: 'Blanking with a reagent blank at 100% T reversed the absorbance curve.',
          isCorrect: false,
          rationale:
            'Zeroing the instrument with a reagent blank at 100% T (0.00 A) is standard practice and preserves Beer-Lambert linearity.',
        },
        {
          id: 'C',
          text: 'Stray light reached the detector directly, causing a negative deviation from Beer-Lambert Law.',
          isCorrect: true,
          rationale:
            'When a dark, concentrated sample transmits very little light, extra stray light hitting the detector makes transmittance look higher—and absorbance falsely lower (negative deviation).',
        },
        {
          id: 'D',
          text: 'Increased molar absorptivity caused a positive deviation from Beer-Lambert Law.',
          isCorrect: false,
          rationale:
            'The measured absorbances (1.25 A and 1.50 A) are lower than expected (1.60 A and 2.40 A), which is a negative deviation, not a positive one.',
        },
      ],
    },
    {
      id: 'cc1-q-08',
      lessonId: 'cc1-spectrophotometry',
      vignette:
        'A chemistry analyzer suddenly fails calibration on two ultraviolet assays (293 nm and 240 nm), while visible-spectrum assays (540 nm and 510 nm) pass all QC checks. Photometer energy logs are shown below.',
      labValues: [
        { label: 'Energy at 540 nm (Visible)', value: '98%', refRange: '≥80%', flag: 'N' },
        { label: 'Energy at 405 nm (Visible)', value: '94%', refRange: '≥80%', flag: 'N' },
        { label: 'Energy at 293 nm (UV)', value: '3%', refRange: '≥80%', flag: 'L' },
        { label: 'Energy at 240 nm (UV)', value: '1%', refRange: '≥80%', flag: 'L' },
      ],
      question: 'Which failed component best explains this loss of UV energy?',
      options: [
        {
          id: 'A',
          text: 'Tungsten-halogen lamp (visible light source).',
          isCorrect: false,
          rationale:
            'Tungsten-halogen lamps supply visible/near-IR light (340–700+ nm), and visible energy at 405–540 nm is completely normal.',
        },
        {
          id: 'B',
          text: 'Didymium glass wavelength-verification filter.',
          isCorrect: false,
          rationale:
            'Didymium filters are periodic QC tools for checking wavelength accuracy, not the active light source for UV assays.',
        },
        {
          id: 'C',
          text: 'Potassium dichromate absorbance linearity standard.',
          isCorrect: false,
          rationale:
            'Potassium dichromate is a liquid QC standard used to check absorbance linearity, not an optical component inside the analyzer.',
        },
        {
          id: 'D',
          text: 'Deuterium (or xenon) arc lamp supplying UV light below 340 nm.',
          isCorrect: true,
          rationale:
            'Deuterium (or xenon) lamps provide ultraviolet light (<340 nm). When this lamp fails, deep-UV assays (240–293 nm) lose energy while visible tungsten-lamp assays continue running normally.',
        },
      ],
    },
    {
      id: 'cc1-q-09',
      lessonId: 'cc1-carbohydrates',
      vignette:
        'An ICU patient receiving high-dose IV ascorbic acid (vitamin C) has a glucose sample tested by two methods: a glucose oxidase/peroxidase (Trinder) assay that relies on hydrogen peroxide (H₂O₂) to form color, and the core lab hexokinase (340 nm NADPH) assay.',
      labValues: [
        { label: 'Glucose (Glucose Oxidase / Trinder)', value: '58 mg/dL', refRange: '70–99 mg/dL', flag: 'L' },
        { label: 'Glucose (Hexokinase, 340 nm)', value: '116 mg/dL', refRange: '70–99 mg/dL', flag: 'H' },
      ],
      question: 'Why did the glucose oxidase/Trinder method read much lower than the hexokinase method?',
      options: [
        {
          id: 'A',
          text: 'Ascorbic acid consumes H₂O₂ in the peroxidase step, falsely lowering the glucose oxidase result.',
          isCorrect: true,
          rationale:
            'Strong reducing substances like ascorbic acid compete with the Trinder dye for H₂O₂, producing a falsely low glucose oxidase reading while hexokinase stays accurate.',
        },
        {
          id: 'B',
          text: 'Sodium fluoride in the collection tube directly destroys glucose oxidase enzyme.',
          isCorrect: false,
          rationale:
            'Sodium fluoride inhibits erythrocyte enolase to slow glycolysis; it does not block the glucose oxidase reagent.',
        },
        {
          id: 'C',
          text: 'Hexokinase reacts twice with every glucose molecule, falsely doubling the result.',
          isCorrect: false,
          rationale:
            'Hexokinase produces NADPH in an exact 1:1 ratio with glucose and is the gold-standard reference method.',
        },
        {
          id: 'D',
          text: 'Ascorbic acid generates extra NADPH, falsely doubling the hexokinase reading.',
          isCorrect: false,
          rationale:
            'Ascorbic acid does not generate NADPH in the hexokinase-G6PD reaction; its classic interference is a negative bias on peroxidase-coupled assays.',
        },
      ],
    },
    {
      id: 'cc1-q-10',
      lessonId: 'cc1-carbohydrates',
      vignette:
        'A 38-year-old woman undergoes a 75-g 2-hour oral glucose tolerance test (OGTT) after an 8-hour fast. Samples were collected properly in chilled gray-top tubes and spun within 15 minutes.',
      labValues: [
        { label: 'Fasting Plasma Glucose', value: '114 mg/dL', refRange: 'Normal <100 (Diabetes ≥126)', flag: 'H' },
        { label: '2-hr 75 g OGTT Glucose', value: '182 mg/dL', refRange: 'Normal <140 (Diabetes ≥200)', flag: 'H' },
        { label: 'HbA1c (NGSP)', value: '6.1%', refRange: 'Normal <5.7% (Diabetes ≥6.5%)', flag: 'H' },
      ],
      question: 'According to ADA criteria, how should these results be classified?',
      options: [
        {
          id: 'A',
          text: 'Normal glucose tolerance, because none of the values reach diabetes cutoffs.',
          isCorrect: false,
          rationale:
            'All three results exceed normal upper limits (FPG <100 mg/dL, 2-hr OGTT <140 mg/dL, HbA1c <5.7%).',
        },
        {
          id: 'B',
          text: 'Overt diabetes mellitus, because all three tests are above normal.',
          isCorrect: false,
          rationale:
            'Diagnosing diabetes requires FPG ≥ 126 mg/dL, 2-hr OGTT ≥ 200 mg/dL, or HbA1c ≥ 6.5%. None of these results cross those cutoffs.',
        },
        {
          id: 'C',
          text: 'Isolated impaired fasting glucose (IFG) only, with a normal 2-hour OGTT.',
          isCorrect: false,
          rationale:
            'The 2-hour OGTT of 182 mg/dL falls in the 140–199 mg/dL range, which also meets impaired glucose tolerance (IGT).',
        },
        {
          id: 'D',
          text: 'Prediabetes, meeting criteria for both impaired fasting glucose (IFG) and impaired glucose tolerance (IGT).',
          isCorrect: true,
          rationale:
            'FPG 100–125 mg/dL defines IFG, 2-hr OGTT 140–199 mg/dL defines IGT, and HbA1c 5.7–6.4% confirms prediabetes—all three fall squarely in the prediabetes zone.',
        },
      ],
    },
    {
      id: 'cc1-q-11',
      lessonId: 'cc1-enzymology',
      vignette:
        'A 51-year-old man with a history of heavy alcohol use presents with fatigue, tender hepatomegaly, and mild jaundice. Chemistry and CBC panels are run on non-hemolyzed specimens.',
      labValues: [
        { label: 'AST', value: '210 U/L', refRange: '10–40 U/L', flag: 'H' },
        { label: 'ALT', value: '70 U/L', refRange: '10–40 U/L', flag: 'H' },
        { label: 'GGT', value: '340 U/L', refRange: '8–61 U/L', flag: 'H' },
        { label: 'ALP', value: '140 U/L', refRange: '40–130 U/L', flag: 'H' },
        { label: 'Total Bilirubin', value: '2.8 mg/dL', refRange: '0.2–1.2 mg/dL', flag: 'H' },
        { label: 'MCV', value: '104.0 fL', refRange: '80.0–100.0 fL', flag: 'H' },
      ],
      question: 'Which condition is most consistent with this AST/ALT ratio and laboratory profile?',
      options: [
        {
          id: 'A',
          text: 'Acute viral hepatitis',
          isCorrect: false,
          rationale:
            'Acute viral hepatitis typically causes very high transaminases (>500–1,000 U/L) with ALT > AST (ratio < 1.0).',
        },
        {
          id: 'B',
          text: 'Alcoholic hepatitis (AST/ALT ratio > 2.0 with high GGT and macrocytosis)',
          isCorrect: true,
          rationale:
            'The AST/ALT (De Ritis) ratio is 210 / 70 = 3.0 (> 2.0), classic for alcoholic liver injury alongside ethanol-induced GGT elevation and macrocytosis (MCV > 100 fL).',
        },
        {
          id: 'C',
          text: 'Extrahepatic biliary obstruction',
          isCorrect: false,
          rationale:
            'Biliary obstruction causes a marked ALP rise (often >3× upper limit) alongside GGT, not a mild ALP bump with an AST/ALT ratio of 3.0.',
        },
        {
          id: 'D',
          text: 'In vitro specimen hemolysis',
          isCorrect: false,
          rationale:
            'The sample was non-hemolyzed, and hemolysis would not explain elevated GGT, hyperbilirubinemia, or macrocytosis.',
        },
      ],
    },
    {
      id: 'cc1-q-12',
      lessonId: 'cc1-enzymology',
      vignette:
        'A 63-year-old woman admitted for an acute myocardial infarction had her CK-MB return to normal by Day 3. On Day 4, she develops recurrent chest pain and repeat cardiac biomarkers are drawn.',
      labValues: [
        { label: 'Day 1 cTnI', value: '18.4 ng/mL', refRange: '<0.04 ng/mL', flag: 'H' },
        { label: 'Day 1 CK-MB', value: '64.0 ng/mL', refRange: '<5.0 ng/mL', flag: 'H' },
        { label: 'Day 3 CK-MB', value: '3.8 ng/mL', refRange: '<5.0 ng/mL', flag: 'N' },
        { label: 'Day 4 cTnI', value: '14.2 ng/mL', refRange: '<0.04 ng/mL', flag: 'H' },
        { label: 'Day 4 CK-MB', value: '42.0 ng/mL', refRange: '<5.0 ng/mL', flag: 'H' },
      ],
      question: 'Which Day 4 biomarker result most clearly confirms acute myocardial reinfarction?',
      options: [
        {
          id: 'A',
          text: 'The elevated Day 4 cTnI alone, because troponin normally clears within 24 hours.',
          isCorrect: false,
          rationale:
            'Cardiac troponin stays elevated for 7–10 days after an MI, so a Day 4 cTnI of 14.2 ng/mL (still trending down from Day 1) does not confirm reinfarction on its own.',
        },
        {
          id: 'B',
          text: 'Serum AST, because AST is cardiac-specific and rises only during reinfarction.',
          isCorrect: false,
          rationale:
            'AST is not cardiac-specific and is no longer used to diagnose acute MI.',
        },
        {
          id: 'C',
          text: 'The new Day 4 spike in CK-MB after it had returned to normal on Day 3.',
          isCorrect: true,
          rationale:
            'Because CK-MB returns to baseline in 48–72 hours, a fresh rise from 3.8 ng/mL to 42.0 ng/mL clearly detects early reinfarction.',
        },
        {
          id: 'D',
          text: 'Serum LD, because LD returns to baseline within 24 hours of the first infarct.',
          isCorrect: false,
          rationale:
            'Lactate dehydrogenase stays elevated for 7–10+ days after MI and clears far too slowly to detect a Day 4 reinfarction.',
        },
      ],
    },
  ],
  trueFalse: [
    {
      id: 'cc1-tf-01',
      lessonId: 'cc1-spectrophotometry',
      vignette: '',
      question:
        'True or False: In spectrophotometry, selecting the wavelength of maximum absorbance (λmax) maximizes analytical sensitivity and minimizes spectral interference.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Measuring at λmax produces the largest absorbance change per unit concentration while reducing interference from neighboring chromogens.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect because λmax is specifically chosen to achieve peak analytical sensitivity and minimize spectral interference.',
        },
      ],
    },
    {
      id: 'cc1-tf-02',
      lessonId: 'cc1-spectrophotometry',
      vignette: '',
      question:
        'True or False: Tungsten-halogen lamps are the primary UV light source below 340 nm, whereas deuterium lamps cover the visible spectrum above 400 nm.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'True is incorrect because tungsten-halogen lamps emit visible and near-IR light (340–700+ nm), whereas deuterium or xenon lamps supply UV light below 340 nm.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. Deuterium or xenon arc lamps supply ultraviolet light (<340 nm), while tungsten-halogen lamps provide visible and near-infrared light (340–700+ nm).',
        },
      ],
    },
    {
      id: 'cc1-tf-03',
      lessonId: 'cc1-carbohydrates',
      vignette: '',
      question:
        'True or False: In a gray-top tube containing sodium fluoride and potassium oxalate, cellular glycolysis still lowers blood glucose during the first 1–2 hours unless the specimen is chilled or centrifuged promptly.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Sodium fluoride inhibits enolase, but its effect takes 1–2 hours to become complete unless the specimen is placed in an ice slurry or spun promptly.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect because fluoride takes 1–2 hours to fully block enolase, so unchilled whole blood continues losing glucose initially.',
        },
      ],
    },
    {
      id: 'cc1-tf-04',
      lessonId: 'cc1-carbohydrates',
      vignette: '',
      question:
        'True or False: According to ADA diagnostic criteria, a fasting plasma glucose of 118 mg/dL or an HbA1c of 6.1% is sufficient to diagnose overt diabetes mellitus.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'True is incorrect because overt diabetes requires FPG ≥ 126 mg/dL or HbA1c ≥ 6.5%, whereas 100–125 mg/dL and 5.7–6.4% fall in the prediabetes range.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. Both FPG 118 mg/dL (100–125 mg/dL = IFG) and HbA1c 6.1% (5.7–6.4%) classify as prediabetes, below the diabetes thresholds of FPG ≥ 126 mg/dL and HbA1c ≥ 6.5%.',
        },
      ],
    },
    {
      id: 'cc1-tf-05',
      lessonId: 'cc1-enzymology',
      vignette: '',
      question:
        'True or False: Measuring serum GGT alongside an elevated ALP helps distinguish cholestatic hepatobiliary disease from isolated bone disorders such as Paget disease.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Both ALP and GGT rise together in cholestatic hepatobiliary disease, whereas GGT remains normal in isolated bone disorders.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect because bone disorders elevate ALP alone without raising GGT, making GGT a reliable marker of hepatobiliary origin.',
        },
      ],
    },
    {
      id: 'cc1-tf-06',
      lessonId: 'cc1-enzymology',
      vignette: '',
      question:
        'True or False: Clinical enzyme activity assays are run under first-order kinetics ([S] < Km) so that reaction velocity depends directly on substrate concentration.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'True is incorrect because clinical enzyme assays require zero-order kinetics ([S] >> Km) so reaction velocity reflects enzyme concentration rather than substrate concentration.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. Enzyme activity assays must operate under zero-order kinetics ([S] >> Km, typically ≥10 × Km) so enzyme sites stay saturated and velocity depends strictly on enzyme activity.',
        },
      ],
    },
  ],
  multipleChoice: [
    {
      id: 'cc1-mc-01',
      lessonId: 'cc1-spectrophotometry',
      vignette: '',
      question:
        'Which Beer-Lambert relationship correctly expresses absorbance (A) in terms of percent transmittance (%T), and what is the absorbance of a 1% T solution?',
      options: [
        {
          id: 'A',
          text: 'A = log(%T); 1% T equals 0.00 A.',
          isCorrect: false,
          rationale:
            'Absorbance decreases as transmittance rises, following A = 2 − log(%T); 100% T equals 0.00 A.',
        },
        {
          id: 'B',
          text: 'A = 1 / %T; 1% T equals 1.00 A.',
          isCorrect: false,
          rationale:
            'Absorbance is logarithmically—not inversely—related to transmittance, and 10% T equals 1.00 A.',
        },
        {
          id: 'C',
          text: 'A = 2 − log(%T); 1% T equals 2.00 A.',
          isCorrect: true,
          rationale:
            'Using A = 2 − log(%T), log(1) = 0, so 1% T corresponds to A = 2 − 0 = 2.00.',
        },
        {
          id: 'D',
          text: 'A = 2 + log(%T); 1% T equals 2.00 A.',
          isCorrect: false,
          rationale:
            'Adding log(%T) would increase absorbance as more light passes through; the correct formula subtracts log(%T).',
        },
      ],
    },
    {
      id: 'cc1-mc-02',
      lessonId: 'cc1-spectrophotometry',
      vignette: '',
      question:
        'Which quality-control standard is specifically used to verify absorbance linearity (photometric accuracy) on a spectrophotometer?',
      options: [
        {
          id: 'A',
          text: 'Potassium dichromate solution',
          isCorrect: true,
          rationale:
            'Potassium dichromate solutions have well-defined absorptivities at specific UV/visible wavelengths and are used to check absorbance linearity.',
        },
        {
          id: 'B',
          text: 'Holmium oxide glass filter',
          isCorrect: false,
          rationale:
            'Holmium oxide filters exhibit sharp absorption peaks used to verify wavelength accuracy, not absorbance linearity.',
        },
        {
          id: 'C',
          text: 'Didymium glass filter',
          isCorrect: false,
          rationale:
            'Didymium glass filters check wavelength calibration in the visible range rather than photometric linearity.',
        },
        {
          id: 'D',
          text: 'Deionized water blank',
          isCorrect: false,
          rationale:
            'A blank zeroes the spectrophotometer at 100% T (0.00 A) rather than testing linearity across high absorbances.',
        },
      ],
    },
    {
      id: 'cc1-mc-03',
      lessonId: 'cc1-carbohydrates',
      vignette: '',
      question:
        'In the reference hexokinase method for plasma glucose, which reaction product is directly measured spectrophotometrically and at what wavelength?',
      options: [
        {
          id: 'A',
          text: 'Quinoneimine dye at 505 nm',
          isCorrect: false,
          rationale:
            'Quinoneimine dye formation at ~505 nm is measured in the glucose oxidase/peroxidase Trinder method, not the hexokinase method.',
        },
        {
          id: 'B',
          text: 'Hydrogen peroxide at 240 nm',
          isCorrect: false,
          rationale:
            'Hydrogen peroxide is an intermediate generated by glucose oxidase, whereas hexokinase couples glucose-6-phosphate to G6PD.',
        },
        {
          id: 'C',
          text: 'ATP consumption at 260 nm',
          isCorrect: false,
          rationale:
            'Although hexokinase consumes ATP to phosphorylate glucose, the indicator reaction measures NADPH production at 340 nm.',
        },
        {
          id: 'D',
          text: 'NADPH formation at 340 nm',
          isCorrect: true,
          rationale:
            'Hexokinase forms glucose-6-phosphate, which G6PD oxidizes while reducing NADP+ to NADPH, increasing absorbance at 340 nm.',
        },
      ],
    },
    {
      id: 'cc1-mc-04',
      lessonId: 'cc1-carbohydrates',
      vignette: '',
      question:
        'Which test provides a reliable 2- to 3-week assessment of glycemic control when hemolytic anemia or hemoglobin variants invalidate HbA1c?',
      options: [
        {
          id: 'A',
          text: '2-hour postprandial urine glucose',
          isCorrect: false,
          rationale:
            'Urine glucose depends on the renal threshold (~160–180 mg/dL) and does not provide an integrated multi-week glycemic index.',
        },
        {
          id: 'B',
          text: 'Serum fructosamine (glycated albumin/protein)',
          isCorrect: true,
          rationale:
            'Because albumin turns over faster than red blood cells, serum fructosamine reflects average glycemia over the preceding 2–3 weeks independent of RBC survival.',
        },
        {
          id: 'C',
          text: 'Fasting serum C-peptide',
          isCorrect: false,
          rationale:
            'C-peptide assesses endogenous insulin secretion rather than multi-week average blood glucose.',
        },
        {
          id: 'D',
          text: 'Random plasma lactate',
          isCorrect: false,
          rationale:
            'Plasma lactate reflects anaerobic metabolism or tissue hypoxia, not chronic glycemic control.',
        },
      ],
    },
    {
      id: 'cc1-mc-05',
      lessonId: 'cc1-enzymology',
      vignette: '',
      question: 'How is one International Unit (IU/L) of enzyme activity defined?',
      options: [
        {
          id: 'A',
          text: 'The amount of enzyme that catalyzes the conversion of 1 µmol of substrate per minute under defined conditions',
          isCorrect: true,
          rationale:
            'One International Unit (IU) equals 1 µmol of substrate converted per minute under specified temperature, pH, and substrate conditions.',
        },
        {
          id: 'B',
          text: 'The amount of enzyme that catalyzes the conversion of 1 mol of substrate per second (katal)',
          isCorrect: false,
          rationale:
            'One mole of substrate converted per second defines the SI unit, the katal (kat), rather than the International Unit.',
        },
        {
          id: 'C',
          text: 'The mass concentration of enzyme protein in milligrams per deciliter of serum',
          isCorrect: false,
          rationale:
            'Clinical enzymology typically reports catalytic activity (IU/L or U/L), not total enzyme protein mass.',
        },
        {
          id: 'D',
          text: 'The substrate concentration required to reach half of maximal reaction velocity (Km)',
          isCorrect: false,
          rationale:
            'The substrate concentration at half Vmax is the Michaelis constant (Km), a measure of enzyme-substrate affinity.',
        },
      ],
    },
    {
      id: 'cc1-mc-06',
      lessonId: 'cc1-enzymology',
      vignette: '',
      question:
        'Which combination of AST/ALT (De Ritis) ratio and erythrocyte index classically characterizes alcoholic hepatitis?',
      options: [
        {
          id: 'A',
          text: 'AST/ALT < 1.0 with microcytosis (MCV < 80 fL)',
          isCorrect: false,
          rationale:
            'ALT exceeding AST (ratio < 1.0) characterizes acute viral or nonalcoholic hepatocellular injury rather than alcoholic hepatitis.',
        },
        {
          id: 'B',
          text: 'AST/ALT = 1.0 with normal GGT and normal MCV',
          isCorrect: false,
          rationale:
            'Alcoholic liver injury classically elevates GGT and often increases MCV alongside a high AST/ALT ratio.',
        },
        {
          id: 'C',
          text: 'ALP > 4× upper limit with AST/ALT < 0.5',
          isCorrect: false,
          rationale:
            'Predominant ALP elevation points toward cholestatic biliary obstruction rather than alcoholic hepatocellular injury.',
        },
        {
          id: 'D',
          text: 'AST/ALT > 2.0 with elevated GGT and macrocytosis (MCV > 100 fL)',
          isCorrect: true,
          rationale:
            'Mitochondrial AST release, pyridoxal-5′-phosphate depletion lowering ALT, ethanol-induced GGT, and macrocytosis produce an AST/ALT ratio > 2.0.',
        },
      ],
    },
  ],
};
