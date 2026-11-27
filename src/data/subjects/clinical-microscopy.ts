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
        'A 67-year-old man presents with bone pain, normocytic anemia, and mild renal insufficiency. Routine urinalysis is performed on a fresh random specimen using a commercial reagent strip and a 3% sulfosalicylic acid (SSA) confirmatory test.',
      labValues: [
        { label: 'Urine Dipstick Protein', value: 'Negative', refRange: 'Negative', flag: 'N' },
        { label: 'Urine 3% SSA Turbidity', value: '3+ (heavy precipitate)', refRange: 'Negative', flag: 'H' },
        { label: 'Dipstick Specific Gravity', value: '1.015', refRange: '1.005–1.030', flag: 'N' },
        { label: 'Serum Total Protein', value: '10.8 g/dL', refRange: '6.0–8.0 g/dL', flag: 'H' },
      ],
      question: 'Which substance most likely explains the discrepancy between the negative dipstick protein and 3+ SSA test?',
      options: [
        {
          id: 'A',
          text: 'Radiopaque contrast media',
          isCorrect: false,
          rationale:
            'Radiopaque contrast media can cause a false-positive SSA reaction and markedly elevate refractometer SG (>1.040), but it would not explain hyperproteinemia (10.8 g/dL) with bone pain and anemia.',
        },
        {
          id: 'B',
          text: 'Bence Jones protein (monoclonal immunoglobulin light chains)',
          isCorrect: true,
          rationale:
            'The dipstick protein pad (tetrabromophenol blue) is primarily sensitive to albumin and fails to detect free immunoglobulin light chains. SSA precipitates all proteins non-selectively, yielding a 3+ reaction.',
        },
        {
          id: 'C',
          text: 'High urine pH neutralizing the dipstick buffer',
          isCorrect: false,
          rationale:
            'Highly alkaline urine overwhelms the acid buffer on the protein pad and causes a FALSE-POSITIVE dipstick protein, not a false negative.',
        },
        {
          id: 'D',
          text: 'Tamm-Horsfall mucoprotein excess',
          isCorrect: false,
          rationale:
            'Tamm-Horsfall mucoprotein is secreted in small physiologic amounts into the tubules and does not produce 3+ SSA precipitation with a serum total protein of 10.8 g/dL.',
        },
      ],
    },
    {
      id: 'cm-q-02',
      lessonId: 'cm-dipstick-chemistry',
      vignette:
        'A 28-year-old marathon runner collapses at the finish line and submits a dark red-brown urine specimen. The urine is centrifuged immediately, and the supernatant remains clear red-brown. Microscopic sediment shows almost no intact erythrocytes.',
      labValues: [
        { label: 'Dipstick Blood', value: '4+ (uniform green)', refRange: 'Negative', flag: 'H' },
        { label: 'Sediment RBCs', value: '0–2 /HPF', refRange: '0–2 /HPF', flag: 'N' },
        { label: 'Serum Creatine Kinase (CK)', value: '28,500 U/L', refRange: '30–200 U/L', flag: 'H' },
        { label: 'Serum Haptoglobin', value: '115 mg/dL', refRange: '30–200 mg/dL', flag: 'N' },
      ],
      question: 'What is the most likely cause of the 4+ urine blood reaction?',
      options: [
        {
          id: 'A',
          text: 'Intravascular hemolysis with hemoglobinuria',
          isCorrect: false,
          rationale:
            'Intravascular hemolysis depletes serum haptoglobin (<30 mg/dL) as free hemoglobin binds haptoglobin, whereas here haptoglobin is normal and CK is massively elevated.',
        },
        {
          id: 'B',
          text: 'Acute post-streptococcal glomerulonephritis',
          isCorrect: false,
          rationale:
            'Glomerulonephritis presents with dysmorphic RBCs and RBC casts in the sediment and a speckled (not uniform) blood pad prior to lysis.',
        },
        {
          id: 'C',
          text: 'Myoglobinuria secondary to exertional rhabdomyolysis',
          isCorrect: true,
          rationale:
            'Both hemoglobin and myoglobin possess heme pseudoperoxidase activity that produces a uniform 4+ green dipstick reaction without sediment RBCs. Massive CK elevation with normal serum haptoglobin confirms rhabdomyolysis/myoglobinuria over intravascular hemolysis.',
        },
        {
          id: 'D',
          text: 'False-positive blood due to ascorbic acid interference',
          isCorrect: false,
          rationale:
            'Ascorbic acid causes a false-NEGATIVE blood reaction on the reagent strip, never a false positive.',
        },
      ],
    },
    {
      id: 'cm-q-03',
      lessonId: 'cm-urine-casts',
      vignette:
        'A 14-year-old boy develops periorbital edema, dark "cola-colored" urine, and hypertension 2 weeks after an untreated pharyngeal infection. Urine sediment microscopy is performed under low illumination.',
      labValues: [
        { label: 'Dipstick Blood', value: '3+', refRange: 'Negative', flag: 'H' },
        { label: 'Dipstick Protein', value: '2+ (100 mg/dL)', refRange: 'Negative', flag: 'H' },
        { label: 'Sediment RBCs', value: '30–50 /HPF (many dysmorphic)', refRange: '0–2 /HPF', flag: 'H' },
        { label: 'Sediment Casts', value: '3–5 RBC casts /LPF', refRange: 'None', flag: 'H' },
      ],
      question: 'Which structure and diagnosis are established by the presence of RBC casts and dysmorphic RBCs?',
      options: [
        {
          id: 'A',
          text: 'Glomerular bleeding consistent with acute glomerulonephritis',
          isCorrect: true,
          rationale:
            'RBCs passing through damaged glomerular basement membranes become dysmorphic and become embedded in Tamm-Horsfall mucoprotein within the distal tubules, forming pathognomonic RBC casts.',
        },
        {
          id: 'B',
          text: 'Lower urinary tract hemorrhagic cystitis',
          isCorrect: false,
          rationale:
            'Cystitis produces isomorphic (normal-shaped) RBCs without casts because bleeding occurs distal to the renal tubules.',
        },
        {
          id: 'C',
          text: 'Nephrotic syndrome with minimal change disease',
          isCorrect: false,
          rationale:
            'Nephrotic syndrome features heavy proteinuria (>3.5 g/day), oval fat bodies, and fatty casts rather than active hematuria with RBC casts.',
        },
        {
          id: 'D',
          text: 'Acute bacterial pyelonephritis',
          isCorrect: false,
          rationale:
            'Pyelonephritis is characterized by WBC casts, bacteriuria, and positive leukocyte esterase/nitrite rather than predominantly RBC casts.',
        },
      ],
    },
    {
      id: 'cm-q-04',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A 34-year-old man is brought to the emergency department obtunded after ingesting an unknown sweet-tasting automotive fluid. Arterial blood gas shows severe metabolic acidosis with an elevated anion gap and osmolar gap. Urine sediment microscopy reveals abundant colorless dumbbell- and envelope-shaped crystals.',
      labValues: [
        { label: 'Urine pH', value: '5.5', refRange: '4.5–8.0', flag: 'N' },
        { label: 'Anion Gap', value: '28 mEq/L', refRange: '8–16 mEq/L', flag: 'H' },
        { label: 'Osmolar Gap', value: '42 mOsm/kg', refRange: '<10 mOsm/kg', flag: 'H' },
      ],
      question: 'What are the observed urine crystals, and which toxic ingestion do they support?',
      options: [
        {
          id: 'A',
          text: 'Triple phosphate (struvite) crystals from methanol poisoning',
          isCorrect: false,
          rationale:
            'Triple phosphate forms coffin-lid prisms in alkaline urine (pH > 7.0), whereas methanol produces formic acid without calcium oxalate crystalluria.',
        },
        {
          id: 'B',
          text: 'Cystine crystals from isopropanol ingestion',
          isCorrect: false,
          rationale:
            'Cystine forms hexagonal plates in inherited cystinuria; isopropanol causes ketosis without metabolic acidosis or crystalluria.',
        },
        {
          id: 'C',
          text: 'Ammonium biurate crystals from salicylate overdose',
          isCorrect: false,
          rationale:
            'Ammonium biurate appears as yellow-brown "thorny apples" in old alkaline urine and is unrelated to high osmolar-gap ethylene glycol ingestion.',
        },
        {
          id: 'D',
          text: 'Calcium oxalate (monohydrate dumbbells & dihydrate envelopes) from ethylene glycol poisoning',
          isCorrect: true,
          rationale:
            'Ethylene glycol is metabolized by alcohol dehydrogenase to glycolic and oxalic acids, causing high-anion-gap metabolic acidosis and precipitation of calcium oxalate monohydrate (dumbbells) and dihydrate (envelopes) in renal tubules.',
        },
      ],
    },
    {
      id: 'cm-q-05',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A 52-year-old woman with recurrent flank pain and a staghorn renal calculus submits a cloudy, foul-smelling urine specimen. The dipstick shows a pH of 8.5, positive nitrite, and positive leukocyte esterase. Urine sediment shows numerous colorless prisms resembling coffin lids.',
      labValues: [
        { label: 'Urine pH', value: '8.5', refRange: '4.5–8.0', flag: 'H' },
        { label: 'Dipstick Nitrite', value: 'Positive', refRange: 'Negative', flag: 'H' },
        { label: 'Dipstick Leukocyte Esterase', value: '3+', refRange: 'Negative', flag: 'H' },
      ],
      question: 'Identify the crystals and the most likely causative organism driving the high urine pH.',
      options: [
        {
          id: 'A',
          text: 'Uric acid crystals driven by Escherichia coli',
          isCorrect: false,
          rationale:
            'Uric acid crystals form in acidic urine (pH < 5.5) as yellow-brown rhombic/rosette forms, and E. coli is urease-negative.',
        },
        {
          id: 'B',
          text: 'Triple phosphate (magnesium ammonium phosphate) crystals driven by urease-producing Proteus mirabilis',
          isCorrect: true,
          rationale:
            'Urease-producing bacteria such as Proteus mirabilis hydrolyze urea into ammonia, alkalinizing urine (pH > 8.0) and precipitating magnesium ammonium phosphate ("coffin-lid" triple phosphate) stones.',
        },
        {
          id: 'C',
          text: 'Calcium carbonate crystals driven by Enterococcus faecalis',
          isCorrect: false,
          rationale:
            'Calcium carbonate appears as small dumbbells/spheres that effervesce with acetic acid, and Enterococcus does not reduce nitrate or produce coffin-lid prisms.',
        },
        {
          id: 'D',
          text: 'Leucine crystals driven by Pseudomonas aeruginosa',
          isCorrect: false,
          rationale:
            'Leucine forms concentric yellow-brown spheres in acidic urine during severe liver failure, not colorless coffin-lid prisms in alkaline urine.',
        },
      ],
    },
    {
      id: 'cm-q-06',
      lessonId: 'cm-dipstick-chemistry',
      vignette:
        'A 56-year-old man with poorly controlled diabetes mellitus and diabetic nephropathy has a random urine specific gravity measured by both a reagent strip and an optical refractometer. The laboratory technologist performs the required refractometer correction using 0.004 per 1 g/dL protein and 0.004 per 1 g/dL glucose.',
      labValues: [
        { label: 'Refractometer Specific Gravity', value: '1.034', refRange: '1.005–1.030', flag: 'H' },
        { label: 'Dipstick Specific Gravity', value: '1.018', refRange: '1.005–1.030', flag: 'N' },
        { label: 'Urine Glucose (quantitative)', value: '3.0 g/dL (3,000 mg/dL)', refRange: 'Negative', flag: 'H' },
        { label: 'Urine Protein (quantitative)', value: '1.0 g/dL (1,000 mg/dL)', refRange: 'Negative', flag: 'H' },
      ],
      question: 'What is the corrected refractometer specific gravity for this specimen?',
      options: [
        {
          id: 'A',
          text: '1.018',
          isCorrect: true,
          rationale:
            'Refractometry measures total dissolved solutes, including non-ionic glucose and protein. Subtracting 0.004 × 3.0 g/dL glucose (0.012) and 0.004 × 1.0 g/dL protein (0.004) gives 1.034 − 0.016 = 1.018, which aligns with the ionic dipstick SG.',
        },
        {
          id: 'B',
          text: '1.022',
          isCorrect: false,
          rationale:
            '1.022 only corrects for the 3.0 g/dL glucose (1.034 − 0.012) and omits the 0.004 subtraction required for 1.0 g/dL protein.',
        },
        {
          id: 'C',
          text: '1.030',
          isCorrect: false,
          rationale:
            '1.030 only corrects for the 1.0 g/dL protein (1.034 − 0.004) while ignoring the osmotic/refractive contribution of 3.0 g/dL glucose.',
        },
        {
          id: 'D',
          text: '1.050',
          isCorrect: false,
          rationale:
            'Correction factors must be subtracted—not added—because high-molecular-weight glucose and protein falsely elevate the refractive index.',
        },
      ],
    },
    {
      id: 'cm-q-07',
      lessonId: 'cm-dipstick-chemistry',
      vignette:
        'A 21-year-old woman with type 1 diabetes mellitus is admitted to the ICU in severe diabetic ketoacidosis (DKA) with Kussmaul respirations and hypotension. Point-of-care serum β-hydroxybutyrate is markedly elevated, yet her admission urine dipstick ketone pad reads only "Trace." After 6 hours of IV insulin and fluid resuscitation, her acidosis improves while a repeat urine ketone pad surprisingly increases to "Large (3+)."',
      labValues: [
        { label: 'Venous pH', value: '7.09', refRange: '7.35–7.45', flag: 'L' },
        { label: 'Serum β-Hydroxybutyrate', value: '7.4 mmol/L', refRange: '<0.6 mmol/L', flag: 'H' },
        { label: 'Admission Urine Dipstick Ketones', value: 'Trace', refRange: 'Negative', flag: 'H' },
        { label: '6-Hour Post-Treatment Urine Ketones', value: 'Large (3+)', refRange: 'Negative', flag: 'H' },
      ],
      question: 'Why did the urine reagent strip appear paradoxically higher after clinical improvement began?',
      options: [
        {
          id: 'A',
          text: 'Insulin therapy stimulated hepatic ketogenesis and worsened ketoacidosis',
          isCorrect: false,
          rationale:
            'Insulin suppresses lipolysis and hepatic ketogenesis; the rise in dipstick reactivity reflects a redox shift during recovery rather than worsening DKA.',
        },
        {
          id: 'B',
          text: 'Sodium nitroprusside reacts exclusively with β-hydroxybutyrate as renal perfusion improves',
          isCorrect: false,
          rationale:
            'Sodium nitroprusside does NOT react with β-hydroxybutyrate at all; it reacts primarily with acetoacetate (and weakly with acetone when glycine is present).',
        },
        {
          id: 'C',
          text: 'Elevated urine glucose interfered with the nitroprusside glycine buffer',
          isCorrect: false,
          rationale:
            'Glucosuria does not inhibit the nitroprusside ketone pad; false-positive ketones can occur with sulfhydryl drugs (e.g., captopril, N-acetylcysteine), not glucose.',
        },
        {
          id: 'D',
          text: 'The nitroprusside pad detects acetoacetate/acetone but misses β-hydroxybutyrate, which oxidizes back to acetoacetate during recovery',
          isCorrect: true,
          rationale:
            'Severe tissue hypoxia and high NADH/NAD+ ratios in untreated DKA drive equilibrium toward β-hydroxybutyrate, which is invisible to the nitroprusside dipstick. As perfusion and insulin therapy restore oxidative metabolism, β-hydroxybutyrate converts to acetoacetate, making the urine dipstick read stronger.',
        },
      ],
    },
    {
      id: 'cm-q-08',
      lessonId: 'cm-urine-casts',
      vignette:
        'A 29-year-old woman presents with fever (39.2°C), chills, right costovertebral angle (CVA) tenderness, and dysuria. A clean-catch midstream urine is cloudy and foul-smelling. Microscopic sediment examination is performed.',
      labValues: [
        { label: 'Dipstick Leukocyte Esterase', value: '3+', refRange: 'Negative', flag: 'H' },
        { label: 'Dipstick Nitrite', value: 'Positive', refRange: 'Negative', flag: 'H' },
        { label: 'Sediment WBCs', value: '45–60 /HPF (clumps)', refRange: '0–5 /HPF', flag: 'H' },
        { label: 'Sediment Casts', value: '4–6 WBC casts /LPF', refRange: 'None', flag: 'H' },
      ],
      question: 'Which clinical diagnosis is specifically localized to the upper urinary tract by the presence of WBC casts?',
      options: [
        {
          id: 'A',
          text: 'Uncomplicated lower-tract cystitis',
          isCorrect: false,
          rationale:
            'Cystitis causes pyuria and bacteriuria without WBC casts because inflammation is confined to the bladder mucosa below the renal tubules.',
        },
        {
          id: 'B',
          text: 'Nephrotic syndrome',
          isCorrect: false,
          rationale:
            'Nephrotic syndrome is characterized by heavy proteinuria (>3.5 g/day), oval fat bodies, and fatty casts rather than pyuria and WBC casts.',
        },
        {
          id: 'C',
          text: 'Acute bacterial pyelonephritis',
          isCorrect: true,
          rationale:
            'WBC casts form only when neutrophils enter the distal tubules/collecting ducts and become trapped in Tamm-Horsfall mucoprotein, localizing infection/inflammation to the renal parenchyma (pyelonephritis or acute interstitial nephritis).',
        },
        {
          id: 'D',
          text: 'Vaginal contamination of the urine specimen',
          isCorrect: false,
          rationale:
            'Vaginal contamination introduces squamous epithelial cells, free WBCs, and mixed bacteria, never true renal tubular WBC casts.',
        },
      ],
    },
    {
      id: 'cm-q-09',
      lessonId: 'cm-urine-casts',
      vignette:
        'A 42-year-old man presents with generalized anasarca, periorbital puffiness, hypoalbuminemia, and hyperlipidemia. A 24-hour urine collection demonstrates 6.8 g of protein. Brightfield microscopy of the sediment shows renal tubular epithelial cells packed with refractile lipid droplets.',
      labValues: [
        { label: 'Dipstick Protein', value: '4+ (>500 mg/dL)', refRange: 'Negative', flag: 'H' },
        { label: 'Serum Albumin', value: '1.9 g/dL', refRange: '3.5–5.0 g/dL', flag: 'L' },
        { label: 'Serum Total Cholesterol', value: '345 mg/dL', refRange: '<200 mg/dL', flag: 'H' },
        { label: 'Polarized Microscopy', value: 'Symmetrical bright cross pattern', refRange: 'None', flag: 'H' },
      ],
      question: 'What are these lipid-laden structures, and what polarized light pattern confirms them?',
      options: [
        {
          id: 'A',
          text: 'Oval fat bodies exhibiting "Maltese cross" birefringence',
          isCorrect: true,
          rationale:
            'In nephrotic syndrome, filtered lipoproteins are reabsorbed by renal tubular epithelial cells to form oval fat bodies and fatty casts. Under polarized light, cholesterol esters produce a characteristic symmetrical "Maltese cross" interference pattern.',
        },
        {
          id: 'B',
          text: 'Glitter cells exhibiting Brownian movement',
          isCorrect: false,
          rationale:
            'Glitter cells are swollen neutrophils with cytoplasmic granule movement seen in hypotonic urine (SG < 1.010); they do not contain cholesterol esters or produce Maltese crosses.',
        },
        {
          id: 'C',
          text: 'Clue cells studded with Gardnerella vaginalis',
          isCorrect: false,
          rationale:
            'Clue cells are squamous epithelial cells coated with coccobacilli in bacterial vaginosis and are non-birefringent under polarized light.',
        },
        {
          id: 'D',
          text: 'Broad waxy casts indicating end-stage tubular stasis',
          isCorrect: false,
          rationale:
            'Waxy casts are homogeneous, high-refractile, cracked-margin casts lacking birefringent cholesterol droplets.',
        },
      ],
    },
    {
      id: 'cm-q-10',
      lessonId: 'cm-urine-casts',
      vignette:
        'A 64-year-old man develops acute oliguria and rising serum creatinine 48 hours after prolonged intraoperative hypotension and aminoglycoside therapy. Fractional excretion of sodium (FENa) is 3.4%, and urine sediment shows abundant dark brown granular casts alongside free renal tubular epithelial (RTE) cells.',
      labValues: [
        { label: 'Serum Creatinine', value: '4.1 mg/dL', refRange: '0.7–1.3 mg/dL', flag: 'H' },
        { label: 'Dipstick Specific Gravity', value: '1.010', refRange: '1.005–1.030', flag: 'N' },
        { label: 'Sediment Casts', value: '5–10 muddy brown granular & RTE casts /LPF', refRange: 'None', flag: 'H' },
      ],
      question: 'Which pathophysiologic process is confirmed by muddy brown granular casts and RTE cell casts?',
      options: [
        {
          id: 'A',
          text: 'Prerenal azotemia from reversible dehydration',
          isCorrect: false,
          rationale:
            'Prerenal azotemia presents with concentrated urine (high SG > 1.020), FENa < 1%, and only occasional hyaline casts without tubular epithelial sloughing.',
        },
        {
          id: 'B',
          text: 'Acute tubular necrosis (ATN) with sloughing of necrotic tubular epithelium',
          isCorrect: true,
          rationale:
            'Ischemia and nephrotoxins (such as aminoglycosides) cause necrosis and sloughing of RTE cells into Tamm-Horsfall matrix, forming RTE cell casts and degenerating "muddy brown" granular casts along with isosthenuria (SG 1.010).',
        },
        {
          id: 'C',
          text: 'Post-streptococcal acute glomerulonephritis',
          isCorrect: false,
          rationale:
            'Acute glomerulonephritis is marked by dysmorphic RBCs and RBC casts rather than sloughed RTE cells and muddy brown casts.',
        },
        {
          id: 'D',
          text: 'Physiologic exercise-induced proteinuria',
          isCorrect: false,
          rationale:
            'Strenuous exercise causes transient hyaline and occasional fine granular casts with normal renal function, not muddy brown RTE casts with oliguric renal failure.',
        },
      ],
    },
    {
      id: 'cm-q-11',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A 58-year-old man presents with an acutely swollen, erythematous, intensely painful first metatarsophalangeal joint. Arthrocentesis yields turbid yellow synovial fluid with 48,000 WBCs/µL (90% neutrophils). Wet-mount examination under compensated polarized light microscopy reveals intracellular and extracellular needle-shaped crystals.',
      labValues: [
        { label: 'Synovial Fluid WBC', value: '48,000 /µL', refRange: '<200 /µL', flag: 'H' },
        { label: 'Crystal Morphology', value: 'Sharp needle-shaped', refRange: 'None', flag: 'H' },
        { label: 'Compensated Polarized Light', value: 'Yellow when parallel to slow axis; blue when perpendicular', refRange: 'None', flag: 'H' },
      ],
      question: 'Identify the crystal and its birefringence property.',
      options: [
        {
          id: 'A',
          text: 'Calcium pyrophosphate dihydrate (CPPD); strongly positively birefringent',
          isCorrect: false,
          rationale:
            'CPPD crystals (pseudogout) are rhomboid/rod-shaped and weakly POSITIVELY birefringent—appearing blue when parallel and yellow when perpendicular to the compensator slow axis.',
        },
        {
          id: 'B',
          text: 'Cholesterol crystals; notched plates with negative birefringence',
          isCorrect: false,
          rationale:
            'Cholesterol crystals appear as flat rectangular notched plates in chronic effusions/nephrotic urine, not intracellular needles.',
        },
        {
          id: 'C',
          text: 'Monosodium urate (MSU); strongly negatively birefringent',
          isCorrect: true,
          rationale:
            'Monosodium urate needles in acute gout are strongly NEGATIVELY birefringent under compensated polarized light, appearing yellow when aligned parallel to the slow vibration axis and blue when perpendicular.',
        },
        {
          id: 'D',
          text: 'Calcium oxalate dihydrate; octahedral envelopes with no birefringence',
          isCorrect: false,
          rationale:
            'Calcium oxalate forms octahedral envelopes/dumbbells rather than sharp phagocytosed needles in podagra.',
        },
      ],
    },
    {
      id: 'cm-q-12',
      lessonId: 'cm-urine-crystals',
      vignette:
        'A 19-year-old man is evaluated for recurrent bilateral renal calculi since childhood. Freshly voided acidic urine demonstrates numerous flat, colorless, uniform hexagonal plates. A confirmatory chemical screening test on the urine turns cherry-red after addition of sodium cyanide and sodium nitroprusside.',
      labValues: [
        { label: 'Urine pH', value: '5.5', refRange: '4.5–8.0', flag: 'N' },
        { label: 'Cyanide-Nitroprusside Test', value: 'Positive (cherry-red)', refRange: 'Negative', flag: 'H' },
        { label: 'Polarized Light Microscopy', value: 'Weakly/non-birefringent thin plates', refRange: 'None', flag: 'N' },
      ],
      question: 'Which crystal is present, and how is it reliably distinguished from hexagonal uric acid crystals?',
      options: [
        {
          id: 'A',
          text: 'Tyrosine crystals; distinguished by dissolving in acetic acid',
          isCorrect: false,
          rationale:
            'Tyrosine forms fine silky yellow-brown needles arranged in sheaves in severe liver disease, not colorless hexagonal plates.',
        },
        {
          id: 'B',
          text: 'Triple phosphate crystals; distinguished by their alkaline urine pH',
          isCorrect: false,
          rationale:
            'Triple phosphate forms three-dimensional "coffin-lid" prisms in alkaline urine (pH > 7.0) and is cyanide-nitroprusside negative.',
        },
        {
          id: 'C',
          text: 'Leucine crystals; distinguished by concentric radial striations',
          isCorrect: false,
          rationale:
            'Leucine appears as yellow-brown concentric spheres in hepatic failure rather than colorless hexagonal plates.',
        },
        {
          id: 'D',
          text: 'Cystine crystals; distinguished by colorless uniform hexagons and positive cyanide-nitroprusside test',
          isCorrect: true,
          rationale:
            'Cystinuria causes defective renal tubular reabsorption of dibasic amino acids, precipitating colorless hexagonal cystine plates in acidic urine. Unlike amber, pleomorphic, strongly birefringent uric acid, cystine gives a positive red-purple cyanide-nitroprusside reaction (due to free sulfhydryl groups).',
        },
      ],
    },
  ],
};
