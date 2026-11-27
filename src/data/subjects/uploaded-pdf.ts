import type { SubjectModule } from '../types';

export const uploadedPdfSubject: SubjectModule = {
  meta: {
    id: 'uploaded-pdf',
    name: 'Uploaded PDF: Body Fluids (AUBF)',
    shortCode: 'Uploaded PDF',
    tagline: 'Sputum, BAL, Sweat Test, Amniotic Fluid, hCG & CSF (Lovendino AUBF Notes)',
    accent: 'sky',
    examFocus: '3-tube CSF differentiation, meningitis panels, FLM/Liley OD 450, sputum macroscopy & sweat Cl⁻',
  },
  lessons: [
    {
      id: 'up-sputum-bal-sweat',
      title: 'Sputum, BAL & Sweat Test',
      estimatedMinutes: 16,
      feynmanSummary:
        'Lower respiratory secretions, bronchoalveolar washes, and sweat electrolytes act like chemical and microscopic biopsies without cutting open the chest. Sputum color, layering, and crystals reveal whether an airway is reacting to allergens, bleeding from heart failure, or harboring necrotizing bacteria—while sweat chloride directly exposes defective CFTR salt transport.',
      labPrinciple:
        'First-morning sputum collected after deep coughing into a sterile wide-mouth container is preferred because secretions pool overnight; 24-hour collections measure total volume and demonstrate 3-layer formation (frothy mucus top, opalescent serous middle, purulent sediment bottom with Dittrich’s plugs in bronchiectasis/lung abscess/gangrene). Alternative collections include pediatric throat swabs (for infants who swallow sputum), sputum induction via hypertonic saline aerosol, and tracheal aspiration in intubated/debilitated patients. Bronchoalveolar lavage (BAL) samples distal alveoli, where 56–80% macrophages normally predominate (lymphocytes 1–15%, neutrophils <3%, eosinophils <1%) and special stains (GMS, Giemsa, toluidine blue O) detect Pneumocystis jiroveci. The Gibson-Cooke pilocarpine iontophoresis sweat test stimulates sweat glands electrically with pilocarpine and measures sweat Cl⁻/Na⁺ by chloridometry/coulometric titration: >70 mEq/L is diagnostic for cystic fibrosis (CF), 40 mEq/L is borderline (repeat), and <40 mEq/L is normal.',
      clinicalCorrelation:
        'Sputum macroscopy gives immediate bedside clues: thick mucoid "currant-jelly" sputum points to Klebsiella pneumoniae; bright green sputum reflects Pseudomonas aeruginosa pyocyanin/pyoverdin; rusty sputum WITH pus indicates lobar pneumonia (Streptococcus pneumoniae) whereas rusty sputum WITHOUT pus indicates congestive heart failure (CHF); anchovy-sauce/chocolate-brown sputum signals an amebic liver abscess ruptured into a bronchus. Foul-smelling, grayish-yellow cheesy Dittrich’s plugs appear in bronchiectasis and putrid bronchitis, while calcified lung stones (pneumoliths/broncholiths) represent necrotic calcified TB or histoplasmosis fragments. Microscopically, allergic asthma produces eosinophil-derived hexagonal needle Charcot-Leyden crystals, ciliated epithelial clusters (Creola bodies), and coiled mucus threads (Curschmann’s spirals); myelin globules may closely mimic Blastomyces dermatitidis budding yeast. Hemosiderin-laden "heart failure cells" (Prussian blue+) mark pulmonary congestion/CHF, distinguishing them from carbon-laden macrophages (anthracosis/smokers). Migrating helminth larvae of ASH (Ascaris lumbricoides, Strongyloides stercoralis, Hookworm) appear in sputum during Loeffler’s eosinophilic pneumonitis.',
      visualSimId: 'body-fluids',
      visualPreset: 'sputum-sweat',
      highYieldPearls: [
        'Currant-jelly = Klebsiella; bright green = Pseudomonas; rusty + pus = lobar pneumonia vs. rusty without pus = CHF; anchovy sauce = amebic abscess.',
        'Myelin globules in sputum can be mistaken for Blastomyces; Charcot-Leyden crystals (eosinophils), Creola bodies, and Curschmann’s spirals characterize asthma.',
        'BAL normal differential is 56–80% alveolar macrophages; BAL is the specimen of choice for Pneumocystis jiroveci in immunocompromised hosts.',
        'Gibson-Cooke pilocarpine iontophoresis sweat Cl⁻ > 70 mEq/L is diagnostic for cystic fibrosis; 40 mEq/L is borderline.',
      ],
    },
    {
      id: 'up-amniotic-hcg',
      title: 'Amniotic Fluid, FLM & hCG Bioassays',
      estimatedMinutes: 18,
      feynmanSummary:
        'Amniotic fluid is both the fetus’s shock absorber and its chemical diary. After the first trimester, fetal urine becomes its main source—meaning creatinine tracks fetal kidney maturity, phospholipids signal whether tiny lungs can stay inflated after birth, bilirubin OD 450 gauges red cell destruction, and hCG assays track early trophoblastic hormones.',
      labPrinciple:
        'After the 1st trimester, fetal urine is the major contributor to amniotic fluid volume (polyhydramnios >1,200–2,000 mL from decreased fetal swallowing/NTDs/maternal diabetes; oligohydramnios <300–500 mL from renal agenesis/urinary obstruction/membrane rupture). Specimen handling differs by test: FLM samples must be chilled immediately on ice and filtered (avoiding harsh centrifugation that removes phospholipids/lamellar bodies); cytogenetic samples stay at room or body temperature (never iced/frozen) to keep fetal cells viable; HDN bilirubin samples are protected from light in amber tubes/foil. Amniotic fluid is differentiated from maternal urine by urea (<30 mg/dL vs. >300 mg/dL) and creatinine (<3.5 mg/dL vs. >10 mg/dL), and by the Fern test (arborization/fern-like NaCl-protein crystals on air-dried slide in PROM). Fetal age ≥36 weeks (9 months) correlates with amniotic fluid creatinine >2.0 mg/dL. Classic hCG bioassays detect pregnancy via α- (shared with LH/FSH/TSH) and β- (hCG-specific) subunits: Ascheim-Zondek (immature mice), Friedman (virgin female rabbit), Hogben (female Xenopus toad), Galli-Mainini (male frog/toad sperm release), Frank-Berman (immature rat), and Kupperman (2-hour rat ovarian hyperemia).',
      clinicalCorrelation:
        'Amniotic color warns of fetal jeopardy: dark-green = meconium staining (fetal hypoxia/distress), dark red-brown = fetal death, yellow = bilirubin in hemolytic disease of the newborn (HDN). In HDN, spectrophotometric ΔA450 plotted against gestational age on the Liley graph stratifies Zone I (unaffected/mild), Zone II (moderate—repeat monitoring), and Zone III (severe—immediate delivery or intrauterine transfusion). Second-trimester Quadruple maternal serum screening (AFP, hCG, uE3, Inhibin A) screens for aneuploidy (Down syndrome: ↓AFP, ↓uE3, ↑hCG, ↑Inhibin A) and open neural tube defects (NTDs: ↑AFP screening, confirmed by amniotic fluid Acetylcholinesterase [AChE]). Fetal lung maturity (FLM) panels assess surfactant: L/S ratio >2.0 (mature, but falsely elevated by blood/meconium), Amniostat-PG (immunologic phosphatidylglycerol—unaffected by blood/meconium, though PG appearance is delayed in diabetic mothers), Foam/Shake test (stable ethanol bubbles), Microviscosity/surfactant-albumin >55 mg/g, Lamellar body count >32,000/µL, and OD 650 nm >0.150.',
      visualSimId: 'body-fluids',
      visualPreset: 'amniotic-flm',
      highYieldPearls: [
        'Handle by trimester/purpose: FLM on ice + filtered; cytogenetics at RT/37°C; HDN bilirubin protected from light.',
        'Amniotic fluid vs. maternal urine: AF has urea <30 mg/dL and Cr <3.5 mg/dL (vs. urine Cr >10 mg/dL) plus a positive Fern test; AF Cr >2.0 mg/dL marks ≥36 weeks (9 months) fetal age.',
        'NTDs use AFP for screening and Acetylcholinesterase (AChE) for confirmation; Liley OD 450 Zones I–III stage HDN severity.',
        'FLM cutoffs: L/S >2.0, Microviscosity >55 mg/g, Lamellar body count >32,000/µL, OD 650 nm >0.150; Amniostat-PG resists blood/meconium contamination but is delayed in diabetic mothers.',
      ],
    },
    {
      id: 'up-csf-meningitis',
      title: 'CSF, Traumatic Tap vs. ICH & Meningitis',
      estimatedMinutes: 20,
      feynmanSummary:
        'Cerebrospinal fluid bathes the brain and spinal cord inside a closed hydraulic loop—made by the choroid plexus at 20 mL/hr and drained back through arachnoid villi. Because its volume is small (90–150 mL in adults), comparing 3 sequential collection tubes, glucose/lactate shifts, and protein indices quickly separates a messy needle stick from life-threatening hemorrhage or meningitis.',
      labPrinciple:
        'Meninges run outer-to-inner as DAP (Dura, Arachnoid, Pia); lumbar puncture at L3–L5 collects 3 tubes: Tube 1 Chemistry/Serology (frozen if delayed), Tube 2 Microbiology (room temp/incubated—never refrigerated), Tube 3 Hematology (refrigerated); if only 1 tube is drawn, test Micro → Hema → Chem. Neubauer WBC counts use 3% acetic acid + methylene blue with formula: (# cells × dilution) / (# squares × 0.1) (normal: adults 0–5/µL, neonates 0–30/µL); cytocentrifugation adds albumin to preserve morphology. Normal differentials show 70:30 lymphocytes:monocytes in adults vs. up to 80% monocytes in neonates (elevation = pleocytosis). Traumatic tap corrections subtract 1 WBC per 700 RBCs and subtract 8 mg/dL protein per 10,000 RBCs (Henry) or 1 mg/dL per 1,200 RBCs (Strasinger). Normal CSF protein (15–45 mg/dL; albumin major, pre-albumin 2nd; assayed by TCA, SSA+Na2SO4, or Coomassie Brilliant Blue) includes unique carbohydrate-deficient Beta-2 transferrin ("tau") confirming CSF leakage. CSF/Serum Albumin Index <9 indicates intact BBB; IgG Index >0.77, ≥2 CSF-only oligoclonal bands (seen in MS and ENeNG—Encephalitis, Neurosyphilis, Guillain-Barré), and myelin basic protein (MBP) assess demyelination.',
      clinicalCorrelation:
        'Traumatic tap shows clearing across tubes (1 > 2 > 3), clot+, clear supernatant, and no erythrophages, whereas intracranial/subarachnoid hemorrhage (ICH/SAH) shows uniform blood (1 = 2 = 3), clot−, xanthochromic supernatant, and erythrophages. CSF glucose is 60–70% of plasma drawn 2 hours prior; CSF lactate is inversely proportional (>35 mg/dL bacterial, >25 mg/dL TB/fungal). CSF glutamine (normal 8–18 mg/dL) rises in hepatic coma/Reye’s syndrome; normal LDH (1>2>3>4>5) flips to 5>4>3>2>1 in bacterial meningitis. Meningitis profiles: Bacterial = PMNs, ↓↓glucose, ↑lactate (>35), ages (neonates: GBS/E. coli/Listeria; infants/children: H. influenzae/S. pneumoniae/N. meningitidis; young adults: N. meningitidis/S. pneumoniae; elderly: S. pneumoniae/Listeria); Viral = lymphocytes, normal glucose/lactate (enteroviruses); TB = lymphs/monos, pellicle clot on refrigeration; Fungal (Cryptococcus) = India ink halo & starburst CSF pattern. Limulus Lysate Test (horseshoe crab copper-based hemocyanin lysate) detects Gram-negative endotoxin, and CDC VDRL confirms neurosyphilis.',
      visualSimId: 'body-fluids',
      visualPreset: 'csf-meningitis',
      highYieldPearls: [
        '3-tube order: Tube 1 Chem/Sero (freeze), Tube 2 Micro (RT), Tube 3 Hema (refrigerate); 1-tube testing order: Micro → Hema → Chem.',
        'Traumatic tap (1>2>3, clot+, clear supernatant) vs. ICH (1=2=3, clot−, xanthochromic supernatant, erythrophages); correct -1 WBC/700 RBCs and -8 mg/dL protein/10,000 RBCs (Henry) or -1 mg/dL/1,200 RBCs (Strasinger).',
        'CSF protein indices: Albumin Index <9 (intact BBB); IgG Index >0.77 + ≥2 CSF-only oligoclonal bands = MS (also ENeNG); Beta-2 transferrin ("tau") identifies CSF leak.',
        'Lactate is inversely proportional to CSF glucose (>35 mg/dL bacterial, >25 mg/dL TB/fungal); LDH flips from 1>2>3>4>5 to 5>4>3>2>1 in bacterial meningitis.',
      ],
    },
  ],
  flashcards: [
    {
      id: 'up-fc-01',
      lessonId: 'up-sputum-bal-sweat',
      front: 'Differentiate the clinical significance of currant-jelly, bright green, anchovy-sauce, and rusty sputum (with vs. without pus).',
      back: 'Currant-jelly = Klebsiella pneumoniae; Bright green = Pseudomonas aeruginosa; Anchovy-sauce/chocolate = amebic liver abscess ruptured into bronchus; Rusty WITH pus = lobar pneumonia (S. pneumoniae); Rusty WITHOUT pus = congestive heart failure (CHF).',
      tags: ['sputum', 'macroscopy', 'microbiology'],
    },
    {
      id: 'up-fc-02',
      lessonId: 'up-sputum-bal-sweat',
      front: 'List the three layers of 24-hour sputum in bronchiectasis/lung abscess and the key microscopic asthma vs. fungal-mimic findings.',
      back: 'Layers: top frothy mucus, middle opalescent/serous fluid, bottom purulent sediment with Dittrich’s plugs. Asthma shows Charcot-Leyden crystals (eosinophils), Creola bodies, and Curschmann’s spirals; myelin globules can be mistaken for Blastomyces.',
      tags: ['sputum', 'microscopy', 'asthma'],
    },
    {
      id: 'up-fc-03',
      lessonId: 'up-sputum-bal-sweat',
      front: 'What is the predominant cell in normal BAL fluid, which opportunistic pathogen is BAL best for, and what are Gibson-Cooke sweat Cl⁻ cutoffs?',
      back: 'Normal BAL has 56–80% alveolar macrophages predominant and is the preferred specimen for Pneumocystis jiroveci. Gibson-Cooke pilocarpine iontophoresis sweat Cl⁻ > 70 mEq/L is diagnostic for Cystic Fibrosis (40 mEq/L is borderline).',
      tags: ['bal', 'sweat-test', 'cystic-fibrosis'],
    },
    {
      id: 'up-fc-04',
      lessonId: 'up-amniotic-hcg',
      front: 'How do you handle amniotic fluid specimens for FLM, cytogenetics, and HDN bilirubin testing?',
      back: 'FLM: place on ice immediately and filter (avoid harsh centrifugation). Cytogenetics: keep at room temperature or body temperature (never freeze/chill). HDN (OD 450): protect from light to prevent bilirubin photo-oxidation.',
      tags: ['amniotic-fluid', 'specimen-handling', 'flm'],
    },
    {
      id: 'up-fc-05',
      lessonId: 'up-amniotic-hcg',
      front: 'How do you distinguish amniotic fluid from maternal urine, and how is fetal age ≥36 weeks confirmed biochemically?',
      back: 'Amniotic fluid shows Urea <30 mg/dL and Creatinine <3.5 mg/dL (vs. maternal urine Cr >10 mg/dL) plus a positive Fern test (NaCl/protein arborization). Amniotic fluid Creatinine >2.0 mg/dL corresponds to ≥36 weeks (9 months) fetal maturity.',
      tags: ['amniotic-fluid', 'fern-test', 'creatinine'],
    },
    {
      id: 'up-fc-06',
      lessonId: 'up-amniotic-hcg',
      front: 'Compare FLM tests: L/S ratio, Amniostat-PG, Microviscosity, Lamellar Body Count, and OD 650 nm, plus NTD screening vs. confirmatory tests.',
      back: 'Mature FLM: L/S >2.0 (falsely raised by blood/meconium), Amniostat-PG (unaffected by blood/meconium, delayed in diabetic mothers), Microviscosity >55 mg/g, LBC >32,000/µL, OD 650 nm >0.150. NTDs: AFP screens, Acetylcholinesterase (AChE) confirms.',
      tags: ['flm', 'amniostat-pg', 'ntd'],
    },
    {
      id: 'up-fc-07',
      lessonId: 'up-amniotic-hcg',
      front: 'Match the classic hCG bioassays to their test animals: Ascheim-Zondek, Friedman, Hogben, Galli-Mainini, Frank-Berman, and Kupperman.',
      back: 'Ascheim-Zondek = immature female mice; Friedman = mature virgin female rabbit; Hogben = female Xenopus toad; Galli-Mainini = male frog/toad (sperm release); Frank-Berman = immature female rat; Kupperman = 2-hour immature rat ovarian hyperemia.',
      tags: ['hcg', 'bioassays', 'pregnancy'],
    },
    {
      id: 'up-fc-08',
      lessonId: 'up-csf-meningitis',
      front: 'Give the 3-tube CSF collection assignment and storage, plus the 1-tube testing order and traumatic tap vs. ICH differences.',
      back: 'Tube 1 Chem/Sero (freeze), Tube 2 Micro (RT), Tube 3 Hema (refrigerate); 1-tube order: Micro → Hema → Chem. Traumatic tap: 1>2>3, clot+, clear supernatant, no erythrophages. ICH: 1=2=3, clot−, xanthochromic supernatant, erythrophages.',
      tags: ['csf', 'traumatic-tap', 'ich'],
    },
    {
      id: 'up-fc-09',
      lessonId: 'up-csf-meningitis',
      front: 'State the Neubauer CSF WBC formula, normal counts, and traumatic tap WBC and protein correction rules.',
      back: 'Formula: (# cells × dilution) / (# squares × 0.1) using 3% acetic acid + methylene blue (Adults 0–5/µL; Neonates 0–30/µL). Corrections: subtract 1 WBC per 700 RBCs; subtract 8 mg/dL protein per 10,000 RBCs (Henry) or 1 mg/dL per 1,200 RBCs (Strasinger).',
      tags: ['csf', 'neubauer', 'corrections'],
    },
    {
      id: 'up-fc-10',
      lessonId: 'up-csf-meningitis',
      front: 'Summarize CSF protein markers (Beta-2 transferrin, Albumin Index, IgG Index, OCBs) and meningitis lactate/LDH patterns.',
      back: 'Beta-2 transferrin ("tau") is unique to CSF; Albumin Index <9 = intact BBB; IgG Index >0.77 with ≥2 CSF-only oligoclonal bands = MS (also ENeNG). Lactate >35 mg/dL = bacterial (LDH 5>4>3>2>1); >25 mg/dL = TB (pellicle clot) or fungal (Cryptococcus India ink).',
      tags: ['csf', 'meningitis', 'oligoclonal-bands'],
    },
  ],
  mcqs: [
    {
      id: 'up-q-01',
      lessonId: 'up-sputum-bal-sweat',
      vignette:
        'A 62-year-old man with chronic alcohol use disorder presents with fever, pleuritic chest pain, and thick, gelatinous, brick-red "currant-jelly" sputum. A 24-hour sputum specimen does not separate into three layers, and Gram stain shows encapsulated Gram-negative rods.',
      labValues: [
        { label: 'Sputum Appearance', value: 'Thick, mucoid, currant-jelly', refRange: 'Clear/thin mucoid', flag: 'H' },
        { label: 'Sputum WBCs', value: '>25 /LPF', refRange: '<10 /LPF', flag: 'H' },
        { label: 'Squamous Epithelial Cells', value: '<10 /LPF', refRange: '<10 /LPF', flag: 'N' },
      ],
      question: 'Which organism and sputum pattern are most consistent with this presentation?',
      options: [
        {
          id: 'A',
          text: 'Klebsiella pneumoniae necrotizing lobar pneumonia',
          isCorrect: true,
          rationale:
            'Thick, mucoid, bloody "currant-jelly" sputum with <10 squamous epithelial cells/LPF (valid lower-respiratory sample) and encapsulated Gram-negative bacilli is classic for Klebsiella pneumoniae.',
        },
        {
          id: 'B',
          text: 'Pseudomonas aeruginosa airway colonization',
          isCorrect: false,
          rationale:
            'Pseudomonas aeruginosa classically produces bright green sputum due to pyocyanin and pyoverdin pigments rather than currant-jelly sputum.',
        },
        {
          id: 'C',
          text: 'Congestive heart failure with pulmonary edema',
          isCorrect: false,
          rationale:
            'Congestive heart failure produces rusty sputum WITHOUT pus (containing hemosiderin-laden heart failure macrophages) rather than purulent currant-jelly sputum.',
        },
        {
          id: 'D',
          text: 'Ruptured amebic liver abscess (Entamoeba histolytica)',
          isCorrect: false,
          rationale:
            'An amebic abscess rupturing into a bronchus yields anchovy-sauce or chocolate-brown sputum rather than gelatinous red currant-jelly mucoid sputum.',
        },
      ],
    },
    {
      id: 'up-q-02',
      lessonId: 'up-sputum-bal-sweat',
      vignette:
        'A 29-year-old woman with poorly controlled bronchial asthma submits a first-morning induced sputum sample during an acute wheezing episode. Wet-mount microscopy reveals coiled mucinous threads, clusters of ciliated epithelial cells, colorless hexagonal needle-like crystals, and spherical lipid-like globules.',
      labValues: [
        { label: 'Sputum Eosinophils', value: 'Markedly increased', refRange: 'Rare', flag: 'H' },
        { label: 'Prussian Blue Stain', value: 'Negative', refRange: 'Negative', flag: 'N' },
        { label: 'Blood Eosinophils', value: '12%', refRange: '1–4%', flag: 'H' },
      ],
      question: 'Which statement accurately identifies the sputum microscopic elements and a classic diagnostic pitfall?',
      options: [
        {
          id: 'A',
          text: 'Dittrich’s plugs derived from degenerated neutrophils; carbon-laden macrophages mimic Pneumocystis',
          isCorrect: false,
          rationale:
            'Dittrich’s plugs are macroscopic foul-smelling cheesy masses seen in bronchiectasis/putrid abscess, not the microscopic asthma findings described here, and carbon macrophages mark anthracosis.',
        },
        {
          id: 'B',
          text: 'Charcot-Leyden crystals (eosinophils), Creola bodies, and Curschmann’s spirals; myelin globules may be mistaken for Blastomyces',
          isCorrect: true,
          rationale:
            'Bronchial asthma characteristically produces eosinophil-derived Charcot-Leyden crystals, ciliated epithelial Creola bodies, and coiled mucus Curschmann’s spirals; benign myelin globules closely resemble Blastomyces dermatitidis.',
        },
        {
          id: 'C',
          text: 'Pneumoliths from calcified granulomas; heart failure cells mimic ASH migrating larvae',
          isCorrect: false,
          rationale:
            'Pneumoliths are macroscopic calcified lung stones (TB/histoplasmosis), and Prussian blue-positive heart failure cells are hemosiderin-laden macrophages unrelated to helminth ASH larvae.',
        },
        {
          id: 'D',
          text: 'Three-layer sputum formation; Creola bodies indicate acute bacterial lobar pneumonia',
          isCorrect: false,
          rationale:
            'Three-layer sputum sedimentation occurs on 24-hour standing in bronchiectasis/gangrene, while Creola bodies are exfoliated ciliated epithelial clusters typical of asthma.',
        },
      ],
    },
    {
      id: 'up-q-03',
      lessonId: 'up-sputum-bal-sweat',
      vignette:
        'A 37-year-old immunocompromised man with fever, dry cough, and bilateral ground-glass opacities undergoes bronchoalveolar lavage (BAL) because routine expectorated sputum was non-diagnostic. A comparative normal BAL differential is reviewed alongside special fungal stains.',
      labValues: [
        { label: 'Normal BAL Macrophages', value: '56–80%', refRange: '56–80%', flag: 'N' },
        { label: 'Patient BAL GMS Stain', value: 'Cup-shaped cysts in foamy exudate', refRange: 'Negative', flag: 'H' },
        { label: 'BAL Lymphocytes', value: '28%', refRange: '1–15%', flag: 'H' },
      ],
      question: 'What cell normally predominates in BAL fluid, and which pathogen is confirmed by the GMS-positive cysts?',
      options: [
        {
          id: 'A',
          text: 'Neutrophils (56–80%); Klebsiella pneumoniae',
          isCorrect: false,
          rationale:
            'Neutrophils normally make up <3% of BAL cells, and Klebsiella is a bacterial rod diagnosed by Gram stain/culture rather than GMS-positive cysts.',
        },
        {
          id: 'B',
          text: 'Lymphocytes (56–80%); Ascaris lumbricoides (ASH) larvae',
          isCorrect: false,
          rationale:
            'Lymphocytes represent 1–15% of normal BAL cells, and ASH larvae are large helminth larvae seen on wet mounts rather than small GMS-stained cysts.',
        },
        {
          id: 'C',
          text: 'Alveolar macrophages (56–80%); Pneumocystis jiroveci',
          isCorrect: true,
          rationale:
            'Alveolar macrophages normally predominate at 56–80% in BAL fluid, and BAL is the preferred diagnostic specimen for detecting Pneumocystis jiroveci cysts via Gomori methenamine silver (GMS) or toluidine blue O.',
        },
        {
          id: 'D',
          text: 'Eosinophils (56–80%); Blastomyces dermatitidis',
          isCorrect: false,
          rationale:
            'Eosinophils account for <1% of normal BAL cells, and Blastomyces appears as broad-based budding yeast rather than cup-shaped Pneumocystis cysts in foamy alveolar casts.',
        },
      ],
    },
    {
      id: 'up-q-04',
      lessonId: 'up-sputum-bal-sweat',
      vignette:
        'A 10-month-old infant with recurrent Pseudomonas respiratory infections, steatorrhea, and failure to thrive undergoes sweat testing using pilocarpine iontophoresis. Two adequate sweat collections are analyzed for chloride.',
      labValues: [
        { label: 'Sweat Chloride (Sample 1)', value: '86 mEq/L', refRange: '<40 mEq/L (40 borderline)', flag: 'H' },
        { label: 'Sweat Chloride (Sample 2)', value: '89 mEq/L', refRange: '<40 mEq/L (40 borderline)', flag: 'H' },
        { label: 'Sweat Sodium', value: '84 mEq/L', refRange: '<40 mEq/L', flag: 'H' },
      ],
      question: 'Which method was used and how are these sweat chloride values interpreted?',
      options: [
        {
          id: 'A',
          text: 'Throat swab culture; values are normal because CF requires >120 mEq/L',
          isCorrect: false,
          rationale:
            'Throat swabs collect pediatric respiratory secretions when sputum cannot be expectorated, not sweat; sweat Cl⁻ >70 mEq/L is already diagnostic for cystic fibrosis.',
        },
        {
          id: 'B',
          text: 'Tracheal aspiration; values are borderline and require repeat testing',
          isCorrect: false,
          rationale:
            'Tracheal aspiration collects lower airway secretions in intubated patients, and 40 mEq/L—not 86–89 mEq/L—is the borderline sweat chloride value.',
        },
        {
          id: 'C',
          text: 'Sputum induction with hypertonic saline; values indicate congestive heart failure',
          isCorrect: false,
          rationale:
            'Hypertonic saline induction aids sputum collection, not sweat electrolyte diagnosis, and elevated sweat Cl⁻ reflects defective CFTR chloride transport.',
        },
        {
          id: 'D',
          text: 'Gibson-Cooke pilocarpine iontophoresis; values >70 mEq/L are diagnostic for cystic fibrosis',
          isCorrect: true,
          rationale:
            'The Gibson-Cooke pilocarpine iontophoresis sweat test is the gold-standard assay for cystic fibrosis: sweat Cl⁻ >70 mEq/L is diagnostic for CF, whereas 40 mEq/L is borderline.',
        },
      ],
    },
    {
      id: 'up-q-05',
      lessonId: 'up-amniotic-hcg',
      vignette:
        'A 28-year-old woman at 32 weeks gestation presents to labor and delivery with a sudden gush of clear vaginal fluid. The clinician needs to confirm whether the fluid is amniotic fluid from premature rupture of membranes (PROM) or accidental maternal urine.',
      labValues: [
        { label: 'Fluid Urea', value: '18 mg/dL', refRange: 'AF <30 vs. Urine >300 mg/dL', flag: 'N' },
        { label: 'Fluid Creatinine', value: '1.8 mg/dL', refRange: 'AF <3.5 vs. Urine >10 mg/dL', flag: 'N' },
        { label: 'Air-Dried Slide Microscopy', value: 'Positive Fern-like arborization', refRange: 'Negative in urine', flag: 'H' },
      ],
      question: 'How should this fluid be classified based on the biochemical and microscopic results?',
      options: [
        {
          id: 'A',
          text: 'Amniotic fluid (urea <30 mg/dL, creatinine <3.5 mg/dL, positive Fern test)',
          isCorrect: true,
          rationale:
            'Although fetal urine is the major contributor to amniotic fluid after the 1st trimester, amniotic fluid remains dilute compared with maternal urine: urea <30 mg/dL, creatinine <3.5 mg/dL (vs. >10 mg/dL in urine), and a positive Fern test.',
        },
        {
          id: 'B',
          text: 'Maternal urine (urea <30 mg/dL and creatinine <3.5 mg/dL characterize urine)',
          isCorrect: false,
          rationale:
            'Maternal urine has much higher urea and creatinine (>10 mg/dL) and does not form NaCl-protein fern crystals upon air drying.',
        },
        {
          id: 'C',
          text: 'Meconium-contaminated amniotic fluid indicating fetal death',
          isCorrect: false,
          rationale:
            'Meconium stains amniotic fluid dark green (fetal distress) and fetal death produces dark red-brown fluid; neither applies to clear fluid with positive ferning.',
        },
        {
          id: 'D',
          text: 'Amniotic fluid from a ≥36-week gestation fetus based on creatinine >2.0 mg/dL',
          isCorrect: false,
          rationale:
            'A creatinine value >2.0 mg/dL indicates fetal age ≥36 weeks (9 months), whereas this patient’s fluid creatinine is 1.8 mg/dL at 32 weeks.',
        },
      ],
    },
    {
      id: 'up-q-06',
      lessonId: 'up-amniotic-hcg',
      vignette:
        'An Rh-negative pregnant woman with rising anti-D titers undergoes amniocentesis at 30 weeks gestation to evaluate suspected hemolytic disease of the newborn (HDN). The tube is wrapped in aluminum foil to protect it from light, and spectrophotometric absorbance is measured from 365 to 550 nm.',
      labValues: [
        { label: 'Fluid Color', value: 'Yellow', refRange: 'Colorless to pale straw', flag: 'H' },
        { label: 'ΔA450 (Liley Plot)', value: '0.28 (Zone III)', refRange: 'Zone I (<0.08)', flag: 'H' },
        { label: 'Gestational Age', value: '30 weeks', refRange: 'Term 37–40 weeks', flag: 'N' },
      ],
      question: 'Why was the specimen protected from light, and what does a Liley Zone III ΔA450 indicate?',
      options: [
        {
          id: 'A',
          text: 'To prevent phospholipid degradation for FLM; Zone III indicates a normal unaffected fetus',
          isCorrect: false,
          rationale:
            'FLM samples are placed on ice and filtered (not light-protected for bilirubin), and Liley Zone I—not Zone III—indicates an unaffected or mildly affected fetus.',
        },
        {
          id: 'B',
          text: 'To prevent bilirubin photo-oxidation; Zone III indicates a severely affected fetus requiring urgent intervention',
          isCorrect: true,
          rationale:
            'HDN amniotic fluid is yellow from fetal unconjugated bilirubin, which degrades rapidly in light; ΔA450 in Liley Zone III signifies severe fetal hemolysis requiring immediate delivery or intrauterine transfusion.',
        },
        {
          id: 'C',
          text: 'To preserve viable cells for cytogenetics; Zone III indicates intrauterine fetal death',
          isCorrect: false,
          rationale:
            'Cytogenetic specimens require room or body temperature (not light protection), and fetal death classically turns amniotic fluid dark red-brown rather than yellow.',
        },
        {
          id: 'D',
          text: 'To prevent meconium oxidation; Zone III indicates moderate hemolysis requiring routine follow-up',
          isCorrect: false,
          rationale:
            'Meconium produces dark-green fluid, and moderate hemolysis corresponds to Liley Zone II rather than Zone III.',
        },
      ],
    },
    {
      id: 'up-q-07',
      lessonId: 'up-amniotic-hcg',
      vignette:
        'A 34-year-old woman with insulin-dependent gestational diabetes at 36 weeks gestation has an amniocentesis for fetal lung maturity (FLM) before planned delivery. The sample is placed immediately on ice, filtered, and shows slight blood contamination.',
      labValues: [
        { label: 'L/S Ratio', value: '2.3', refRange: '>2.0 (Mature)', flag: 'N' },
        { label: 'Amniostat-PG', value: 'Negative', refRange: 'Positive (Mature)', flag: 'L' },
        { label: 'Lamellar Body Count', value: '19,000 /µL', refRange: '>32,000 /µL (Mature)', flag: 'L' },
        { label: 'OD 650 nm', value: '0.110', refRange: '>0.150 (Mature)', flag: 'L' },
      ],
      question: 'How should this discordant FLM panel be interpreted?',
      options: [
        {
          id: 'A',
          text: 'Fetal lungs are mature because L/S >2.0 is unaffected by blood and diabetes',
          isCorrect: false,
          rationale:
            'Blood and meconium can falsely elevate the L/S ratio, and diabetic mothers can still have immature lungs despite an L/S ratio >2.0.',
        },
        {
          id: 'B',
          text: 'The ice bath destroyed lamellar bodies, causing falsely low LBC and OD 650 nm',
          isCorrect: false,
          rationale:
            'Chilling FLM specimens on ice and filtering (rather than centrifuging out phospholipids) is the proper handling protocol; the low LBC (<32,000/µL) and OD 650 (<0.150) are true indicators of immaturity.',
        },
        {
          id: 'C',
          text: 'Fetal lungs remain immature: Amniostat-PG is unaffected by blood/meconium and PG production is delayed in diabetic mothers',
          isCorrect: true,
          rationale:
            'Blood contamination can falsely raise L/S >2.0, whereas immunologic Amniostat-PG is unaffected by blood/meconium and PG synthesis is delayed in diabetic pregnancies. Together with LBC <32,000/µL, OD 650 <0.150, and microviscosity <55 mg/g, this indicates pulmonary immaturity.',
        },
        {
          id: 'D',
          text: 'The sample should have been kept at 37°C to stabilize Foam/Shake test surfactant bubbles',
          isCorrect: false,
          rationale:
            'Room/body temperature (37°C) is required for cytogenetics to preserve living cells, whereas FLM samples are chilled on ice.',
        },
      ],
    },
    {
      id: 'up-q-08',
      lessonId: 'up-amniotic-hcg',
      vignette:
        'A 31-year-old woman at 16 weeks gestation has an elevated maternal serum AFP on her Quadruple screen (AFP, hCG, uE3, Inhibin A), prompting second-trimester amniocentesis. A clinical microscopy review quiz also pairs classic historical hCG pregnancy bioassays with their test species.',
      labValues: [
        { label: 'Maternal Serum AFP', value: '3.2 MoM', refRange: '<2.0 MoM', flag: 'H' },
        { label: 'Amniotic Fluid AFP', value: 'Elevated', refRange: 'Normal for 16 wk', flag: 'H' },
        { label: 'Amniotic Fluid AChE', value: 'Positive band', refRange: 'Absent', flag: 'H' },
      ],
      question: 'Which statement correctly matches the NTD confirmatory test and a classic hCG bioassay?',
      options: [
        {
          id: 'A',
          text: 'Inhibin A confirms NTDs; Galli-Mainini uses virgin female rabbits for ovulation',
          isCorrect: false,
          rationale:
            'Inhibin A is part of the Quadruple screen (elevated in Down syndrome), not NTD confirmation; Friedman uses virgin female rabbits whereas Galli-Mainini uses male frogs/toads.',
        },
        {
          id: 'B',
          text: 'Unconjugated estriol (uE3) confirms NTDs; Ascheim-Zondek uses female Xenopus toads',
          isCorrect: false,
          rationale:
            'uE3 is a Quadruple screen analyte (decreased in Trisomy 21 and 18), not NTD confirmation; Hogben uses female Xenopus toads whereas Ascheim-Zondek uses immature female mice.',
        },
        {
          id: 'C',
          text: 'AFP confirms NTDs after AChE screening; Kupperman uses male frogs for sperm release',
          isCorrect: false,
          rationale:
            'AFP is the screening test and Acetylcholinesterase (AChE) is the confirmatory test; Kupperman is a 2-hour ovarian hyperemia test in immature female rats.',
        },
        {
          id: 'D',
          text: 'Acetylcholinesterase (AChE) confirms NTDs after AFP screening; Hogben uses the female Xenopus toad (egg extrusion)',
          isCorrect: true,
          rationale:
            'AFP screens for open neural tube defects (often causing polyhydramnios) and amniotic fluid Acetylcholinesterase (AChE) provides confirmation. In classic hCG bioassays, Hogben uses female Xenopus toads (while Ascheim-Zondek = mice, Friedman = rabbit, Galli-Mainini = male frog/toad, Frank-Berman & Kupperman = rats).',
        },
      ],
    },
    {
      id: 'up-q-09',
      lessonId: 'up-csf-meningitis',
      vignette:
        'A 54-year-old man presents with sudden "thunderclap" headache and nuchal rigidity. Lumbar puncture at L3–L5 yields three tubes of uniformly blood-tinged CSF that do not clot. After prompt centrifugation, the supernatant is pink-yellow, and Wright-stained cytospin slides show macrophages containing ingested RBCs.',
      labValues: [
        { label: 'Tube 1 RBC Count', value: '48,000 /µL', refRange: '0 /µL', flag: 'H' },
        { label: 'Tube 3 RBC Count', value: '47,500 /µL', refRange: '0 /µL', flag: 'H' },
        { label: 'Supernatant', value: 'Xanthochromic (pink-yellow)', refRange: 'Colorless/clear', flag: 'H' },
      ],
      question: 'What is the diagnosis and correct storage assignment for the 3 CSF tubes?',
      options: [
        {
          id: 'A',
          text: 'Intracranial/subarachnoid hemorrhage (ICH); Tube 1 Chem/Sero (freeze), Tube 2 Micro (RT), Tube 3 Hema (refrigerate)',
          isCorrect: true,
          rationale:
            'Equal blood across tubes (1=2=3), absence of clots (clot−), xanthochromic supernatant, and erythrophages confirm true ICH/SAH over a traumatic tap (1>2>3, clot+, clear supernatant). Standard 3-tube storage: Tube 1 Chem/Sero frozen, Tube 2 Micro at room temp, Tube 3 Hema refrigerated.',
        },
        {
          id: 'B',
          text: 'Traumatic tap; Tube 1 Micro (refrigerate), Tube 2 Hema (RT), Tube 3 Chem/Sero (freeze)',
          isCorrect: false,
          rationale:
            'Traumatic taps clear from Tube 1 to Tube 3 (1>2>3), clot, and leave a clear supernatant; additionally, Tube 2 is Microbiology (never refrigerated) and Tube 3 is Hematology (refrigerated).',
        },
        {
          id: 'C',
          text: 'Intracranial hemorrhage; if only 1 tube is received, test Chemistry first, then Hematology, then Microbiology',
          isCorrect: false,
          rationale:
            'When only 1 CSF tube is available, the mandatory priority order is Microbiology → Hematology → Chemistry/Serology to prevent contamination.',
        },
        {
          id: 'D',
          text: 'Traumatic tap with delayed centrifugation; Tube 1 Hema (RT), Tube 2 Chem/Sero (freeze), Tube 3 Micro (refrigerate)',
          isCorrect: false,
          rationale:
            'Erythrophages and equal tube RBC counts (1=2=3) indicate true in vivo hemorrhage rather than delayed centrifugation alone, and tube assignments are reversed.',
        },
      ],
    },
    {
      id: 'up-q-10',
      lessonId: 'up-csf-meningitis',
      vignette:
        'A traumatic lumbar puncture in an adult yields CSF diluted 1:2 with 3% acetic acid and methylene blue for a manual Neubauer chamber WBC count. Across 4 large corner squares (area = 4 mm², depth = 0.1 mm), 40 WBCs are counted. Concurrent CSF RBC count is 21,000 /µL and uncorrected CSF total protein is 62 mg/dL.',
      labValues: [
        { label: 'Uncorrected WBCs', value: '200 /µL', refRange: '0–5 /µL (Adult)', flag: 'H' },
        { label: 'CSF RBCs', value: '21,000 /µL', refRange: '0 /µL', flag: 'H' },
        { label: 'Uncorrected CSF Protein', value: '62 mg/dL', refRange: '15–45 mg/dL', flag: 'H' },
      ],
      question: 'Verify the Neubauer WBC calculation and apply the traumatic tap corrections for WBCs and protein.',
      options: [
        {
          id: 'A',
          text: 'Uncorrected WBC = 20 /µL; corrected WBC = 0 /µL; corrected protein = 54.0 mg/dL',
          isCorrect: false,
          rationale:
            'Applying (# cells × dilution) / (# squares × 0.1) = (40 × 2) / (4 × 0.1) = 80 / 0.4 gives 200 /µL (not 20 /µL), and 21,000 RBCs requires subtracting 16.8 mg/dL by Henry (not 8 mg/dL).',
        },
        {
          id: 'B',
          text: 'Uncorrected WBC = 200 /µL; corrected WBC = 170 /µL; corrected protein = 45.2 mg/dL (Henry) or 44.5 mg/dL (Strasinger)',
          isCorrect: true,
          rationale:
            'Neubauer WBC = (40 × 2) / (4 × 0.1) = 200 /µL. Subtracting 1 WBC per 700 RBCs (21,000 / 700 = 30) gives 170 /µL. Subtracting 8 mg/dL protein per 10,000 RBCs (Henry: 2.1 × 8 = 16.8 → 62 − 16.8 = 45.2 mg/dL) or 1 mg/dL per 1,200 RBCs (Strasinger: 21,000 / 1,200 = 17.5 → 62 − 17.5 = 44.5 mg/dL) yields the corrected protein.',
        },
        {
          id: 'C',
          text: 'Uncorrected WBC = 200 /µL; corrected WBC = 197 /µL (subtracting 1 WBC/7,000 RBCs); corrected protein = 54.0 mg/dL',
          isCorrect: false,
          rationale:
            'The traumatic tap WBC correction is 1 WBC per 700 RBCs (not 7,000), and Henry’s protein correction subtracts 8 mg/dL per 10,000 RBCs (16.8 mg/dL for 21,000 RBCs).',
        },
        {
          id: 'D',
          text: 'Uncorrected WBC = 80 /µL (3% acetic acid lyses WBCs); corrected protein = 62.0 mg/dL',
          isCorrect: false,
          rationale:
            '3% acetic acid lyses RBCs while methylene blue stains WBC nuclei, and failing to divide by (# squares × 0.1) = 0.4 yields the wrong WBC count; traumatic blood also falsely elevates protein.',
        },
      ],
    },
    {
      id: 'up-q-11',
      lessonId: 'up-csf-meningitis',
      vignette:
        'A 33-year-old woman with optic neuritis and relapsing paresthesias undergoes lumbar puncture and paired serum testing. CSF electrophoresis shows ≥2 oligoclonal bands absent from serum, normal Beta-2 transferrin, and elevated myelin basic protein (MBP).',
      labValues: [
        { label: 'CSF Total Protein', value: '52 mg/dL', refRange: '15–45 mg/dL', flag: 'H' },
        { label: 'CSF/Serum Albumin Index', value: '6.2', refRange: '<9.0', flag: 'N' },
        { label: 'CSF IgG Index', value: '1.18', refRange: '≤0.77', flag: 'H' },
        { label: 'Oligoclonal Bands', value: '4 bands in CSF only', refRange: 'Absent', flag: 'H' },
      ],
      question: 'How should the BBB integrity, intrathecal IgG synthesis, and CSF-specific protein findings be interpreted?',
      options: [
        {
          id: 'A',
          text: 'Severe BBB disruption (Albumin Index 6.2) with CSF rhinorrhea confirmed by Beta-2 transferrin',
          isCorrect: false,
          rationale:
            'A CSF/Serum Albumin Index <9 indicates an intact blood-brain barrier (BBB), and Beta-2 transferrin ("tau") is a normal CSF-unique protein used to confirm CSF leakage in nasal/ear fluid.',
        },
        {
          id: 'B',
          text: 'Reye’s syndrome/hepatic coma indicated by elevated IgG Index and normal CSF glutamine (8–18 mg/dL)',
          isCorrect: false,
          rationale:
            'Hepatic encephalopathy/Reye’s syndrome elevates CSF glutamine (>35 mg/dL vs. normal 8–18 mg/dL), not CSF-only oligoclonal bands and MBP.',
        },
        {
          id: 'C',
          text: 'Intact BBB with intrathecal IgG synthesis and active demyelination consistent with multiple sclerosis',
          isCorrect: true,
          rationale:
            'CSF/Serum Albumin Index <9 confirms an intact BBB; IgG Index >0.77 plus ≥2 CSF-only oligoclonal bands demonstrates intrathecal IgG synthesis (characteristic of MS, and also seen in ENeNG: Encephalitis, Neurosyphilis, Guillain-Barré), while MBP reflects active myelin breakdown.',
        },
        {
          id: 'D',
          text: 'Pre-albumin predominance causing false-positive TCA turbidity and systemic lupus serum spillover',
          isCorrect: false,
          rationale:
            'Albumin is the major CSF protein and pre-albumin is 2nd; systemic serum spillover produces identical oligoclonal bands in both serum and CSF rather than CSF-only bands.',
        },
      ],
    },
    {
      id: 'up-q-12',
      lessonId: 'up-csf-meningitis',
      vignette:
        'A 19-year-old college student presents with high fever, petechial rash, and confusion. CSF is turbid with 1,850 WBCs/µL (92% PMNs). Concurrent plasma glucose drawn 2 hours prior was 100 mg/dL. Limulus Lysate testing is positive, and LDH isoenzymes show LD5 > LD4 > LD3 > LD2 > LD1.',
      labValues: [
        { label: 'CSF Glucose', value: '18 mg/dL', refRange: '60–70% of plasma (60–70 mg/dL)', flag: 'L' },
        { label: 'CSF Lactate', value: '48 mg/dL', refRange: '<25 mg/dL (>35 bacterial)', flag: 'H' },
        { label: 'CSF Protein', value: '210 mg/dL', refRange: '15–45 mg/dL', flag: 'H' },
        { label: 'Limulus Lysate Test', value: 'Positive (gel clot)', refRange: 'Negative', flag: 'H' },
      ],
      question: 'Which diagnosis, pathogen age group, and test principle match these CSF findings?',
      options: [
        {
          id: 'A',
          text: 'Viral (enteroviral) meningitis; lactate >35 mg/dL and LD5>LD1 reflect lymphocyte predominance',
          isCorrect: false,
          rationale:
            'Viral meningitis (commonly enteroviruses) presents with lymphocytes, normal glucose, lactate <25 mg/dL, and a negative Limulus Lysate test.',
        },
        {
          id: 'B',
          text: 'Tubercular meningitis; web-like pellicle clot forms on refrigeration and Limulus Lysate detects mycolic acid',
          isCorrect: false,
          rationale:
            'TB meningitis shows lymphocytes/monocytes, lactate >25 mg/dL, and a pellicle clot upon refrigeration, whereas Limulus Lysate detects Gram-negative bacterial endotoxin (LPS).',
        },
        {
          id: 'C',
          text: 'Fungal meningitis (Cryptococcus neoformans); India ink halo and CDC VDRL confirm acute neutrophilic sepsis',
          isCorrect: false,
          rationale:
            'Cryptococcus causes lymphocytic meningitis with India ink halo/starburst pattern, and CDC VDRL is the specific CSF test for neurosyphilis.',
        },
        {
          id: 'D',
          text: 'Bacterial meningitis (Neisseria meningitidis in young adults); horseshoe crab copper-hemocyanin Limulus Lysate detects Gram-negative endotoxin',
          isCorrect: true,
          rationale:
            'PMN predominance, markedly low glucose (inversely proportional to lactate >35 mg/dL), high protein, reversed LDH (5>4>3>2>1 from PMNs), and positive Limulus Lysate (horseshoe crab amebocyte lysate with copper-based hemocyanin detecting Gram-negative endotoxin) confirm acute bacterial meningitis—most commonly Neisseria meningitidis or S. pneumoniae in young adults.',
        },
      ],
    },
  ],
};
