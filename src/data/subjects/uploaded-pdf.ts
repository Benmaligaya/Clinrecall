import type { SubjectModule } from '../types';

export const uploadedPdfSubject: SubjectModule = {
  meta: {
    id: 'uploaded-pdf',
    name: 'Uploaded PDF: Body Fluids (AUBF)',
    shortCode: 'Uploaded PDF',
    tagline: 'Sputum, BAL, Sweat Test, Amniotic Fluid, CSF, Synovial & Seminal Fluid (Lovendino AUBF Notes)',
    accent: 'sky',
    examFocus: 'CSF 3-tube & meningitis, FLM/Liley OD 450, sputum & sweat Cl⁻, synovial crystals/groups, & semen analysis',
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
        'Clear vaginal fluid from a 32-week pregnant patient has Urea = 18 mg/dL (amniotic fluid <30 vs. urine >300), Creatinine = 1.8 mg/dL (AF <3.5 vs. urine >10), and forms fern-like NaCl–protein crystals when air-dried.',
      labValues: [
        { label: 'Fluid Urea', value: '18 mg/dL', refRange: 'AF <30 vs. Urine >300 mg/dL', flag: 'N' },
        { label: 'Fluid Creatinine', value: '1.8 mg/dL', refRange: 'AF <3.5 vs. Urine >10 mg/dL', flag: 'N' },
        { label: 'Fern Test', value: 'Positive arborization', refRange: 'Negative in urine', flag: 'H' },
      ],
      question: 'True or False: These results confirm that the fluid is amniotic fluid rather than maternal urine.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Amniotic fluid has low urea (<30 mg/dL) and creatinine (<3.5 mg/dL) compared with maternal urine and gives a positive Fern test when air-dried.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'Maternal urine would instead show much higher urea (>300 mg/dL) and creatinine (>10 mg/dL) and a negative Fern test.',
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
        'A lumbar puncture produces three uniformly bloody CSF tubes (Tube 1 = 48,000 RBC/µL, Tube 3 = 47,500 RBC/µL) that do not clot. After centrifugation, the supernatant is yellow (xanthochromic), and cytospin reveals macrophages containing ingested RBCs (erythrophages).',
      labValues: [
        { label: 'Tube 1 RBC Count', value: '48,000 /µL', refRange: '0 /µL', flag: 'H' },
        { label: 'Tube 3 RBC Count', value: '47,500 /µL', refRange: '0 /µL', flag: 'H' },
        { label: 'Supernatant', value: 'Xanthochromic (yellow)', refRange: 'Colorless/clear', flag: 'H' },
      ],
      question: 'True or False: This pattern indicates a traumatic lumbar puncture rather than intracranial hemorrhage (ICH).',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'A traumatic tap clears from Tube 1 to Tube 3 (1 > 2 > 3), leaves a clear supernatant, may form clots, and has no erythrophages.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. Uniform blood across all 3 tubes (1 = 2 = 3), absence of clotting, xanthochromic supernatant, and erythrophages confirm intracranial/subarachnoid hemorrhage (ICH/SAH).',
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
        'A patient with low semen volume has decreased seminal fructose (0.4 µmol/ejaculate; normal ≥1.3 µmol), while prostatic acid phosphatase (240 U) and neutral alpha-glucosidase (28 mU) remain normal.',
      labValues: [
        { label: 'Seminal Fructose', value: '0.4 µmol/ejaculate', refRange: '≥1.3 µmol/ejaculate', flag: 'L' },
        { label: 'Neutral α-Glucosidase', value: '28 mU/ejaculate', refRange: '≥20 mU/ejaculate', flag: 'N' },
        { label: 'Acid Phosphatase', value: '240 U/ejaculate', refRange: '≥200 U/ejaculate', flag: 'N' },
      ],
      question: 'True or False: The prostate gland contributes 60–70% of semen volume and is the source of seminal fructose.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'The prostate contributes only 20–30% of semen volume (rich in zinc, citric acid, and acid phosphatase—normal here), not fructose.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. The seminal vesicles contribute 60–70% of semen volume and supply seminal fructose (tested with Resorcinol), whereas the prostate contributes 20–30% as acidic fluid rich in zinc, citric acid, and ACP.',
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
};
