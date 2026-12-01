import type { SubjectModule } from '../types';

export const uploadedPdfSynovialSubject: SubjectModule = {
  meta: {
    id: 'uploaded-pdf-synovial',
    name: 'Synovial Fluid & Joint Disorders',
    shortCode: 'Uploaded PDF',
    tagline: 'Arthrocentesis, Viscosity/Mucin Clot, Cells, Crystals & Joint Groups I–IV (Lovendino AUBF Notes)',
    accent: 'sky',
    examFocus: 'Tubes & anticoagulants, acetic-acid clot warning, MSU vs. CPPD polarization & Group I–IV classification',
  },
  lessons: [
    {
      id: 'up-synovial-fluid',
      title: 'Synovial Fluid, Joint Disorders & Crystals',
      estimatedMinutes: 18,
      feynmanSummary:
        'Synovial fluid (from the Latin word for "egg") cushions movable diarthroses like egg white between cartilage surfaces. Because synoviocytes pack it with hyaluronic acid, healthy joint fluid stretches into a 4–6 cm string, carries almost no cells (<200 WBCs/µL), and never clots—so a watery, cloudy, blood-stained, or crystal-loaded joint aspirate immediately tells you which joint group you are dealing with.',
      labPrinciple:
        'Collected by arthrocentesis (normal ~3.5 mL vs. >25 mL in inflammation; normal synovial fluid does not clot, though diseased joints may). Distribute tubes carefully: Microbiology = sodium heparin; Hematology = sodium heparin or liquid EDTA (NEVER use powdered anticoagulants or lithium heparin because they interfere with crystal identification); Chemistry = nonanticoagulant; Glucose = sodium fluoride. Normal viscosity forms a 4–6 cm string; the Ropes/Mucin clot test (Hyaluronate Polymerization Test) uses 2–5% acetic acid (Strasinger 5th/6th ed: Good = solid clot, Fair = soft clot, Low = friable clot, Poor = no clot; 3rd ed: Poor = friable, Very Poor = no clot). For WBC counts (most frequent count; normal WBC <200/µL, RBC <2,000/µL; normal diff <65% monocytes/macrophages, <25% neutrophils [>25% suggests sepsis], <15% lymphocytes), use NSS with methylene blue, 0.3% hypotonic saline, or saline with saponin—NEVER use acetic acid as diluting fluid because it causes clot formation. Treat viscous specimens with a pinch of hyaluronidase per 0.5 mL fluid or 1 drop 0.05% hyaluronidase in phosphate buffer per mL (incubate at 37°C for 5 min). Chemistry: 8-hr fasting blood − SF glucose <10 mg/dL normal (difference widens in infection), lactate <250 mg/dL (↑ in infection), protein <3 g/dL (↑ in inflammatory/hemorrhagic), uric acid = blood (↑ in gout). Micro/Serology: Staphylococcus aureus (#1), Streptococcus, Haemophilus influenzae, Neisseria gonorrhoeae; SLE/RA autoantibodies and Borrelia burgdorferi (Lyme).',
      clinicalCorrelation:
        'Color/clarity clues: colorless to pale yellow = normal, deeper yellow = inflammation, greenish tinge = bacterial infection, red = traumatic tap/hemorrhagic arthritis, milky = crystals. Cells & inclusions: LE cell (neutrophil with ingested round body → SLE), Reiter cell (vacuolated macrophage with ingested neutrophils → Reiter syndrome/nonspecific inflammation), RA cell/ragocyte (neutrophil with dark cytoplasmic immune-complex granules → RA), Cartilage cells (large multinucleated → OA), Rice bodies (macroscopically resemble polished rice, collagen + fibrin → TB, septic & RA), Fat droplets (Sudan stain+ → trauma/chronic inflammation), and Hemosiderin inclusions (pigmented villonodular synovitis). Polarizing microscopy detects presence of birefringence; compensated polarizing microscopy (red compensator between crystals and analyzer) distinguishes crystal identity: Monosodium urate (MSU; gout) = needles, negative birefringence (yellow when aligned parallel to slow ray); Calcium pyrophosphate (CPPD; pseudogout) = rhombic squares/rods, positive birefringence (blue parallel to slow ray); Cholesterol = notched rhombic plates, negative; Corticosteroid = flat variable plates, + and −; Calcium oxalate = envelopes, negative (renal dialysis); Apatite (CaPO4) = small particles needing EM, no birefringence (OA). Joint disorder groups: I Non-inflammatory (OA: clear yellow, good viscosity, WBC <1,000/µL, PMNs <30%, normal glucose); IIa Inflammatory Immunologic (RA/SLE: cloudy yellow, poor viscosity, WBC 2,000–75,000/µL, PMNs >50%, ↓ glucose, +autoantibodies); IIb Crystal-induced (Gout/Pseudogout: cloudy/milky, low viscosity, WBC up to 100,000/µL, PMNs <70%, ↓ glucose, +crystals); III Septic (cloudy yellow-green, variable viscosity, WBC 50–100,000/µL, PMNs >75%, ↓ glucose, +culture/Gram stain); IV Hemorrhagic (cloudy red, low viscosity, WBC/PMNs = blood, normal glucose, +RBCs).',
      visualSimId: 'body-fluids',
      visualPreset: 'synovial-fluid',
      highYieldPearls: [
        'Tubes & diluents: NEVER use powdered anticoagulants or lithium heparin (interfere with crystals); NEVER use acetic acid as WBC diluting fluid (causes clotting—treat viscous fluid with hyaluronidase).',
        'Ropes/Mucin clot (2–5% acetic acid) tests hyaluronic acid polymerization; normal string length is 4–6 cm.',
        'Compensated polarized light: MSU = needles, negative birefringence (YELLOW parallel to slow ray, Gout); CPPD = rhombic/rods, positive birefringence (BLUE parallel to slow ray, Pseudogout).',
        'Distinct joint cells: LE cell (SLE), Reiter cell (vacuolated macrophage w/ PMNs), RA cell/ragocyte (immune-complex granules), Rice bodies (collagen/fibrin in TB/septic/RA), Hemosiderin (PVNS).',
      ],
    },
  ],
  flashcards: [
    {
      id: 'up-fc-11',
      lessonId: 'up-synovial-fluid',
      front: 'Which anticoagulants and WBC diluting fluids are contraindicated in synovial fluid analysis, and how are viscous samples treated?',
      back: 'Avoid powdered anticoagulants and lithium heparin (interfere with crystal identification); use Na heparin or liquid EDTA instead. NEVER use acetic acid as WBC diluting fluid (causes mucin clot formation); use NSS w/ methylene blue, 0.3% hypotonic saline, or saline w/ saponin, and treat viscous samples with hyaluronidase at 37°C for 5 min.',
      tags: ['synovial-fluid', 'specimen-handling', 'cell-count'],
    },
    {
      id: 'up-fc-12',
      lessonId: 'up-synovial-fluid',
      front: 'Differentiate MSU vs. CPPD crystals under compensated polarized light, plus key synovial inclusions (LE, Reiter, RA, Rice bodies).',
      back: 'MSU (Gout): needle-shaped, negative birefringence (yellow parallel to slow ray). CPPD (Pseudogout): rhombic/rod-shaped, positive birefringence (blue parallel to slow ray). LE cell = neutrophil w/ ingested round body (SLE); Reiter cell = macrophage w/ ingested PMNs; RA cell (ragocyte) = PMN w/ dark immune-complex granules; Rice bodies = collagen/fibrin (TB, septic, RA).',
      tags: ['synovial-fluid', 'crystals', 'birefringence'],
    },
    {
      id: 'up-fc-13',
      lessonId: 'up-synovial-fluid',
      front: 'Compare Joint Disorder Groups I (Non-inflammatory), IIa (Immunologic), IIb (Crystal), III (Septic), and IV (Hemorrhagic).',
      back: 'I OA: clear yellow, good viscosity, WBC <1,000, PMNs <30%, normal glucose. IIa RA/SLE: cloudy yellow, poor viscosity, WBC 2,000–75,000, PMNs >50%, ↓glucose. IIb Gout/CPPD: cloudy/milky, low viscosity, WBC ≤100,000, PMNs <70%, ↓glucose, +crystals. III Septic: yellow-green, WBC 50–100,000, PMNs >75%, ↓glucose, +culture (S. aureus #1). IV Hemorrhagic: red, low viscosity, WBC/PMNs = blood, normal glucose.',
      tags: ['synovial-fluid', 'joint-disorders', 'arthritis'],
    },
  ],
  mcqs: [
    {
      id: 'up-q-13',
      lessonId: 'up-synovial-fluid',
      vignette:
        'A technologist prepares a synovial fluid sample (liquid EDTA tube) for a manual Neubauer WBC count. When 3% acetic acid is added as the diluent, the sample forms a solid mucin clot.',
      labValues: [
        { label: 'Viscosity (String Test)', value: '6 cm string', refRange: '4–6 cm (Normal)', flag: 'N' },
        { label: 'With 3% Acetic Acid', value: 'Mucin clot formed', refRange: 'Clot invalidates cell count', flag: 'H' },
      ],
      question: 'True or False: 3% acetic acid should NOT be used for synovial WBC counts; instead, use NSS with methylene blue (or 0.3% saline) and pretreat viscous samples with hyaluronidase.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Acetic acid precipitates hyaluronic acid into a mucin clot, trapping cells. Use isotonic/hypotonic saline (with methylene blue or saponin) for the WBC count and pretreat viscous fluid with hyaluronidase at 37°C for 5 min.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'Acetic acid only works cleanly as a WBC diluent for non-viscous fluids like CSF; in synovial fluid it polymerizes hyaluronate into a clot and must be avoided.',
        },
      ],
    },
    {
      id: 'up-q-14',
      lessonId: 'up-synovial-fluid',
      vignette:
        'A 58-year-old man presents with an acutely swollen, painful first metatarsophalangeal joint (big toe). Synovial fluid is examined under a compensated polarizing microscope with a red compensator.',
      labValues: [
        { label: 'Crystal Shape', value: 'Fine needles (intracellular)', refRange: 'None', flag: 'H' },
        { label: 'Parallel to Slow Ray', value: 'Yellow', refRange: 'Negative birefringence', flag: 'H' },
        { label: 'Synovial Uric Acid', value: '10.2 mg/dL (equal to blood)', refRange: 'Same as blood (3.5–7.2)', flag: 'H' },
      ],
      question: 'Which crystal and joint condition match this compensated polarized light finding?',
      options: [
        {
          id: 'A',
          text: 'Calcium pyrophosphate dihydrate (CPPD) — Pseudogout',
          isCorrect: false,
          rationale:
            'CPPD crystals are rhombic squares or rods that exhibit POSITIVE birefringence (appearing blue when aligned parallel to the slow ray).',
        },
        {
          id: 'B',
          text: 'Monosodium urate (MSU) — Gout (negative birefringence)',
          isCorrect: true,
          rationale:
            'MSU crystals are needle-shaped with strong negative birefringence—appearing yellow when parallel to the slow vibration axis—classic for gout.',
        },
        {
          id: 'C',
          text: 'Hydroxyapatite — Osteoarthritis',
          isCorrect: false,
          rationale:
            'Apatite (calcium phosphate) crystals are tiny non-birefringent particles requiring electron microscopy.',
        },
        {
          id: 'D',
          text: 'Calcium oxalate — Renal dialysis artifact',
          isCorrect: false,
          rationale:
            'Calcium oxalate crystals appear as envelope-shaped structures rather than needle crystals.',
        },
      ],
    },
    {
      id: 'up-q-15',
      lessonId: 'up-synovial-fluid',
      vignette:
        'A technologist inspects a wet prep and Wright-stained cytospin of synovial fluid from a patient with rheumatoid arthritis (RA). She spots neutrophils packed with dark cytoplasmic granules containing immune complexes, alongside macroscopic bodies resembling polished rice.',
      labValues: [
        { label: 'Synovial Appearance', value: 'Cloudy, yellow', refRange: 'Clear, pale yellow', flag: 'H' },
        { label: 'Synovial WBCs', value: '28,000 /µL (68% PMNs)', refRange: '<200 /µL (<25% PMNs)', flag: 'H' },
        { label: 'Serology', value: 'Autoantibodies positive', refRange: 'Negative', flag: 'H' },
      ],
      question: 'What are these immune-complex-filled neutrophils called, and what is the joint disorder group?',
      options: [
        {
          id: 'A',
          text: 'LE cells; Group I Non-inflammatory disorder',
          isCorrect: false,
          rationale:
            'LE cells (neutrophils with an ingested round nuclear body) are seen in lupus (SLE), and Group I (osteoarthritis) has clear fluid with <1,000 WBCs/µL.',
        },
        {
          id: 'B',
          text: 'Reiter cells; Group IV Hemorrhagic disorder',
          isCorrect: false,
          rationale:
            'Reiter cells are vacuolated macrophages containing ingested neutrophils, whereas hemorrhagic (Group IV) fluid is red with numerous RBCs.',
        },
        {
          id: 'C',
          text: 'RA cells (ragocytes) with rice bodies; Group IIa Inflammatory (Immunologic) disorder',
          isCorrect: true,
          rationale:
            'Ragocytes (RA cells) are neutrophils containing dark immune-complex granules, often accompanied by collagen-and-fibrin rice bodies in Group IIa immunologic inflammatory arthritis (WBC 2,000–75,000/µL, >50% PMNs, poor viscosity).',
        },
        {
          id: 'D',
          text: 'Cartilage cells; Group III Septic arthritis',
          isCorrect: false,
          rationale:
            'Large multinucleated cartilage cells point to osteoarthritis, while Group III septic arthritis requires microbial infection (typically >75% PMNs and positive Gram stain/culture).',
        },
      ],
    },
    {
      id: 'up-q-16',
      lessonId: 'up-synovial-fluid',
      vignette:
        'A patient arrives with an acutely warm, painful knee. Arthrocentesis yields cloudy, yellow-green fluid with markedly elevated WBCs, low synovial glucose compared with 8-hr fasting blood glucose, and Gram-positive cocci in clusters.',
      labValues: [
        { label: 'Appearance', value: 'Cloudy, yellow-green', refRange: 'Clear, pale yellow', flag: 'H' },
        { label: 'WBC Count', value: '82,000 /µL (88% PMNs)', refRange: '<200 /µL (<25% PMNs)', flag: 'H' },
        { label: 'Blood − SF Glucose Difference', value: '52 mg/dL', refRange: '<10 mg/dL (normal)', flag: 'H' },
      ],
      question: 'Which joint disorder group and predominant causative organism fit this presentation?',
      options: [
        {
          id: 'A',
          text: 'Group I Non-inflammatory; Osteoarthritis',
          isCorrect: false,
          rationale:
            'Osteoarthritis gives clear yellow fluid with <1,000 WBCs/µL, <30% neutrophils, and normal glucose.',
        },
        {
          id: 'B',
          text: 'Group IIb Crystal-induced; Monosodium urate',
          isCorrect: false,
          rationale:
            'Crystal arthritis typically yields milky/cloudy fluid with negative Gram stain and diagnostic crystals.',
        },
        {
          id: 'C',
          text: 'Group IV Hemorrhagic; Pigmented villonodular synovitis',
          isCorrect: false,
          rationale:
            'Hemorrhagic joint fluid is cloudy red with RBCs and hemosiderin inclusions rather than yellow-green purulent fluid.',
        },
        {
          id: 'D',
          text: 'Group III Septic; Staphylococcus aureus (most predominant organism)',
          isCorrect: true,
          rationale:
            'Greenish-yellow purulent fluid, WBC 50,000–100,000/µL with >75% neutrophils, widened blood-minus-SF glucose difference (>10 mg/dL), and clustered Gram-positive cocci identify Group III septic arthritis caused by Staphylococcus aureus (#1 overall).',
        },
      ],
    },
    {
      id: 'up-q-21',
      lessonId: 'up-synovial-fluid',
      vignette:
        'A student distributes arthrocentesis fluid into collection tubes and wants to put the Hematology & crystal-identification sample into lithium heparin or powdered EDTA.',
      question: 'True or False: Powdered anticoagulants and lithium heparin are safe and recommended for synovial fluid crystal identification.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'Powdered anticoagulants and lithium heparin form artifacts that mimic or interfere with synovial crystal identification and must NEVER be used.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. Hematology and crystal studies must use sodium heparin or liquid EDTA (Microbiology = sodium heparin; Chemistry = plain nonanticoagulant; Glucose = sodium fluoride).',
        },
      ],
    },
    {
      id: 'up-q-22',
      lessonId: 'up-synovial-fluid',
      vignette:
        'Compensated polarized light microscopy is performed on synovial fluid from an older patient with knee pain (suspected pseudogout).',
      labValues: [
        { label: 'Crystal Shape', value: 'Rhombic squares and rods', refRange: 'None', flag: 'H' },
        { label: 'Parallel to Slow Ray', value: 'Blue', refRange: 'Positive birefringence', flag: 'H' },
      ],
      question: 'True or False: Rhombic squares/rods showing positive birefringence (blue when parallel to the slow ray) identify calcium pyrophosphate (CPPD) crystals in pseudogout.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. CPPD crystals in pseudogout are rhombic squares/rods with positive birefringence—appearing blue when aligned parallel to the slow ray and yellow when perpendicular.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'Blue when parallel to the slow ray (positive birefringence) with rhombic square/rod morphology is classic for CPPD in pseudogout.',
        },
      ],
    },
    {
      id: 'up-q-23',
      lessonId: 'up-synovial-fluid',
      vignette:
        'During routine quality checks in the body fluids section, a technologist tests synovial fluid hyaluronate polymerization using 2–5% acetic acid (Ropes / Mucin clot test).',
      question: 'Under Strasinger 5th & 6th Edition grading, what does a "Good" mucin clot look like?',
      options: [
        {
          id: 'A',
          text: 'No clot forms (clear fluid)',
          isCorrect: false,
          rationale:
            'No clot is graded "Poor" in Strasinger 5th & 6th Ed (or "Very Poor" in 3rd Ed).',
        },
        {
          id: 'B',
          text: 'Friable clot that breaks apart easily',
          isCorrect: false,
          rationale:
            'A friable clot is graded "Low" in Strasinger 5th & 6th Ed (or "Poor" in 3rd Ed).',
        },
        {
          id: 'C',
          text: 'Solid clot (intact hyaluronate polymerization)',
          isCorrect: true,
          rationale:
            'A normal intact hyaluronate sample forms a firm "Solid clot" ("Good" grade; Fair = Soft clot, Low = Friable clot, Poor = No clot).',
        },
        {
          id: 'D',
          text: 'Soft clot with mild turbidity',
          isCorrect: false,
          rationale:
            'A soft clot corresponds to a "Fair" grade rather than "Good".',
        },
      ],
    },
    {
      id: 'up-q-24',
      lessonId: 'up-synovial-fluid',
      vignette:
        'Synovial fluid from a patient with recurrent bloody joint effusions contains clusters of brown pigment inclusions inside synovial cells and numerous intact RBCs without infection.',
      labValues: [
        { label: 'Appearance', value: 'Cloudy, red fluid', refRange: 'Clear pale yellow', flag: 'H' },
        { label: 'Inclusions', value: 'Hemosiderin within synovial cell clusters', refRange: 'Absent', flag: 'H' },
        { label: 'Culture & Gram Stain', value: 'Negative', refRange: 'Negative', flag: 'N' },
      ],
      question: 'Which condition is classically associated with hemosiderin inclusions in synovial cell clusters?',
      options: [
        {
          id: 'A',
          text: 'Reiter syndrome',
          isCorrect: false,
          rationale:
            'Reiter syndrome features Reiter cells (vacuolated macrophages containing ingested neutrophils), not hemosiderin clusters.',
        },
        {
          id: 'B',
          text: 'Systemic lupus erythematosus (SLE)',
          isCorrect: false,
          rationale:
            'SLE features LE cells (neutrophils containing an ingested round nuclear body) and positive autoantibodies.',
        },
        {
          id: 'C',
          text: 'Acute bacterial gout flare',
          isCorrect: false,
          rationale:
            'Gout presents with cloudy/milky Group IIb fluid containing negatively birefringent MSU needles.',
        },
        {
          id: 'D',
          text: 'Pigmented villonodular synovitis (PVNS) with Group IV hemorrhagic effusion',
          isCorrect: true,
          rationale:
            'Hemosiderin inclusions within clusters of synovial cells in a bloody (Group IV hemorrhagic) effusion are classic for pigmented villonodular synovitis (PVNS).',
        },
      ],
    },
  ],
};
