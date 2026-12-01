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
      question: 'True or False: The negative dipstick protein with a 3+ sulfosalicylic acid (SSA) precipitate is consistent with Bence Jones monoclonal light chains, because SSA precipitates all proteins while the dipstick pad primarily detects albumin.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. The dipstick protein pad is mainly sensitive to albumin and misses immunoglobulin light chains, whereas 3% SSA precipitates all urinary proteins including Bence Jones protein in multiple myeloma.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect because unlike the albumin-selective dipstick pad, acid precipitation with 3% SSA detects globulins and monoclonal light chains (Bence Jones protein), explaining the discrepancy.',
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
      question: 'True or False: A urease-producing organism such as Proteus mirabilis breaks down urea into ammonia, raising urine pH above 8.0 and promoting triple phosphate (struvite) "coffin-lid" crystal formation.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Urease splits urea into ammonia, alkalinizing the urine (pH 8.5) and precipitating colorless "coffin-lid" triple phosphate (magnesium ammonium phosphate) crystals that form staghorn stones.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect because bacterial urease raises urine pH via ammonia production, which directly drives precipitation of alkaline "coffin-lid" triple phosphate crystals.',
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
      question: 'True or False: Because WBC casts can form inside the bladder during uncomplicated cystitis, finding 4–6 WBC casts/LPF does not localize this infection to the kidney.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'True is incorrect because casts cannot form in the bladder—their Tamm-Horsfall protein matrix is secreted exclusively by renal tubular cells in the kidney.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. Casts form only inside the renal tubules and collecting ducts using kidney-derived Tamm-Horsfall mucoprotein, so WBC casts specifically localize infection to the upper tract (acute pyelonephritis).',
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
    {
      id: 'cm-q-13',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A hospitalized patient takes 3–5 deep breaths to submit the 3rd sputum sample. Gross examination of separate specimens shows: one thick currant jelly-like specimen, one bright green specimen, and one rusty specimen without pus.',
      labValues: [
        { label: 'Preferred Collection Timing', value: 'First morning', refRange: '3–5 deep breaths, 3rd sample', flag: 'N' },
        { label: 'Specimen A Color', value: 'Currant jelly-like', refRange: 'Colorless/translucent', flag: 'H' },
        { label: 'Specimen B Color', value: 'Bright green', refRange: 'Colorless/translucent', flag: 'H' },
        { label: 'Specimen C Color', value: 'Rusty without pus', refRange: 'Colorless/translucent', flag: 'H' },
      ],
      question: 'Which set accurately matches each sputum appearance from the lecture notes?',
      options: [
        {
          id: 'A',
          text: 'Currant jelly = Pseudomonas aeruginosa; Bright green = Klebsiella pneumoniae; Rusty without pus = lobar pneumonia',
          isCorrect: false,
          rationale:
            'This reverses Klebsiella pneumoniae (currant jelly-like) and Pseudomonas aeruginosa (bright green/greenish), and rusty without pus indicates congestive heart failure.',
        },
        {
          id: 'B',
          text: 'Currant jelly = Klebsiella pneumoniae; Bright green = Pseudomonas aeruginosa; Rusty without pus = congestive heart failure',
          isCorrect: true,
          rationale:
            'According to the notes, currant jelly-like sputum indicates Klebsiella pneumoniae infection, bright green indicates bile/Pseudomonas aeruginosa/lung abscess, and rusty without pus indicates congestive heart failure.',
        },
        {
          id: 'C',
          text: 'Currant jelly = tuberculosis; Bright green = anthracosis; Rusty without pus = pneumonia',
          isCorrect: false,
          rationale:
            'Anthracosis/smoking/charcoal causes black sputum, whereas currant jelly-like points to Klebsiella pneumoniae and rusty without pus points to congestive heart failure.',
        },
        {
          id: 'D',
          text: 'Currant jelly = chronic lung cancer; Bright green = lobar pneumonia; Rusty without pus = liver abscess',
          isCorrect: false,
          rationale:
            'Prune juice sputum occurs in pneumonia/chronic lung cancer, olive/grass green occurs in cancer, and fecal odor (not currant jelly) is linked with liver abscess.',
        },
      ],
    },
    {
      id: 'cm-q-14',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A patient with bronchial asthma submits mucoid sputum. Microscopic review reveals colorless, hexagonal, double-pyramid needle-like crystals alongside mucoid coiled threads and clusters of columnar epithelial cells.',
      question: 'Identify the three asthma-associated microscopic structures and the unrelated harmless structure that mimics Blastomyces:',
      options: [
        {
          id: 'A',
          text: 'Asthma: Dittrich’s plugs, elastic fibers, heart failure cells; Blastomyces mimic: pneumoliths',
          isCorrect: false,
          rationale:
            'Elastic fibers (double contour, curled ends) indicate tuberculosis, heart failure cells indicate congestive heart failure/heavy smokers, and lung stones/pneumoliths are calcified bronchial concretions.',
        },
        {
          id: 'B',
          text: 'Asthma: bronchial casts, carbon-laden cells, asbestos bodies; Blastomyces mimic: bronchial calculi',
          isCorrect: false,
          rationale:
            'Asbestos bodies/silica relate to pneumoconiosis, bronchial casts occur in lobar pneumonia/bronchitis/diphtheria, and bronchial calculi contain calcium carbonate and phosphate.',
        },
        {
          id: 'C',
          text: 'Asthma: Charcot-Leyden crystals, Curschmann’s spirals, Creola bodies; Blastomyces mimic: myelin globules',
          isCorrect: true,
          rationale:
            'Bronchial asthma features eosinophil-derived hexagonal needle-like Charcot-Leyden crystals, mucoid coiled Curschmann’s spirals, and columnar epithelial clusters (Creola bodies); myelin globules have no clinical significance and may be mistaken for Blastomyces.',
        },
        {
          id: 'D',
          text: 'Asthma: 3-layer sediment, hemosiderin cells, silica particles; Blastomyces mimic: Dittrich’s plugs',
          isCorrect: false,
          rationale:
            'Three-layer formation (top frothy mucus, middle opaque watery, bottom pus/bacteria/tissues) appears in bronchiectasis, lung abscess, and gangrene.',
        },
      ],
    },
    {
      id: 'cm-q-15',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A bronchoscope instills saline into distal bronchi to collect bronchoalveolar lavage (BAL) fluid from an immunocompromised patient.',
      labValues: [
        { label: 'Macrophages', value: '68%', refRange: '56–80% (Normal BAL)', flag: 'N' },
        { label: 'Lymphocytes', value: '8%', refRange: '1–15% (Normal BAL)', flag: 'N' },
        { label: 'Neutrophils', value: '1%', refRange: '<3% (Normal BAL)', flag: 'N' },
        { label: 'Ciliated Columnar Epithelial', value: '10%', refRange: '4–17% (Normal BAL)', flag: 'N' },
      ],
      question:
        'True or False: Macrophages (56–80%) are the most predominant normal BAL cells, normal neutrophils are <3%, and BAL is an important diagnostic test for Pneumocystis carinii (Pneumocystis jirovecii) in immunocompromised patients.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True: normal BAL contains 56–80% macrophages (most predominant), 1–15% lymphocytes, <3% neutrophils, <1–2% eosinophils, and 4–17% ciliated columnar epithelial cells, and BAL is an important diagnostic test for Pneumocystis jirovecii in immunocompromised patients.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'This statement is true based on the exact normal BAL cellular percentages and its clinical diagnostic utility for Pneumocystis carinii (P. jirovecii).',
        },
      ],
    },
    {
      id: 'cm-q-16',
      lessonId: 'cm-urine-crystals',
      vignette:
        'Reviewing sputum macroscopic and parasite notes: sputum volume is decreased in bronchial asthma and acute bronchitis, while increased in bronchiectasis, lung abscess, edema, gangrene, tuberculosis, and pulmonary hemorrhage.',
      question:
        'True or False: Fecal sputum odor is considered normal, whereas odorless sputum indicates lung gangrene or a liver abscess.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'Incorrect—this reverses normal and pathologic sputum odors. Normal sputum is odorless.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False: normal sputum is odorless. Fecal odor points to liver abscess or enteric Gram-negative bacterial infection, while foul/putrid odor occurs in lung gangrene and advanced necrotizing tumors.',
        },
      ],
    },
    {
      id: 'cm-q-17',
      lessonId: 'cm-urine-crystals',
      vignette:
        'An infant with pancreatic insufficiency, respiratory distress, and intestinal obstruction undergoes sweat collection using pilocarpine plus a mild electrical current to screen for cystic fibrosis.',
      labValues: [
        { label: 'Sweat Na+ (Flame/ISE)', value: '82 mEq/L', refRange: '>70 Diagnostic; 40 Borderline', flag: 'H' },
        { label: 'Sweat Cl- (Titration)', value: '86 mEq/L', refRange: '>70 Diagnostic; 40 Borderline', flag: 'H' },
      ],
      question: 'Which method name and inheritance pattern describe this test and disorder?',
      options: [
        {
          id: 'A',
          text: 'Foam Stability test; X-linked recessive disorder of connective tissue',
          isCorrect: false,
          rationale:
            'Foam Stability (Shake test) assesses amniotic fluid fetal lung maturity, not sweat testing.',
        },
        {
          id: 'B',
          text: 'Galli-Mainini method; autosomal dominant disorder of alveolar epithelium',
          isCorrect: false,
          rationale:
            'Galli-Mainini is a male frog/toad hCG bioassay, whereas cystic fibrosis is autosomal recessive.',
        },
        {
          id: 'C',
          text: 'Fern test; autosomal dominant disorder of serous membranes',
          isCorrect: false,
          rationale:
            'The Fern test identifies amniotic fluid on an air-dried vaginal slide.',
        },
        {
          id: 'D',
          text: 'Gibson and Cooke Pilocarpine Iontophoresis; autosomal recessive metabolic disorder affecting mucous-secreting glands',
          isCorrect: true,
          rationale:
            'Cystic fibrosis is an autosomal recessive metabolic disorder affecting mucous-secreting glands diagnosed via Gibson and Cooke Pilocarpine Iontophoresis measuring sweat Na+ and Cl- (>70 mEq/L diagnostic).',
        },
      ],
    },
    {
      id: 'cm-q-18',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A repeat sweat chloride and sodium result returns at 40 mEq/L on manual titration and ion-exchange electrode analysis.',
      question:
        'True or False: A sweat Na+ and Cl- value of 40 mEq/L is considered borderline for Cystic Fibrosis, whereas values >70 mEq/L are diagnostic of Cystic Fibrosis.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True: in both Sweat Na+ (flame photometry/ISE) and Sweat Cl- (manual/automated titration), 40 mEq/L is borderline for CF and >70 mEq/L is diagnostic of CF.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'Both cutoffs match the lecture notes exactly: 40 mEq/L is borderline and >70 mEq/L is diagnostic.',
        },
      ],
    },
    {
      id: 'cm-q-19',
      lessonId: 'cm-urine-crystals',
      vignette:
        'Amniotic fluid volume after the first trimester is supplied mainly by fetal urine (plus lung fluid). Two obstetric patients present: Patient X has 1,450 mL with neural tube defect and decreased fetal urine swallowing; Patient Y has 650 mL with urinary tract deformity.',
      labValues: [
        { label: 'Patient X Volume', value: '1,450 mL', refRange: 'Polyhydramnios >1200 mL', flag: 'H' },
        { label: 'Patient Y Volume', value: '650 mL', refRange: 'Oligohydramnios <800 mL', flag: 'L' },
      ],
      question: 'How are Patient X and Patient Y classified based on the exact volume cutoffs?',
      options: [
        {
          id: 'A',
          text: 'Patient X = Polyhydramnios (>1200 mL); Patient Y = Oligohydramnios (<800 mL)',
          isCorrect: true,
          rationale:
            'Polyhydramnios is >1200 mL (associated with decreased fetal swallowing of urine and neural tube defects), while oligohydramnios is <800 mL (increased swallowing, membrane leakage, or urinary tract deformities).',
        },
        {
          id: 'B',
          text: 'Patient X = Oligohydramnios (>1200 mL); Patient Y = Polyhydramnios (<800 mL)',
          isCorrect: false,
          rationale:
            'Poly- means excess fluid (>1200 mL) and oligo- means reduced fluid (<800 mL).',
        },
        {
          id: 'C',
          text: 'Both volumes fall within the normal 600–1500 mL range',
          isCorrect: false,
          rationale:
            'Above 1200 mL defines polyhydramnios and below 800 mL defines oligohydramnios in the notes.',
        },
        {
          id: 'D',
          text: 'Patient X = Oligohydramnios due to membrane leakage; Patient Y = Polyhydramnios due to NTD',
          isCorrect: false,
          rationale:
            'Membrane leakage and urinary tract deformities decrease amniotic volume (<800 mL, oligohydramnios), whereas NTDs and decreased fetal swallowing increase it (>1200 mL, polyhydramnios).',
        },
      ],
    },
    {
      id: 'cm-q-20',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A 32-week pregnant patient presents with vaginal fluid leakage. The lab tests urea, creatinine, and an air-dried vaginal slide while separately handling a 3rd-trimester dark-green fluid and a light-protected yellow HDN specimen.',
      labValues: [
        { label: 'Fluid Urea', value: '18 mg/dL', refRange: 'Amniotic <30 vs Urine >300 mg/dL', flag: 'N' },
        { label: 'Fluid Creatinine', value: '1.9 mg/dL', refRange: 'Amniotic <3.5 vs Urine >10 mg/dL', flag: 'N' },
        { label: 'Air-Dried Vaginal Slide', value: '(+) fern-like crystals', refRange: 'Negative in urine', flag: 'H' },
      ],
      question: 'Which statement accurately applies specimen handling, differentiation from urine, and amniotic color findings?',
      options: [
        {
          id: 'A',
          text: 'Urea <30 mg/dL and Cr <3.5 mg/dL indicate maternal urine; dark-green means fetal death',
          isCorrect: false,
          rationale:
            'Maternal urine has urea >300 mg/dL and creatinine >10 mg/dL; dark-green amniotic fluid indicates meconium (dark red-brown indicates fetal death).',
        },
        {
          id: 'B',
          text: 'Fluid is amniotic fluid ((+) Fern test, low urea/Cr); FLM specimens use filtration instead of centrifugation; dark-green = meconium; HDN bilirubin uses amber tube/foil',
          isCorrect: true,
          rationale:
            'Urea <30 mg/dL, creatinine <3.5 mg/dL, and (+) fern-like crystals reliably confirm amniotic fluid over maternal urine. Filtration prevents phospholipid loss (do not centrifuge FLM), amber/foil protects bilirubin (HDN/yellow), and dark-green reflects meconium.',
        },
        {
          id: 'C',
          text: 'FLM specimens must be centrifuged at high speed to concentrate phospholipids; cytogenetic studies require freezing at -20°C',
          isCorrect: false,
          rationale:
            'Centrifugation removes phospholipids (use filtration for FLM instead), and cytogenetics stays at room/body temperature (though genetic/cytogenetic notes also list refrigerated/frozen vs RT/body temp for viable cytogenetics—FLM must NOT be centrifuged).',
        },
        {
          id: 'D',
          text: 'Protein (+) and glucose (+) in amniotic fluid are more reliable than urea and creatinine',
          isCorrect: false,
          rationale:
            'Protein and glucose are explicitly listed as LESS reliable than urea (<30 vs >300 mg/dL) and creatinine (<3.5 vs >10 mg/dL).',
        },
      ],
    },
    {
      id: 'cm-q-21',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A second-trimester Quadruple Screening Test (AFP, hCG, uE3, Inhibin A) returns with elevated AFP (>2.0 MoM), raising concern for a neural tube defect (spina bifida or anencephaly).',
      question:
        'True or False: Acetylcholinesterase is the confirmatory test for Neural Tube Defects and should be performed especially on bloody amniotic fluid specimens.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'Incorrect: acetylcholinesterase confirms NTDs, but the notes explicitly state NOT to perform it on bloody specimens.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False: although Acetylcholinesterase is the confirmatory test for NTDs (with AFP as screening, increased in NTD >2.0 MoM and decreased in Down syndrome), you must NOT perform Acetylcholinesterase on bloody specimens.',
        },
      ],
    },
    {
      id: 'cm-q-22',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A 36-week pregnant patient’s amniotic fluid arrives contaminated with trace maternal blood for fetal lung maturity (FLM) and fetal age assessment.',
      labValues: [
        { label: 'Amniostat-FLM (PG)', value: 'Positive', refRange: 'Positive = mature', flag: 'N' },
        { label: 'Foam Stability Index', value: '50', refRange: '>47 = mature', flag: 'N' },
        { label: 'Microviscosity (FLM-TDx)', value: '62 mg/g', refRange: '>55 mg/g = mature', flag: 'N' },
        { label: 'Lamellar Body Count', value: '38,000 /µL', refRange: '>32,000 /µL = adequate FLM', flag: 'N' },
        { label: 'Amniotic Creatinine', value: '2.2 mg/dL', refRange: '>2.0 mg/dL = ≥36 weeks', flag: 'N' },
      ],
      question: 'Which statement accurately interprets these FLM and fetal age findings?',
      options: [
        {
          id: 'A',
          text: 'L/S ratio is unaffected by blood or meconium, whereas Amniostat-FLM is invalidated by blood',
          isCorrect: false,
          rationale:
            'It is the opposite: L/S ratio (>2.0 reference method; lecithin = alveolar stability, sphingomyelin = constant control) is invalidated by blood/meconium, while Amniostat-FLM (PG) is not affected by blood or meconium.',
        },
        {
          id: 'B',
          text: 'An OD 650 nm >0.150, Lamellar Body Count >32,000/µL, and Microviscosity >55 mg/g indicate immature fetal lungs',
          isCorrect: false,
          rationale:
            'All three exceed their mature cutoffs (OD 650 nm >0.150, LBC >32,000/µL, Microviscosity >55 mg/g, Foam Stability Index >47).',
        },
        {
          id: 'C',
          text: 'These results indicate mature fetal lungs and fetal age ≥36 weeks (9 months); note that PG production is delayed in diabetic mothers',
          isCorrect: true,
          rationale:
            'All four FLM assays exceed maturity thresholds (Amniostat-FLM positive, Foam Stability Index >47, Microviscosity >55 mg/g, LBC >32,000/µL), creatinine >2.0 mg/dL reflects ≥36 weeks gestation, and PG is delayed in diabetic mothers.',
        },
        {
          id: 'D',
          text: 'In the Foam/Shake test, shaking with ethanol for 15 minutes and standing for 15 seconds must show no foam',
          isCorrect: false,
          rationale:
            'The Shake test mixes amniotic fluid + ethanol, shakes for 15 seconds, stands 15 minutes, and (+) foam/bubbles = mature.',
        },
      ],
    },
    {
      id: 'cm-q-23',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A student reviews human chorionic gonadotropin (hCG) biology and the six classic animal bioassays using first morning urine.',
      question: 'Which hCG biochemical property and classic bioassay pairing is completely accurate?',
      options: [
        {
          id: 'A',
          text: 'Alpha subunit is unique to hCG; Ascheim-Zondek uses mature virgin female rabbits intravenously',
          isCorrect: false,
          rationale:
            'The alpha subunit is shared with LH, FSH, and TSH (beta is unique to hCG), and mature virgin female rabbit (marginal ear vein -> hyperemic uterus & corpora hemorrhagica) is the Friedman test.',
        },
        {
          id: 'B',
          text: 'hCG peaks in the 3rd trimester; Hogben injects urine intraperitoneally into female rats',
          isCorrect: false,
          rationale:
            'hCG is produced by cytotrophoblast cells and peaks in the 1st trimester; female rats intraperitoneal -> ovarian hyperemia is the Kupperman test.',
        },
        {
          id: 'C',
          text: 'Galli-Mainini injects female toads (lymph sac -> oogenesis); Frank-Berman uses immature female mice',
          isCorrect: false,
          rationale:
            'Female toad / South African clawed frog (lymph sac -> oogenesis) is the Hogben test; Galli-Mainini uses male frog / male toad (subcutaneous -> spermatogenesis); Frank-Berman uses immature female rats.',
        },
        {
          id: 'D',
          text: 'Beta subunit is unique to hCG; Ascheim-Zondek uses immature female mice, Friedman uses mature virgin female rabbits, Hogben uses female Xenopus/toads, and Galli-Mainini uses male frogs/toads',
          isCorrect: true,
          rationale:
            'hCG (from cytotrophoblast, peaking 1st trimester) has a unique beta subunit (alpha is shared with LH, FSH, TSH). Ascheim-Zondek = immature female mice; Friedman = mature virgin female rabbit; Hogben = female toad/South African clawed frog; Galli-Mainini = male frog/toad; Frank-Berman & Kupperman = rats.',
        },
      ],
    },
    {
      id: 'cm-q-24',
      lessonId: 'cm-urine-crystals',
      vignette:
        'In Rh incompatibility (HDN), amniotic fluid bilirubin absorbance is measured at O.D. 450 nm (whereas normal peaks at 365 nm and is low at 550 nm) and plotted on a Liley graph.',
      question:
        'True or False: On the Liley graph, Zone I represents a non-affected/mildly affected fetus, Zone II indicates moderate disease needing close monitoring, and Zone III indicates a severely affected fetus requiring intervention.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True: Liley graph Zone I = non-affected/mildly affected, Zone II = moderately affected (close monitoring), and Zone III = severely affected (requires intervention).',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'All three Liley graph zone descriptions match the notes accurately.',
        },
      ],
    },
    {
      id: 'cm-q-25',
      lessonId: 'cm-urine-crystals',
      vignette:
        'Cerebrospinal fluid (CSF) flows in the subarachnoid space (meninges DAP: Dura, Arachnoid, Pia), produced by the choroid plexus at 20 mL/hr and reabsorbed by arachnoid villi at 20 mL/hr (adult volume 90–150 mL new Strasinger; neonates 10–60 mL). A lumbar puncture between L3–L4 collects Tubes 1, 2, and 3.',
      question: 'Which 3-tube handling protocol (and 1-tube testing order) matches the lecture notes?',
      options: [
        {
          id: 'A',
          text: 'Tube 1 = Chemistry/Serology (frozen if not tested immediately); Tube 2 = Microbiology (room temperature); Tube 3 = Hematology (refrigerated); 1-tube order = Microbiology → Hematology → Chemistry/Serology',
          isCorrect: true,
          rationale:
            'Tube 1 goes to Chemistry/Serology (frozen if delayed, least affected by blood), Tube 2 to Microbiology (room temp, avoids skin/blood contamination), and Tube 3 to Hematology (refrigerated, test immediately). If only 1 tube is drawn: Micro first, Hema second, Chem/Sero last.',
        },
        {
          id: 'B',
          text: 'Tube 1 = Hematology (refrigerated); Tube 2 = Chemistry/Serology (frozen); Tube 3 = Microbiology (room temperature)',
          isCorrect: false,
          rationale:
            'Tube 1 goes to Chemistry/Serology, Tube 2 to Microbiology, and Tube 3 to Hematology (optional Tube 4 is reserved for Microbiology/Serology).',
        },
        {
          id: 'C',
          text: 'Tube 2 Microbiology should be refrigerated immediately, while Tube 3 Hematology must be kept at 37°C',
          isCorrect: false,
          rationale:
            'Tube 2 (Microbiology) stays at room temperature so fastidious pathogens are not killed, while Tube 3 (Hematology) is refrigerated.',
        },
        {
          id: 'D',
          text: 'If only 1 tube is collected, test Chemistry/Serology first, followed by Hematology and Microbiology last',
          isCorrect: false,
          rationale:
            'With a single tube, Microbiology must be tested first (to stay sterile), Hematology second, and Chemistry/Serology last.',
        },
      ],
    },
    {
      id: 'cm-q-26',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A bloody CSF specimen is centrifuged promptly to evaluate a traumatic lumbar puncture versus true intracranial hemorrhage.',
      question:
        'True or False: Even blood distribution across tubes (Tube 1 = 2 = 3) with positive clot formation and a clear supernatant indicates intracranial hemorrhage.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'Incorrect: intracranial hemorrhage does NOT clot and shows a xanthochromic supernatant (with (+) erythrophages).',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False: Intracranial hemorrhage has even distribution (Tube 1 = 2 = 3), (-) clot formation, xanthochromic supernatant (RBCs lyse after 2 hrs), and (+) erythrophages. Traumatic tap has uneven distribution (1 > 2 > 3), (+) clot formation, clear supernatant, and (-) erythrophages.',
        },
      ],
    },
    {
      id: 'cm-q-27',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A hazy neonatal CSF sample (normal neonatal WBC 0–30/µL; normal adult WBC 0–5/µL) shows RBC contamination on a traumatic tap. Perform counts immediately (40% of WBCs disintegrate within 2 hours) using 3% acetic acid with methylene blue.',
      labValues: [
        { label: 'Diluting Fluid (WBC)', value: '3% acetic acid + methylene blue', refRange: 'Hazy dilution: 1:20', flag: 'N' },
        { label: 'CSF RBC Count', value: '14,000 /µL', refRange: 'Traumatic tap correction', flag: 'H' },
        { label: 'Hemacytometer WBC Count', value: '120 /µL (uncorrected)', refRange: 'Subtract 1 WBC per 700 RBCs', flag: 'H' },
      ],
      question: 'Using the exact traumatic tap correction formulas from the notes, how much WBC and total protein (Henry) should be subtracted for blood contamination?',
      options: [
        {
          id: 'A',
          text: 'Subtract 2 WBCs/µL (1 per 7,000 RBCs) and 1.12 mg/dL total protein (Henry)',
          isCorrect: false,
          rationale:
            'You subtract 1 WBC per 700 RBCs (14,000 ÷ 700 = 20 WBCs/µL), and Henry subtracts 8 mg/dL total protein per 10,000 RBCs/µL (1.4 × 8 = 11.2 mg/dL; or Strasinger: 1 mg/dL per 1,200 RBCs/µL).',
        },
        {
          id: 'B',
          text: 'Subtract 20 WBCs/µL (corrected WBC = 100/µL) and 11.2 mg/dL total protein (Henry: 8 mg/dL per 10,000 RBCs/µL)',
          isCorrect: true,
          rationale:
            '14,000 RBCs ÷ 700 RBCs = 20 WBCs subtracted (leaving 100 WBCs/µL). Henry’s protein rule subtracts 8 mg/dL per 10,000 RBCs/µL (1.4 × 8 = 11.2 mg/dL; Strasinger subtracts 1 mg/dL per 1,200 RBCs/µL).',
        },
        {
          id: 'C',
          text: 'Subtract 14 WBCs/µL (1 per 1,000 RBCs) and 8 mg/dL protein per 1,000 RBCs/µL',
          isCorrect: false,
          rationale:
            'Check the denominators: 1 WBC per 700 RBCs and 8 mg/dL protein per 10,000 RBCs/µL (Henry).',
        },
        {
          id: 'D',
          text: 'No correction is needed because 3% acetic acid with methylene blue lyses WBCs instead of RBCs',
          isCorrect: false,
          rationale:
            '3% acetic acid with methylene blue lyses RBCs so WBCs can be counted, and traumatic tap corrections subtract peripheral blood WBCs and protein.',
        },
      ],
    },
    {
      id: 'cm-q-28',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A young adult with suspected Multiple Sclerosis undergoes CSF protein electrophoresis (normal adult protein 15–45 mg/dL; infants up to 150 mg/dL; premature up to 500 mg/dL). Trichloroacetic acid (TCA) and Coomassie Brilliant Blue measure total protein, and serum + CSF indices are calculated.',
      labValues: [
        { label: 'CSF/Serum Albumin Index', value: '6.5', refRange: '<9 normal; 100 complete BBB damage', flag: 'N' },
        { label: 'IgG Index', value: '1.15', refRange: '<0.77 normal; >0.77 CNS IgG / MS', flag: 'H' },
        { label: 'CSF Electrophoresis', value: '≥2 oligoclonal bands (CSF only)', refRange: 'Absent in serum', flag: 'H' },
      ],
      question: 'Which interpretation of these CSF proteins and indices strictly matches the lecture notes?',
      options: [
        {
          id: 'A',
          text: 'Albumin Index <9 shows complete BBB damage; IgM and fibrinogen are major normal CSF fractions',
          isCorrect: false,
          rationale:
            'Albumin Index <9 is normal (>9 = BBB damage, 100 = complete BBB damage). IgM, fibrinogen, and beta-lipoproteins are too large and NOT present in normal CSF.',
        },
        {
          id: 'B',
          text: 'Pre-albumin is the major CSF protein, and sulfosalicylic acid (SSA) is preferred over TCA because SSA precipitates all globulins directly',
          isCorrect: false,
          rationale:
            'Albumin is major and pre-albumin is 2nd most prevalent. TCA is preferred because it precipitates both albumin and globulins (SSA precipitates albumin only unless sodium sulfate is added).',
        },
        {
          id: 'C',
          text: 'Intact BBB (Albumin Index <9) with CNS IgG synthesis (IgG Index >0.77) and ≥2 CSF-only oligoclonal bands supporting MS; Beta-2 transferrin ("tau") is the CSF-only beta-globulin',
          isCorrect: true,
          rationale:
            'Albumin Index <9 rules out BBB disruption, while IgG Index >0.77 and ≥2 CSF-only oligoclonal bands support Multiple Sclerosis (with MBP monitoring myelin destruction). Beta-2 transferrin ("tau") is found in CSF but not serum.',
        },
        {
          id: 'D',
          text: 'Decreased CSF total protein indicates CNS IgG production and acute bacterial meningitis',
          isCorrect: false,
          rationale:
            'CSF protein decreases in CSF leakage and increases in BBB damage (meningitis/hemorrhage) and CNS Ig production (MS).',
        },
      ],
    },
    {
      id: 'cm-q-29',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A patient with suspected Reye’s syndrome/hepatic coma and an infant with acute meningitis undergo CSF chemistry and LDH isoenzyme analysis (blood glucose drawn 2 hours prior to spinal tap).',
      labValues: [
        { label: 'CSF Glucose', value: '24 mg/dL', refRange: '60–70% of blood (50–80 mg/dL)', flag: 'L' },
        { label: 'CSF Lactate', value: '42 mg/dL', refRange: '10–22 mg/dL (>35 bacterial)', flag: 'H' },
        { label: 'CSF Glutamine', value: '32 mg/dL', refRange: '8–18 mg/dL', flag: 'H' },
        { label: 'CSF LDH Isoenzymes', value: 'LD 5>4>3>2>1', refRange: 'Normal LD 1>2>3>4>5', flag: 'H' },
      ],
      question: 'Which statement accurately interprets these chemistry and LDH isoenzyme results?',
      options: [
        {
          id: 'A',
          text: 'Lactate is directly proportional to CSF glucose and is normal (<22 mg/dL) in bacterial meningitis',
          isCorrect: false,
          rationale:
            'Lactate is INVERSELY proportional to glucose and rises above 35 mg/dL in bacterial meningitis (>25 mg/dL in TB/fungal; normal in viral).',
        },
        {
          id: 'B',
          text: 'LD4 & LD5 come from brain tissue, while LD1 & LD2 come from neutrophils',
          isCorrect: false,
          rationale:
            'It is the reverse: LD1 & LD2 come from brain tissue (normal CSF LDH = LD 1>2>3>4>5), LD2 & LD3 from lymphocytes, and LD4 & LD5 from neutrophils.',
        },
        {
          id: 'C',
          text: 'Glutamine (8–18 mg/dL normal) decreases in coma and Reye’s syndrome',
          isCorrect: false,
          rationale:
            'Glutamine (product of ammonia + alpha-ketoglutarate) INCREASES in coma/disturbance of consciousness and Reye’s syndrome.',
        },
        {
          id: 'D',
          text: 'Decreased glucose + lactate >35 mg/dL + neutrophil-driven LD 5>4>3>2>1 indicate bacterial meningitis, while elevated glutamine (>18 mg/dL) fits coma/Reye’s syndrome',
          isCorrect: true,
          rationale:
            'Bacterial meningitis lowers CSF glucose (<60–70% of blood drawn 2 hr prior), elevates lactate >35 mg/dL, and shifts LDH from normal 1>2>3>4>5 (and neurological 2>1>3>4>5) to neutrophil-rich 5>4>3>2>1. High glutamine marks coma and Reye’s syndrome.',
        },
      ],
    },
    {
      id: 'cm-q-30',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A patient presents with subacute meningitis. CSF demonstrates elevated lymphocytes and monocytes, elevated protein, decreased glucose, elevated lactate (>25 mg/dL), and a classic starburst Gram stain with an unstained capsule against a black background on India ink.',
      labValues: [
        { label: 'WBC Differential', value: '↑ Lymphocytes & Monocytes', refRange: 'Adult 70% Lymph : 30% Mono', flag: 'H' },
        { label: 'CSF Protein / Glucose / Lactate', value: '↑ Protein / ↓ Glucose / >25 Lactate', refRange: 'Normal lactate 10–22 mg/dL', flag: 'H' },
        { label: 'India Ink & Gram Stain', value: 'Unstained capsule; starburst pattern', refRange: 'Negative', flag: 'H' },
      ],
      question: 'Which meningitis profile matches these findings (vs. viral and tubercular meningitis)?',
      options: [
        {
          id: 'A',
          text: 'Fungal meningitis due to Cryptococcus neoformans (viral meningitis has normal glucose & normal lactate; tubercular shows (+) AFB and a pellicle clot after 12–24 hr refrigeration)',
          isCorrect: true,
          rationale:
            'Cryptococcus neoformans causes fungal meningitis (↑ lymphs/monos, ↑ protein, ↓ glucose, ↑ lactate >25 mg/dL, classic starburst Gram stain, unstained capsule on India ink). Viral (Enteroviruses) keeps glucose & lactate normal, and TB produces (+) AFB + weblike pellicle clot on 12–24 hr refrigeration.',
        },
        {
          id: 'B',
          text: 'Viral meningitis due to Enteroviruses (Poliovirus, Echovirus, Coxsackievirus)',
          isCorrect: false,
          rationale:
            'Viral meningitis elevates lymphocytes and protein while keeping CSF glucose and lactate NORMAL.',
        },
        {
          id: 'C',
          text: 'Tubercular meningitis due to Mycobacterium tuberculosis',
          isCorrect: false,
          rationale:
            'TB meningitis shares ↑ lymphs/monos, ↑ protein, ↓ glucose, and ↑ lactate (>25 mg/dL), but is distinguished by (+) AFB and a weblike pellicle clot after 12–24 hr refrigeration—not India ink halo or starburst pattern.',
        },
        {
          id: 'D',
          text: 'Acute bacterial meningitis due to Streptococcus pneumoniae',
          isCorrect: false,
          rationale:
            'Bacterial meningitis is neutrophil-predominant with lactate >35 mg/dL and does not show an unstained yeast capsule on India ink.',
        },
      ],
    },
    {
      id: 'cm-q-31',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A microbiology laboratory screens CSF for bacterial meningitis using the Limulus Lysate Test alongside syphilis serology.',
      question:
        'True or False: The Limulus Lysate Test uses horseshoe crab blood (hemocyanin/copper) amoebocyte lysate to detect Gram-negative bacterial endotoxin via clumping/clot formation, and VDRL is recommended by the CDC for neurosyphilis.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True: horseshoe crab amoebocytes release lysate causing (+) clumping/clot formation in the presence of Gram-negative endotoxin in body fluids/surgical instruments, and CDC recommends VDRL for neurosyphilis.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'Both statements match the serology and Limulus Lysate notes verbatim.',
        },
      ],
    },
    {
      id: 'cm-q-32',
      lessonId: 'cm-urine-crystals',
      vignette:
        'Match the primary bacterial meningitis pathogen by patient age group from the CSF lecture notes: Patient 1 is a 2-week-old neonate (Birth–1 mo), Patient 2 is a 3-year-old child (1 mo–5 yrs), Patient 3 is a 20-year-old adult (5–29 yrs), and Patient 4 is a 55-year-old adult (>29 yrs).',
      question: 'Which age-to-organism sequence is completely accurate?',
      options: [
        {
          id: 'A',
          text: 'Birth–1 mo: Neisseria meningitidis; 1 mo–5 yrs: S. pneumoniae; 5–29 yrs: S. agalactiae; >29 yrs: H. influenzae',
          isCorrect: false,
          rationale:
            'All four age groups are mismatched here.',
        },
        {
          id: 'B',
          text: 'Birth–1 mo: Streptococcus agalactiae & Gram (-) rods; 1 mo–5 yrs: Haemophilus influenzae; 5–29 yrs: Neisseria meningitidis; >29 yrs: Streptococcus pneumoniae (Listeria monocytogenes in infants/elderly/immunocompromised)',
          isCorrect: true,
          rationale:
            'Exact age-specific agents: Birth–1 mo = Streptococcus agalactiae & Gram (-) rods; 1 mo–5 yrs = Haemophilus influenzae; 5–29 yrs = Neisseria meningitidis; >29 yrs = Streptococcus pneumoniae; Listeria monocytogenes affects infants, elderly, and immunocompromised hosts.',
        },
        {
          id: 'C',
          text: 'Birth–1 mo: Haemophilus influenzae; 1 mo–5 yrs: Listeria monocytogenes; 5–29 yrs: Streptococcus pneumoniae; >29 yrs: Neisseria meningitidis',
          isCorrect: false,
          rationale:
            'H. influenzae predominates in 1 mo–5 yrs, N. meningitidis in 5–29 yrs, and S. pneumoniae in >29 yrs.',
        },
        {
          id: 'D',
          text: 'Birth–1 mo: Enteroviruses; 1 mo–5 yrs: Cryptococcus neoformans; 5–29 yrs: Streptococcus agalactiae; >29 yrs: Mycobacterium tuberculosis',
          isCorrect: false,
          rationale:
            'Enteroviruses, Cryptococcus, and M. tuberculosis are viral, fungal, and tubercular agents rather than the age-specific bacterial meningitis table.',
        },
      ],
    },
  ],
};
