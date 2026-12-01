import type { SubjectModule } from '../types';

export const uploadedPdfSubject: SubjectModule = {
  meta: {
    id: 'uploaded-pdf',
    name: 'Uploaded PDF: Body Fluids (AUBF)',
    shortCode: 'Uploaded PDF',
    tagline: 'Sputum, BAL, Sweat Test, Amniotic Fluid, CSF & Seminal Fluid (Lovendino AUBF Notes)',
    accent: 'sky',
    examFocus: 'CSF 3-tube & meningitis, FLM/Liley OD 450, sputum & sweat Cl⁻, & semen analysis',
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
    {
      id: 'up-seminal-fluid',
      title: 'Seminal Fluid, Fertility & Medico-Legal Analysis',
      estimatedMinutes: 20,
      feynmanSummary:
        'Semen is a timed relay race built by four glands: the testes/epididymis contribute just 5% as swimming sperm, while seminal vesicles supply 60–70% alkaline fructose fuel and the prostate adds acidic clotting-then-liquefying enzymes. Testing it within 1 hour of collection—only after 30–60 minutes of liquefaction—tracks fertility, post-vasectomy clearance, and forensic evidence.',
      labPrinciple:
        'Reasons for testing: fertility, post-vasectomy clearance, and forensic (alleged rape). Composition: 5% spermatozoa (seminiferous tubules spermatogenesis + Sertoli nurse cells; epididymis maturation/motility), 60–70% seminal fluid (seminal vesicles — major contributor, rich in fructose), 20–30% prostatic fluid (acidic; proteins, zinc, citric acid, enzymes for coagulation & liquefaction), 5% bulbourethral/Cowper’s gland (thick alkaline mucus neutralizing acidity). Collection: 2–3 days abstinence (≤5 days), entire ejaculate (masturbation, coitus interruptus, or nonlubricated rubber/silastic condom—never regular lubricated condoms/urine-contaminated), delivered ≤1 hour at RT, keep at 37°C, analyze after liquefaction (30–60 min). Normal values: gray-white translucent w/ musty/bleach odor, volume 2–5 mL, viscosity pours in droplets (0 watery to 4 gel-like; high lowers motility), pH 7.2–8.0 (high = infection, low = high prostatic fluid). Improved Neubauer count (1:20 w/ cold water [most common], formalin, or NaHCO3; shortcut 2 WBC sq × 100,000 or 5 RBC sq × 1,000,000; long `[count × dilution] / [squares × 0.2]`) or Makler chamber (undiluted, heat-immobilized): normal concentration 20–160 million/mL, total count ≥40 million/ejaculate (`concentration × volume`), motility >50% within 1 hr & quality ≥2.0 (WHO 4.0 a rapid straight-line to 0 d immotile). Morphology (Papanicolaou stain of choice; head 5×3 µm, acrosome 1/2 head / 2/3 nucleus): routine >30%, Kruger strict >14%.',
      clinicalCorrelation:
        'Abnormal colors: white turbidity = high WBCs/infection; red/brown = RBCs; yellow = prolonged abstinence/urine/meds. Varicocele (hardening of testicular veins) is the most common cause of male infertility and shows tapered sperm heads. Sperm viability (Modified Bloom’s test with Eosin & Nigrosin): live sperm stay unstained/bluish-white (normal ≥75%), dead sperm stain red. Test fructose within 2 hours or freeze to prevent fructolysis (Resorcinol = + orange-red color; normal ≥1.3 µmol/ejaculate, ↓ = low seminal fluid). Chemical markers: neutral α-glucosidase ≥20 mU (↓ = epididymis disorder); zinc ≥2.4 µmol, citric acid ≥52 µmol, ACP ≥200 U (↓ = low prostatic fluid). Antisperm antibodies: MAR detects IgG (normal <10% motile sperm attached); Immunobead detects IgG/IgM/IgA and localizes head/neck/tail. Round cells (WBCs + spermatids <1 M/mL): >1 M WBCs/mL = infection, >1 M spermatids/mL = disrupted spermatogenesis. Terminology (A-ANO): Aspermia (no ejaculate), Azoospermia (no sperm), Necrospermia (immotile/dead sperm), Oligospermia (decreased concentration). Sperm function tests: hamster egg penetration, cervical mucus penetration, hypo-osmotic swelling (membrane integrity/viability), in vitro acrosome reaction. Post-vasectomy check starts 2 months after surgery until 2 consecutive monthly samples show zero sperm. Medico-legal (alleged rape): microscopy, UV fluorescence, ACP, Glycoprotein p30 (more specific), Florence test (choline; iodine + KI → dark brown rhombic crystals, non-specific), Barbiero’s test (spermine; saturated picric acid + TCA → yellow leaf-like crystals, very specific), ABO, DNA.',
      visualSimId: 'body-fluids',
      visualPreset: 'seminal-fluid',
      highYieldPearls: [
        'Collect after 2–3 days abstinence (≤5 days), deliver ≤1 hour, incubate at 37°C, and test after 30–60 min liquefaction; normal concentration 20–160 M/mL, total ≥40 M/ejaculate.',
        'Seminal vesicle = 60–70% fluid + fructose (Resorcinol+ orange-red); Prostate = 20–30% acidic fluid w/ zinc, citric acid, ACP, & liquefaction enzymes; Bulbourethral = 5% alkaline mucus.',
        'Modified Bloom’s (Eosin-Nigrosin) viability: live = unstained/bluish-white (≥75%), dead = red; Papanicolaou is stain of choice for morphology (>30% routine, >14% Kruger strict); Varicocele → tapered head.',
        'Forensic semen tests: p30 (more specific protein), Florence (choline, I₂ + KI → dark brown rhombic crystals), Barbiero’s (spermine, picric acid + TCA → yellow leaf-like crystals, very specific). Post-vasectomy: 2 mo after, until 2 consecutive monthly specimens have no sperm.',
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
    {
      id: 'up-fc-14',
      lessonId: 'up-seminal-fluid',
      front: 'Give the 4 contributors to semen volume and the core normal semen cutoffs (volume, pH, concentration, total count, motility).',
      back: 'Seminal vesicle 60–70% (fructose), Prostate 20–30% (acidic; zinc, citric acid, ACP, liquefaction), Spermatozoa 5% (testes/epididymis), Cowper’s 5% (alkaline mucus). Normal: Volume 2–5 mL, pH 7.2–8.0, Concentration 20–160 million/mL, Total count ≥40 million/ejaculate, Motility >50% within 1 hr.',
      tags: ['seminal-fluid', 'composition', 'reference-values'],
    },
    {
      id: 'up-fc-15',
      lessonId: 'up-seminal-fluid',
      front: 'Summarize Sperm Viability (Modified Bloom’s), Morphology criteria & stain of choice, and Seminal Fructose screening.',
      back: 'Modified Bloom’s (Eosin-Nigrosin): live sperm stay unstained/bluish-white (≥75%); dead sperm stain red. Morphology: Papanicolaou stain of choice; Routine >30%, Kruger strict >14% normal (Varicocele → tapered heads). Fructose (test ≤2 hr or freeze; Resorcinol → orange-red) ≥1.3 µmol/ejaculate.',
      tags: ['seminal-fluid', 'viability', 'morphology'],
    },
    {
      id: 'up-fc-16',
      lessonId: 'up-seminal-fluid',
      front: 'Contrast Medico-legal semen crystal tests (Florence vs. Barbiero’s), p30, and Post-vasectomy clearance criteria.',
      back: 'Florence test (not specific): detects choline w/ I₂ + KI → dark brown rhombic crystals. Barbiero’s test (very specific): detects spermine w/ saturated picric acid + TCA → yellow leaf-like crystals. Glycoprotein p30 is more specific than ACP. Post-vasectomy: tested 2 months post-op until 2 consecutive monthly specimens show zero sperm.',
      tags: ['seminal-fluid', 'forensic', 'post-vasectomy'],
    },
  ],
  mcqs: [
    {
      id: 'up-q-01',
      lessonId: 'up-sputum-bal-sweat',
      vignette:
        'A 62-year-old man with chronic alcohol use disorder presents with fever and thick, gelatinous, brick-red "currant-jelly" sputum. Sputum Gram stain shows encapsulated Gram-negative rods with >25 WBCs/LPF and <10 squamous epithelial cells/LPF.',
      labValues: [
        { label: 'Sputum Appearance', value: 'Thick, mucoid, currant-jelly', refRange: 'Clear/thin mucoid', flag: 'H' },
        { label: 'Sputum WBCs', value: '>25 /LPF', refRange: '<10 /LPF', flag: 'H' },
        { label: 'Squamous Epithelial Cells', value: '<10 /LPF', refRange: '<10 /LPF', flag: 'N' },
      ],
      question: 'Which organism or condition best matches this sputum presentation?',
      options: [
        {
          id: 'A',
          text: 'Klebsiella pneumoniae pneumonia',
          isCorrect: true,
          rationale:
            'Thick, bloody "currant-jelly" sputum with encapsulated Gram-negative rods in an acceptable lower-airway sample is classic for Klebsiella pneumoniae.',
        },
        {
          id: 'B',
          text: 'Pseudomonas aeruginosa airway infection',
          isCorrect: false,
          rationale:
            'Pseudomonas aeruginosa classically produces bright green sputum from pyocyanin and pyoverdin pigments.',
        },
        {
          id: 'C',
          text: 'Congestive heart failure (pulmonary congestion)',
          isCorrect: false,
          rationale:
            'Congestive heart failure produces rusty sputum WITHOUT pus (containing hemosiderin-laden heart failure cells), not purulent currant-jelly sputum.',
        },
        {
          id: 'D',
          text: 'Ruptured amebic liver abscess (Entamoeba histolytica)',
          isCorrect: false,
          rationale:
            'A ruptured amebic liver abscess produces chocolate-brown "anchovy-sauce" sputum rather than mucoid red currant-jelly sputum.',
        },
      ],
    },
    {
      id: 'up-q-02',
      lessonId: 'up-sputum-bal-sweat',
      vignette:
        'A 29-year-old woman with acute bronchial asthma submits an induced sputum specimen. Wet-mount microscopy shows coiled mucus threads, clusters of ciliated epithelial cells, and colorless hexagonal needle-like crystals alongside abundant eosinophils.',
      labValues: [
        { label: 'Sputum Eosinophils', value: 'Markedly increased', refRange: 'Rare', flag: 'H' },
        { label: 'Prussian Blue Stain', value: 'Negative', refRange: 'Negative', flag: 'N' },
        { label: 'Blood Eosinophils', value: '12%', refRange: '1–4%', flag: 'H' },
      ],
      question: 'Which triad of microscopic structures matches these asthma sputum findings?',
      options: [
        {
          id: 'A',
          text: 'Dittrich’s plugs, carbon-laden macrophages, and fungal hyphae',
          isCorrect: false,
          rationale:
            'Dittrich’s plugs are foul-smelling cheesy masses seen in bronchiectasis/lung abscess, and carbon-laden macrophages reflect smoke or dust exposure (anthracosis).',
        },
        {
          id: 'B',
          text: 'Curschmann’s spirals (coiled mucus), Creola bodies (ciliated epithelial clusters), and Charcot-Leyden crystals (eosinophils)',
          isCorrect: true,
          rationale:
            'Allergic asthma classically produces coiled mucus Curschmann’s spirals, exfoliated ciliated epithelial Creola bodies, and eosinophil-derived hexagonal needle Charcot-Leyden crystals.',
        },
        {
          id: 'C',
          text: 'Pneumoliths (lung stones), heart failure cells, and helminth larvae',
          isCorrect: false,
          rationale:
            'Pneumoliths are calcified fragments from TB/histoplasmosis, and Prussian blue-positive heart failure cells indicate congestive heart failure.',
        },
        {
          id: 'D',
          text: 'Myelin globules, squamous epithelial cells, and Blastomyces budding yeast',
          isCorrect: false,
          rationale:
            'Benign myelin globules can mimic Blastomyces yeast, but neither explains the coiled mucus threads, ciliated clusters, and eosinophil crystals seen here.',
        },
      ],
    },
    {
      id: 'up-q-03',
      lessonId: 'up-sputum-bal-sweat',
      vignette:
        'A 37-year-old immunocompromised man with fever and dry cough undergoes bronchoalveolar lavage (BAL). Gomori methenamine silver (GMS) staining of the BAL fluid reveals cup-shaped cysts within a foamy alveolar exudate.',
      labValues: [
        { label: 'BAL GMS Stain', value: 'Cup-shaped cysts in foamy exudate', refRange: 'Negative', flag: 'H' },
        { label: 'BAL Lymphocytes', value: '28%', refRange: '1–15% (normal BAL)', flag: 'H' },
        { label: 'BAL Neutrophils', value: '2%', refRange: '<3% (normal BAL)', flag: 'N' },
      ],
      question: 'Which cell normally predominates (56–80%) in BAL fluid, and which pathogen is confirmed by the GMS stain?',
      options: [
        {
          id: 'A',
          text: 'Neutrophils; Klebsiella pneumoniae',
          isCorrect: false,
          rationale:
            'Neutrophils make up <3% of normal BAL cells, and Klebsiella is a Gram-negative bacterium rather than a GMS-positive cyst-forming organism.',
        },
        {
          id: 'B',
          text: 'Lymphocytes; Ascaris lumbricoides larvae',
          isCorrect: false,
          rationale:
            'Lymphocytes represent only 1–15% of normal BAL cells, and helminth larvae are seen on wet mounts rather than as GMS-stained cysts.',
        },
        {
          id: 'C',
          text: 'Alveolar macrophages; Pneumocystis jiroveci',
          isCorrect: true,
          rationale:
            'Alveolar macrophages normally predominate (56–80%) in BAL fluid, and BAL is the specimen of choice to detect Pneumocystis jiroveci cysts using GMS or toluidine blue O.',
        },
        {
          id: 'D',
          text: 'Eosinophils; Blastomyces dermatitidis',
          isCorrect: false,
          rationale:
            'Eosinophils make up <1% of normal BAL cells, and Blastomyces forms broad-based budding yeast rather than cup-shaped cysts.',
        },
      ],
    },
    {
      id: 'up-q-04',
      lessonId: 'up-sputum-bal-sweat',
      vignette:
        'A 10-month-old infant with recurrent lung infections and poor weight gain undergoes sweat testing stimulated electrically with pilocarpine. Two adequate sweat samples are tested for chloride.',
      labValues: [
        { label: 'Sweat Chloride (Sample 1)', value: '86 mEq/L', refRange: '<40 Normal; 40 Borderline; >70 CF', flag: 'H' },
        { label: 'Sweat Chloride (Sample 2)', value: '89 mEq/L', refRange: '<40 Normal; 40 Borderline; >70 CF', flag: 'H' },
        { label: 'Sweat Sodium', value: '84 mEq/L', refRange: '<40 mEq/L', flag: 'H' },
      ],
      question: 'Which test method was used, and how should these sweat chloride results be interpreted?',
      options: [
        {
          id: 'A',
          text: 'Pediatric throat swab; values are normal because CF requires >120 mEq/L',
          isCorrect: false,
          rationale:
            'Throat swabs collect airway secretions in infants, not sweat, and sweat chloride >70 mEq/L is already diagnostic for cystic fibrosis.',
        },
        {
          id: 'B',
          text: 'Tracheal aspiration; values are borderline and require repeat testing',
          isCorrect: false,
          rationale:
            'Tracheal aspiration samples airway secretions, and 40 mEq/L—not 86–89 mEq/L—is the borderline sweat chloride level.',
        },
        {
          id: 'C',
          text: 'Hypertonic saline induction; values indicate congestive heart failure',
          isCorrect: false,
          rationale:
            'Hypertonic saline induces sputum collection, whereas elevated sweat chloride reflects defective CFTR salt transport in cystic fibrosis.',
        },
        {
          id: 'D',
          text: 'Gibson-Cooke pilocarpine iontophoresis; values >70 mEq/L are diagnostic for cystic fibrosis',
          isCorrect: true,
          rationale:
            'The Gibson-Cooke pilocarpine iontophoresis sweat test is the gold standard for diagnosing cystic fibrosis, with sweat chloride >70 mEq/L considered diagnostic.',
        },
      ],
    },
    {
      id: 'up-q-05',
      lessonId: 'up-amniotic-hcg',
      vignette:
        'A 28-year-old woman at 32 weeks gestation has a sudden gush of clear vaginal fluid. The lab tests the fluid to distinguish amniotic fluid (premature rupture of membranes) from maternal urine.',
      labValues: [
        { label: 'Fluid Urea', value: '18 mg/dL', refRange: 'AF <30 vs. Urine >300 mg/dL', flag: 'N' },
        { label: 'Fluid Creatinine', value: '1.8 mg/dL', refRange: 'AF <3.5 vs. Urine >10 mg/dL', flag: 'N' },
        { label: 'Air-Dried Slide Microscopy', value: 'Positive fern-like crystals', refRange: 'Negative in urine', flag: 'H' },
      ],
      question: 'How should this clear fluid be classified?',
      options: [
        {
          id: 'A',
          text: 'Amniotic fluid (low urea/creatinine compared with urine plus positive Fern test)',
          isCorrect: true,
          rationale:
            'Amniotic fluid is much more dilute than maternal urine (urea <30 mg/dL, creatinine <3.5 mg/dL) and forms fern-like NaCl–protein crystals when air-dried on a slide.',
        },
        {
          id: 'B',
          text: 'Maternal urine (characterized by urea <30 mg/dL and positive ferning)',
          isCorrect: false,
          rationale:
            'Maternal urine has high urea (>300 mg/dL) and creatinine (>10 mg/dL) and does not produce a positive Fern test.',
        },
        {
          id: 'C',
          text: 'Meconium-stained amniotic fluid indicating fetal death',
          isCorrect: false,
          rationale:
            'Meconium turns amniotic fluid dark green (fetal distress) and fetal death produces dark red-brown fluid—neither matches clear fluid.',
        },
        {
          id: 'D',
          text: 'Normal maternal vaginal secretions (typically fern-negative with high urea)',
          isCorrect: false,
          rationale:
            'Routine vaginal secretions do not form true amniotic arborization (ferning) with this classic clear gush and low urea/creatinine profile.',
        },
      ],
    },
    {
      id: 'up-q-06',
      lessonId: 'up-amniotic-hcg',
      vignette:
        'An Rh-negative pregnant woman with rising anti-D titers undergoes amniocentesis at 30 weeks to evaluate hemolytic disease of the newborn (HDN). The yellow fluid is wrapped in aluminum foil to block light before measuring spectrophotometric ΔA450.',
      labValues: [
        { label: 'Fluid Color', value: 'Yellow', refRange: 'Colorless to pale straw', flag: 'H' },
        { label: 'ΔA450 (Liley Graph)', value: '0.28 (Zone III)', refRange: 'Zone I (<0.08)', flag: 'H' },
        { label: 'Gestational Age', value: '30 weeks', refRange: 'Term 37–40 weeks', flag: 'N' },
      ],
      question: 'Why was the specimen protected from light, and what does Liley Zone III indicate?',
      options: [
        {
          id: 'A',
          text: 'To protect phospholipids for FLM; Zone III indicates a normal unaffected fetus',
          isCorrect: false,
          rationale:
            'FLM specimens are placed on ice and filtered (not foil-wrapped for bilirubin), and Zone I—not Zone III—represents an unaffected or mildly affected fetus.',
        },
        {
          id: 'B',
          text: 'To prevent bilirubin photo-oxidation; Zone III indicates a severely affected fetus needing urgent intervention',
          isCorrect: true,
          rationale:
            'Yellow HDN amniotic fluid contains fetal bilirubin, which breaks down rapidly in light and would falsely lower ΔA450. Liley Zone III marks severe hemolysis requiring immediate delivery or intrauterine transfusion.',
        },
        {
          id: 'C',
          text: 'To keep fetal cells alive for cytogenetics; Zone III indicates fetal death',
          isCorrect: false,
          rationale:
            'Cytogenetic samples are kept at room/body temperature (not dark-wrapped for bilirubin), and fetal death classically yields dark red-brown fluid.',
        },
        {
          id: 'D',
          text: 'To prevent meconium oxidation; Zone III indicates mild hemolysis needing only routine care',
          isCorrect: false,
          rationale:
            'Meconium makes fluid dark green, and moderate (not mild) hemolysis falls in Zone II rather than Zone III.',
        },
      ],
    },
    {
      id: 'up-q-07',
      lessonId: 'up-amniotic-hcg',
      vignette:
        'A 34-year-old woman with gestational diabetes at 36 weeks undergoes amniocentesis for fetal lung maturity (FLM). The sample is properly chilled on ice and filtered, and shows slight blood contamination.',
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
          text: 'Fetal lungs are mature because the L/S ratio is unaffected by blood or maternal diabetes',
          isCorrect: false,
          rationale:
            'Blood and meconium can falsely elevate the L/S ratio, and infants of diabetic mothers can still have immature lungs despite an L/S >2.0.',
        },
        {
          id: 'B',
          text: 'Chilling the sample on ice destroyed the lamellar bodies and invalidated the panel',
          isCorrect: false,
          rationale:
            'Placing FLM samples on ice and filtering them is the standard proper handling method; the low LBC and OD 650 are valid.',
        },
        {
          id: 'C',
          text: 'Fetal lungs are still immature: blood likely raised the L/S ratio, while Amniostat-PG (unaffected by blood), LBC, and OD 650 confirm immaturity',
          isCorrect: true,
          rationale:
            'Blood contamination can falsely push L/S above 2.0. Immunologic Amniostat-PG is unaffected by blood/meconium (and PG matures later in diabetic pregnancies), agreeing with the immature LBC (<32,000/µL) and OD 650 (<0.150).',
        },
        {
          id: 'D',
          text: 'The specimen should have been held at 37°C to preserve surfactant',
          isCorrect: false,
          rationale:
            'Room or 37°C storage is for cytogenetics (living cells), whereas FLM specimens are chilled on ice.',
        },
      ],
    },
    {
      id: 'up-q-08',
      lessonId: 'up-amniotic-hcg',
      vignette:
        'A 31-year-old woman at 16 weeks gestation has an elevated maternal serum AFP on her Quadruple screen, prompting amniocentesis to confirm an open neural tube defect (NTD). For your AUBF review, also identify the test animal used in the classic Hogben hCG pregnancy bioassay.',
      labValues: [
        { label: 'Maternal Serum AFP', value: '3.2 MoM', refRange: '<2.0 MoM', flag: 'H' },
        { label: 'Amniotic Fluid AFP', value: 'Elevated', refRange: 'Normal for 16 wk', flag: 'H' },
        { label: 'Amniotic Fluid AChE', value: 'Positive band', refRange: 'Absent', flag: 'H' },
      ],
      question: 'Which analyte confirms an open NTD, and which animal is used in the Hogben hCG bioassay?',
      options: [
        {
          id: 'A',
          text: 'Inhibin A confirms NTDs; Hogben uses virgin female rabbits',
          isCorrect: false,
          rationale:
            'Inhibin A is a Quadruple screen marker (elevated in Down syndrome), not an NTD confirmatory test, and virgin female rabbits are used in the Friedman test.',
        },
        {
          id: 'B',
          text: 'Unconjugated estriol (uE3) confirms NTDs; Hogben uses immature female mice',
          isCorrect: false,
          rationale:
            'uE3 is a Quadruple screen marker rather than an NTD confirmatory test, and immature female mice are used in the Ascheim-Zondek test.',
        },
        {
          id: 'C',
          text: 'AFP confirms NTDs; Hogben uses male frogs for sperm release',
          isCorrect: false,
          rationale:
            'AFP is the screening test (confirmed by AChE), and male frogs/toads are used in the Galli-Mainini test.',
        },
        {
          id: 'D',
          text: 'Acetylcholinesterase (AChE) confirms NTDs; Hogben uses the female Xenopus toad',
          isCorrect: true,
          rationale:
            'Elevated AFP screens for open NTDs and amniotic fluid Acetylcholinesterase (AChE) confirms them. In classic hCG bioassays, the Hogben test uses female Xenopus toads (egg extrusion).',
        },
      ],
    },
    {
      id: 'up-q-09',
      lessonId: 'up-csf-meningitis',
      vignette:
        'A 54-year-old man presents with a sudden "thunderclap" headache and stiff neck. Lumbar puncture yields three tubes of uniformly bloody CSF that do not clot. After prompt centrifugation, the supernatant is pink-yellow (xanthochromic), and cytospin slides show macrophages containing ingested RBCs (erythrophages).',
      labValues: [
        { label: 'Tube 1 RBC Count', value: '48,000 /µL', refRange: '0 /µL', flag: 'H' },
        { label: 'Tube 3 RBC Count', value: '47,500 /µL', refRange: '0 /µL', flag: 'H' },
        { label: 'Supernatant', value: 'Xanthochromic (pink-yellow)', refRange: 'Colorless/clear', flag: 'H' },
      ],
      question: 'Which condition best explains these CSF findings?',
      options: [
        {
          id: 'A',
          text: 'Intracranial/subarachnoid hemorrhage (uniform RBCs across tubes, xanthochromia, and erythrophages)',
          isCorrect: true,
          rationale:
            'Equal blood across all three tubes (1 = 2 = 3), absence of clots, xanthochromic supernatant, and erythrophages confirm true intracranial/subarachnoid hemorrhage rather than a needle-stick traumatic tap.',
        },
        {
          id: 'B',
          text: 'Traumatic lumbar puncture (blood typically clears from Tube 1 to Tube 3)',
          isCorrect: false,
          rationale:
            'A traumatic tap clears progressively across tubes (1 > 2 > 3), often forms clots, leaves a clear supernatant, and lacks erythrophages.',
        },
        {
          id: 'C',
          text: 'Delayed centrifugation artifact from a traumatic tap',
          isCorrect: false,
          rationale:
            'Delayed centrifugation can cause mild in vitro hemolysis, but it does not produce equal RBC counts across tubes or macrophages containing ingested RBCs (erythrophages).',
        },
        {
          id: 'D',
          text: 'Acute viral meningitis',
          isCorrect: false,
          rationale:
            'Viral meningitis shows clear CSF with lymphocytic pleocytosis, not tens of thousands of RBCs, xanthochromia, and erythrophages.',
        },
      ],
    },
    {
      id: 'up-q-10',
      lessonId: 'up-csf-meningitis',
      vignette:
        'A traumatic lumbar puncture yields CSF diluted 1:2 with 3% acetic acid and methylene blue for a manual Neubauer WBC count. Across 4 large corner squares (area = 4 mm², depth = 0.1 mm), 40 WBCs are counted. Use the Neubauer formula [(Cells × Dilution) / (Squares × 0.1)] and subtract 1 WBC per 700 RBCs for blood contamination.',
      labValues: [
        { label: 'WBCs Counted (4 large squares)', value: '40 cells', refRange: 'Depth = 0.1 mm', flag: 'N' },
        { label: 'Dilution Factor', value: '1:2 (×2)', refRange: '3% acetic acid lyses RBCs', flag: 'N' },
        { label: 'CSF RBC Count', value: '14,000 /µL', refRange: 'Subtract 1 WBC / 700 RBCs', flag: 'H' },
      ],
      question: 'What are the uncorrected and blood-corrected CSF WBC counts?',
      options: [
        {
          id: 'A',
          text: 'Uncorrected WBC = 20 /µL; Corrected WBC = 0 /µL',
          isCorrect: false,
          rationale:
            'Volume counted is 4 × 0.1 = 0.4 µL. Dividing (40 × 2) by 0.4 gives 200 /µL, not 20 /µL.',
        },
        {
          id: 'B',
          text: 'Uncorrected WBC = 200 /µL; Corrected WBC = 180 /µL',
          isCorrect: true,
          rationale:
            'Volume counted = 4 × 0.1 = 0.4 µL, so uncorrected WBC = (40 × 2) / 0.4 = 200 /µL. Subtracting 1 WBC per 700 RBCs (14,000 / 700 = 20 WBCs) yields a corrected count of 180 /µL.',
        },
        {
          id: 'C',
          text: 'Uncorrected WBC = 200 /µL; Corrected WBC = 198 /µL',
          isCorrect: false,
          rationale:
            'The traumatic tap correction subtracts 1 WBC per 700 RBCs (20 WBCs for 14,000 RBCs), not 1 per 7,000 RBCs.',
        },
        {
          id: 'D',
          text: 'Uncorrected WBC = 80 /µL; Corrected WBC = 60 /µL',
          isCorrect: false,
          rationale:
            '80 is only (40 × 2) before dividing by the counted chamber volume of 0.4 µL.',
        },
      ],
    },
    {
      id: 'up-q-11',
      lessonId: 'up-csf-meningitis',
      vignette:
        'A 33-year-old woman with optic neuritis and numbness undergoes lumbar puncture with paired serum testing. CSF electrophoresis shows 4 oligoclonal bands that are absent in her serum, and myelin basic protein (MBP) is elevated.',
      labValues: [
        { label: 'CSF Total Protein', value: '52 mg/dL', refRange: '15–45 mg/dL', flag: 'H' },
        { label: 'CSF/Serum Albumin Index', value: '6.2', refRange: '<9.0 (intact BBB)', flag: 'N' },
        { label: 'CSF IgG Index', value: '1.18', refRange: '≤0.77 (normal)', flag: 'H' },
        { label: 'Oligoclonal Bands', value: '4 bands in CSF only', refRange: 'Absent', flag: 'H' },
      ],
      question: 'How should the blood-brain barrier (BBB) status and IgG findings be interpreted?',
      options: [
        {
          id: 'A',
          text: 'Severe blood-brain barrier disruption causing passive leakage of serum proteins into CSF',
          isCorrect: false,
          rationale:
            'A CSF/Serum Albumin Index <9.0 confirms an intact blood-brain barrier rather than BBB breakdown.',
        },
        {
          id: 'B',
          text: 'Hepatic encephalopathy / Reye’s syndrome',
          isCorrect: false,
          rationale:
            'Hepatic coma and Reye’s syndrome elevate CSF glutamine (>35 mg/dL), not CSF-only oligoclonal bands and MBP.',
        },
        {
          id: 'C',
          text: 'Intact blood-brain barrier with intrathecal IgG synthesis consistent with multiple sclerosis',
          isCorrect: true,
          rationale:
            'An Albumin Index <9.0 confirms an intact BBB, while an IgG Index >0.77 plus ≥2 CSF-only oligoclonal bands and elevated MBP show intrathecal IgG synthesis and demyelination typical of multiple sclerosis.',
        },
        {
          id: 'D',
          text: 'Systemic serum gammopathy spilling identical antibodies into the CSF',
          isCorrect: false,
          rationale:
            'Passive spillover from serum produces matching oligoclonal bands in both serum and CSF, not CSF-only bands.',
        },
      ],
    },
    {
      id: 'up-q-12',
      lessonId: 'up-csf-meningitis',
      vignette:
        'A 19-year-old college student presents with high fever, petechial rash, and confusion. CSF is turbid with 1,850 WBCs/µL (92% neutrophils/PMNs). Plasma glucose drawn 2 hours earlier was 100 mg/dL, and the CSF Limulus Lysate Test is positive.',
      labValues: [
        { label: 'CSF Glucose', value: '18 mg/dL', refRange: '60–70% of plasma (60–70 mg/dL)', flag: 'L' },
        { label: 'CSF Lactate', value: '48 mg/dL', refRange: '<25 mg/dL (>35 bacterial)', flag: 'H' },
        { label: 'CSF Protein', value: '210 mg/dL', refRange: '15–45 mg/dL', flag: 'H' },
        { label: 'Limulus Lysate Test', value: 'Positive (gel clot)', refRange: 'Negative', flag: 'H' },
      ],
      question: 'Which type of meningitis and Limulus Lysate principle match these CSF findings?',
      options: [
        {
          id: 'A',
          text: 'Viral meningitis; Limulus Lysate detects enteroviral RNA',
          isCorrect: false,
          rationale:
            'Viral meningitis shows lymphocytes, normal glucose, lactate <25 mg/dL, and a negative Limulus Lysate test.',
        },
        {
          id: 'B',
          text: 'Tubercular meningitis; Limulus Lysate detects mycobacterial pellicle clot proteins',
          isCorrect: false,
          rationale:
            'TB meningitis is lymphocyte/monocyte-predominant and forms a pellicle clot on refrigeration; Limulus Lysate detects Gram-negative endotoxin, not mycobacteria.',
        },
        {
          id: 'C',
          text: 'Fungal meningitis (Cryptococcus); Limulus Lysate detects fungal capsular antigen',
          isCorrect: false,
          rationale:
            'Cryptococcal meningitis is lymphocyte-predominant and diagnosed by India ink or cryptococcal antigen, not Limulus Lysate.',
        },
        {
          id: 'D',
          text: 'Bacterial meningitis (e.g., Neisseria meningitidis); Limulus Lysate detects Gram-negative bacterial endotoxin',
          isCorrect: true,
          rationale:
            'High PMNs, markedly low glucose, elevated lactate (>35 mg/dL), and high protein confirm acute bacterial meningitis. The horseshoe crab Limulus Lysate test specifically clots in the presence of Gram-negative endotoxin (such as N. meningitidis).',
        },
      ],
    },
    {
      id: 'up-q-17',
      lessonId: 'up-seminal-fluid',
      vignette:
        'A fertility clinic performs a manual sperm concentration on an Improved Neubauer chamber using the shortcut formula for 2 WBC squares (Sperm concentration = # sperm counted in 2 WBC squares × 100,000). Thirty-five (35) sperm are counted in a 4.0 mL ejaculate (Total count = Concentration × Volume).',
      labValues: [
        { label: 'Dilution (Cold Water)', value: '1:20', refRange: '1:20 standard', flag: 'N' },
        { label: 'Sperm Counted (2 WBC sq)', value: '35 sperm', refRange: 'Shortcut: × 100,000', flag: 'N' },
        { label: 'Specimen Volume', value: '4.0 mL', refRange: '2–5 mL', flag: 'N' },
      ],
      question: 'What are the calculated sperm concentration and total sperm count per ejaculate?',
      options: [
        {
          id: 'A',
          text: '3.5 million/mL and 14 million/ejaculate (both low — oligospermia)',
          isCorrect: true,
          rationale:
            'Using the 2-WBC-square shortcut: 35 × 100,000 = 3,500,000/mL (3.5 million/mL, well below the 20–160 million/mL normal range). Multiplying by 4.0 mL yields 14 million/ejaculate (below the ≥40 million threshold).',
        },
        {
          id: 'B',
          text: '35 million/mL and 140 million/ejaculate (both normal)',
          isCorrect: false,
          rationale:
            '35 million/mL is what you would get using the 5-RBC-square shortcut (× 1,000,000), not the 2-WBC-square shortcut (× 100,000).',
        },
        {
          id: 'C',
          text: '3.5 million/mL and 3.5 million/ejaculate',
          isCorrect: false,
          rationale:
            'Total sperm count per ejaculate must multiply concentration (3.5 million/mL) by the 4.0 mL specimen volume.',
        },
        {
          id: 'D',
          text: '17.5 million/mL and 70 million/ejaculate',
          isCorrect: false,
          rationale:
            'Check the decimal place: 35 × 100,000 equals 3,500,000 (3.5 million/mL), not 17.5 million/mL.',
        },
      ],
    },
    {
      id: 'up-q-18',
      lessonId: 'up-seminal-fluid',
      vignette:
        'A 32-year-old man evaluated for infertility has low semen volume (0.8 mL) and markedly decreased seminal fructose (0.4 µmol/ejaculate; normal ≥1.3 µmol), while prostatic acid phosphatase (240 U) and neutral alpha-glucosidase (28 mU) remain within normal limits.',
      labValues: [
        { label: 'Semen Volume', value: '0.8 mL', refRange: '2–5 mL', flag: 'L' },
        { label: 'Seminal Fructose', value: '0.4 µmol/ejaculate', refRange: '≥1.3 µmol/ejaculate', flag: 'L' },
        { label: 'Neutral α-Glucosidase', value: '28 mU/ejaculate', refRange: '≥20 mU/ejaculate', flag: 'N' },
        { label: 'Acid Phosphatase', value: '240 U/ejaculate', refRange: '≥200 U/ejaculate', flag: 'N' },
      ],
      question: 'Which accessory structure is dysfunctional, and what proportion of normal semen volume does it supply?',
      options: [
        {
          id: 'A',
          text: 'Prostate gland; contributes 60–70% of semen volume and all seminal fructose',
          isCorrect: false,
          rationale:
            'The prostate contributes 20–30% of semen volume (rich in zinc, citric acid, and acid phosphatase—which is normal here), not seminal fructose.',
        },
        {
          id: 'B',
          text: 'Seminal vesicles; contribute 60–70% of semen volume and supply seminal fructose',
          isCorrect: true,
          rationale:
            'The seminal vesicles are the major contributor to semen volume (60–70%) and supply seminal fructose (screened with Resorcinol for an orange-red color); low volume with low fructose and normal ACP/α-glucosidase localizes the defect to the seminal vesicles.',
        },
        {
          id: 'C',
          text: 'Bulbourethral (Cowper’s) glands; contribute 20–30% of semen volume as acidic fluid',
          isCorrect: false,
          rationale:
            'Cowper’s glands contribute only 5% of semen volume as thick alkaline mucus that neutralizes residual urethral acidity.',
        },
        {
          id: 'D',
          text: 'Epididymis and testes; contribute 60–70% of semen volume along with neutral α-glucosidase',
          isCorrect: false,
          rationale:
            'Spermatozoa from the testes/epididymis make up only 5% of semen volume, and normal neutral α-glucosidase (28 mU) rules out epididymal dysfunction.',
        },
      ],
    },
    {
      id: 'up-q-19',
      lessonId: 'up-seminal-fluid',
      vignette:
        'A 30-year-old man has normal sperm concentration (55 million/mL) but markedly decreased sperm motility (18% motile). To test viability, the technologist performs a Modified Bloom’s Eosin-Nigrosin stain and observes 82% red-stained sperm heads.',
      labValues: [
        { label: 'Sperm Concentration', value: '55 million/mL', refRange: '20–160 million/mL', flag: 'N' },
        { label: 'Motility (1 hr)', value: '18%', refRange: '>50% within 1 hr', flag: 'L' },
        { label: 'Eosin-Nigrosin Stain', value: '82% Red / 18% Unstained', refRange: '≥75% Unstained (Live)', flag: 'L' },
      ],
      question: 'How should the Eosin-Nigrosin result be interpreted, and what term describes this abnormality?',
      options: [
        {
          id: 'A',
          text: '82% of sperm are viable; Aspermia',
          isCorrect: false,
          rationale:
            'Eosin enters damaged membranes of DEAD sperm (turning them red); only live sperm stay unstained. Aspermia means no ejaculate.',
        },
        {
          id: 'B',
          text: '82% of sperm are motile because Nigrosin stains live flagella; Azoospermia',
          isCorrect: false,
          rationale:
            'Azoospermia means complete absence of sperm cells, whereas 55 million/mL sperm are present here.',
        },
        {
          id: 'C',
          text: '82% of sperm are dead (red-stained); Necrospermia',
          isCorrect: true,
          rationale:
            'In Modified Bloom’s Eosin-Nigrosin viability test, living sperm exclude eosin (appearing unstained/bluish-white, normal ≥75%), while dead sperm absorb eosin and stain red—indicating necrospermia (dead/immotile sperm).',
        },
        {
          id: 'D',
          text: 'Male antisperm antibodies confirmed; Varicocele',
          isCorrect: false,
          rationale:
            'Antisperm antibodies require MAR or Immunobead testing (with sperm clumping), and varicocele is diagnosed with tapered heads on morphology.',
        },
      ],
    },
    {
      id: 'up-q-20',
      lessonId: 'up-seminal-fluid',
      vignette:
        'A forensic laboratory screens vaginal swab extract in an alleged sexual assault case. After obtaining positive acid phosphatase and glycoprotein p30 results, the technologist performs Barbiero’s crystal test using saturated picric acid + trichloroacetic acid (TCA).',
      labValues: [
        { label: 'Glycoprotein p30 (PSA)', value: 'Positive', refRange: 'Specific prostatic marker', flag: 'H' },
        { label: 'Reagent Used', value: 'Saturated picric acid + TCA', refRange: 'Barbiero’s test', flag: 'N' },
      ],
      question: 'Which analyte does Barbiero’s test detect, and what crystal morphology confirms a positive reaction?',
      options: [
        {
          id: 'A',
          text: 'Choline; dark brown rhombic crystals (not specific)',
          isCorrect: false,
          rationale:
            'Choline forming dark brown rhombic crystals with iodine + KI is the Florence test, which is not specific for semen.',
        },
        {
          id: 'B',
          text: 'Fructose; orange-red precipitate on boiling',
          isCorrect: false,
          rationale:
            'An orange-red color with Resorcinol is the screening test for seminal fluid fructose (fertility testing), not Barbiero’s forensic crystal test.',
        },
        {
          id: 'C',
          text: 'Spermine; clear square envelope crystals',
          isCorrect: false,
          rationale:
            'Barbiero’s test forms yellow leaf-like crystals with spermine—square envelopes describe calcium oxalate dihydrate.',
        },
        {
          id: 'D',
          text: 'Spermine; yellow leaf-like crystals (very specific for semen)',
          isCorrect: true,
          rationale:
            'Barbiero’s test uses saturated picric acid + TCA to react with prostatic spermine, forming characteristic yellow leaf-like crystals that are very specific for semen.',
        },
      ],
    },
  ],
  trueFalse: [
    {
      id: 'up-tf-01',
      lessonId: 'up-sputum-bal-sweat',
      vignette: '',
      question:
        'True or False: In congestive heart failure (CHF), rusty sputum lacks pus and contains Prussian blue-positive hemosiderin-laden macrophages ("heart failure cells"), whereas rusty sputum with pus indicates lobar pneumonia.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Rusty sputum without pus marks CHF (Prussian blue-positive heart failure cells), whereas rusty sputum with pus characterizes lobar pneumonia caused by Streptococcus pneumoniae.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'CHF produces non-purulent rusty sputum with hemosiderin-laden macrophages, distinguishing it clinically from purulent pneumococcal lobar pneumonia.',
        },
      ],
    },
    {
      id: 'up-tf-02',
      lessonId: 'up-sputum-bal-sweat',
      vignette: '',
      question:
        'True or False: On the Gibson-Cooke pilocarpine iontophoresis sweat test, a sweat chloride value of 40 mEq/L is already diagnostic for cystic fibrosis without requiring repeat testing.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'A sweat chloride of 40 mEq/L is only borderline and must be repeated; >70 mEq/L is diagnostic for cystic fibrosis (<40 mEq/L is normal).',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. In the Gibson-Cooke sweat test, <40 mEq/L is normal, 40 mEq/L is borderline (repeat required), and >70 mEq/L is diagnostic for cystic fibrosis.',
        },
      ],
    },
    {
      id: 'up-tf-03',
      lessonId: 'up-amniotic-hcg',
      vignette: '',
      question:
        'True or False: Amniotic fluid specimens for cytogenetic analysis must be kept at room or body temperature (never chilled on ice or frozen) to maintain fetal cell viability.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Cytogenetic specimens require living fetal cells and are held at room or body temperature (37°C), unlike FLM specimens (chilled on ice and filtered) and HDN bilirubin samples (protected from light).',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'Chilling or freezing kills the fetal cells needed for karyotyping; only FLM samples are placed on ice immediately.',
        },
      ],
    },
    {
      id: 'up-tf-04',
      lessonId: 'up-amniotic-hcg',
      vignette: '',
      question:
        'True or False: In second-trimester maternal serum Quadruple screening for Down syndrome, alpha-fetoprotein (AFP) and unconjugated estriol (uE3) are both elevated while hCG and Inhibin A are decreased.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'Down syndrome shows the opposite pattern: decreased AFP and uE3 alongside elevated hCG and Inhibin A.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. The classic Down syndrome Quadruple screen pattern is ↓AFP, ↓uE3, ↑hCG, and ↑Inhibin A.',
        },
      ],
    },
    {
      id: 'up-tf-05',
      lessonId: 'up-csf-meningitis',
      vignette: '',
      question:
        'True or False: When only a single tube of CSF is collected by lumbar puncture, the required testing priority order is Microbiology first, followed by Hematology, and then Chemistry/Serology.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. A single CSF tube must be processed Micro → Hema → Chem to prevent bacterial contamination from chemistry/hematology sampling before culture.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'Although Tube 1 of a 3-tube draw goes to Chemistry/Serology, a single-tube draw must go to Microbiology first (Micro → Hema → Chem).',
        },
      ],
    },
    {
      id: 'up-tf-06',
      lessonId: 'up-csf-meningitis',
      vignette: '',
      question:
        'True or False: In acute bacterial meningitis, CSF lactate typically stays below 25 mg/dL and the LDH isoenzyme pattern remains in the normal 1 > 2 > 3 > 4 > 5 order.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'Bacterial meningitis elevates CSF lactate (>35 mg/dL) and flips the LDH isoenzyme order to 5 > 4 > 3 > 2 > 1 because of neutrophil influx.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. CSF lactate rises above 35 mg/dL in bacterial meningitis (>25 mg/dL in TB/fungal) and LDH shifts from normal 1 > 2 > 3 > 4 > 5 to 5 > 4 > 3 > 2 > 1.',
        },
      ],
    },
    {
      id: 'up-tf-07',
      lessonId: 'up-seminal-fluid',
      vignette: '',
      question:
        'True or False: Seminal fluid should be collected after 2–3 days of abstinence (not exceeding 5 days), delivered within 1 hour, and analyzed only after 30–60 minutes of liquefaction at 37°C.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Proper semen analysis requires 2–3 days abstinence (≤5 days), delivery within 1 hour at room temperature, incubation at 37°C, and testing after 30–60 minutes of liquefaction.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'Analyzing semen before complete liquefaction (30–60 minutes) traps spermatozoa in gelled coagulum and invalidates motility and cell counts.',
        },
      ],
    },
    {
      id: 'up-tf-08',
      lessonId: 'up-seminal-fluid',
      vignette: '',
      question:
        'True or False: Post-vasectomy semen clearance begins 2 weeks after surgery and requires only a single sperm-free specimen to confirm sterility.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'Post-vasectomy testing starts 2 months after surgery (not 2 weeks) and requires 2 consecutive monthly specimens with zero sperm.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. Post-vasectomy screening begins 2 months after surgery and continues until 2 consecutive monthly samples show zero spermatozoa.',
        },
      ],
    },
  ],
  multipleChoice: [
    {
      id: 'up-mc-01',
      lessonId: 'up-sputum-bal-sweat',
      vignette: '',
      question:
        'Which sputum finding consists of harmless lipid/phospholipid globules that closely mimic Blastomyces dermatitidis budding yeast on microscopy?',
      options: [
        {
          id: 'A',
          text: 'Myelin globules',
          isCorrect: true,
          rationale:
            'Myelin globules are benign airway structures that closely resemble the broad-based budding yeast of Blastomyces dermatitidis.',
        },
        {
          id: 'B',
          text: 'Dittrich’s plugs',
          isCorrect: false,
          rationale:
            'Dittrich’s plugs are foul-smelling, grayish-yellow cheesy masses seen in bronchiectasis and lung abscess.',
        },
        {
          id: 'C',
          text: 'Charcot-Leyden crystals',
          isCorrect: false,
          rationale:
            'Charcot-Leyden crystals are colorless hexagonal needle-like crystals derived from eosinophils in bronchial asthma.',
        },
        {
          id: 'D',
          text: 'Creola bodies',
          isCorrect: false,
          rationale:
            'Creola bodies are clusters of exfoliated ciliated bronchial epithelial cells seen in asthma.',
        },
      ],
    },
    {
      id: 'up-mc-02',
      lessonId: 'up-sputum-bal-sweat',
      vignette: '',
      question:
        'When a 24-hour sputum specimen from a patient with bronchiectasis or lung abscess settles, what are the three layers from top to bottom?',
      options: [
        {
          id: 'A',
          text: 'Purulent sediment on top, frothy mucus in the middle, and clear serous fluid at the bottom',
          isCorrect: false,
          rationale:
            'Dense purulent sediment and Dittrich’s plugs settle to the bottom layer rather than floating on top.',
        },
        {
          id: 'B',
          text: 'Frothy mucus on top, opalescent serous fluid in the middle, and purulent sediment with Dittrich’s plugs at the bottom',
          isCorrect: true,
          rationale:
            'Standing 24-hour sputum in bronchiectasis, lung abscess, or gangrene separates into top frothy mucus, middle opalescent serous fluid, and bottom purulent sediment containing Dittrich’s plugs.',
        },
        {
          id: 'C',
          text: 'Bloody fibrin clot on top, watery saliva in the middle, and calcified pneumoliths at the bottom',
          isCorrect: false,
          rationale:
            'Pneumoliths are calcified fragments from TB or histoplasmosis, not one of the standard 24-hour sputum layers.',
        },
        {
          id: 'D',
          text: 'Serous fluid on top, Curschmann’s spirals in the middle, and alveolar macrophages at the bottom',
          isCorrect: false,
          rationale:
            'Curschmann’s spirals are microscopic coiled mucus threads characteristic of bronchial asthma, not a macroscopic 24-hour layer.',
        },
      ],
    },
    {
      id: 'up-mc-03',
      lessonId: 'up-amniotic-hcg',
      vignette: '',
      question:
        'Which amniotic fluid creatinine concentration correlates with a fetal gestational age of at least 36 weeks (9 months)?',
      options: [
        {
          id: 'A',
          text: '>0.5 mg/dL',
          isCorrect: false,
          rationale:
            'Values below 2.0 mg/dL reflect less mature fetal renal mass prior to 36 weeks.',
        },
        {
          id: 'B',
          text: '>1.0 mg/dL',
          isCorrect: false,
          rationale:
            '1.0 mg/dL falls below the 2.0 mg/dL maturity threshold for ≥36 weeks.',
        },
        {
          id: 'C',
          text: '>2.0 mg/dL',
          isCorrect: true,
          rationale:
            'Because fetal urine is the major source of amniotic fluid after the 1st trimester, amniotic fluid creatinine >2.0 mg/dL indicates fetal age ≥36 weeks (9 months).',
        },
        {
          id: 'D',
          text: '>10.0 mg/dL',
          isCorrect: false,
          rationale:
            'Creatinine >10 mg/dL is characteristic of maternal urine rather than normal amniotic fluid (<3.5 mg/dL).',
        },
      ],
    },
    {
      id: 'up-mc-04',
      lessonId: 'up-amniotic-hcg',
      vignette: '',
      question:
        'Which classic hCG pregnancy bioassay detects human chorionic gonadotropin by inducing sperm release in a male frog or toad?',
      options: [
        {
          id: 'A',
          text: 'Ascheim-Zondek test',
          isCorrect: false,
          rationale:
            'The Ascheim-Zondek bioassay uses immature female mice.',
        },
        {
          id: 'B',
          text: 'Friedman test',
          isCorrect: false,
          rationale:
            'The Friedman bioassay uses a mature virgin female rabbit.',
        },
        {
          id: 'C',
          text: 'Hogben test',
          isCorrect: false,
          rationale:
            'The Hogben bioassay uses the female Xenopus toad (egg extrusion).',
        },
        {
          id: 'D',
          text: 'Galli-Mainini test',
          isCorrect: true,
          rationale:
            'The Galli-Mainini test injects urine/serum into a male frog or toad and observes sperm release into the cloaca.',
        },
      ],
    },
    {
      id: 'up-mc-05',
      lessonId: 'up-csf-meningitis',
      vignette: '',
      question:
        'Which carbohydrate-deficient protein isoform ("tau" protein) is unique to cerebrospinal fluid and confirms a CSF leak such as rhinorrhea or otorrhea?',
      options: [
        {
          id: 'A',
          text: 'Beta-2 transferrin',
          isCorrect: true,
          rationale:
            'Beta-2 transferrin ("tau") is found exclusively in CSF (not normal serum or nasal secretions), making it the specific marker for CSF leakage.',
        },
        {
          id: 'B',
          text: 'Pre-albumin (transthyretin)',
          isCorrect: false,
          rationale:
            'Pre-albumin is the second most abundant protein in normal CSF (after albumin), but it is also present in serum and is not specific for CSF leakage.',
        },
        {
          id: 'C',
          text: 'Myelin basic protein (MBP)',
          isCorrect: false,
          rationale:
            'Myelin basic protein indicates active CNS demyelination (such as multiple sclerosis), not CSF leakage.',
        },
        {
          id: 'D',
          text: 'CSF glutamine',
          isCorrect: false,
          rationale:
            'CSF glutamine (normal 8–18 mg/dL) is an amino acid metabolite elevated in hepatic coma and Reye’s syndrome.',
        },
      ],
    },
    {
      id: 'up-mc-06',
      lessonId: 'up-csf-meningitis',
      vignette: '',
      question:
        'According to Henry’s traumatic tap correction rule, how much protein should be subtracted from CSF total protein for every 10,000 RBCs/µL?',
      options: [
        {
          id: 'A',
          text: '1 mg/dL per 10,000 RBCs/µL',
          isCorrect: false,
          rationale:
            'Strasinger’s rule subtracts 1 mg/dL per 1,200 RBCs/µL, not per 10,000 RBCs/µL.',
        },
        {
          id: 'B',
          text: '8 mg/dL per 10,000 RBCs/µL',
          isCorrect: true,
          rationale:
            'Henry’s traumatic tap rule subtracts 8 mg/dL of protein for every 10,000 RBCs/µL (whereas Strasinger subtracts 1 mg/dL per 1,200 RBCs/µL).',
        },
        {
          id: 'C',
          text: '15 mg/dL per 10,000 RBCs/µL',
          isCorrect: false,
          rationale:
            '15 mg/dL is the lower reference limit for normal CSF total protein (15–45 mg/dL), not Henry’s RBC correction factor.',
        },
        {
          id: 'D',
          text: '45 mg/dL per 10,000 RBCs/µL',
          isCorrect: false,
          rationale:
            '45 mg/dL is the upper reference limit for normal CSF total protein, not the RBC correction factor.',
        },
      ],
    },
    {
      id: 'up-mc-07',
      lessonId: 'up-seminal-fluid',
      vignette: '',
      question:
        'Which stain is the method of choice for evaluating sperm head, neck, and tail morphology under routine (>30%) and Kruger strict (>14%) criteria?',
      options: [
        {
          id: 'A',
          text: 'Modified Bloom’s Eosin-Nigrosin stain',
          isCorrect: false,
          rationale:
            'Modified Bloom’s Eosin-Nigrosin assesses sperm viability (live unstained vs. dead red), not detailed morphology.',
        },
        {
          id: 'B',
          text: 'Prussian blue stain',
          isCorrect: false,
          rationale:
            'Prussian blue stains iron/hemosiderin in sputum heart failure cells, not spermatozoa morphology.',
        },
        {
          id: 'C',
          text: 'Papanicolaou stain',
          isCorrect: true,
          rationale:
            'Papanicolaou is the stain of choice for sperm morphology, grading normal forms at >30% (routine) or >14% (Kruger strict criteria).',
        },
        {
          id: 'D',
          text: 'India ink wet mount',
          isCorrect: false,
          rationale:
            'India ink demonstrates the clear capsule halo of Cryptococcus neoformans in CSF.',
        },
      ],
    },
    {
      id: 'up-mc-08',
      lessonId: 'up-seminal-fluid',
      vignette: '',
      question:
        'Which biochemical marker is specific for the epididymis and falls below 20 mU/ejaculate in epididymal disorders?',
      options: [
        {
          id: 'A',
          text: 'Seminal fructose',
          isCorrect: false,
          rationale:
            'Fructose (≥1.3 µmol/ejaculate) is produced by the seminal vesicles, not the epididymis.',
        },
        {
          id: 'B',
          text: 'Citric acid',
          isCorrect: false,
          rationale:
            'Citric acid (≥52 µmol/ejaculate) is a prostatic fluid marker.',
        },
        {
          id: 'C',
          text: 'Zinc',
          isCorrect: false,
          rationale:
            'Zinc (≥2.4 µmol/ejaculate) and acid phosphatase (≥200 U/ejaculate) reflect prostatic secretion.',
        },
        {
          id: 'D',
          text: 'Neutral alpha-glucosidase',
          isCorrect: true,
          rationale:
            'Neutral alpha-glucosidase (normal ≥20 mU/ejaculate) is the specific biochemical marker for epididymal function.',
        },
      ],
    },
  ],
};
