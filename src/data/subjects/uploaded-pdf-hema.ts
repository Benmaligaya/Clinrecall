import type { SubjectModule } from '../types';

export const uploadedPdfHemaSubject: SubjectModule = {
  meta: {
    id: 'uploaded-pdf-hema',
    name: 'Hematology: Hematopoiesis, Spleen, Marrow, RBC Kinetics & Review',
    shortCode: 'Uploaded PDF',
    tagline:
      'Stem Cells, Splenic Filtering, Marrow Biopsy, RBC Production/Destruction & Board Review (Lovendino & Rojas Notes)',
    accent: 'sky',
    examFocus:
      'TSC/PSC/MSC, Mesoblastic–Hepatic–Medullary stages, Spleen culling/pitting, M:E ratio & trephine biopsy, EPO JAK2/STAT5 & suckling-pig islands, RBC pathways, intravascular hemolysis & leukemias',
  },
  lessons: [
    {
      id: 'uphema-hematopoiesis',
      title: 'Hematopoiesis, Stem Cells & Developmental Phases',
      estimatedMinutes: 16,
      feynmanSummary:
        'Hematopoiesis is the body’s lifelong blood-cell factory: starting from one master pluripotent stem cell in embryo—first inside the yolk sac, shifting to the fetal liver, and finally settling inside red bone marrow—it balances self-renewal, proliferation, differentiation, and programmed cell death (apoptosis) so mature RBCs, WBCs, and platelets continuously enter the circulation.',
      labPrinciple:
        'Hematopoietic stem cells (HSCs) are the foundation of the adult hematopoietic system and fall into three functional classes: (1) Totipotential Stem Cell (TSC), present in the first few hours after ovum fertilization, able to develop into any human cell type including embryo-to-fetus development; (2) Pluripotential Stem Cell (PSC), present several days after fertilization, able to form any cell type EXCEPT a whole fetus; and (3) Multipotential Stem Cell (MSC), derived from PSCs and present in adults, restricted to specific tissue lineages (e.g., marrow MSCs yield blood cells, bone, cartilage, and adipocytes). Two stem cell theories exist: the Monophyletic theory (all blood cells derive from a single pluripotent HSC—most widely accepted today) vs. the Polyphyletic theory (each blood cell lineage derives from its own unique stem cell). The hematopoietic microenvironment supports self-renewal, proliferation/differentiation, and apoptosis via stromal cells secreting the extracellular matrix (ECM). Lineages divide into Common Myeloid Progenitor (CMP -> CFU-GEMM: Erythropoiesis [BFU-E/CFU-E + EPO], Granulocytopoiesis [CFU-GM/G/EO/BASO + GM-CSF/G-CSF/IL-3/IL-5], Monocytopoiesis [M-CSF], Thrombocytopoiesis [CFU-Meg + TPO]) and Common Lymphoid Progenitor (CLP -> CFU-L: B cells, T cells, NK cells driven by IL-7, IL-2, IL-4).',
      clinicalCorrelation:
        'Hematopoietic development progresses through three overlapping anatomic phases: (1) Mesoblastic (Yolk Sac) phase begins around Day 19 after fertilization as mesodermal cells migrate to the central yolk sac cavity, producing primitive/transient erythroblasts (primitive hematopoiesis) carrying Embryonic Hemoglobins Gower-1 (2 zeta, 2 epsilon), Gower-2 (2 alpha, 2 epsilon), and Portland (2 zeta, 2 gamma). (2) Hepatic phase begins at the 5th–7th week of gestation as erythroblasts, granulocytes, and monocytes colonize the fetal liver, thymus, spleen, and placenta (extravascular hematopoiesis; major site in the 2nd trimester; marks onset of definitive hematopoiesis and megakaryocyte production; Fetal Hemoglobin Hb F [2 alpha, 2 gamma] predominates with detectable Hb A). (3) Medullary (Myeloid) phase begins before the 5th month in the bone marrow cavity and becomes the primary site by the end of 24 weeks gestation, when measurable EPO, G-CSF, GM-CSF, Hb F, and Hb A appear. In adults, major hematopoietic tissues are bone marrow (primary site), lymph nodes, spleen, liver, and thymus; adult red marrow follows R-S-V-P: Ribs, Sternum/Shoulder blade/Skull (children), Vertebrae, Pelvic bone, and Proximal ends of long bones (with sternum and flat bones principal in adults), producing adult Hb A (2 alpha, 2 beta; predominant) and Hb A2 (2 alpha, 2 delta).',
      visualSimId: 'rbc-coagulation',
      visualPreset: 'rbc-morphometry',
      highYieldPearls: [
        'Stem cells: TSC = first hours post-fertilization (can form fetus); PSC = several days post-fertilization (any cell type except fetus); MSC = adult restricted tissue lineages.',
        'Monophyletic theory (single pluripotent HSC gives rise to all blood lineages) is the most widely accepted theory.',
        '3 Developmental Stages: Mesoblastic (Day 19 yolk sac -> Gower-1, Gower-2, Portland) -> Hepatic (Weeks 5–7, major 2nd trimester -> Hb F, megakaryocytes begin) -> Medullary (<5th mo, chief by 24 wks -> R-S-V-P flat bones, adult Hb A & Hb A2).',
        'Stromal cells secrete extracellular matrix (ECM) supporting HSC self-renewal, proliferation/differentiation, and apoptosis.',
      ],
    },
    {
      id: 'uphema-spleen-markers',
      title: 'Spleen Architecture, Hypersplenism/Asplenia & CD Markers',
      estimatedMinutes: 15,
      feynmanSummary:
        'Think of the spleen as both an immunologic intelligence hub (White Pulp) and a strict quality-control customs checkpoint for red cells (Red Pulp). It holds one-third of the body’s platelets and filters out old RBCs or bite-sized inclusions—so an overactive enlarged spleen drains blood counts (pancytopenia), while losing splenic function floods the smear with leftover Howell-Jolly bodies and elevates all cell counts (pancytosis).',
      labPrinciple:
        'The spleen is the largest secondary lymphoid organ, a key site of extramedullary hematopoiesis, and normally sequesters 30% (1/3) of total body platelets. Histologically it has two compartments: (1) White Pulp (lymphoid tissue containing lymphocytes, macrophages, dendritic cells) organized into PALS (Periarteriolar Lymphoid Sheaths -> T cells reside), Primary follicles (-> B cells reside), Germinal center / Secondary follicle (-> activated B cells reside), surrounded by the Marginal zone (reticular meshwork with blood vessels, macrophages, memory B cells, and CD4 T cells); and (2) Red Pulp (Cords of Billroth + splenic sinuses, >1/2 total splenic volume) packed with specialized macrophages that destroy senescent RBCs by Culling (phagocytosis and degradation of aged/damaged intact RBCs) or extract inclusions without destroying the cell by Pitting. Immunophenotyping CD markers include: CD2 & CD3 (lymphoid pan-T), CD4 (helper/inducer T), CD8 (suppressor/cytotoxic T), CD13 & CD33 (pan-myeloid), CD11c & CD14 (monocytes), CD19 & CD20 (pan-B), CD34 (HSC marker), CD16 & CD56 (NK cells), and CD10 (Pre-CALLA, common ALL marker).',
      clinicalCorrelation:
        'Hypersplenism / Splenomegaly enlarges the splenic filter, trapping excessive circulating cells and causing pancytopenia (simultaneous anemia, leukopenia, and thrombocytopenia). Conversely, Asplenia (absence of splenic function from splenectomy, radiation, malabsorption syndromes, or autosplenectomy—splenic necrosis from sickled RBC entrapment in sickle cell anemia) produces pancytosis and distinct hematologic hallmarks: increased susceptibility to encapsulated bacterial sepsis/meningitis (requiring penicillin prophylaxis in children with sickle cell anemia), acute granulocytosis, acute thrombocytosis with occasional giant platelets, chronic absolute lymphocytosis and monocytosis, circulating immature RBCs, and abundant RBC inclusions/poikilocytes (Howell-Jolly bodies, target cells, burr cells). Key CFUs & cytokines (Tables 7-1 & 4.2): CFU-GEMM (granulocyte, erythrocyte, megakaryocyte, monocyte), CFU-E, CFU-Meg, CFU-M, CFU-GM, CFU-BASO, CFU-EO, CFU-G, CFU-pre-T, CFU-pre-B; EPO (renal peritubular interstitial cells -> prevents apoptosis of BFU-E/CFU-E), G-CSF, GM-CSF, IL-2 (T/NK growth), IL-3 (multilineage HSC proliferation), IL-6 (acute phase reactant & megakaryocyte maturation), IL-10 (anti-inflammatory inhibitor), IL-12 (Th1 differentiation), IL-15 (NK/CD8 cytotoxicity), and IFN-alpha (antiviral/enhances MHC).',
      visualSimId: 'rbc-coagulation',
      visualPreset: 'hemoglobinopathy',
      highYieldPearls: [
        'Spleen = largest lymphoid organ, stores 30% (1/3) of platelets; Red Pulp = Cords of Billroth (>1/2 volume) doing Culling (whole RBC phagocytosis) and Pitting (inclusion removal).',
        'White Pulp zones: PALS = T cells; Primary follicle = B cells; Germinal center = activated B cells; Marginal zone = memory B cells, CD4 T cells & macrophages.',
        'Hypersplenism -> Pancytopenia vs. Asplenia/Autosplenectomy -> Pancytosis, Howell-Jolly bodies, target cells, burr cells & encapsulated bacteria sepsis risk.',
        'High-yield CD markers: CD34 (HSC), CD2/CD3 (pan-T), CD4 (helper), CD8 (cytotoxic), CD19/CD20 (pan-B), CD13/CD33 (pan-myeloid), CD11c/CD14 (monocytes), CD16/CD56 (NK), CD10 (Pre-CALLA).',
      ],
    },
    {
      id: 'uphema-bone-marrow',
      title: 'Bone Marrow Architecture, Biopsy, M:E Ratio & Niche Cytokines',
      estimatedMinutes: 16,
      feynmanSummary:
        'Inside cortical bone cavities lies the adult hematologic powerhouse: red marrow actively churning out 2.5 billion RBCs, 2.5 billion platelets, and 1 billion granulocytes per kilogram every single day. Evaluating marrow takes two complementary samples—an aspirate for sharp individual cell detail and a core trephine biopsy for untouched tissue architecture—alongside the Myeloid-to-Erythroid (M:E) ratio, which excludes lymphocytes and monocytes.',
      labPrinciple:
        'Bone marrow is one of the body’s largest organs: Red (active) marrow contains developing hematopoietic cells and progenitors (newborns 80–90% red, young adults ~60% confined to flat bones/proximal long bones, age 55+ ~40% RM / 60% YM via retrogression—replacement of active marrow by adipocytes). Marrow cellularity (ratio of HSCs to fat) is Normocellular (30–70% HSCs), Hypercellular/Hyperplastic (>70% HSCs), Hypocellular/Hypoplastic (<25–30% HSCs), or Aplastic (few/no HSCs). Normal M:E ratio is 2:1 to 4:1 (3:1 average)—critically, monocytes and lymphocytes are EXCLUDED from the M:E count. Daily marrow output is ~2.5 billion RBCs, 2.5 billion platelets, and 1 billion granulocytes per kg/day, while HSCs sit at 1 per 1,000 nucleated cells. Marrow differential requires counting at least 500 (preferably 1,000) cells; the two most common erythroid stages ("fried egg" appearance) are polychromatophilic and orthochromic normoblasts. Largest marrow cell = Megakaryocyte; Most predominant marrow cell = Neutrophils.',
      clinicalCorrelation:
        'Collection sites: Posterior superior iliac crest (#1 most commonly used), Sternum (occasionally used), Anterior iliac crest & spinal/vertebral bodies (very rarely used), and Upper end of the tibial bone (newborns & infants). Instruments & Specimens: Trephine (Core) Biopsy uses Jamshidi or Westerman-Jensen needles to preserve intact architecture and assess cellularity; Bone Marrow Aspirate uses the University of Illinois sternal needle for individual cell morphology across 6 specimen types—Direct aspirate smears (DAS), Anticoagulated aspirate smears (AAS), Crush smears (CS), Imprints/Touch prep (I/TP), Concentrate/Buffy coat smear (C/BS), and Histologic/Cell block (H/CB). Retain bone marrow smears for 10 years! Normal non-hematopoietic marrow cells carry classic board pitfalls: Osteoblasts (bone-forming, "waterbug" or comet appearance -> mistaken for PLASMA CELLS), Osteoclasts (bone-resorbing -> mistaken for MEGAKARYOCYTES), Macrophages, and Mast cells (20 µm round nucleus, dense granules & membrane projections vs. 10 µm lobed basophil). M:E shifts: Increased in Infection (6:1), Leukemia (25:1), Myeloid hyperplasia (20:1), Erythroid hypoplasia (5:1); Decreased in Myeloid hypoplasia (3:20) and Erythroid hyperplasia (1:20). Mitotic index is normally 1–2% (increased = proliferation, EXCEPT prolonged mitosis in megaloblastic anemia). Functional tools & regulators: Flow cytometry identifies HSC origin; methylcellulose culture assays enumerate CFU-GEMM; Inhibitory cytokines = TGF-beta, TNF-alpha, Interferons vs. Positive growth factors = KIT ligand, FLT3 ligand, GM-CSF, IL-1, IL-3, IL-6, IL-11.',
      visualSimId: 'rbc-coagulation',
      visualPreset: 'rbc-morphometry',
      highYieldPearls: [
        'Posterior iliac crest is the #1 collection site; Upper tibia for newborns/infants. Trephine/Jamshidi core biopsy preserves architecture; Aspirate (Univ. of Illinois needle) evaluates morphology. Retain smears 10 years.',
        'M:E ratio normal = 2:1 to 4:1 (MONOCYTES & LYMPHOCYTES EXCLUDED). Increases in infection (6:1), leukemia (25:1), myeloid hyperplasia, erythroid hypoplasia; decreases in erythroid hyperplasia (1:20).',
        'BM cell pitfalls: Osteoblasts ("waterbug/comet", bone-forming) mimic PLASMA CELLS; Osteoclasts (bone-destroying) mimic MEGAKARYOCYTES.',
        'Largest BM cell = Megakaryocyte; Most predominant BM cell = Neutrophils; Retrogression = adipocyte replacement of active marrow; Mitotic index (1–2%) Exception = prolonged mitosis in megaloblastic anemia.',
      ],
    },
    {
      id: 'uphema-rbc-production-destruction',
      title: 'Erythrocyte Production, Membrane, Metabolism & Destruction',
      estimatedMinutes: 19,
      feynmanSummary:
        'Follow a single pronormoblast for 3–5 days (around 18–21 days from BFU-E) as kidney-secreted EPO signals through JAK2/STAT5 and marrow macrophages hand off iron like nursing piglets—turning a nucleus-packed rubriblast into a flexible 90 fL biconcave discoid battery powered by anaerobic glycolysis before aged RBCs die via extravascular macrophage culling (90%) or intravascular fragmentation (≤10%).',
      labPrinciple:
        'Erythropoiesis Kinetics: Primary regulator = Erythropoietin (EPO; 34 kDa thermostable, nondialyzable glycoprotein; mostly renal peritubular interstitial cells/fibroblasts; 10–15% liver in unborn; healthy adult chemiluminescence level 10–30 U/L; inversely proportional to tissue O₂; suppressed in hypertransfusion). BFU-E (grape-cluster colonies, mostly G₀/G₁, FEW EPO receptors) -> 1 wk -> CFU-E (MANY EPO receptors) -> 1 wk -> Pronormoblast (first identifiable precursor; takes in MOST iron) -> 3–5 days -> Reticulocyte (1–2 d BM + 1 d PB; total BFU-E to mature RBC 18–21 days, ~6 d as identifiable marrow precursors). Major stimulus = Hypoxia; Other stimuli = Testosterone (direct), Pituitary/Thyroid hormones (indirect). EPO receptor homodimer activates JAK2 -> STAT5 (Turgeon 6th ed.: ↑ mRNA/Hb, ↓ metarubricyte maturation time, premature retic release, ↑ enucleation; Rodak’s 6th ed.: early retic release, prevents apoptosis, ~20% transit-time reduction). Erythron = entirety of erythroid cells in body vs. RBC mass = circulating cells only. Macrophages form erythroid islands ("Suckling pig phenomenon" = direct iron transfer to normoblasts). Maturation sequence (8–32 RBCs per rubriblast; emphasize chromatin pattern = raspberry-like clumping): Rubriblast (12–19 µm, 8:1, 1–2 nucleoli) -> Prorubricyte (12–17 µm, 6:1) -> Rubricyte (11–15 µm, 4:1; LAST mitotic & FIRST Hb synthesis) -> Metarubricyte (8–12 µm, 1:2, small pyknotic extruded pyrenocyte with phosphatidylserine "eat me" signal; LAST nucleated & FIRST non-mitotic) -> Reticulocyte/Diffusely basophilic erythrocyte (7–10 µm; NMB supravital RNA; LAST Hb synthesis; Stress/shift retics take 2–3 d to lose RNA vs 1 d normal; transition loses ~20% surface area/lipid) -> Discocyte (6–8 µm, 120±20 d; aged RBCs show ↓ PMCA & altered HbA1c).',
      clinicalCorrelation:
        'Asynchronous erythropoiesis: Iron deficiency -> cytoplasm lags (microcytic hypochromic IDA); Megaloblastic (B12/folate def.) -> nucleus lags (oval macrocytes). RBC Membrane Physiology: Avg 90 fL, 140 µm², biconcave disc; impermeable to Na⁺/K⁺/Ca²⁺ cations; freely permeable to H₂O, HCO₃⁻, Cl⁻. Composition: 50% protein / 40% lipid / 10% carb (52/40/8 in other texts). Transmembrane proteins (Glycophorin A [MN], B [Ss], C/D [Gerbich], Band 3, Aquaporin 1, RhAg) anchor vertical interaction & blood group Ags; Peripheral cytoskeleton (Spectrin, Ankyrin, Actin, Myosin, Band 4.1, 4.2, Adducin, Dematin, Tropomodulin) maintains deformability. External lipids (PC, SM, glycolipid) vs. Internal (PE, PI, PS); cholesterol depends on plasma cholesterol, bile acids & LCAT. RBC Metabolism: EMP (GLUT-1 glucose uptake, anaerobic -> 2 net ATP; most common EMP defect = Pyruvate Kinase); HMP/Pentose Phosphate (G6PD -> NADPH -> GSH detoxifies H₂O₂; most common inherited enzyme defect, Heinz bodies); MetHb Reductase (cytochrome b5 reductase restores Fe²⁺); Rapoport-Luebering (2,3-DPG; ↑ 2,3-DPG = RIGHT shift). O₂ Dissociation Curve: Sigmoid (P₅₀ = 26.6–27 mmHg; arterial 95%/95 mmHg; venous 70%/40 mmHg); Bohr effect = pH shift (↑ pH, ↓ PCO₂, ↓ 2,3-DPG, ↓ Temp, Hb F/myoglobin = LEFT shift). RBC Destruction (~1% daily): Extravascular/Macrophage-mediated (90%): heme oxygenase -> biliverdin reductase -> B1 (unconjugated) -> liver UDPGT -> B2 (diglucuronide) -> stool stercobilinogen (50–250 mg/d) & urine urobilinogen (1–4 mg/d); urine Hb/MetHb/Prussian blue NEGATIVE. Intravascular/Fragmentation (≤10% Turgeon, 10–20% Rodak’s): schistocytes present, ↓ Haptoglobin, ↓ Hemopexin, ↑↑ LD, POSITIVE urine free Hb, methemoglobin, & hemosiderinuria (Perl’s Prussian blue urine sediment).',
      visualSimId: 'rbc-coagulation',
      visualPreset: 'rbc-morphometry',
      highYieldPearls: [
        'EPO (34 kDa, peritubular kidney cells/fibroblasts; 10–30 U/L) binds a homodimer receptor activating JAK2 -> STAT5; CFU-E carries many EPO receptors while BFU-E has few.',
        'Macrophage Erythroid Islands ("Suckling pig phenomenon"): macrophages anchor RBC precursors, feed iron directly to normoblasts, and engulf the phosphatidylserine-tagged pyrenocyte extruded by the metarubricyte.',
        'Stress/shift reticulocytes are larger, bluer on Wright stain, and take 2–3 days (vs. 1 day) to lose RNA; transition from reticulocyte to discocyte sheds ~20% surface area.',
        'Extravascular (90%) vs. Intravascular (≤10–20%) hemolysis: BOTH elevate indirect bilirubin, LD & urine urobilinogen, ONLY Intravascular shows schistocytes, marked ↓ haptoglobin/hemopexin & POSITIVE urine free Hb + Perl’s Prussian blue hemosiderinuria.',
      ],
    },
    {
      id: 'uphema-rojas-review',
      title: 'Comprehensive Board Review: RBC/Hb Disorders, WBCs, Leukemias & Analyzers',
      estimatedMinutes: 20,
      feynmanSummary:
        'A complete Hematology synthesis connects every smear clue to its underlying biochemistry, iron panel, cytogenetics, or analyzer flag: anemia without reticulocytes points to marrow failure (aplastic or myelophthisic), supravital stains catch Heinz bodies missed on Wright stain, specific vs. non-specific esterases separate myeloid from monocytic leukemias, and warming or citrate-redrawing fixes classic CBC histogram interferences.',
      labPrinciple:
        'Blood = 45% formed elements (RBC/WBC/platelets) + 55% fluid (90% water, plasma/serum). Cell cycle: G1 (10 h), S (7.5 h), G2 (3.5 h), M (1 h). Erythropoiesis: Polychromatophilic normoblast = last mitotic stage; Orthochromic normoblast = pyknotic extruded nucleus, salmon-pink cytoplasm; Reticulocyte = 2–3 d BM + 1 d PB (adult 0.5–1.5%, newborn 2–6%); Manual RBC = 1:100 isotonic saline, 0.2 mm². RBC pathways: (1) Embden-Meyerhof (90% anaerobic glycolysis), (2) HMP shunt (G6PD -> NADPH -> reduced glutathione; protects globin), (3) Methemoglobin reductase (NADH maintains Fe²⁺), (4) Rapoport-Luebering (2,3-BPG; high pH/low pCO₂/low 2,3-BPG/low temp shift curve LEFT = ↑ affinity). Membrane: 50% protein (defect in spectrin/ankyrin/band 3/protein 4.2 = Hereditary Spherocytosis; ↑ Osmotic Fragility Test [0–0.85% NSS], confirmatory EMA-binding flow test), 40% lipid (LCAT), 10% carb (stomatocytosis/Rh-null). Hemolysis: Extravascular (90% RES, complement inactive) vs. Intravascular (10% vessel, complement active, hemoglobinuria, ↓ haptoglobin & hemopexin). Manual WBC: 3% acetic acid / 1% HCl / 1% ammonium oxalate, 1:20 or 1:100, 4 mm²/9 mm²; Differential rules: 200-cell (>40×10⁹/L, >10% eos, >2% baso, >1% mono, lymphs>neuts), 300–400 (>100×10⁹/L), 50-cell (<1×10⁹/L); Corrected WBC required if >5 NRBCs/100 WBCs.',
      clinicalCorrelation:
        'High-yield poikilocytes & inclusions: Spherocytes (HHBEAT), Stomatocytes (SHARE), Acanthocytes (abetalipoproteinemia/McLeod), Burr/Echinocytes (UPAC — uremia, PK deficiency, acute blood loss, gastric CA), Dacryocytes (PaPER ThalassemiaS — PMF, pernicious, thalassemia, severe HA), Schistocytes (SAMUD) & DIC (TOMASA; test = D-dimer). Basophilic stippling (LPAPARAM — lead, pyrimidine-5’-nucleotidase), Pappenheimer/Siderotic (Prussian blue+ iron), Howell-Jolly (DNA, Feulgen+, asplenia/megaloblastic), Cabot rings (LAP — mitotic spindle), Heinz bodies (denatured Hb; Favorite DUG — G6PD/favism; supravital stains BCB/NMB/Crystal/Methyl violet ONLY—invisible on Wright), Hb H (pitted golf ball). Iron & Hgb: Hepcidin regulates absorption (duodenum/upper jejunum); Ferritin (soluble) vs Hemosiderin (insoluble); IDA = ↓Fe, ↑TIBC, ↓Ferritin, ↑FEP; ACD = ↓Fe, ↓TIBC, ↑Ferritin, ↑FEP; Thalassemia = ↑Fe, N TIBC, ↑Ferritin, N FEP; Lead = ↑FEP (inhibits ferrochelatase + P5N); Sideroblastic = ↑Fe, N TIBC, ↑Ferritin, Mixed FEP + ringed sideroblasts. Globin/Hgb: Chr 16 (alpha/zeta 141 aa) vs Chr 11 (beta/gamma/delta/epsilon 146 aa); Cyanmethemoglobin (Drabkin’s, 540 nm, measures all EXCEPT SulfHb; turbidity false ↑ in lipemia, WBC >20×10⁹/L, PLT >700×10⁹/L, HbS/HbC); Cellulose acetate (pH 8.4–8.6) screening vs Citrate agar (pH 6.0–6.2) confirmatory; HbSC (Washington Monument), HbCC (Bar of Gold), HbS solubility (saponin + sodium dithionite). ESR: Westergren/Modified Westergren (EDTA)/Wintrobe. WBC anomalies: Pelger-Huet (pince-nez), Chediak-Higashi (giant peroxidase+ granules, albinism), May-Hegglin (AD Dohle-like), Alder-Reilly (MPS), Reed-Sternberg (Hodgkin), Sezary (mycosis fungoides), Smudge (CLL), Auer rods (AML). Leukemias & Stains: FAB ≥30% vs WHO ≥20% blasts; M3 AML t(15;17) Faggot cells + DIC (ATRA); M6 Di Guglielmo (PAS+); M7 megakaryocytic; CML Ph+ t(9;22) low LAP vs Leukemoid Reaction high LAP/Dohle; PV Jak2 V617F (plethora); RARS >15% ringed sideroblasts; MPO (fresh) / SBB (stored); Specific esterase (CAE = neutrophils) vs Non-specific (ANAE/ANBE = monocytes); TRAP (hairy cell); Cold agglutinins (warm 37°C) & PLT clumps (redraw in Na citrate ×1.1).',
      visualSimId: 'rbc-coagulation',
      visualPreset: 'coagulation-cascade',
      highYieldPearls: [
        'RBC Workup: Polychromatophilic normoblast = last mitotic stage; Heinz bodies stain ONLY with supravital stains (NOT Wright); Confirmatory test for Hereditary Spherocytosis = EMA-binding (Eosin-5\'-maleimide).',
        'Iron Differential: IDA (↓Fe, ↑TIBC, ↓Ferritin, ↑FEP) vs. ACD (↓Fe, ↓TIBC, ↑Ferritin, ↑FEP) vs. Thalassemia (↑Fe, N TIBC, ↑Ferritin, N FEP); Drabkin’s 540 nm measures all Hb EXCEPT Sulfhemoglobin.',
        'Leukemia & MPD: FAB ≥30% vs. WHO ≥20% blasts; AML M3 = t(15;17) hypergranular promyelocytes + Faggot cells + DIC (ATRA-responsive); CML = t(9;22) Philadelphia chromosome + LOW LAP score (vs. HIGH LAP in Leukemoid Reaction).',
        'Cytochemistry & Analyzers: Specific esterase (CAE -> neutrophils), Non-specific esterase (ANAE/ANBE -> monocytes), TRAP (hairy cell leukemia), SBB (parallels MPO, works on stored specimens); fix cold agglutinins at 37°C and PLT clumps with Na citrate (×1.1).',
      ],
    },
  ],
  flashcards: [
    {
      id: 'uphema-fc-01',
      lessonId: 'uphema-hematopoiesis',
      front: 'Compare Totipotential (TSC), Pluripotential (PSC), and Multipotential (MSC) stem cells, plus Monophyletic vs. Polyphyletic theory.',
      back: 'TSC (first hours post-fertilization): forms any human cell including embryo into fetus. PSC (several days): forms any cell type EXCEPT a fetus. MSC (adults): derived from PSCs, restricted to specific tissue lineages (e.g., blood, bone, cartilage, fat). Monophyletic theory (all blood cells derive from one pluripotent HSC) is the most widely accepted theory.',
      tags: ['hematopoiesis', 'stem-cells'],
    },
    {
      id: 'uphema-fc-02',
      lessonId: 'uphema-hematopoiesis',
      front: 'Timeline, predominant sites, and hemoglobins of the Mesoblastic, Hepatic, and Medullary phases of hematopoiesis.',
      back: 'Mesoblastic (~Day 19): yolk sac central cavity (primitive hematopoiesis) -> Gower-1, Gower-2, Portland. Hepatic (Weeks 5–7, major 2nd trimester): fetal liver, spleen, thymus, placenta (definitive begins; megakaryocytes start) -> Hb F predominant (+ detectable Hb A). Medullary (<5th mo, primary by 24 wks): bone marrow cavity (EPO, G-CSF, GM-CSF detectable; adult R-S-V-P flat bones) -> Adult Hb A & Hb A2.',
      tags: ['hematopoiesis', 'embryonic-fetal-hb'],
    },
    {
      id: 'uphema-fc-03',
      lessonId: 'uphema-hematopoiesis',
      front: 'What does R-S-V-P stand for in adult red marrow distribution, and what is the role of marrow stromal cells?',
      back: 'R-S-V-P: Ribs, Sternum / Shoulder blade / Skull (children), Vertebrae, Pelvic bone & Proximal ends of long bones (sternum and flat bones are principal adult sources). Stromal cells secrete the extracellular matrix (ECM) that provides a nourishing, protective microenvironment supporting HSC self-renewal, proliferation/differentiation, and apoptosis.',
      tags: ['hematopoiesis', 'microenvironment'],
    },
    {
      id: 'uphema-fc-04',
      lessonId: 'uphema-spleen-markers',
      front: 'Compare splenic White Pulp vs. Red Pulp (Culling vs. Pitting) and platelet storage.',
      back: 'The spleen is the largest lymphoid organ and stores 30% (1/3) of total platelets. White Pulp = lymphoid tissue: PALS (T cells), Primary follicles (B cells), Germinal center (activated B cells), Marginal zone (macrophages, memory B, CD4 T). Red Pulp (Cords of Billroth, >1/2 volume) destroys aged RBCs via Culling (phagocytosis/degradation of whole RBCs) and Pitting (removal of inclusions).',
      tags: ['spleen', 'culling-pitting'],
    },
    {
      id: 'uphema-fc-05',
      lessonId: 'uphema-spleen-markers',
      front: 'Contrast Hypersplenism/Splenomegaly vs. Asplenia/Autosplenectomy in peripheral blood.',
      back: 'Hypersplenism/Splenomegaly leads to PANCYTOPENIA (sequesters all lineages). Asplenia (or Autosplenectomy from sickled RBC entrapment in sickle cell anemia) leads to PANCYTOSIS: acute granulocytosis, acute thrombocytosis w/ giant platelets, chronic lymphocytosis & monocytosis, immature RBCs, Howell-Jolly bodies, target cells, burr cells, and risk of encapsulated bacterial sepsis.',
      tags: ['spleen', 'asplenia', 'autosplenectomy'],
    },
    {
      id: 'uphema-fc-06',
      lessonId: 'uphema-spleen-markers',
      front: 'Key CD surface markers from Lovendino notes (CD34, CD2/3, CD4, CD8, CD19/20, CD13/33, CD11c/14, CD16/56, CD10).',
      back: 'CD34 = Hematopoietic stem cell; CD2/CD3 = pan-T cell; CD4 = Helper/Inducer T; CD8 = Suppressor/Cytotoxic T; CD19/CD20 = pan-B cell; CD13/CD33 = pan-myeloid; CD11c/CD14 = Monocytes; CD16/CD56 = NK cells; CD10 = Pre-CALLA (common ALL marker).',
      tags: ['cd-markers', 'immunophenotyping'],
    },
    {
      id: 'uphema-fc-07',
      lessonId: 'uphema-bone-marrow',
      front: 'Compare Bone Marrow collection sites, instruments (Biopsy vs. Aspirate), and smear retention time.',
      back: 'Posterior iliac crest = #1 most common; Sternum = occasional; Anterior iliac crest & spinal/vertebral bodies = very rare; Upper end of tibial bone = newborns & infants. Trephine/Core Biopsy (Jamshidi or Westerman-Jensen needle) preserves intact BM architecture; Aspirate (Univ. of Illinois sternal needle) evaluates individual cell morphology. Smears are retained for 10 years.',
      tags: ['bone-marrow', 'biopsy-aspirate'],
    },
    {
      id: 'uphema-fc-08',
      lessonId: 'uphema-bone-marrow',
      front: 'State normal M:E ratio (plus excluded cells), Marrow Cellularity tiers, and Osteoblast vs. Osteoclast pitfalls.',
      back: 'Normal M:E ratio = 2:1 to 4:1 (3:1); MONOCYTES and LYMPHOCYTES are EXCLUDED. Cellularity: Normocellular 30–70% HSCs, Hypercellular >70%, Hypocellular <25–30%, Aplastic few/no HSCs. Pitfalls: Osteoblasts (bone-forming, waterbug/comet) are mistaken for PLASMA CELLS; Osteoclasts (bone-destroying) are mistaken for MEGAKARYOCYTES.',
      tags: ['bone-marrow', 'me-ratio', 'cellularity'],
    },
    {
      id: 'uphema-fc-09',
      lessonId: 'uphema-bone-marrow',
      front: 'High-yield Bone Marrow Q&A: largest cell, predominant cell, daily production, mitotic index exception & regulatory cytokines.',
      back: 'Largest BM cell = Megakaryocyte; Predominant BM cell = Neutrophils; Daily output/kg = 2.5B RBCs, 2.5B platelets, 1B granulocytes; HSCs = 1 per 1,000 nucleated cells. Mitotic index = 1–2% (prolonged in megaloblastic anemia). Negative cytokines = TGF-beta, TNF-alpha, Interferons; Positive = KIT ligand, FLT3 ligand, GM-CSF, IL-1, IL-3, IL-6, IL-11.',
      tags: ['bone-marrow', 'cytokines', 'mitotic-index'],
    },
    {
      id: 'uphema-fc-10',
      lessonId: 'uphema-rojas-review',
      front: 'Compare IDA, ACD, Thalassemia, Lead Poisoning, and Sideroblastic Anemia using Serum Iron, TIBC, Ferritin & FEP.',
      back: 'IDA: ↓Fe, ↑TIBC, ↓Ferritin, ↑FEP. ACD: ↓Fe, ↓TIBC, ↑Ferritin, ↑FEP. Thalassemia: ↑Fe, N TIBC, ↑Ferritin, N FEP. Lead poisoning: N–↑Fe (adult) / N–↓Fe (child), N TIBC, N Ferritin, ↑FEP (blocks ferrochelatase & pyrimidine-5\'-nucleotidase). Sideroblastic: ↑Fe, N TIBC, ↑Ferritin, Mixed FEP + ringed sideroblasts.',
      tags: ['iron-studies', 'microcytic-anemia'],
    },
    {
      id: 'uphema-fc-11',
      lessonId: 'uphema-rojas-review',
      front: 'Contrast RBC inclusions (Basophilic stippling, Howell-Jolly, Pappenheimer, Cabot rings, Heinz bodies) and diagnostic stains.',
      back: 'Basophilic stippling (RNA, Wright+): lead/thalassemia/P5N def. Pappenheimer (iron, Wright+) = Siderotic granules on Prussian blue. Howell-Jolly (DNA, Wright+ & Feulgen+): asplenia/megaloblastic. Cabot rings (spindle): lead/pernicious anemia. Heinz bodies (denatured Hb in G6PD/favism): SUVRAVITAL STAINS ONLY (BCB/NMB/Crystal/Methyl violet; NOT seen on Wright).',
      tags: ['rbc-inclusions', 'supravital-stain'],
    },
    {
      id: 'uphema-fc-12',
      lessonId: 'uphema-rojas-review',
      front: 'Differentiate AML M3, CML vs. Leukemoid Reaction, Special Stains & Automated Analyzer Interferences.',
      back: 'AML M3: t(15;17), hypergranular promyelocytes + Faggot cells + DIC (ATRA-responsive). CML: Philadelphia chr t(9;22), eosinophilia/basophilia, LOW LAP vs. Leukemoid Reaction: HIGH LAP, toxic granulation + Dohle bodies. TRAP = hairy cell leukemia; CAE = specific/neutrophils; ANAE/ANBE = non-specific/monocytes; SBB = stored smears (parallels MPO). Cold agglutinins = warm 37°C; PLT clumps = Na citrate ×1.1.',
      tags: ['leukemia', 'special-stains', 'analyzers'],
    },
    {
      id: 'uphema-fc-13',
      lessonId: 'uphema-rbc-production-destruction',
      front: 'Differentiate BFU-E vs. CFU-E, EPO JAK2/STAT5 signaling, and the "Suckling pig phenomenon" + Pyrenocyte.',
      back: 'BFU-E (grape-cluster colony, G0/G1, few EPO receptors) -> 1 wk -> CFU-E (many EPO receptors) -> 1 wk -> Pronormoblast. EPO (34 kDa glycoprotein, renal peritubular cells; 10–30 U/L) binds a homodimer receptor activating JAK2/STAT5. Erythroid island macrophages transfer iron directly to normoblasts ("suckling pig phenomenon") and engulf the extruded metarubricyte pyrenocyte via its phosphatidylserine "eat me" signal.',
      tags: ['erythropoiesis', 'epo', 'erythroid-island'],
    },
    {
      id: 'uphema-fc-14',
      lessonId: 'uphema-rbc-production-destruction',
      front: 'Summarize RBC membrane lipids/proteins, reticulocyte-to-discocyte remodeling, and the 4 RBC metabolic pathways.',
      back: 'RBC membrane (50% protein / 40% lipid / 10% carb; impermeable to Na/K/Ca; permeable to H2O/HCO3-/Cl-): external PC & sphingomyelin vs. internal PE, PI & PS; cholesterol depends on LCAT. Reticulocyte loses ~20% surface area becoming a 90 fL, 140 um² discocyte. Pathways: EMP (GLUT-1, 2 ATP, PK defect), HMP (G6PD/NADPH/GSH), MetHb reductase (cyt b5 reductase), Rapoport-Luebering (2,3-DPG).',
      tags: ['rbc-membrane', 'rbc-metabolism', 'o2-curve'],
    },
    {
      id: 'uphema-fc-15',
      lessonId: 'uphema-rbc-production-destruction',
      front: 'Table 23-2: Distinguish Extravascular (Macrophage-mediated) vs. Intravascular (Fragmentation) Hemolysis.',
      back: 'Extravascular (90%): spleen culling; indirect bili ↑, urobilinogen ↑, spherocytes often present, haptoglobin sl ↓; urine free Hb, methemoglobin & Prussian blue NEGATIVE. Intravascular (≤10–20%): schistocytes often present, marked ↓ haptoglobin & hemopexin, marked ↑ RBC LD, POSITIVE urine free Hb, methemoglobin & hemosiderinuria (Perl\'s Prussian blue+).',
      tags: ['hemolysis', 'extravascular', 'intravascular'],
    },
  ],
  mcqs: [
    // Lesson 1: Hematopoiesis (4 Case MCQs)
    {
      id: 'uphema-q-01',
      lessonId: 'uphema-hematopoiesis',
      vignette:
        'A developmental biology seminar reviews three functional stem cell populations isolated at different stages: one present within the first few hours after ovum fertilization, one appearing several days later, and an adult marrow stem cell able to form blood, cartilage, bone, and adipocytes.',
      question:
        'Which stem cell type can develop into ANY human cell type EXCEPT forming a complete fetus?',
      options: [
        {
          id: 'A',
          text: 'Pluripotential stem cell (PSC)',
          isCorrect: true,
          rationale:
            'Pluripotential stem cells (present several days after fertilization) can develop into any specialized cell type, EXCEPT they cannot develop into a fetus.',
        },
        {
          id: 'B',
          text: 'Totipotential stem cell (TSC)',
          isCorrect: false,
          rationale:
            'Totipotential stem cells (first few hours post-fertilization) are the most versatile and CAN develop into an embryo and complete fetus.',
        },
        {
          id: 'C',
          text: 'Multipotential stem cell (MSC)',
          isCorrect: false,
          rationale:
            'Multipotential stem cells are found in adults and are limited to specific tissue-forming cell lineages rather than any cell type in the body.',
        },
        {
          id: 'D',
          text: 'Unipotent committed progenitor (CFU-E)',
          isCorrect: false,
          rationale:
            'Committed progenitors such as CFU-E are lineage-restricted to erythroid maturation rather than broad multi-tissue differentiation.',
        },
      ],
    },
    {
      id: 'uphema-q-02',
      lessonId: 'uphema-hematopoiesis',
      vignette:
        'Chromatography of fetal blood obtained during the first 6 weeks of embryogenesis (yolk sac blood islands) demonstrates primitive nucleated erythroblasts synthesizing tetramers containing zeta (ζ) and epsilon (ε) chains.',
      labValues: [
        { label: 'Dominant Organ Site', value: 'Central Yolk Sac Cavity', refRange: 'Mesoblastic (~Day 19)', flag: 'N' },
        { label: 'Hematopoietic Mode', value: 'Primitive Erythroblasts', refRange: 'Transient Embryonic', flag: 'N' },
      ],
      question:
        'Which three embryonic hemoglobins characterize this Mesoblastic (Yolk Sac) phase?',
      options: [
        {
          id: 'A',
          text: 'Hb F, Hb A1, and Hb A2',
          isCorrect: false,
          rationale:
            'Hb F dominates the hepatic phase while Hb A and Hb A2 are adult hemoglobins.',
        },
        {
          id: 'B',
          text: 'Gower-1, Gower-2, and Portland',
          isCorrect: true,
          rationale:
            'The Mesoblastic/Yolk Sac phase begins around Day 19 after fertilization and forms primitive erythroblasts producing embryonic hemoglobins Gower-1 (ζ2ε2), Gower-2 (α2ε2), and Portland (ζ2γ2).',
        },
        {
          id: 'C',
          text: 'Hb Barts, Hb H, and Hb S',
          isCorrect: false,
          rationale:
            'Hb Barts (γ4), Hb H (β4), and Hb S are pathologic thalassemic/variant hemoglobins rather than normal mesoblastic forms.',
        },
        {
          id: 'D',
          text: 'Hb F, Hb Gower-1, and Hb A2 only',
          isCorrect: false,
          rationale:
            'Gower-2 and Portland belong with Gower-1 in the yolk sac phase, whereas Hb F marks the hepatic phase and Hb A2 marks adult marrow.',
        },
      ],
    },
    {
      id: 'uphema-q-03',
      lessonId: 'uphema-hematopoiesis',
      vignette:
        'During an anatomy review of second-trimester fetal development (weeks 14–22), clusters of developing erythroblasts, granulocytes, monocytes, and newly appearing megakaryocytes are observed extravascularly outside the marrow.',
      labValues: [
        { label: 'Predominant Hemoglobin', value: 'Hb F (80%)', refRange: 'Detectable Hb A possible', flag: 'N' },
        { label: 'Hematopoietic Phase', value: '2nd Trimester (Starts wk 5–7)', refRange: 'Definitive Onset', flag: 'N' },
      ],
      question:
        'Which organ serves as the major site of hematopoiesis during this second-trimester phase?',
      options: [
        {
          id: 'A',
          text: 'Yolk sac mesoderm',
          isCorrect: false,
          rationale:
            'The yolk sac is active during the initial mesoblastic phase (~Day 19 to 8 weeks) and regresses as the liver takes over.',
        },
        {
          id: 'B',
          text: 'Femoral diaphysis yellow marrow',
          isCorrect: false,
          rationale:
            'Yellow marrow in long-bone shafts is hematopoietically inactive adipose tissue developing later via adult retrogression.',
        },
        {
          id: 'C',
          text: 'Fetal liver',
          isCorrect: true,
          rationale:
            'The Hepatic phase begins at 5–7 weeks gestation with extravascular hematopoiesis mainly in the fetal liver throughout the second trimester, where Hb F predominates and definitive hematopoiesis begins.',
        },
        {
          id: 'D',
          text: 'Sternum and vertebral bodies',
          isCorrect: false,
          rationale:
            'The bone marrow becomes the chief hematopoietic site by the end of 24 weeks gestation (Medullary phase) and remains primary through adulthood.',
        },
      ],
    },
    {
      id: 'uphema-q-04',
      lessonId: 'uphema-hematopoiesis',
      vignette:
        'A 32-year-old healthy adult undergoes imaging to locate active red hematopoietic marrow for clinical reference using the Lovendino R-S-V-P mnemonic.',
      question:
        'Which pair of adult bones serves as the PRINCIPAL site of active red marrow hematopoiesis?',
      options: [
        {
          id: 'A',
          text: 'Distal tibial diaphysis and tarsal bones',
          isCorrect: false,
          rationale:
            'In adults, only the proximal ends of long bones retain red marrow; distal shafts convert to yellow adipose marrow.',
        },
        {
          id: 'B',
          text: 'Carpal and phalangeal bones',
          isCorrect: false,
          rationale:
            'Small peripheral extremity bones contain yellow fatty marrow in healthy adults.',
        },
        {
          id: 'C',
          text: 'Maxilla and mandible only',
          isCorrect: false,
          rationale:
            'Cranial/skull marrow activity is prominent in children, whereas flat axial bones lead in adulthood.',
        },
        {
          id: 'D',
          text: 'Sternum and other flat bones (ribs, vertebrae, pelvis)',
          isCorrect: true,
          rationale:
            'Adult red marrow follows R-S-V-P (Ribs, Sternum/Shoulder blade/Skull in children, Vertebrae, Pelvis & Proximal long bones), with sternum and flat bones serving as principal production sites.',
        },
      ],
    },

    // Lesson 2: Spleen & Markers (4 Case MCQs)
    {
      id: 'uphema-q-05',
      lessonId: 'uphema-spleen-markers',
      vignette:
        'A 29-year-old patient with massive portal hypertension-induced splenomegaly presents with fatigue and mucocutaneous bleeding. CBC shows concurrent reductions across all three major peripheral blood cell lines.',
      labValues: [
        { label: 'Hemoglobin', value: '9.1 g/dL', refRange: '12–18 g/dL', flag: 'L' },
        { label: 'WBC Count', value: '2.6 × 10⁹/L', refRange: '4.0–11.0 × 10⁹/L', flag: 'L' },
        { label: 'Platelet Count', value: '62 × 10⁹/L', refRange: '150–450 × 10⁹/L', flag: 'L' },
      ],
      question:
        'Why does hypersplenism classically produce this peripheral blood pattern, and what fraction of total platelets does a normal spleen store?',
      options: [
        {
          id: 'A',
          text: 'Excessive splenic sequestration causes pancytopenia; a normal spleen stores 30% (1/3) of total platelets',
          isCorrect: true,
          rationale:
            'Hypersplenism/splenomegaly increases splenic pooling and destruction, causing pancytopenia. Normally the spleen stores 30% (about 1/3) of total body platelets.',
        },
        {
          id: 'B',
          text: 'Excessive splenic output causes pancytosis; a normal spleen stores 5% of total platelets',
          isCorrect: false,
          rationale:
            'Pancytosis occurs in asplenia (lack of splenic function), not hypersplenism, and normal splenic storage is 30% (1/3).',
        },
        {
          id: 'C',
          text: 'White pulp destroys all bone marrow megakaryocytes; a normal spleen stores 75% of platelets',
          isCorrect: false,
          rationale:
            'White pulp houses lymphocytes/follicles, whereas red pulp macrophages mediate RBC culling and reversible platelet pooling (~30%).',
        },
        {
          id: 'D',
          text: 'Splenic hypertrophy inhibits renal EPO synthesis; a normal spleen stores 10% of platelets',
          isCorrect: false,
          rationale:
            'Hypersplenism lowers blood counts through physical sequestration and macrophage clearance rather than suppressing renal EPO.',
        },
      ],
    },
    {
      id: 'uphema-q-06',
      lessonId: 'uphema-spleen-markers',
      vignette:
        'A peripheral smear from a 26-year-old post-splenectomy trauma patient shows mild leukocytosis, thrombocytosis with giant platelets, target cells, burr cells, and small round basophilic DNA dots inside circulating erythrocytes.',
      labValues: [
        { label: 'Splenic Status', value: 'Asplenia (Post-Splenectomy)', refRange: 'Intact Red Pulp', flag: 'H' },
        { label: 'RBC Inclusions', value: 'Howell-Jolly bodies present', refRange: 'None (Pitted by Spleen)', flag: 'H' },
      ],
      question:
        'Which specific Red Pulp macrophage process normally removes inclusions like Howell-Jolly bodies without destroying the red cell?',
      options: [
        {
          id: 'A',
          text: 'Culling within splenic Cords of Billroth',
          isCorrect: false,
          rationale:
            'Culling is whole-cell phagocytosis and degradation of senescent or damaged erythrocytes rather than selective inclusion removal.',
        },
        {
          id: 'B',
          text: 'Pitting within the Red Pulp',
          isCorrect: true,
          rationale:
            'Red Pulp splenic macrophages perform Pitting—extracting RBC inclusions (such as Howell-Jolly bodies) or damaged membrane bits while returning the repaired RBC to circulation.',
        },
        {
          id: 'C',
          text: 'T-cell maturation inside PALS',
          isCorrect: false,
          rationale:
            'Periarteriolar Lymphoid Sheaths (PALS) reside in the White Pulp and house T lymphocytes rather than plucking RBC inclusions.',
        },
        {
          id: 'D',
          text: 'Germinal center B-cell somatic activation',
          isCorrect: false,
          rationale:
            'Germinal centers (secondary follicles) in White Pulp are sites of activated B-cell proliferation.',
        },
      ],
    },
    {
      id: 'uphema-q-07',
      lessonId: 'uphema-spleen-markers',
      vignette:
        'Flow cytometry of a pediatric acute leukemia sample uses a panel of monoclonal antibodies to separate hematopoietic stem cell origin, pan-T lineage, and common acute lymphoblastic leukemia (Pre-CALLA) positivity.',
      labValues: [
        { label: 'Stem Cell Marker', value: 'Positive', refRange: 'HSC gate', flag: 'H' },
        { label: 'Pre-CALLA Marker', value: 'Positive', refRange: 'B-ALL associated', flag: 'H' },
      ],
      question:
        'Which CD marker pair correctly matches the Hematopoietic Stem Cell (HSC) marker and Pre-CALLA marker?',
      options: [
        {
          id: 'A',
          text: 'CD13 (HSC) and CD33 (Pre-CALLA)',
          isCorrect: false,
          rationale:
            'CD13 and CD33 are pan-myeloid markers rather than HSC and Pre-CALLA.',
        },
        {
          id: 'B',
          text: 'CD16 (HSC) and CD56 (Pre-CALLA)',
          isCorrect: false,
          rationale:
            'CD16 and CD56 together identify Natural Killer (NK) cells.',
        },
        {
          id: 'C',
          text: 'CD34 (HSC) and CD10 (Pre-CALLA)',
          isCorrect: true,
          rationale:
            'CD34 is the classic Hematopoietic Stem Cell marker, and CD10 is Pre-CALLA (common acute lymphoblastic leukemia antigen).',
        },
        {
          id: 'D',
          text: 'CD4 (HSC) and CD8 (Pre-CALLA)',
          isCorrect: false,
          rationale:
            'CD4 marks helper/inducer T cells and CD8 marks suppressor/cytotoxic T cells.',
        },
      ],
    },
    {
      id: 'uphema-q-08',
      lessonId: 'uphema-spleen-markers',
      vignette:
        'A 7-year-old boy with homozygous Sickle Cell Anemia (HbSS) has a shrunken, fibrotic, non-functional spleen on abdominal imaging and is placed on daily penicillin prophylaxis.',
      question:
        'What caused this patient’s autosplenectomy, and which organisms pose the highest life-threatening risk?',
      options: [
        {
          id: 'A',
          text: 'Immune complex deposition in white pulp; viral gastroenteritis',
          isCorrect: false,
          rationale:
            'Autosplenectomy is ischemic necrosis from sickled RBC trapping, not viral immune-complex destruction.',
        },
        {
          id: 'B',
          text: 'Iron overload sparing macrophages; fungal dermatophytes',
          isCorrect: false,
          rationale:
            'Superficial fungi are not the acute sepsis threat of functional asplenia.',
        },
        {
          id: 'C',
          text: 'Congenital thymic aplasia; intracellular parasites only',
          isCorrect: false,
          rationale:
            'Thymic aplasia affects cellular T-cell immunity, whereas sickle cell autosplenectomy leaves the patient vulnerable to encapsulated bacteria.',
        },
        {
          id: 'D',
          text: 'Splenic necrosis from entrapment of sickled RBCs; sepsis/meningitis from encapsulated bacteria',
          isCorrect: true,
          rationale:
            'Repeated entrapment of sickled RBCs infarcts and scars the spleen (autosplenectomy), requiring antibiotic prophylaxis to prevent fatal sepsis or meningitis from encapsulated bacteria.',
        },
      ],
    },

    // Lesson 3: Bone Marrow (4 Case MCQs)
    {
      id: 'uphema-q-09',
      lessonId: 'uphema-bone-marrow',
      vignette:
        'A hematologist evaluates an adult bone marrow aspirate smear and core biopsy obtained from the standard first-choice anatomical site. The differential count includes granulocytic, erythroid, monocytic, and lymphoid elements.',
      labValues: [
        { label: 'M:E Ratio', value: '3:1', refRange: 'Normal 2:1 to 4:1', flag: 'N' },
        { label: 'Cellularity (HSC:Fat)', value: '50% HSCs', refRange: 'Normocellular 30–70%', flag: 'N' },
      ],
      question:
        'Which cells are strictly EXCLUDED from calculating the Myeloid-to-Erythroid (M:E) ratio, and which site is most commonly used in adults?',
      options: [
        {
          id: 'A',
          text: 'Monocytes and lymphocytes are excluded; Posterior superior iliac crest is most common',
          isCorrect: true,
          rationale:
            'Both monocytes and lymphocytes are excluded from the myeloid numerator of the M:E ratio (normal 2:1–4:1), and the posterior superior iliac crest is the #1 adult collection site.',
        },
        {
          id: 'B',
          text: 'Eosinophils and basophils are excluded; Upper tibial bone is most common in adults',
          isCorrect: false,
          rationale:
            'Granulocytic precursors are included in the myeloid count, and the upper tibia is reserved for newborns and infants.',
        },
        {
          id: 'C',
          text: 'Bands and metamyelocytes are excluded; Anterior iliac crest is #1 in adults',
          isCorrect: false,
          rationale:
            'Maturing granulocytes count toward myeloid cells, and anterior iliac crest/vertebral bodies are very rarely used.',
        },
        {
          id: 'D',
          text: 'Polychromatophilic normoblasts are excluded; Sternum is the safest #1 choice',
          isCorrect: false,
          rationale:
            'Normoblasts form the erythroid denominator, and the sternum is only occasionally used.',
        },
      ],
    },
    {
      id: 'uphema-q-10',
      lessonId: 'uphema-bone-marrow',
      vignette:
        'While scanning an infant’s bone marrow aspirate smear at low and oil-immersion magnification, a technologist encounters both a mononucleated cell with an eccentric oval nucleus and "waterbug/comet" cytoplasm, and a giant multinucleated bone-resorbing cell.',
      question:
        'How are Osteoblasts and Osteoclasts classically misidentified on bone marrow smears?',
      options: [
        {
          id: 'A',
          text: 'Osteoblasts mimic Neutrophils; Osteoclasts mimic Mast cells',
          isCorrect: false,
          rationale:
            'Neither cell resembles mature neutrophils or round-nucleated tissue mast cells.',
        },
        {
          id: 'B',
          text: 'Osteoblasts ("waterbug/comet") mimic Plasma cells; Osteoclasts mimic Megakaryocytes',
          isCorrect: true,
          rationale:
            'Bone-forming Osteoblasts have eccentric nuclei and wispy tails ("waterbug/comet") mistaken for Plasma cells, while large multinucleated bone-destroying Osteoclasts are mistaken for Megakaryocytes.',
        },
        {
          id: 'C',
          text: 'Osteoblasts mimic Erythroblasts; Osteoclasts mimic Monoblasts',
          isCorrect: false,
          rationale:
            'Their characteristic confusion pairs are Osteoblast <-> Plasma cell and Osteoclast <-> Megakaryocyte.',
        },
        {
          id: 'D',
          text: 'Osteoblasts mimic Lymphocytes; Osteoclasts mimic Macrophages',
          isCorrect: false,
          rationale:
            'Osteoblasts are larger with eccentric Golgi halos resembling plasma cells rather than small lymphocytes.',
        },
      ],
    },
    {
      id: 'uphema-q-11',
      lessonId: 'uphema-bone-marrow',
      vignette:
        'A patient with suspected metastatic marrow infiltration and severe pancytopenia undergoes both bone marrow aspiration (showing a "dry tap" with few spicules) and a cylindrical tissue core excision.',
      labValues: [
        { label: 'Core Biopsy Tool', value: 'Preserves intact BM architecture', refRange: 'Architecture analysis', flag: 'N' },
        { label: 'Retention Requirement', value: 'Legal archive duration', refRange: 'Standard BM smear rule', flag: 'N' },
      ],
      question:
        'Which biopsy needle preserves intact marrow architecture for cellularity evaluation, and how long must bone marrow smears be retained?',
      options: [
        {
          id: 'A',
          text: 'University of Illinois sternal needle; retained 2 years',
          isCorrect: false,
          rationale:
            'The University of Illinois sternal needle is an ASPIRATION needle (disturbs architecture), and smears require 10-year retention.',
        },
        {
          id: 'B',
          text: 'Westerman-Jensen aspirator only; retained 5 years',
          isCorrect: false,
          rationale:
            'Westerman-Jensen is a trephine core biopsy needle, and marrow smear retention is 10 years.',
        },
        {
          id: 'C',
          text: 'Jamshidi / Westerman-Jensen trephine biopsy needle; smears retained 10 years',
          isCorrect: true,
          rationale:
            'Trephine (Core) Biopsy uses a Jamshidi or Westerman-Jensen needle to extract an intact core without disturbing marrow architecture, and bone marrow smears must be retained for 10 years.',
        },
        {
          id: 'D',
          text: '21-gauge evacuated butterfly needle; smears retained 7 days',
          isCorrect: false,
          rationale:
            'Evacuated phlebotomy needles cannot core cortical bone or preserve marrow architecture.',
        },
      ],
    },
    {
      id: 'uphema-q-12',
      lessonId: 'uphema-bone-marrow',
      vignette:
        'A bone marrow differential of 500–1,000 nucleated cells in an untreated megaloblastic anemia patient shows numerous late erythroid precursors ("fried egg" appearance) alongside an unexpectedly elevated percentage of cells arrested in mitosis.',
      labValues: [
        { label: 'Measured Mitotic Index', value: '4.5%', refRange: 'Normal 1% to 2%', flag: 'H' },
        { label: 'Erythroid Stage Pair', value: 'Polychromatophilic & Orthochromic', refRange: 'Most abundant normoblasts', flag: 'N' },
      ],
      question:
        'Why is an elevated Mitotic Index in megaloblastic anemia a classic EXCEPTION to the rule that high mitotic index means accelerated proliferation?',
      options: [
        {
          id: 'A',
          text: 'Rapid apoptosis shrinks the denominator overnight',
          isCorrect: false,
          rationale:
            'While intramedullary hemolysis occurs, the specific mitotic index exception stems from prolonged mitosis.',
        },
        {
          id: 'B',
          text: 'Osteoclasts divide faster than myeloid cells in vitamin B12 excess',
          isCorrect: false,
          rationale:
            'Osteoclasts are non-hematopoietic stromal-associated cells and megaloblastic anemia results from B12/folate deficiency.',
        },
        {
          id: 'C',
          text: 'Inhibitory TGF-beta and TNF-alpha accelerate S-phase completion',
          isCorrect: false,
          rationale:
            'TGF-beta and TNF-alpha exert a negative inhibitory influence on hematopoiesis.',
        },
        {
          id: 'D',
          text: 'Impaired DNA synthesis causes PROLONGED mitosis, so cells linger in M-phase rather than proliferating faster',
          isCorrect: true,
          rationale:
            'Normally the mitotic index is 1–2% and rises with faster proliferation—EXCEPT in megaloblastic anemia, where defective DNA synthesis prolongs the duration of mitosis.',
        },
      ],
    },

    // Lesson 4: Rojas Comprehensive Review (4 Case MCQs)
    {
      id: 'uphema-q-13',
      lessonId: 'uphema-rojas-review',
      vignette:
        'A 5-year-old boy from a Mediterranean family presents with intermittent jaundice and acute hemolytic anemia triggered by fava bean ingestion (Favism / G6PD deficiency). A Wright-stained smear shows bite cells (degmacytes), yet spherical peripheral globin inclusions fail to appear until a supravital dye is used.',
      labValues: [
        { label: 'Wright Stain Inclusions', value: 'None visualized', refRange: 'Supravital needed', flag: 'N' },
        { label: 'New Methylene Blue / BCB', value: 'Peripheral blue precipitates', refRange: 'Denatured Hb', flag: 'H' },
      ],
      question:
        'Which RBC inclusion is composed of denatured/precipitated hemoglobin in the hexose monophosphate shunt defect and is NOT demonstrated by Wright stain?',
      options: [
        {
          id: 'A',
          text: 'Heinz bodies',
          isCorrect: true,
          rationale:
            'Heinz bodies are denatured, precipitated hemoglobin seen in G6PD deficiency/favism, drug-induced HA, and unstable hemoglobins ("Favorite DUG"); they require supravital stains (BCB, NMB, crystal/methyl violet) and do NOT stain with Wright stain.',
        },
        {
          id: 'B',
          text: 'Basophilic stippling',
          isCorrect: false,
          rationale:
            'Basophilic stippling (aggregated RNA in lead poisoning/thalassemia) stains deep blue-purple directly on Wright stain.',
        },
        {
          id: 'C',
          text: 'Howell-Jolly bodies',
          isCorrect: false,
          rationale:
            'Howell-Jolly bodies are DNA chromatin remnants clearly stained reddish-blue to purple by Wright stain.',
        },
        {
          id: 'D',
          text: 'Pappenheimer bodies',
          isCorrect: false,
          rationale:
            'Pappenheimer bodies stain on Wright stain (whereas Prussian blue demonstrates siderotic granules).',
        },
      ],
    },
    {
      id: 'uphema-q-14',
      lessonId: 'uphema-rojas-review',
      vignette:
        'A 34-year-old patient with chronic rheumatoid arthritis has a microcytic-to-normocytic anemia evaluated with a full iron workup.',
      labValues: [
        { label: 'Serum Iron', value: '32 µg/dL', refRange: '50–150 µg/dL', flag: 'L' },
        { label: 'TIBC', value: '195 µg/dL', refRange: '250–450 µg/dL', flag: 'L' },
        { label: 'Serum Ferritin', value: '310 µg/dL', refRange: '12–200 µg/dL', flag: 'H' },
        { label: 'Free Erythrocyte Protoporphyrin (FEP)', value: '110 µg/dL RBC', refRange: '<50 µg/dL RBC', flag: 'H' },
      ],
      question:
        'Which diagnosis matches low Serum Iron, LOW TIBC, HIGH Ferritin, and HIGH FEP?',
      options: [
        {
          id: 'A',
          text: 'Iron Deficiency Anemia (IDA)',
          isCorrect: false,
          rationale:
            'IDA exhibits LOW Ferritin and HIGH TIBC (transferrin upregulates when iron stores empty).',
        },
        {
          id: 'B',
          text: 'Anemia of Chronic Disorder (ACD)',
          isCorrect: true,
          rationale:
            'ACD sequesters iron inside macrophages (via hepcidin), producing LOW Serum Iron, LOW TIBC, HIGH Serum Ferritin, and HIGH FEP.',
        },
        {
          id: 'C',
          text: 'Thalassemia minor',
          isCorrect: false,
          rationale:
            'Thalassemias typically display HIGH Serum Iron, NORMAL TIBC, HIGH Ferritin, and NORMAL FEP.',
        },
        {
          id: 'D',
          text: 'Sideroblastic anemia',
          isCorrect: false,
          rationale:
            'Sideroblastic anemias show HIGH Serum Iron, NORMAL TIBC, HIGH Ferritin, and mixed FEP.',
        },
      ],
    },
    {
      id: 'uphema-q-15',
      lessonId: 'uphema-rojas-review',
      vignette:
        'A 48-year-old man presents with massive splenomegaly, leukocytosis (WBC 165 × 10⁹/L) showing a left shift down to myeloblasts, plus marked eosinophilia and basophilia on the peripheral smear. His cytogenetic and Leukocyte Alkaline Phosphatase (LAP) results return.',
      labValues: [
        { label: 'WBC Count', value: '165 × 10⁹/L', refRange: '4.0–11.0 × 10⁹/L', flag: 'H' },
        { label: 'LAP Score', value: '8 (Low)', refRange: 'Normal 20–100', flag: 'L' },
        { label: 'Karyotype', value: 't(9;22) Positive', refRange: 'Negative', flag: 'H' },
      ],
      question:
        'Which diagnosis fits a Philadelphia-positive leukocytosis with eosinophilia/basophilia and a LOW LAP score?',
      options: [
        {
          id: 'A',
          text: 'Leukemoid Reaction (LR)',
          isCorrect: false,
          rationale:
            'A Leukemoid Reaction shows a HIGH LAP score, negative Philadelphia chromosome, toxic granulation, and Dohle bodies.',
        },
        {
          id: 'B',
          text: 'Acute Promyelocytic Leukemia (AML M3)',
          isCorrect: false,
          rationale:
            'AML M3 features t(15;17), hypergranular promyelocytes with Faggot cells, and DIC rather than chronic mature basophilia/eosinophilia with t(9;22).',
        },
        {
          id: 'C',
          text: 'Chronic Myelogenous Leukemia (CML)',
          isCorrect: true,
          rationale:
            'CML classically features >90% t(9;22) Philadelphia chromosome positivity, left shift with blasts plus eosinophilia and basophilia, and a LOW LAP score.',
        },
        {
          id: 'D',
          text: 'Hairy Cell Leukemia',
          isCorrect: false,
          rationale:
            'Hairy cell leukemia is a B-cell chronic lymphoproliferative disorder identified by TRAP positivity.',
        },
      ],
    },
    {
      id: 'uphema-q-16',
      lessonId: 'uphema-rojas-review',
      vignette:
        'An automated hematology analyzer flags an EDTA specimen with "Platelet Clumps / N flag" showing a falsely low platelet count (52 × 10⁹/L) and a falsely elevated WBC count, plus interference at the noise-lymphocyte interface.',
      labValues: [
        { label: 'EDTA Platelet Count', value: '52 × 10⁹/L (Pseudothrombocytopenia)', refRange: '150–450 × 10⁹/L', flag: 'L' },
        { label: 'Smear Check', value: 'Large platelet clumps seen', refRange: 'No clumps', flag: 'H' },
      ],
      question:
        'Per Table 12.2 (Hematology Analyzer Interferences), what is the correct corrective action for EDTA-induced platelet clumping?',
      options: [
        {
          id: 'A',
          text: 'Warm the original EDTA tube to 37°C and rerun immediately without dilution adjustment',
          isCorrect: false,
          rationale:
            'Warming at 37°C resolves COLD AGGLUTININS (which falsely increase MCV/MCHC and decrease RBC), not EDTA platelet satellitism/clumping.',
        },
        {
          id: 'B',
          text: 'Perform saline plasma replacement',
          isCorrect: false,
          rationale:
            'Plasma replacement corrects optical turbidity interference from lipemia or severe icterus on hemoglobin measurement.',
        },
        {
          id: 'C',
          text: 'Report the automated EDTA platelet count with a comment',
          isCorrect: false,
          rationale:
            'Reporting clumped EDTA platelets yields dangerous false thrombocytopenia.',
        },
        {
          id: 'D',
          text: 'Redraw the specimen in a sodium citrate (light-blue top) tube and multiply the platelet result by 1.1',
          isCorrect: true,
          rationale:
            'Table 12.2 specifies redrawing EDTA-induced platelet clumping specimens in sodium citrate and multiplying the obtained platelet count by 1.1 to correct for the 9:1 anticoagulant dilution.',
        },
      ],
    },

    // Lesson 5: Erythrocyte Production & Destruction (4 Case MCQs)
    {
      id: 'uphema-q-17',
      lessonId: 'uphema-rbc-production-destruction',
      vignette:
        'A patient’s chronic severe hypoxia stimulates renal peritubular fibroblasts to release a 34-kDa thermostable glycoprotein hormone above steady-state plasma levels (normally 10–30 U/L by chemiluminescence). The hormone binds a transmembrane homodimer receptor on erythroid progenitors.',
      labValues: [
        { label: 'Plasma EPO (Chemiluminescence)', value: '145 U/L', refRange: '10–30 U/L (steady-state)', flag: 'H' },
        { label: 'Target Progenitor', value: 'CFU-E (rich in EPO receptors)', refRange: 'BFU-E has few receptors', flag: 'N' },
      ],
      question:
        'Which intracellular tyrosine kinase pathway is directly activated when EPO binds the cytoplasmic domain of its homodimer receptor?',
      options: [
        {
          id: 'A',
          text: 'JAK2 / STAT5 signal transduction pathway',
          isCorrect: true,
          rationale:
            'Binding of EPO alters the homodimer receptor conformation, activating associated Janus activated tyrosine kinase 2 (JAK2) and downstream STAT5 transcription factors.',
        },
        {
          id: 'B',
          text: 'LCAT phospholipid esterification pathway',
          isCorrect: false,
          rationale:
            'LCAT regulates outer/inner membrane cholesterol exchange rather than cytoplasmic EPO receptor signaling.',
        },
        {
          id: 'C',
          text: 'Biliverdin reductase heme breakdown pathway',
          isCorrect: false,
          rationale:
            'Biliverdin reductase converts biliverdin into unconjugated bilirubin during macrophage heme degradation.',
        },
        {
          id: 'D',
          text: 'GLUT-1 anaerobic glycolysis phosphorylation pathway',
          isCorrect: false,
          rationale:
            'GLUT-1 mediates passive glucose transport into mature erythrocytes for the Embden-Meyerhof pathway.',
        },
      ],
    },
    {
      id: 'uphema-q-18',
      lessonId: 'uphema-rbc-production-destruction',
      vignette:
        'A bone marrow aspirate reveals intact "erythroid islands"—clusters of developing normoblasts anchored around central macrophages ("suckling pig phenomenon"). At the metarubricyte (orthochromic normoblast) stage, a small pyknotic nucleus is extruded inside a plasma membrane envelope.',
      question:
        'What is the extruded enveloped nucleus called, and which surface phospholipid flags it for macrophage engulfment?',
      options: [
        {
          id: 'A',
          text: 'Siderosome; sphingomyelin on the inner leaflet',
          isCorrect: false,
          rationale:
            'Sphingomyelin resides on the external leaflet of intact red cells and a siderosome is an iron-laden phagolysosome.',
        },
        {
          id: 'B',
          text: 'Pyrenocyte; externalized phosphatidylserine ("eat me" signal)',
          isCorrect: true,
          rationale:
            'The metarubricyte extrudes its enveloped pyknotic nucleus as a pyrenocyte; marrow macrophages recognize surface phosphatidylserine as an "eat me" flag and engulf it.',
        },
        {
          id: 'C',
          text: 'Shift reticulocyte; glycated HbA1c markers',
          isCorrect: false,
          rationale:
            'Shift reticulocytes are enlarged basophilic anucleate cells released prematurely during brisk erythropoiesis.',
        },
        {
          id: 'D',
          text: 'Cabot ring; Glycophorin A transmembrane receptors',
          isCorrect: false,
          rationale:
            'Cabot rings are figure-eight spindle remnants and Glycophorin A carries MN blood group antigens.',
        },
      ],
    },
    {
      id: 'uphema-q-19',
      lessonId: 'uphema-rbc-production-destruction',
      vignette:
        'A patient with severe diabetic ketoacidosis and hypercapnia shows arterial blood pH 7.18 and PCO₂ 58 mmHg. Blood gas plots demonstrate that 50% hemoglobin oxygen saturation now requires a PO₂ higher than 27 mmHg.',
      labValues: [
        { label: 'Blood pH', value: '7.18', refRange: '7.35–7.45', flag: 'L' },
        { label: 'Measured P₅₀', value: '33 mmHg', refRange: '26.6–27 mmHg', flag: 'H' },
      ],
      question:
        'Which directional shift of the Oxygen Dissociation Curve does this Bohr effect cause, and how does it alter hemoglobin oxygen affinity?',
      options: [
        {
          id: 'A',
          text: 'Shift to the Left with increased hemoglobin oxygen affinity',
          isCorrect: false,
          rationale:
            'Increased pH (alkalosis), decreased PCO₂, decreased 2,3-DPG, and hypothermia shift the curve to the LEFT (P₅₀ < 27 mmHg, ↑ affinity).',
        },
        {
          id: 'B',
          text: 'No change in P₅₀ because CO₂ only binds plasma albumin',
          isCorrect: false,
          rationale:
            'Both hydrogen ions (pH) and CO₂ directly modulate hemoglobin quaternary structure via the Bohr effect.',
        },
        {
          id: 'C',
          text: 'Shift to the Right with decreased hemoglobin oxygen affinity (releasing more O₂ to tissues)',
          isCorrect: true,
          rationale:
            'Decreased pH, increased PCO₂, increased 2,3-DPG, and increased temperature shift the curve to the RIGHT (P₅₀ > 27 mmHg), lowering Hb affinity so oxygen unloads more readily in acidic tissues.',
        },
        {
          id: 'D',
          text: 'Shift to the Left driven exclusively by myoglobin accumulation',
          isCorrect: false,
          rationale:
            'Myoglobin and Hb F produce a leftward shift (higher oxygen affinity), opposite to acidosis and hypercapnia.',
        },
      ],
    },
    {
      id: 'uphema-q-20',
      lessonId: 'uphema-rbc-production-destruction',
      vignette:
        'A 62-year-old man with a malfunctioning mechanical aortic valve develops sudden dark-red urine, severe fatigue, and peripheral smear schistocytes. Table 23-2 workup compares fragmentation versus macrophage-mediated hemolysis.',
      labValues: [
        { label: 'Serum Haptoglobin & Hemopexin', value: 'Markedly Decreased', refRange: 'Normal', flag: 'L' },
        { label: 'Serum LD (RBC Fraction)', value: 'Markedly Increased', refRange: 'Normal', flag: 'H' },
        { label: 'Urine Free Hb / MetHb / Prussian Blue', value: 'Positive / Positive / Positive', refRange: 'Negative', flag: 'H' },
      ],
      question:
        'Which type of erythrocyte destruction explains positive urine free hemoglobin, positive methemoglobin, and Perl’s Prussian blue hemosiderinuria?',
      options: [
        {
          id: 'A',
          text: 'Extravascular (macrophage-mediated) hemolysis in splenic cords',
          isCorrect: false,
          rationale:
            'Extravascular hemolysis (~90% of physiologic destruction) typically shows spherocytes rather than schistocytes and yields NEGATIVE urine free hemoglobin, methemoglobin, and Prussian blue staining.',
        },
        {
          id: 'B',
          text: 'Normal steady-state retrogression of red marrow',
          isCorrect: false,
          rationale:
            'Retrogression refers to fatty replacement of active red marrow during normal development.',
        },
        {
          id: 'C',
          text: 'Hepatic UDP-glucuronyl transferase excess',
          isCorrect: false,
          rationale:
            'Conjugation of bilirubin inside hepatocytes does not release free hemoglobin or tubular hemosiderin into urine.',
        },
        {
          id: 'D',
          text: 'Intravascular (fragmentation) hemolysis',
          isCorrect: true,
          rationale:
            'Intravascular/fragmentation hemolysis (≤10% Turgeon / 10–20% Rodak’s) depletes haptoglobin and hemopexin, elevates RBC LD and schistocytes, and produces positive urine free hemoglobin, methemoglobin, and hemosiderinuria (Perl’s Prussian blue+).',
        },
      ],
    },
  ],
  trueFalse: [
    {
      id: 'uphema-tf-01',
      lessonId: 'uphema-hematopoiesis',
      vignette: '',
      question:
        'True or False: The Monophyletic theory—proposing that all blood cells derive from a single pluripotent hematopoietic stem cell—is the most widely accepted stem cell theory.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. The monophyletic theory states all blood cells arise from one common pluripotent HSC and is the most widely accepted theory among hematologists.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect because modern hematology favors the monophyletic theory over the polyphyletic theory.',
        },
      ],
    },
    {
      id: 'uphema-tf-02',
      lessonId: 'uphema-hematopoiesis',
      vignette: '',
      question:
        'True or False: Fetal hemoglobin (Hb F) is the primary hemoglobin synthesized during the Day 19 Mesoblastic (Yolk Sac) phase, while Gower-1 and Gower-2 appear first in adults.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'Hb F predominates in the Hepatic phase (weeks 5–7 onward), and Gower hemoglobins never characterize normal adult life.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. Gower-1, Gower-2, and Portland are the Embryonic Hemoglobins of the Mesoblastic yolk sac phase (~Day 19), whereas Hb F dominates the Hepatic phase and Hb A/A2 characterize adults.',
        },
      ],
    },
    {
      id: 'uphema-tf-03',
      lessonId: 'uphema-spleen-markers',
      vignette: '',
      question:
        'True or False: Inside the splenic White Pulp, T cells reside in the Periarteriolar Lymphoid Sheaths (PALS), whereas B cells populate Primary Follicles and activated B cells reside in Germinal Centers.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. White Pulp compartmentalizes PALS for T cells, primary follicles for resting B cells, and germinal centers (secondary follicles) for activated B cells.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect—PALS specifically house T lymphocytes while follicles house B lymphocytes.',
        },
      ],
    },
    {
      id: 'uphema-tf-04',
      lessonId: 'uphema-spleen-markers',
      vignette: '',
      question:
        'True or False: Absence of splenic function (asplenia) leads to severe pancytopenia, whereas hypersplenism leads to pancytosis.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'This reverses the two splenic disorders.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. Hypersplenism/splenomegaly traps circulating cells and leads to PANCYTOPENIA, whereas Asplenia removes splenic clearance/storage and leads to PANCYTOSIS.',
        },
      ],
    },
    {
      id: 'uphema-tf-05',
      lessonId: 'uphema-bone-marrow',
      vignette: '',
      question:
        'True or False: Replacing active red marrow with adipocytes (yellow marrow) during normal human development is called retrogression.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Retrogression is the physiologic process where adipose yellow marrow progressively replaces active red marrow after infancy/early childhood.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect—retrogression specifically denotes the shift from active red marrow to yellow marrow with age.',
        },
      ],
    },
    {
      id: 'uphema-tf-06',
      lessonId: 'uphema-bone-marrow',
      vignette: '',
      question:
        'True or False: Normal bone marrow smears should be retained for only 1 year, and monocytes must be included in the myeloid side of the M:E ratio.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'Both the retention duration (10 years) and the M:E exclusion rule are stated inaccurately here.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. Bone marrow smears should be retained for 10 years, and both monocytes and lymphocytes are EXCLUDED when calculating the M:E ratio.',
        },
      ],
    },
    {
      id: 'uphema-tf-07',
      lessonId: 'uphema-rojas-review',
      vignette: '',
      question:
        'True or False: In hemoglobinometry, the Cyanmethemoglobin (Drabkin’s) reference method at 540 nm measures all hemoglobin derivatives EXCEPT Sulfhemoglobin.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Potassium ferricyanide and cyanide convert Hb, HbO₂, HbCO, and MetHb to cyanmethemoglobin measured at 540 nm, but Sulfhemoglobin is not converted.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect because Sulfhemoglobin is famously excluded from Drabkin’s reagent measurement.',
        },
      ],
    },
    {
      id: 'uphema-tf-08',
      lessonId: 'uphema-rojas-review',
      vignette: '',
      question:
        'True or False: Both the FAB and WHO classifications define acute leukemia identically using a threshold of >30% bone marrow blasts.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'FAB uses >30% blasts, whereas WHO lowered the diagnostic cutoff.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. FAB defines acute leukemia as >30% bone marrow blasts, whereas the WHO classification defines acute leukemia at ≥20% bone marrow blasts.',
        },
      ],
    },
    {
      id: 'uphema-tf-09',
      lessonId: 'uphema-rbc-production-destruction',
      vignette: '',
      question:
        'True or False: Stress or shift reticulocytes are larger and bluer than normal reticulocytes and require 2 to 3 days (instead of 1 day) in circulation to lose their reticulum.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Prematurely released stress/shift reticulocytes compensating for anemia (such as hemolytic anemia) are larger, appear bluer on Wright stain, and take 2–3 days rather than 1 day to lose their RNA.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect—only normal marrow-matured reticulocytes lose their residual RNA within about 1 day in peripheral blood.',
        },
      ],
    },
    {
      id: 'uphema-tf-10',
      lessonId: 'uphema-rbc-production-destruction',
      vignette: '',
      question:
        'True or False: During transition into a mature discocyte, the reticulocyte gains ~20% extra membrane surface area and freely exchanges Na⁺ and Ca²⁺ passively across its lipid bilayer.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'Both statements are opposite to erythrocyte membrane remodeling and cation permeability.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. The reticulocyte LOSES ~20% of its surface area (by losing membrane lipid) to acquire a biconcave disc shape, and the RBC membrane is impermeable to Na⁺, K⁺, and Ca²⁺ cations (while permeable to H₂O, HCO₃⁻, and Cl⁻).',
        },
      ],
    },
  ],
  multipleChoice: [
    {
      id: 'uphema-mc-01',
      lessonId: 'uphema-hematopoiesis',
      vignette: '',
      question:
        'Which adult hemoglobin is composed of 2 alpha and 2 delta globin chains and normally represents ~2.5% of adult hemoglobin?',
      options: [
        {
          id: 'A',
          text: 'Hb A1',
          isCorrect: false,
          rationale:
            'Hb A1 (predominant adult hemoglobin, ~97%) contains 2 alpha and 2 beta chains.',
        },
        {
          id: 'B',
          text: 'Hb A2',
          isCorrect: true,
          rationale:
            'Hb A2 consists of 2 alpha and 2 delta chains and normally accounts for ~2.5% of adult hemoglobin (>1 year old).',
        },
        {
          id: 'C',
          text: 'Hb F',
          isCorrect: false,
          rationale:
            'Hb F consists of 2 alpha and 2 gamma chains and drops to <1% after infancy.',
        },
        {
          id: 'D',
          text: 'Hb Gower-2',
          isCorrect: false,
          rationale:
            'Hb Gower-2 consists of 2 alpha and 2 epsilon chains and is limited to early embryonic mesoblastic hematopoiesis.',
        },
      ],
    },
    {
      id: 'uphema-mc-02',
      lessonId: 'uphema-hematopoiesis',
      vignette: '',
      question:
        'Around which gestational milestone does the bone marrow become the PRIMARY chief site of fetal hematopoiesis (Medullary phase)?',
      options: [
        {
          id: 'A',
          text: 'Day 19 after fertilization',
          isCorrect: false,
          rationale:
            'Day 19 marks the beginning of the Mesoblastic (Yolk Sac) phase.',
        },
        {
          id: 'B',
          text: 'Weeks 5 to 7 of gestation',
          isCorrect: false,
          rationale:
            'Weeks 5–7 marks the start of the Hepatic phase in the fetal liver.',
        },
        {
          id: 'C',
          text: 'End of 24 weeks of gestation',
          isCorrect: true,
          rationale:
            'Although medullary hematopoiesis begins prior to the 5th month, bone marrow becomes the primary/chief hematopoietic site by the end of 24 weeks gestation.',
        },
        {
          id: 'D',
          text: '6 months after birth',
          isCorrect: false,
          rationale:
            'Bone marrow already predominates from late second trimester (24 weeks) onward before birth.',
        },
      ],
    },
    {
      id: 'uphema-mc-03',
      lessonId: 'uphema-spleen-markers',
      vignette: '',
      question:
        'According to Table 4.2, which organ cell type is the primary physiologic source of Erythropoietin (EPO)?',
      options: [
        {
          id: 'A',
          text: 'Kidney peritubular interstitial cells',
          isCorrect: true,
          rationale:
            'Peritubular interstitial cells of the kidney secrete EPO to stimulate proliferation and prevent apoptosis of BFU-E and CFU-E.',
        },
        {
          id: 'B',
          text: 'Thymic dendritic cells',
          isCorrect: false,
          rationale:
            'Dendritic and stromal thymic cells support T-lymphocyte maturation rather than primary EPO synthesis.',
        },
        {
          id: 'C',
          text: 'Splenic Cords of Billroth macrophages',
          isCorrect: false,
          rationale:
            'Splenic cord macrophages remove aged RBCs via culling and pitting.',
        },
        {
          id: 'D',
          text: 'Basophil lipid bodies',
          isCorrect: false,
          rationale:
            'Basophil granules mediate IgE/histamine and IL-4/IL-13 responses rather than erythropoietin production.',
        },
      ],
    },
    {
      id: 'uphema-mc-04',
      lessonId: 'uphema-spleen-markers',
      vignette: '',
      question:
        'Which cytokine is most specific for the terminal maturation, functional activation, and survival of the EOSINOPHIL lineage?',
      options: [
        {
          id: 'A',
          text: 'IL-2',
          isCorrect: false,
          rationale:
            'IL-2 drives T-cell and NK-cell growth and activation.',
        },
        {
          id: 'B',
          text: 'IL-10',
          isCorrect: false,
          rationale:
            'IL-10 is an anti-inflammatory cytokine that inhibits cytokine production and macrophages.',
        },
        {
          id: 'C',
          text: 'IFN-alpha',
          isCorrect: false,
          rationale:
            'IFN-alpha mediates antiviral activity and enhances MHC class expression.',
        },
        {
          id: 'D',
          text: 'IL-5',
          isCorrect: true,
          rationale:
            'IL-5 is the most specific cytokine for the eosinophil lineage, driving eosinophil terminal maturation, activation, and apoptosis prevention.',
        },
      ],
    },
    {
      id: 'uphema-mc-05',
      lessonId: 'uphema-bone-marrow',
      vignette: '',
      question:
        'In a healthy adult, what are the estimated daily bone marrow production outputs per kilogram of body weight for erythrocytes, platelets, and granulocytes?',
      options: [
        {
          id: 'A',
          text: '2.5 million RBCs, 2.5 million platelets, 1 million granulocytes',
          isCorrect: false,
          rationale:
            'Daily output per kilogram is measured in BILLIONS, not millions.',
        },
        {
          id: 'B',
          text: '2.5 billion RBCs, 2.5 billion platelets, and 1 billion granulocytes',
          isCorrect: true,
          rationale:
            'Healthy bone marrow produces approximately 2.5 billion erythrocytes, 2.5 billion platelets, and 1 billion granulocytes per kg of body weight daily.',
        },
        {
          id: 'C',
          text: '1 billion RBCs, 1 billion platelets, and 2.5 billion granulocytes',
          isCorrect: false,
          rationale:
            'Granulocyte output (~1 billion/kg/day) is lower than erythrocyte and platelet output (~2.5 billion/kg/day each).',
        },
        {
          id: 'D',
          text: '5 billion RBCs, 500 million platelets, and 5 billion granulocytes',
          isCorrect: false,
          rationale:
            'These values do not match standard marrow kinetic estimates.',
        },
      ],
    },
    {
      id: 'uphema-mc-06',
      lessonId: 'uphema-bone-marrow',
      vignette: '',
      question:
        'Which anatomical site is recommended specifically for bone marrow smear collection in newborns and infants?',
      options: [
        {
          id: 'A',
          text: 'Sternum (manubrium)',
          isCorrect: false,
          rationale:
            'The sternum is thin in children and only occasionally used in adults.',
        },
        {
          id: 'B',
          text: 'Spinous processes of lumbar vertebrae',
          isCorrect: false,
          rationale:
            'Vertebral bodies and the anterior iliac crest are very rarely used sites.',
        },
        {
          id: 'C',
          text: 'Upper end of the tibial bone',
          isCorrect: true,
          rationale:
            'The upper (anterior-medial) end of the tibial bone is the classic bone marrow collection site for newborns and infants.',
        },
        {
          id: 'D',
          text: 'Mid-shaft femoral cortex',
          isCorrect: false,
          rationale:
            'Compact mid-shaft diaphysis is avoided for routine infant marrow sampling.',
        },
      ],
    },
    {
      id: 'uphema-mc-07',
      lessonId: 'uphema-rojas-review',
      vignette: '',
      question:
        'Which cytochemical stain is the hallmark marker for Hairy Cell Leukemia?',
      options: [
        {
          id: 'A',
          text: 'Tartrate-Resistant Acid Phosphatase (TRAP)',
          isCorrect: true,
          rationale:
            'TRAP produces purple-to-dark-red cytoplasmic granules and is the classic special stain marker for Hairy Cell Leukemia.',
        },
        {
          id: 'B',
          text: 'Sudan Black B (SBB)',
          isCorrect: false,
          rationale:
            'SBB stains phospholipids in neutrophil/myeloid precursors and parallels MPO (useful on stored smears).',
        },
        {
          id: 'C',
          text: 'Alpha-naphthyl butyrate esterase (ANBE)',
          isCorrect: false,
          rationale:
            'ANBE is a non-specific esterase used to identify monocytes, promonocytes, and monoblasts.',
        },
        {
          id: 'D',
          text: 'Toluidine Blue',
          isCorrect: false,
          rationale:
            'Toluidine Blue binds acid mucopolysaccharides metachromatically in mast cells and tissue basophils.',
        },
      ],
    },
    {
      id: 'uphema-mc-08',
      lessonId: 'uphema-rojas-review',
      vignette: '',
      question:
        'Which RBC metabolic pathway accounts for ~90% of erythrocyte glucose utilization via anaerobic glycolysis?',
      options: [
        {
          id: 'A',
          text: 'Hexose Monophosphate (HMP) Shunt',
          isCorrect: false,
          rationale:
            'The HMP shunt operates aerobically (~10% of glucose) via G6PD to generate NADPH for reduced glutathione.',
        },
        {
          id: 'B',
          text: 'Methemoglobin Reductase Pathway',
          isCorrect: false,
          rationale:
            'Uses NADH to keep heme iron in the functional ferrous (Fe²⁺) state.',
        },
        {
          id: 'C',
          text: 'Rapoport-Luebering Pathway',
          isCorrect: false,
          rationale:
            'Generates 2,3-BPG to modulate hemoglobin oxygen affinity.',
        },
        {
          id: 'D',
          text: 'Embden-Meyerhof Pathway (EMP)',
          isCorrect: true,
          rationale:
            'The Embden-Meyerhof Pathway carries out anaerobic glycolysis (~90% of RBC glucose utilization) to generate ATP for membrane pump integrity.',
        },
      ],
    },
    {
      id: 'uphema-mc-09',
      lessonId: 'uphema-rbc-production-destruction',
      vignette: '',
      question:
        'Which transmembrane/integral RBC membrane protein carries the MN blood group antigens, and which enzyme helps regulate membrane cholesterol alongside plasma lipids and bile acids?',
      options: [
        {
          id: 'A',
          text: 'Glycophorin B and Hexokinase',
          isCorrect: false,
          rationale:
            'Glycophorin B expresses Ss antigens and Hexokinase initiates glycolysis.',
        },
        {
          id: 'B',
          text: 'Glycophorin C and Biliverdin reductase',
          isCorrect: false,
          rationale:
            'Glycophorin C carries Gerbich antigens and biliverdin reductase forms unconjugated bilirubin.',
        },
        {
          id: 'C',
          text: 'Glycophorin A and LCAT (Lecithin:Cholesterol Acyltransferase)',
          isCorrect: true,
          rationale:
            'Glycophorin A carries MN blood group antigens (Glycophorin B = Ss; C/D = Gerbich), and membrane cholesterol depends on plasma cholesterol, bile acids, and LCAT activity.',
        },
        {
          id: 'D',
          text: 'Spectrin and Glucose-6-Phosphate Dehydrogenase',
          isCorrect: false,
          rationale:
            'Spectrin is a peripheral cytoskeletal protein and G6PD powers the hexose monophosphate shunt.',
        },
      ],
    },
    {
      id: 'uphema-mc-10',
      lessonId: 'uphema-rbc-production-destruction',
      vignette: '',
      question:
        'Which developmental pair accurately matches (1) the erythroid precursor stage that is BOTH the last stage capable of mitosis and the first stage of hemoglobin synthesis, and (2) the first stage INCAPABLE of mitosis?',
      options: [
        {
          id: 'A',
          text: 'Rubriblast and Prorubricyte',
          isCorrect: false,
          rationale:
            'Both rubriblasts and prorubricytes remain mitotically active and synthesize ribosomal RNA rather than visible hemoglobin.',
        },
        {
          id: 'B',
          text: 'Rubricyte (Polychromatophilic normoblast) and Metarubricyte (Orthochromic normoblast)',
          isCorrect: true,
          rationale:
            'The Rubricyte (3rd stage, N:C 4:1) is the last stage capable of mitosis and first stage of hemoglobin synthesis; the Metarubricyte (4th stage, N:C 1:2, pyknotic nucleus) is the last nucleated stage and first stage incapable of mitosis.',
        },
        {
          id: 'C',
          text: 'CFU-E and Reticulocyte',
          isCorrect: false,
          rationale:
            'CFU-E is an unidentifiable progenitor and the reticulocyte is the last stage capable of hemoglobin production, not the first non-mitotic stage.',
        },
        {
          id: 'D',
          text: 'Metarubricyte and Mature Discocyte',
          isCorrect: false,
          rationale:
            'The metarubricyte is already incapable of mitosis and hemoglobin synthesis begins earlier at the rubricyte stage.',
        },
      ],
    },
  ],
};
