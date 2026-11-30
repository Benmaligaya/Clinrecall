import type { SubjectModule } from '../types';

export const clinicalMicroscopySubject: SubjectModule = {
  meta: {
    id: 'clinical-microscopy',
    name: 'Clinical Microscopy',
    shortCode: 'CM',
    tagline: 'Urinalysis chemistry, renal cast pathophysiology, and crystal identification.',
    accent: 'teal',
    examFocus: 'Dipstick interference traps, nephritic vs. nephrotic casts, pH-grouped crystals, and refractometry corrections.',
  },
  lessons: [
    {
      id: 'cm-dipstick-chemistry',
      title: 'Physical & Chemical Urinalysis (Dipstick & Refractometry)',
      estimatedMinutes: 15,
      feynmanSummary:
        'A urine reagent strip is a miniature chemistry panel on a plastic stick: each pad holds dry reagents that change color when urine wakes them up. Knowing the exact chemical reaction on each pad—and what medications or delays trick it—keeps you from confusing false positives with real renal disease.',
      labPrinciple:
        'Dipstick protein uses the protein error of indicators (tetrabromophenol blue at pH 3.0), which is highly sensitive to albumin but misses globulins and Bence Jones light chains (detected by sulfosalicylic acid [SSA] precipitation or electrophoresis). Specific gravity on the reagent strip measures ionic concentration via pKa shift of a polyelectrolyte (misses glucose/urea/radiopaque dye), whereas refractometry measures refractive index (requires subtracting 0.004 per 1 g/dL protein and 0.003–0.004 per 1 g/dL glucose).',
      clinicalCorrelation:
        'Blood pad detects pseudoperoxidase activity of heme: uniform green indicates hemoglobinuria or myoglobinuria, whereas speckled green indicates intact RBCs. Nitrite (Griess reaction) requires Gram-negative bacteria converting dietary nitrate to nitrite plus ≥4 hours of bladder incubation; a negative nitrite never rules out a UTI (especially with Gram-positive cocci like Enterococcus or Staphylococcus saprophyticus). Ketone pads (sodium nitroprusside) detect acetoacetate (and weakly acetone with glycine) but NOT β-hydroxybutyrate.',
      visualSimId: 'urinalysis-sediment',
      visualPreset: 'dipstick-chemistry',
      highYieldPearls: [
        'Ascorbic acid (vitamin C) is a strong reducing agent that causes false-negative blood, bilirubin, nitrite, and glucose (peroxidase-coupled) dipstick readings.',
        'Dipstick leukocyte esterase detects both intact and lysed neutrophils; hypotonic/alkaline urine lyses WBCs rapidly while esterase stays positive.',
        'Unpreserved urine left at room temperature >2 hours undergoes bacterial overgrowth → ↑ pH (ammonia from urea), ↓ glucose, ↓ ketones, ↓ bilirubin (photo-oxidation), and lysis of RBCs/casts.',
        'Isosthenuria (fixed SG ≈ 1.010 matching glomerular filtrate) signals loss of renal tubular concentrating and diluting ability.',
      ],
    },
    {
      id: 'cm-urine-casts',
      title: 'Urine Sediment: Formed Elements & Renal Casts',
      estimatedMinutes: 16,
      feynmanSummary:
        'Renal casts are literal molds of the kidney’s plumbing. Inside the distal tubules and collecting ducts, a sticky protein gel traps whatever cells or debris are floating by—so the cast’s cargo tells you exactly what injury is happening high up inside the nephron.',
      labPrinciple:
        'The matrix of all urinary casts is Tamm-Horsfall mucoprotein (uromodulin), secreted by thick ascending limb of the loop of Henle and distal convoluted tubule epithelial cells. Cast formation accelerates with urinary stasis, high solute concentration, acidic pH, and excess plasma protein. Low illumination (lowered condenser/reduced light) or phase-contrast microscopy is essential to visualize low-refractile hyaline casts.',
      clinicalCorrelation:
        'Red blood cell casts and dysmorphic RBCs (acanthocytes) localize bleeding to the glomerulus (acute glomerulonephritis, IgA nephropathy, Goodpasture syndrome). WBC casts differentiate upper-tract pyelonephritis or acute interstitial nephritis from lower-tract cystitis. Renal tubular epithelial (RTE) cell casts and muddy brown granular casts indicate acute tubular necrosis (ATN). Waxy casts—broad, homogeneous, high-refractile casts with blunt ends and cracked edges—reflect extreme tubular stasis in chronic/end-stage renal disease.',
      visualSimId: 'urinalysis-sediment',
      visualPreset: 'urine-casts',
      highYieldPearls: [
        'Cast progression during prolonged tubular stasis: Cellular → Coarse Granular → Fine Granular → Waxy.',
        'Oval fat bodies (lipid-laden RTE cells) and fatty casts display characteristic "Maltese cross" birefringence under polarized light in nephrotic syndrome.',
        'Glitter cells are swollen neutrophils exhibiting Brownian movement of granules in hypotonic urine (SG < 1.010).',
        'Clue cells (squamous epithelial cells studded with coccobacilli obscuring borders) indicate bacterial vaginosis (Gardnerella vaginalis).',
      ],
    },
    {
      id: 'cm-urine-crystals',
      title: 'Urinary Crystals & Body Fluid Microscopy',
      estimatedMinutes: 16,
      feynmanSummary:
        'Whether dissolved salts crystallize in urine depends heavily on pH, temperature, and concentration—like sugar settling out of iced tea. Sorting crystals by acidic versus alkaline pH immediately narrows normal metabolic leftovers from urgent toxic or inherited stone disorders.',
      labPrinciple:
        'Normal acidic urine crystals (pH < 7.0) include amorphous urates (pink "brick dust" sediment from uroerythrin that dissolves with warmth/alkali), uric acid (yellow-brown rhombic, rosette, or whetstone plates; strongly birefringent under polarized light), and calcium oxalate (dihydrate = octahedral "envelope"; monohydrate = dumbbell/ovoid). Normal alkaline urine crystals (pH > 7.0) include triple phosphate / struvite (colorless "coffin-lid" prisms), amorphous phosphates (white sediment soluble in acetic acid), ammonium biurate ("thorny apples"), and calcium carbonate.',
      clinicalCorrelation:
        'Abnormal crystals occur almost exclusively in acidic-to-neutral urine and always require clinical correlation: Cystine crystals (colorless hexagonal plates, positive cyanide-nitroprusside test) indicate inherited cystinuria; Tyrosine (fine silky needles in sheaves) and Leucine (yellow-brown concentric/radial spheres) signal severe hepatic failure; Cholesterol crystals (notched flat rectangular plates) appear in nephrotic syndrome and chyluria. Massive calcium oxalate monohydrate crystalluria with high anion gap metabolic acidosis points to ethylene glycol toxicity.',
      visualSimId: 'urinalysis-sediment',
      visualPreset: 'urine-crystals',
      highYieldPearls: [
        'Uric acid vs. cystine: both can appear hexagonal, but uric acid is pleomorphic/amber and strongly polarized-birefringent, whereas cystine is colorless, uniform, and cyanide-nitroprusside positive.',
        'Triple phosphate (magnesium ammonium phosphate) stones ("staghorn calculi") associate with urease-producing bacteria like Proteus mirabilis raising urine pH > 8.0.',
        'In synovial fluid under compensated polarized light: Monosodium urate (gout) needles are strongly negative birefringent (yellow when parallel to slow axis), whereas CPPD (pseudogout) rhomboids are weakly positive birefringent (blue when parallel).',
        'CSF xanthochromia (pink/yellow supernatant after prompt centrifugation) distinguishes true subarachnoid hemorrhage (oxyhemoglobin/bilirubin) from a traumatic tap.',
      ],
    },
  ],
  flashcards: [
    {
      id: 'cm-fc-01',
      lessonId: 'cm-dipstick-chemistry',
      front: 'Why can a patient with multiple myeloma have a negative urine dipstick for protein despite 3+ turbidity with sulfosalicylic acid (SSA)?',
      back: 'The dipstick protein pad (protein error of indicators) reacts primarily with albumin and is insensitive to globulins and Bence Jones light chains. Acid precipitation with SSA precipitates all proteins, including light chains.',
      mnemonic: 'Dipstick = Albumin-biased; SSA = Sees All proteins.',
      tags: ['dipstick', 'proteinuria', 'bence-jones'],
    },
    {
      id: 'cm-fc-02',
      lessonId: 'cm-dipstick-chemistry',
      front: 'How do you correct a urine refractometer specific gravity of 1.032 when the specimen contains 2.0 g/dL glucose and 1.0 g/dL protein?',
      back: 'Subtract 0.003–0.004 per 1 g/dL glucose (0.006–0.008) and 0.004 per 1 g/dL protein (0.004). Corrected SG = 1.032 − 0.008 − 0.004 = 1.020 (using 0.004/g glucose gives 1.020; using 0.003/g glucose gives 1.022). Dipstick SG is unaffected by glucose/protein.',
      tags: ['specific-gravity', 'refractometer', 'calculations'],
    },
    {
      id: 'cm-fc-03',
      lessonId: 'cm-dipstick-chemistry',
      front: 'Which ketone body is NOT detected by the standard nitroprusside urine reagent strip, and why does that matter in DKA?',
      back: 'β-Hydroxybutyrate is not detected by sodium nitroprusside (which detects acetoacetate and, with glycine, acetone). During severe DKA with hypoxia/lactic acidosis, the equilibrium shifts toward β-hydroxybutyrate, making urine ketones appear falsely low.',
      tags: ['ketones', 'dipstick', 'dka'],
    },
    {
      id: 'cm-fc-04',
      lessonId: 'cm-dipstick-chemistry',
      front: 'How does high-dose ascorbic acid (vitamin C) interfere with urine reagent strips?',
      back: 'Ascorbic acid is a strong reducing agent that consumes the hydrogen peroxide/diazo intermediates on the pad, causing false-negative results for blood, glucose (glucose oxidase), bilirubin, and nitrite.',
      mnemonic: 'Vitamin C masks Blood, Bilirubin, Bugs (nitrite), and Sugar.',
      tags: ['interferences', 'ascorbic-acid', 'dipstick'],
    },
    {
      id: 'cm-fc-05',
      lessonId: 'cm-urine-casts',
      front: 'What protein forms the matrix of all urinary casts, and where in the nephron is it secreted?',
      back: 'Tamm-Horsfall mucoprotein (uromodulin), secreted by epithelial cells of the thick ascending limb of the loop of Henle and the distal convoluted tubule.',
      tags: ['casts', 'uromodulin', 'nephron'],
    },
    {
      id: 'cm-fc-06',
      lessonId: 'cm-urine-casts',
      front: 'Contrast the clinical localization of RBC casts, WBC casts, and waxy casts.',
      back: 'RBC casts = glomerular bleeding (glomerulonephritis); WBC casts = renal parenchymal inflammation/infection (pyelonephritis or acute interstitial nephritis, vs. cystitis); Waxy casts = severe chronic stasis / end-stage renal failure.',
      tags: ['casts', 'glomerulonephritis', 'pyelonephritis'],
    },
    {
      id: 'cm-fc-07',
      lessonId: 'cm-urine-casts',
      front: 'What microscopic finding under polarized light identifies oval fat bodies and fatty casts in nephrotic syndrome?',
      back: 'Cholesterol esters inside oval fat bodies and fatty casts produce a bright symmetrical "Maltese cross" interference pattern under polarized light.',
      tags: ['nephrotic-syndrome', 'polarized-light', 'sediment'],
    },
    {
      id: 'cm-fc-08',
      lessonId: 'cm-urine-crystals',
      front: 'Name the three classic normal crystals found in acidic urine versus alkaline urine.',
      back: 'Acidic: uric acid, calcium oxalate (envelope/dumbbell), and amorphous urates (pink "brick dust"). Alkaline: triple phosphate/struvite ("coffin-lid"), amorphous phosphates, ammonium biurate ("thorny apple"), and calcium carbonate.',
      tags: ['crystals', 'urine-ph'],
    },
    {
      id: 'cm-fc-09',
      lessonId: 'cm-urine-crystals',
      front: 'Identify the abnormal crystal and clinical condition: colorless hexagonal plates vs. yellow-brown concentric spheres vs. fine silky needles in sheaves.',
      back: 'Colorless hexagonal plates = Cystine (cystinuria, positive cyanide-nitroprusside test); yellow-brown concentric/radial spheres = Leucine; fine silky needles in sheaves = Tyrosine (both leucine and tyrosine signify severe liver disease).',
      tags: ['abnormal-crystals', 'liver-disease', 'cystinuria'],
    },
    {
      id: 'cm-fc-10',
      lessonId: 'cm-urine-crystals',
      front: 'How do monosodium urate (gout) and calcium pyrophosphate dihydrate (CPPD) crystals behave under compensated polarized light?',
      back: 'Monosodium urate (needle-shaped) is strongly negatively birefringent (yellow when parallel to the compensator slow axis); CPPD (rhomboid/rod-shaped) is weakly positively birefringent (blue when parallel to the slow axis).',
      mnemonic: 'Gout = Yellow parallel (negative); Pseudogout = Blue parallel (positive).',
      tags: ['synovial-fluid', 'gout', 'polarized-light'],
    },
  ],
  mcqs: [
    {
      id: 'cm-q-01',
      lessonId: 'cm-dipstick-chemistry',
      vignette:
        'A 67-year-old man with bone pain, anemia, and high serum total protein (10.8 g/dL) has a routine urinalysis. He has had no recent contrast imaging. His dipstick protein is negative, yet 3% sulfosalicylic acid (SSA) shows 3+ heavy precipitation.',
      labValues: [
        { label: 'Urine Dipstick Protein', value: 'Negative', refRange: 'Negative', flag: 'N' },
        { label: 'Urine 3% SSA Turbidity', value: '3+ (heavy precipitate)', refRange: 'Negative', flag: 'H' },
        { label: 'Dipstick Specific Gravity', value: '1.015', refRange: '1.005–1.030', flag: 'N' },
        { label: 'Serum Total Protein', value: '10.8 g/dL', refRange: '6.0–8.0 g/dL', flag: 'H' },
      ],
      question: 'Which substance best explains the negative dipstick protein with a 3+ SSA result?',
      options: [
        {
          id: 'A',
          text: 'Radiopaque contrast dye',
          isCorrect: false,
          rationale:
            'The patient had no contrast imaging, and contrast dye would not explain bone pain, anemia, and elevated serum total protein.',
        },
        {
          id: 'B',
          text: 'Bence Jones protein (monoclonal immunoglobulin light chains)',
          isCorrect: true,
          rationale:
            'The dipstick protein pad mainly detects albumin and misses light chains, whereas SSA precipitates all proteins—including Bence Jones light chains seen in multiple myeloma.',
        },
        {
          id: 'C',
          text: 'Highly alkaline urine pH',
          isCorrect: false,
          rationale:
            'Highly alkaline urine overwhelms the dipstick buffer and causes a false-POSITIVE dipstick protein, not a false negative.',
        },
        {
          id: 'D',
          text: 'Normal Tamm-Horsfall mucoprotein',
          isCorrect: false,
          rationale:
            'Tamm-Horsfall protein is secreted in small amounts in the renal tubules and does not cause heavy 3+ SSA precipitation or a serum protein of 10.8 g/dL.',
        },
      ],
    },
    {
      id: 'cm-q-02',
      lessonId: 'cm-dipstick-chemistry',
      vignette:
        'A 28-year-old marathon runner collapses after a race and produces dark red-brown urine. After centrifugation, the supernatant stays red-brown and microscopy shows almost no intact RBCs, while serum creatine kinase (CK) is massively elevated and haptoglobin is normal.',
      labValues: [
        { label: 'Dipstick Blood', value: '4+ (uniform green)', refRange: 'Negative', flag: 'H' },
        { label: 'Sediment RBCs', value: '0–2 /HPF', refRange: '0–2 /HPF', flag: 'N' },
        { label: 'Serum Creatine Kinase (muscle enzyme)', value: '28,500 U/L', refRange: '30–200 U/L', flag: 'H' },
        { label: 'Serum Haptoglobin', value: '115 mg/dL', refRange: '30–200 mg/dL', flag: 'N' },
      ],
      question: 'What is the most likely cause of the 4+ urine blood reaction?',
      options: [
        {
          id: 'A',
          text: 'Intravascular hemolysis with hemoglobinuria',
          isCorrect: false,
          rationale:
            'Intravascular hemolysis consumes serum haptoglobin (<30 mg/dL), whereas here haptoglobin is normal and muscle CK is markedly elevated.',
        },
        {
          id: 'B',
          text: 'Acute glomerulonephritis',
          isCorrect: false,
          rationale:
            'Glomerulonephritis presents with intact dysmorphic RBCs and RBC casts in the sediment rather than 0–2 RBCs/HPF.',
        },
        {
          id: 'C',
          text: 'Myoglobinuria from exertional rhabdomyolysis',
          isCorrect: true,
          rationale:
            'Myoglobin contains heme and triggers a uniform 4+ blood pad without intact sediment RBCs. Massively elevated CK with normal haptoglobin confirms muscle breakdown (rhabdomyolysis).',
        },
        {
          id: 'D',
          text: 'False-positive blood from ascorbic acid',
          isCorrect: false,
          rationale:
            'Ascorbic acid causes a false-NEGATIVE blood pad reaction, not a false positive.',
        },
      ],
    },
    {
      id: 'cm-q-03',
      lessonId: 'cm-urine-casts',
      vignette:
        'A 14-year-old boy develops facial swelling, cola-colored urine, and high blood pressure 2 weeks after an untreated sore throat. Urine microscopy reveals abundant dysmorphic RBCs and 3–5 RBC casts per LPF.',
      labValues: [
        { label: 'Dipstick Blood', value: '3+', refRange: 'Negative', flag: 'H' },
        { label: 'Dipstick Protein', value: '2+ (100 mg/dL)', refRange: 'Negative', flag: 'H' },
        { label: 'Sediment RBCs', value: '30–50 /HPF (many dysmorphic)', refRange: '0–2 /HPF', flag: 'H' },
        { label: 'Sediment Casts', value: '3–5 RBC casts /LPF', refRange: 'None', flag: 'H' },
      ],
      question: 'Which bleeding site and diagnosis are established by RBC casts and dysmorphic RBCs?',
      options: [
        {
          id: 'A',
          text: 'Glomerular bleeding consistent with acute glomerulonephritis',
          isCorrect: true,
          rationale:
            'RBCs squeezed through injured glomeruli become dysmorphic and get trapped in Tamm-Horsfall protein inside the tubules, forming diagnostic RBC casts.',
        },
        {
          id: 'B',
          text: 'Lower-tract hemorrhagic cystitis',
          isCorrect: false,
          rationale:
            'Bladder bleeding yields normal-shaped (isomorphic) RBCs without casts because it occurs below the renal tubules.',
        },
        {
          id: 'C',
          text: 'Nephrotic syndrome',
          isCorrect: false,
          rationale:
            'Nephrotic syndrome features heavy proteinuria, oval fat bodies, and fatty casts rather than active hematuria with RBC casts.',
        },
        {
          id: 'D',
          text: 'Acute bacterial pyelonephritis',
          isCorrect: false,
          rationale:
            'Pyelonephritis features WBC casts, pyuria, and bacteriuria rather than predominantly RBC casts.',
        },
      ],
    },
    {
      id: 'cm-q-04',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A 34-year-old man arrives in the ER confused after drinking a sweet-tasting automotive fluid. Labs show severe high-anion-gap metabolic acidosis and a high osmolar gap, and acidic urine contains abundant colorless dumbbell- and envelope-shaped crystals.',
      labValues: [
        { label: 'Urine pH', value: '5.5', refRange: '4.5–8.0', flag: 'N' },
        { label: 'Anion Gap', value: '28 mEq/L', refRange: '8–16 mEq/L', flag: 'H' },
        { label: 'Osmolar Gap', value: '42 mOsm/kg', refRange: '<10 mOsm/kg', flag: 'H' },
      ],
      question: 'Which crystals are present, and which toxic ingestion do they support?',
      options: [
        {
          id: 'A',
          text: 'Triple phosphate crystals from methanol poisoning',
          isCorrect: false,
          rationale:
            'Triple phosphate forms coffin-lid prisms in alkaline urine, and methanol does not cause calcium oxalate crystalluria.',
        },
        {
          id: 'B',
          text: 'Cystine crystals from isopropanol ingestion',
          isCorrect: false,
          rationale:
            'Cystine forms colorless hexagonal plates in inherited cystinuria, and isopropanol does not cause metabolic acidosis.',
        },
        {
          id: 'C',
          text: 'Ammonium biurate crystals from salicylate overdose',
          isCorrect: false,
          rationale:
            'Ammonium biurate forms yellow-brown "thorny apples" in old alkaline urine and is not linked to automotive fluid ingestion.',
        },
        {
          id: 'D',
          text: 'Calcium oxalate crystals (dumbbells and envelopes) from ethylene glycol poisoning',
          isCorrect: true,
          rationale:
            'Ethylene glycol (antifreeze) is metabolized into oxalic acid, causing high-anion-gap metabolic acidosis and abundant calcium oxalate monohydrate (dumbbells) and dihydrate (envelopes) crystals.',
        },
      ],
    },
    {
      id: 'cm-q-05',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A 52-year-old woman with a staghorn kidney stone submits a cloudy, foul-smelling urine sample. Dipstick shows pH 8.5, positive nitrite, and 3+ leukocyte esterase, and microscopy shows colorless "coffin-lid" prisms.',
      labValues: [
        { label: 'Urine pH', value: '8.5', refRange: '4.5–8.0', flag: 'H' },
        { label: 'Dipstick Nitrite', value: 'Positive', refRange: 'Negative', flag: 'H' },
        { label: 'Dipstick Leukocyte Esterase', value: '3+', refRange: 'Negative', flag: 'H' },
      ],
      question: 'Identify the crystals and the organism driving the high urine pH.',
      options: [
        {
          id: 'A',
          text: 'Uric acid crystals driven by Escherichia coli',
          isCorrect: false,
          rationale:
            'Uric acid crystals form in acidic urine (pH < 5.5), and E. coli does not split urea to alkalinize urine.',
        },
        {
          id: 'B',
          text: 'Triple phosphate (struvite) crystals driven by urease-producing Proteus mirabilis',
          isCorrect: true,
          rationale:
            'Urease-producing bacteria like Proteus mirabilis split urea into ammonia, raising urine pH above 8.0 and precipitating colorless "coffin-lid" triple phosphate crystals and staghorn stones.',
        },
        {
          id: 'C',
          text: 'Calcium carbonate crystals driven by Enterococcus faecalis',
          isCorrect: false,
          rationale:
            'Calcium carbonate forms small spheres/dumbbells (not coffin-lid prisms), and Enterococcus is nitrite-negative.',
        },
        {
          id: 'D',
          text: 'Leucine crystals driven by Pseudomonas aeruginosa',
          isCorrect: false,
          rationale:
            'Leucine forms yellow-brown concentric spheres in acidic urine during severe liver failure.',
        },
      ],
    },
    {
      id: 'cm-q-06',
      lessonId: 'cm-dipstick-chemistry',
      vignette:
        'A 56-year-old man with diabetic nephropathy has a refractometer specific gravity of 1.032 with 2.0 g/dL glucose and 1.0 g/dL protein in his urine. To correct the refractometer SG, subtract 0.004 for each 1.0 g/dL of glucose and 0.004 for each 1.0 g/dL of protein.',
      labValues: [
        { label: 'Refractometer Specific Gravity', value: '1.032', refRange: '1.005–1.030', flag: 'H' },
        { label: 'Dipstick Specific Gravity', value: '1.020', refRange: '1.005–1.030', flag: 'N' },
        { label: 'Urine Glucose (quantitative)', value: '2.0 g/dL', refRange: 'Negative', flag: 'H' },
        { label: 'Urine Protein (quantitative)', value: '1.0 g/dL', refRange: 'Negative', flag: 'H' },
      ],
      question: 'What is the corrected refractometer specific gravity?',
      options: [
        {
          id: 'A',
          text: '1.020',
          isCorrect: true,
          rationale:
            'Subtract 0.004 × 2.0 = 0.008 for glucose and 0.004 × 1.0 = 0.004 for protein (total 0.012): 1.032 − 0.012 = 1.020, which matches the ionic dipstick SG.',
        },
        {
          id: 'B',
          text: '1.024',
          isCorrect: false,
          rationale:
            '1.024 only subtracts the glucose correction (1.032 − 0.008) and forgets the 0.004 protein correction.',
        },
        {
          id: 'C',
          text: '1.028',
          isCorrect: false,
          rationale:
            '1.028 only subtracts the protein correction (1.032 − 0.004) and leaves out the glucose correction.',
        },
        {
          id: 'D',
          text: '1.044',
          isCorrect: false,
          rationale:
            'Glucose and protein falsely raise refractometer SG, so their correction factors must be subtracted—not added.',
        },
      ],
    },
    {
      id: 'cm-q-07',
      lessonId: 'cm-dipstick-chemistry',
      vignette:
        'A 21-year-old woman with type 1 diabetes is admitted in severe DKA with very high serum β-hydroxybutyrate, yet her admission urine nitroprusside ketone pad reads only "Trace." After 6 hours of insulin and fluids, she is improving, but her repeat urine ketone pad jumps to "Large (3+)."',
      labValues: [
        { label: 'Venous pH', value: '7.09', refRange: '7.35–7.45', flag: 'L' },
        { label: 'Serum β-Hydroxybutyrate', value: '7.4 mmol/L', refRange: '<0.6 mmol/L', flag: 'H' },
        { label: 'Admission Urine Dipstick Ketones', value: 'Trace', refRange: 'Negative', flag: 'H' },
        { label: '6-Hour Post-Treatment Urine Ketones', value: 'Large (3+)', refRange: 'Negative', flag: 'H' },
      ],
      question: 'Why did the urine ketone strip turn stronger even as the patient was recovering?',
      options: [
        {
          id: 'A',
          text: 'Insulin therapy triggered extra ketone production and worsened DKA.',
          isCorrect: false,
          rationale:
            'Insulin halts lipolysis and ketone production; the stronger dipstick reading reflects ketone conversion during recovery, not worsening DKA.',
        },
        {
          id: 'B',
          text: 'The nitroprusside pad reacts only with β-hydroxybutyrate.',
          isCorrect: false,
          rationale:
            'Sodium nitroprusside does NOT react with β-hydroxybutyrate at all—it detects acetoacetate (and weakly acetone).',
        },
        {
          id: 'C',
          text: 'High urine glucose blocked the ketone pad on admission.',
          isCorrect: false,
          rationale:
            'Glucose does not inhibit the nitroprusside ketone pad.',
        },
        {
          id: 'D',
          text: 'Nitroprusside misses β-hydroxybutyrate, which converts back to detectable acetoacetate during recovery.',
          isCorrect: true,
          rationale:
            'In severe DKA, most ketones exist as β-hydroxybutyrate (invisible to the nitroprusside pad). As treatment restores oxygenation, β-hydroxybutyrate oxidizes back into acetoacetate, causing a stronger dipstick reading.',
        },
      ],
    },
    {
      id: 'cm-q-08',
      lessonId: 'cm-urine-casts',
      vignette:
        'A 29-year-old woman presents with fever (39.2°C), chills, right flank (CVA) tenderness, and painful urination. Her urine shows 3+ leukocyte esterase, positive nitrite, WBC clumps, and 4–6 WBC casts per LPF.',
      labValues: [
        { label: 'Dipstick Leukocyte Esterase', value: '3+', refRange: 'Negative', flag: 'H' },
        { label: 'Dipstick Nitrite', value: 'Positive', refRange: 'Negative', flag: 'H' },
        { label: 'Sediment WBCs', value: '45–60 /HPF (clumps)', refRange: '0–5 /HPF', flag: 'H' },
        { label: 'Sediment Casts', value: '4–6 WBC casts /LPF', refRange: 'None', flag: 'H' },
      ],
      question: 'Which diagnosis is specifically localized to the kidney by the presence of WBC casts?',
      options: [
        {
          id: 'A',
          text: 'Uncomplicated lower-tract cystitis (bladder infection)',
          isCorrect: false,
          rationale:
            'Cystitis causes pyuria and bacteriuria, but casts cannot form in the bladder—only inside renal tubules.',
        },
        {
          id: 'B',
          text: 'Nephrotic syndrome',
          isCorrect: false,
          rationale:
            'Nephrotic syndrome features heavy proteinuria, oval fat bodies, and fatty casts rather than WBC casts and bacteriuria.',
        },
        {
          id: 'C',
          text: 'Acute bacterial pyelonephritis',
          isCorrect: true,
          rationale:
            'WBC casts form only when neutrophils become trapped in Tamm-Horsfall protein inside the distal tubules and collecting ducts, proving upper urinary tract (renal) infection.',
        },
        {
          id: 'D',
          text: 'Vaginal contamination of the urine specimen',
          isCorrect: false,
          rationale:
            'Vaginal contamination adds squamous epithelial cells and free WBCs, never true renal WBC casts.',
        },
      ],
    },
    {
      id: 'cm-q-09',
      lessonId: 'cm-urine-casts',
      vignette:
        'A 42-year-old man with classic nephrotic syndrome (whole-body swelling, heavy proteinuria, low albumin, high cholesterol) has renal tubular epithelial cells packed with refractile lipid droplets on urine microscopy. Under polarized light, they display a bright symmetrical cross pattern.',
      labValues: [
        { label: 'Dipstick Protein', value: '4+ (>500 mg/dL)', refRange: 'Negative', flag: 'H' },
        { label: 'Serum Albumin', value: '1.9 g/dL', refRange: '3.5–5.0 g/dL', flag: 'L' },
        { label: 'Serum Total Cholesterol', value: '345 mg/dL', refRange: '<200 mg/dL', flag: 'H' },
        { label: 'Polarized Microscopy', value: 'Symmetrical bright cross pattern', refRange: 'None', flag: 'H' },
      ],
      question: 'What are these lipid-laden cells, and what polarized-light pattern confirms them?',
      options: [
        {
          id: 'A',
          text: 'Oval fat bodies showing "Maltese cross" birefringence',
          isCorrect: true,
          rationale:
            'In nephrotic syndrome, tubular cells absorb filtered lipids to become oval fat bodies; their cholesterol esters produce a classic "Maltese cross" pattern under polarized light.',
        },
        {
          id: 'B',
          text: 'Glitter cells showing Brownian movement',
          isCorrect: false,
          rationale:
            'Glitter cells are swollen neutrophils seen in dilute (hypotonic) urine and do not produce Maltese crosses.',
        },
        {
          id: 'C',
          text: 'Clue cells coated with Gardnerella vaginalis',
          isCorrect: false,
          rationale:
            'Clue cells are squamous epithelial cells covered with coccobacilli in bacterial vaginosis and are not lipid-laden or birefringent.',
        },
        {
          id: 'D',
          text: 'Broad waxy casts indicating chronic stasis',
          isCorrect: false,
          rationale:
            'Waxy casts are smooth, cracked-edge casts of end-stage renal stasis and do not show birefringent lipid droplets.',
        },
      ],
    },
    {
      id: 'cm-q-10',
      lessonId: 'cm-urine-casts',
      vignette:
        'A 64-year-old man develops acute oliguria and rising creatinine 48 hours after intraoperative hypotension and nephrotoxic aminoglycoside therapy. His urine has a fixed specific gravity of 1.010 and abundant "muddy brown" granular casts along with sloughed renal tubular epithelial (RTE) cells.',
      labValues: [
        { label: 'Serum Creatinine', value: '4.1 mg/dL', refRange: '0.7–1.3 mg/dL', flag: 'H' },
        { label: 'Dipstick Specific Gravity', value: '1.010', refRange: '1.005–1.030', flag: 'N' },
        { label: 'Sediment Casts', value: '5–10 muddy brown granular & RTE casts /LPF', refRange: 'None', flag: 'H' },
      ],
      question: 'Which condition is confirmed by muddy brown granular casts and RTE cell casts?',
      options: [
        {
          id: 'A',
          text: 'Prerenal dehydration',
          isCorrect: false,
          rationale:
            'Prerenal dehydration produces concentrated urine (high SG > 1.020) with occasional hyaline casts—not sloughed tubular cells or muddy brown casts.',
        },
        {
          id: 'B',
          text: 'Acute tubular necrosis (ATN) with sloughing of dead tubular cells',
          isCorrect: true,
          rationale:
            'Ischemia and nephrotoxins injure tubular epithelium, shedding dead RTE cells into casts that degenerate into classic "muddy brown" granular casts with fixed SG (1.010).',
        },
        {
          id: 'C',
          text: 'Acute post-streptococcal glomerulonephritis',
          isCorrect: false,
          rationale:
            'Glomerulonephritis is defined by dysmorphic RBCs and RBC casts rather than muddy brown RTE casts.',
        },
        {
          id: 'D',
          text: 'Benign exercise-induced proteinuria',
          isCorrect: false,
          rationale:
            'Strenuous exercise causes brief hyaline casts with normal kidney function, never oliguric renal failure with muddy brown casts.',
        },
      ],
    },
    {
      id: 'cm-q-11',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A 58-year-old man presents with a red, swollen, intensely painful first metatarsophalangeal (big toe) joint. Synovial fluid contains 48,000 WBCs/µL and sharp needle-shaped crystals that appear yellow when parallel to the compensator slow axis and blue when perpendicular.',
      labValues: [
        { label: 'Synovial Fluid WBC', value: '48,000 /µL', refRange: '<200 /µL', flag: 'H' },
        { label: 'Crystal Morphology', value: 'Sharp needle-shaped', refRange: 'None', flag: 'H' },
        { label: 'Compensated Polarized Light', value: 'Yellow when parallel; blue when perpendicular', refRange: 'None', flag: 'H' },
      ],
      question: 'Identify the crystal and its birefringence.',
      options: [
        {
          id: 'A',
          text: 'Calcium pyrophosphate dihydrate (CPPD); weakly positively birefringent',
          isCorrect: false,
          rationale:
            'CPPD crystals (pseudogout) are rhomboid/rod-shaped and appear BLUE when parallel to the slow axis (positively birefringent).',
        },
        {
          id: 'B',
          text: 'Cholesterol crystals; flat notched rectangular plates',
          isCorrect: false,
          rationale:
            'Cholesterol forms flat rectangular plates with notched corners in chronic effusions, not sharp needles in acute big-toe arthritis.',
        },
        {
          id: 'C',
          text: 'Monosodium urate (MSU); strongly negatively birefringent',
          isCorrect: true,
          rationale:
            'Monosodium urate needles in acute gout are strongly negatively birefringent—appearing yellow when parallel to the slow axis and blue when perpendicular.',
        },
        {
          id: 'D',
          text: 'Calcium oxalate dihydrate; octahedral envelopes',
          isCorrect: false,
          rationale:
            'Calcium oxalate forms octahedral envelopes rather than sharp intracellular needles in gout.',
        },
      ],
    },
    {
      id: 'cm-q-12',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A 19-year-old man has recurrent kidney stones since childhood. Fresh acidic urine (pH 5.5) shows flat, colorless, uniform hexagonal (six-sided) plates, and the urine cyanide-nitroprusside screening test turns cherry-red.',
      labValues: [
        { label: 'Urine pH', value: '5.5', refRange: '4.5–8.0', flag: 'N' },
        { label: 'Cyanide-Nitroprusside Test', value: 'Positive (cherry-red)', refRange: 'Negative', flag: 'H' },
        { label: 'Polarized Light Microscopy', value: 'Weakly/non-birefringent thin plates', refRange: 'None', flag: 'N' },
      ],
      question: 'Which abnormal crystal is present, and how is it confirmed over hexagonal uric acid?',
      options: [
        {
          id: 'A',
          text: 'Tyrosine crystals; confirmed by fine silky needles in sheaves',
          isCorrect: false,
          rationale:
            'Tyrosine forms fine yellow-brown needles in severe liver disease, not colorless six-sided plates.',
        },
        {
          id: 'B',
          text: 'Triple phosphate crystals; confirmed by alkaline urine pH',
          isCorrect: false,
          rationale:
            'Triple phosphate forms coffin-lid prisms in alkaline urine (pH > 7.0) and is cyanide-nitroprusside negative.',
        },
        {
          id: 'C',
          text: 'Leucine crystals; confirmed by yellow-brown concentric spheres',
          isCorrect: false,
          rationale:
            'Leucine forms yellow-brown concentric spheres in liver failure rather than colorless hexagonal plates.',
        },
        {
          id: 'D',
          text: 'Cystine crystals; confirmed by colorless uniform hexagons and positive cyanide-nitroprusside test',
          isCorrect: true,
          rationale:
            'Cystinuria produces flat, colorless hexagonal cystine plates in acidic urine. Unlike amber, strongly birefringent uric acid, cystine gives a positive cherry-red cyanide-nitroprusside test.',
        },
      ],
    },
  ],
};
