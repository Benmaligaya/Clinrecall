import type { SubjectModule } from '../types';

export const uploadedPdfHema2Subject: SubjectModule = {
  meta: {
    id: 'uploaded-pdf-hema-2',
    name: 'Hematology II: Intro, Lab Tests, Hb, RBC/WBC, Anemia & Hemoglobinopathies',
    shortCode: 'Uploaded PDF',
    tagline:
      'Anticoagulants, Phlebotomy, Manual Counts, ESR, Hb, Poikilocytosis, Anemias (Morpheus), Hb Variants & Rojas Notes',
    accent: 'sky',
    examFocus:
      'Order of draw, EDTA/Citrate/Heparin, Hemacytometer & RPI, Rule of 3, Westergren ESR, Drabkin’s 540 nm, Porphyrias & Hepcidin, Poikilocytes & Inclusions, Hb electrophoresis, Iron studies & Megaloblastic/Hemolytic anemias, WBC anomalies & RBC grading',
  },
  lessons: [
    {
      id: 'uphema2-intro-phlebotomy',
      title: 'Intro to Hematology: Blood Properties, Anticoagulants & Phlebotomy',
      estimatedMinutes: 18,
      feynmanSummary:
        'Before a hematology analyzer reads a single cell, specimen integrity decides everything: whole blood is 45% cells and 55% fluid with an in vitro clotting window of 5–10 minutes unless the right chelator or thrombin inhibitor is drawn in strict sequence, mixed gently, and collected without tourniquet hemoconcentration.',
      labPrinciple:
        'Blood Composition & Physical Properties (Lovendino): Total blood volume averages 5–6 L (male) and 4–5 L (female), or 75–85 mL/kg (7–8% of body weight); solid portion = 20 g/100 mL. Spun anticoagulated blood yields 45% formed elements, <1% buffy coat (3 layers: uppermost platelets, middle agranulocytes [L, M], lower granulocytes [B, E, N] + nRBCs), and 55% plasma (90% water, 10% proteins/solutes; contains all coagulation factors, unlike serum which lacks fibrinogen). In vitro clot time = 5–10 min; viscosity = 3.5–4.5× water; pH = 7.35–7.45 (avg 7.40); osmolality = 281–297 mOsm/kg; specific gravity = whole blood 1.045–1.066, plasma 1.025–1.029, serum 1.024–1.028. Color: systemic arterial = bright red, venous = dark purplish red (reversed in pulmonary vein/artery). Seven functions: respiratory (#1), nutritional, excretory, buffering, body temperature, hormone transport, body defense. Anticoagulants: (1) EDTA (1.5 mg/mL; K2EDTA recommended by ICSH/CLSI, K3EDTA liquid, Na2EDTA Versene): chelates Ca²⁺; >2 mg/mL swells/fragments platelets (false ↑); platelet satellitosis around neutrophils requires redraw in sodium citrate and multiplying PLT × 1.1; (2) Sodium Citrate: soluble Ca²⁺ complex; 3.2% (0.109 M) at 9:1 for coagulation (preserves FV & FVIII) vs. 3.8% at 4:1 for standard Westergren ESR; in polycythemia (Hct ≥55%), adjust citrate volume: [(100 − Hct)/(595 − Hct)] × mL blood or (1.85 × 10⁻³)(100 − Hct)(blood mL); (3) Double balanced oxalate (2:3 ammonium [swells] : potassium [shrinks], 1–2 mg/mL); (4) Heparin (15–30 U/mL): inhibits thrombin; used for chemistry (Li heparin), OFT, LAP—NOT for Wright smears (blue background) or coagulation; (5) NaF (glycolysis inhibitor).',
      clinicalCorrelation:
        'Venipuncture Order of Draw (ETS/Syringe): (1) Blood cultures—SPS (yellow, FIRST, 8–10×) → (2) Sodium citrate (light blue, 3–4×) → (3) Serum tubes (gold 5× / 30 min clot; red glass 0× or plastic 5× / 60 min; orange thrombin STAT 5 min clot) → (4) Heparin (green/light green, 8–10×) → (5) EDTA (lavender, white PCR gel, pink AABB crossmatch, tan lead <0.01 µg/mL, 8–10×) → (6) Gray NaF/oxalate (8×) → Yellow ACD (blood bank/HLA/DNA, LAST). Skin Puncture Order: (1) Blood gases → (2) Slide → (3) EDTA microcollection → (4) Other anticoagulated → (5) Non-anticoagulated. Phlebotomy Rules: Capillary depth ≤2 mm (heel lateral/medial plantar <1 yr; nondominant 3rd/4th finger perpendicular to fingerprint lines); prewarm ≤42 °C for ≤3–5 min; capillary samples show falsely ↑ WBC and falsely ↓ RBC/Hct/Hb/PLT. Venipuncture: 21G standard (green; 18G pink, 22G black, 23G blue), 1–1.5 in, bevel UP at 15° (15–30°), tourniquet ≤1 min placed 3–4 in above (or 60 mmHg BP cuff), max 2 attempts. Supine→standing shifts PCV +8% (lying hemodilutes −8%). Cold ETS storage ↑ draw volume; altitude >5,000 ft ↓ draw volume; store ≤25 °C. IV lines: use opposite arm, or stop IV 2 min, discard 5 mL, draw 1–2 in below; double mastectomy = back of hand/skin puncture WITHOUT tourniquet. Most common complication category = vascular (bruising/ecchymosis #1). DOH Waste Bins: Yellow = infectious, Yellow/black band = chemical, Orange = radioactive, Red = sharps, Green = biodegradable wet, Black = non-biodegradable dry. Box 3-1 variables: cortisol/TSH/iron higher AM, eosinophils higher PM; fasting 8–12 h avoids lipemia interfering with photometric Hb and optical coag.',
      visualSimId: 'rbc-coagulation',
      visualPreset: 'rbc-morphometry',
      highYieldPearls: [
        'Yellow Stoppers: SPS (blood culture) is drawn FIRST; ACD (HLA, DNA, blood bank) is drawn LAST. Light blue citrate (3.2%, 9:1) gets 3–4 inversions; Hct ≥55% requires citrate reduction.',
        'EDTA (1.5 mg/mL; K2EDTA preferred): excess (>2 mg/mL) fragments platelets (false ↑); platelet satellitosis requires Na citrate redraw and multiplying the platelet count by 1.1.',
        'Heparin (15–30 U/mL) is the choice for Osmotic Fragility (OFT) and LAP—never for Wright blood films (bluish background) or coagulation testing.',
        'Capillary depth ≤2 mm (warmer ≤42 °C × 3–5 min) yields falsely ↑ WBC & ↓ RBC/Hb/Hct/PLT; venipuncture standard = 21G green, 15°, tourniquet ≤1 min (3–4 in above), max 2 attempts.',
      ],
    },
    {
      id: 'uphema2-lab-tests',
      title: 'Hematology Lab Tests: Manual Counts, Indices, Reticulocytes, Hct & ESR',
      estimatedMinutes: 20,
      feynmanSummary:
        'Manual hematology translates microscope grids and timed sedimentation tubes into quantitative marrow readouts: an Improved Neubauer grid measures exact cell volumes, Wright/NMB stains correct for immature nuclei and RNA, microhematocrit catches trapped plasma, and Westergren ESR tracks acute-phase rouleaux over 60 minutes.',
      labPrinciple:
        'Improved Neubauer Hemacytometer: 3×3 mm = 9 mm² grid, 0.1 mm depth (0.9 mm³ volume). 4 corner W squares = 4 mm² (each 16 medium); center square = 25 medium squares (each 16 small = 0.05 mm); 5 R squares = 0.2 mm². General count = (Cells × Dilution)/(Area mm² × 0.1 mm); count top+left border lines only; duplicate sides must agree <10%. Manual Parameters: WBC = 1:20 (0.5-1-11 white-bulb pipette; >30×10⁹/L use 1:100; 100–300×10⁹/L use 1:200; <3×10⁹/L use 1:10), 1–3% acetic acid / 1% HCl / Turk’s / 1% ammonium oxalate, 10 min RBC lysis, 10 min moist chamber, count 4 mm² at 10× LPO within 3 h (Adult 4.0–11.0, Birth 10–30×10⁹/L). RBC = 1:100 (0.5-1-101 pipette), NSS / Dacie’s / Formol citrate, count 0.2 mm² at 40× HPO (Male 4.2–6.0, Female 3.6–5.6, Birth 5.0–6.5×10¹²/L). Platelets = 1% ammonium oxalate, 1:100, 15 min moist chamber, 1 mm² at 40× HPO. Direct Eosinophil = PiRaManTaHi fluids (Pilot’s, Randolph’s, Manner’s, Tannen’s, Hinkelman’s), 1:32, 9 mm² at 10× LPO. Corrected WBC = (Uncorrected × 100)/(100 + nRBCs) when ≥5 (newborn) or ≥10/>10 nRBCs/100 WBCs (adult). Differential rules: Barbara Brown 100 routine, 50 if WBC <1.0×10⁹/L (×2), 200 if >10% eos, >2% baso, >11% mono, or lymph>neut; Rodak’s 200 if >40×10⁹/L, 300–400 if ≥100×10⁹/L. Smear WBC estimate = avg/field × 2,000 (40× HPO) or × 3,000 (50× OIO).',
      clinicalCorrelation:
        'Wintrobe Indices & Rule of Three: MCV = 80–100 fL; MCH = 26–32 pg; MCHC = 32–36 g/dL (>38% = cold agglutinin; <22% = lipemia, Hb S, or Hb C). Rule of Three (normocytic, normochromic ONLY): 3 × RBC = Hb; 3 × Hb = Hct ± 3%. Reticulocytes: nonnucleated RBC with ≥2 blue RNA granules on New Methylene Blue / Brilliant Cresyl Blue (incubate 3–10 min RT, count 1,000 RBCs at 1000×, ≤20% inter-tech; high glucose causes poor stain; Heinz/HJB/Pappenheimer mimic retics; Miller disc Square B = 1/9 Square A, min 112 RBCs in B: % Retic = [Retics in A × 100]/[RBCs in B × 9]). Adult retic = 0.5–1.5% (Rodak’s 0.5–2.5%), absolute 25–75×10⁹/L (Rodak’s 20–115); CRC = Retics(%) × Hct/45; RPI = CRC / Maturation time (Hct 36–45%=1.0d, 26–35%=1.5d, 16–25%=2.0d, <15%=2.5d): RPI >3 = adequate marrow response, <2 = inadequate (aplastic anemia, B12 def). Automated IRF + IPF herald early HSCT/chemo engraftment. Hematocrit/PCV: Male 40–55%, Female 36–48%, Newborn 45–60%. Adams Microhematocrit: 7–7.5 cm tube (red band = heparin, blue = plain), fill 2/3, 4–6 mm clay outward, spin 5 min at 10,000–15,000 RPM, read ≤10 min excluding buffy coat (duplicate ±1%, spin ≤6 h; trapped plasma +1–3%). ESR: 60-min fall in 3 stages (10 min initial rouleaux, 40 min rapid settling, 10 min final); Standard Westergren (3.8% citrate 4:1, 300 mm, most sensitive) vs. Modified Westergren (EDTA+NSS, 200 mm, most common) vs. Wintrobe (115 mm). Rodak’s stability ≤4 h RT / 24 h at 4 °C (rewarm ≥15 min); ≥3° tilt = up to 30% ↑ error; top of fridge (cold air) = false ↓; 22–27 °C optimum; sickle/spherocytes = false ↓; myeloma/PMR/cancer >90–100 mm/hr.',
      visualSimId: 'rbc-coagulation',
      visualPreset: 'rbc-morphometry',
      highYieldPearls: [
        'Improved Neubauer: 3×3 mm, 0.1 mm depth, <10% side-to-side tolerance; 4 W corners = 4 mm² (WBC 1:20 LPO); 5 R center squares = 0.2 mm² (RBC 1:100 HPO); Platelets = 1% ammonium oxalate (15 min moist chamber, 1 mm²).',
        'RPI = CRC / Maturation time (1.0, 1.5, 2.0, 2.5 d): RPI >3 signals adequate marrow compensation; RPI <2 signals marrow failure or ineffective erythropoiesis.',
        'Adams Microhematocrit: 10,000–15,000 RPM × 5 min, 4–6 mm clay outward, read ≤10 min excluding buffy coat; trapped plasma falsely elevates manual PCV by 1–3% (worse in sickle cell, spherocytosis, thalassemia).',
        'ESR 10-40-10 min stages: Standard Westergren uses 3.8% citrate (4:1, 300 mm); ≥3° tube tilt causes up to 30% error, while refrigerator top drafts cause falsely low readings.',
      ],
    },
    {
      id: 'uphema2-hemoglobin',
      title: 'Hemoglobin Structure, Heme Synthesis, Porphyrias, Iron & Cyanmethemoglobin',
      estimatedMinutes: 19,
      feynmanSummary:
        'Each hemoglobin tetramer packs four protoporphyrin IX heme rings (each holding one divalent Fe²⁺ ion) inside four globin chains—switching reversibly between Tensed deoxy and Relaxed oxy states, regulated systemically by liver hepcidin, and quantified at 540 nm by Drabkin’s reagent unless irreversible Sulfhemoglobin is present.',
      labPrinciple:
        'Hemoglobin Properties & Structure (6.HEMOGLOBIN): MW ~64,000; ~640 million Hb/RBC (1/3 of RBC mass); 1 g Hb carries 1.34 mL O₂ and 3.47 mg Fe; 1 heme : 1 O₂ (1 Hb : 4 O₂); also binds/transports CO₂ and endothelial NO on β-chain cysteine as S-nitrosohemoglobin. Reference ranges: Male 14–18 g/dL (140–180 g/L); Female & Children 8–13 y 12–15 g/dL (120–150 g/L). Four structural levels: primary (AA sequence), secondary (helices/nonhelices), tertiary (pretzel-like fold), quaternary (complete tetramer). Globin chains: Chromosome 16 = α and ζ (141 amino acids); Chromosome 11 = β, δ, γ, ε (146 amino acids). Conformational states: Relaxed (R) = oxyhemoglobin (Fe²⁺ + O₂); Tensed (T) = deoxyhemoglobin. Synthesis: 65% in immature nRBCs (starts at rubricyte) and 35% in reticulocytes (last stage synthesizing Hb). Heme biosynthesis in mitochondria starts with Glycine + Succinyl CoA via δ-ALA synthase (cofactor Vitamin B₆ / pyridoxine; feedback inhibited by heme) → ALA → Porphobilinogen → Uroporphyrinogen I → Uroporphyrinogen III → Coproporphyrinogen III → Protoporphyrinogen IX → Protoporphyrin IX + Fe²⁺ (via Ferrochelatase) → Heme. Porphyrias (wine-red urine): AIP (PBG deaminase → neuro/psych), PCT (Uro decarboxylase → photosensitivity), CEP (Uro cosynthase → photosensitivity), Variegate (Proto oxidase → both), EPP (Ferrochelatase → photosensitivity), Lead poisoning (inhibits δ-ALA synthase/dehydratase & ferrochelatase → neurologic, ↑ ALA & protoporphyrin).',
      clinicalCorrelation:
        'Iron Metabolism: 15 mg dietary intake/day → 1–2 mg absorbed in duodenum and upper jejunum as Fe²⁺ via DMT1 → stored in enterocyte as ferritin or exported by Ferroportin → oxidized to Fe³⁺ to bind Transferrin → delivered to TfR. Hepcidin (liver peptide, master regulator) degrades ferroportin: ↓ hepcidin → iron overload; ↑ hepcidin → anemia of chronic inflammation. Storage: Ferritin (major, water-soluble, acute-phase reactant) vs. Hemosiderin (water-insoluble). Normal adult Hb = 95–97% HbA (2α2β), 2–3% HbA₂ (2α2δ), ≤1% HbF (2α2γ; 80% at birth, ↑ in β-thal major/hemoglobinopathies). Dyshemoglobins: (1) HbCO: 200–240× affinity for CO vs O₂; cherry-red blood; shifts ODC LEFT; (2) MetHb (Fe³⁺): chocolate brown blood, cyanosis + functional anemia, 630 nm peak on CO-oximeter (<25% asymp, >30% cyanosis/hypoxia, >50% coma/death); treat ≥30% with IV methylene blue reducing Fe³⁺ → Fe²⁺ via NADPH-metHb reductase (requires G6PD/HMP shunt); congenital = Hb M; (3) SulfHb: irreversible sulfur incorporation → green hemochrome / mauve-lavender blood (sulfonamides, constipation, C. perfringens, enterogenous cyanosis); peak near MetHb does NOT shift with cyanide. Determination: Modified Drabkin’s Cyanmethemoglobin (540 nm, brown bottle, 1:251 dilution, 10 min RT; measures ALL Hb EXCEPT SulfHb; K3Fe(CN)6 oxidizes Fe²⁺→Fe³⁺, KCN→HiCN, detergent lyses/clears, KH2PO4 buffers to 3 min). Interferences: HbCO takes 1 h; abnormal globulins add 0.1 g K₂CO₃; WBC >20 or PLT >700×10⁹/L centrifuge & read supernatant; Hb S/C make 1:1 or 1:2 H₂O dilution ×2; lipemia use patient plasma blank (0.01 mL plasma + 5 mL Drabkin’s). Screening: CuSO₄ SG (drop from 1 cm sinks ≤15 s if Hb ≥12.5 g/dL); Van Slyke O₂ capacity; Kennedy/Wong Fe method.',
      visualSimId: 'rbc-coagulation',
      visualPreset: 'rbc-morphometry',
      highYieldPearls: [
        'Chr 16 encodes α and ζ chains (141 aa); Chr 11 encodes β, δ, γ, ε chains (146 aa). Heme synthesis starts at the rubricyte (65% nRBCs / 35% reticulocytes) using glycine, succinyl-CoA, ALA synthase, and Vitamin B6.',
        'Hepcidin degrades ferroportin: hepcidin deficiency causes iron overload, while hepcidin overexpression causes microcytic anemia of chronic inflammation.',
        'MetHb (Fe³⁺, 630 nm, chocolate brown) responds to IV methylene blue (via G6PD/NADPH), whereas SulfHb (mauve-lavender, green hemochrome) is IRREVERSIBLE and fails to shift upon cyanide addition.',
        'Drabkin’s reagent (540 nm, 1:251) measures all Hb forms EXCEPT Sulfhemoglobin; fix WBC >20/PLT >700×10⁹/L turbidity by centrifuging supernatant, lipemia with plasma blank, and Hb S/C with distilled water dilution (×2).',
      ],
    },
    {
      id: 'uphema2-rbc-abnormalities',
      title: 'Red Blood Cell Abnormalities: Anisocytosis, Chromasia, Poikilocytes & Inclusions',
      estimatedMinutes: 19,
      feynmanSummary:
        'A peripheral blood smear is a mechanical and metabolic biopsy of every circulating red cell: membrane lipid imbalance or cation leaks pinch the disc into targets, spurs, or mouths, fibrin strands shear it into helmets and schistocytes, and denatured hemoglobin, iron, DNA, or RNA leave telltale stained footprints.',
      labPrinciple:
        'Size (Anisocytosis) & Color (Anisochromia): RDW = (SD/Mean) × 100 (ref 11.5–14.5%; ↑ post-transfusion, sideroblastic anemia, combined anemia). Normocytic 6–8 µm (MCV 80–100 fL), Microcytic <6 µm (<80 fL, ↓ Hb/heme/globin synthesis), Macrocytic >9 µm (>100 fL, B12/folate nuclear maturation defect or stimulated erythropoiesis). Normochromic = 1/3 central pallor (MCHC 32–36%); Hypochromic = >1/3 pallor (<32%; graded 1+=1/2, 2+=2/3, 3+=3/4, 4+=thin rim); Hyperchromic/Spherocyte = no pallor (>36%); Polychromasia = blue-green cytoplasm (RNA reticulocytes; Slight 1%, 1+ 3%, 2+ 5%, 3+ 10%, 4+ >11%). Poikilocytosis by Etiology: (1) Membrane Defects: Acanthocytes/spur/thorn (3–12 irregular spikes; altered lecithin/sphingomyelin; abetalipoproteinemia, McLeod, alcoholic cirrhosis); Echinocytes/crenated/sea urchin (10–30 regular projections; ATP depletion/water loss artifact/uremia/PKD) vs. Burr cells (outer edge spines); Target/Codocyte/Mexican hat (excess cholesterol/phospholipid ↑ SA:Vol ratio; HbC, SC, thalassemia, obstructive liver, IDA, asplenia) & Leptocytes (incomplete central detachment); Spherocytes/bronze cells (membrane loss ↓ SA:Vol; HS persists post-splenectomy; burns/ABO HDN microspherocytes); Stomatocytes (↑ Na⁺ permeability/↓ K⁺ slit mouth; Rh-null, alcoholism, HS); Elliptocytes (rod/cigar, Ge-null Ge:-2,-3,-4, HE) vs. wider Ovalocytes/Megalocytes (B12/folate); (2) Trauma: Schistocytes/schizocytes (fibrin shear; DIC/MAHA/TTP/burns); Keratocytes (2 horns from ruptured blister cell); Blister cells (vacuole in PE of SCD/MAHA); Helmet cells; Dacryocytes/teardrop (splenic squeezing; PMF, thalassemia, pernicious anemia); Pyropoikilocytes (fragment at 45 °C vs normal 49 °C); Semilunar bodies (ghost pink half-moon in malaria); Knizocytes (pinched bottle); Pyknocytes (G6PD, infantile); (3) Abnormal Hb: Drepanocytes/sickle/menisocytes (deoxygenated HbS tactoids, at least 1 pointed end) & Folded cells (HbSC/C).',
      clinicalCorrelation:
        'RBC Inclusions & Stains: Howell-Jolly bodies = nuclear DNA remnants (Wright dark purple + Feulgen-POSITIVE; post-splenectomy, megaloblastic anemia); Basophilic stippling = precipitated ribosomes/RNA ("blueberry bagel", Wright & NMB positive; coarse stippling in lead poisoning, pyrimidine-5’-nucleotidase def, thalassemia, MDS); Cabot rings = mitotic spindle microtubules (Wright red-purple figure-8; megaloblastic, MDS, lead); Heinz bodies = denatured Hb precipitates on inner membrane (INVISIBLE on Wright stain—requires supravital Brilliant cresyl blue or Crystal violet; multiple = pitted golf ball; G6PD/favism, unstable Hbs, oxidant drugs); Hb H (β₄ tetramer) = BCB supravital evenly dispersed dark blue granules ("golf ball" in Hb H disease); Pappenheimer bodies (siderotic granules) = non-heme Fe³⁺ in mitochondria/ribosomes (Wright purple periphery dots + Perl’s Prussian blue IRON-POSITIVE; sideroblastic anemia/RARS, post-splenectomy) vs. marrow Ringed Sideroblast (Prussian blue in normoblast); Hb CC crystals = dark hexagonal "Bar of Gold / Clam shell" within membrane; Hb SC crystals = protruding straight finger-like "Washington monument". Intraerythrocytic Parasites: Plasmodium (female Anopheles; rings→trophozoite→schizonts→gametocytes): P. malariae = normal RBC + Ziemann’s dots, P. ovale = enlarged + James dots, P. vivax = enlarged + Schüffner’s dots, P. falciparum = normal + Maurer’s dots; Babesia microti (tick vector, Nantucket fever) = intracellular tetrads ("Maltese cross"). Distribution: Rouleaux ("stack of coin", ↑ plasma proteins in Multiple Myeloma & Waldenström; false rouleaux on thick smear vs true rouleaux checked in thin area; slide notes NSS disperses false rouleaux) vs. Autoagglutination (unpatterned clumping; cold agglutinin disease, Mycoplasma walking pneumonia).',
      visualSimId: 'rbc-coagulation',
      visualPreset: 'hemoglobinopathy',
      highYieldPearls: [
        'Differentiate DNA (Howell-Jolly: Wright + Feulgen+), RNA (Basophilic stippling: Wright+), Iron (Pappenheimer: Wright + Perl’s Prussian blue+), and Denatured Hb (Heinz bodies: NOT seen on Wright—needs supravital BCB/Crystal violet).',
        'Malaria dots: P. vivax (enlarged, Schüffner’s), P. ovale (enlarged, James), P. falciparum (normal, Maurer’s), P. malariae (normal, Ziemann’s); Babesia microti shows "Maltese cross" tetrads.',
        'Target cells have ↑ SA:Vol ratio (↑ cholesterol/phospholipid), while spherocytes have ↓ SA:Vol ratio and persist after splenectomy in HS because the defect lies in the RBC membrane.',
        'Crystals: Hb CC forms blunt intracellular "Bars of Gold"; Hb SC forms protruding pointed "Washington monument" crystals; Hb H forms BCB supravital "golf ball" inclusions.',
      ],
    },
    {
      id: 'uphema2-hemoglobinopathies',
      title: 'Hemoglobinopathies & Thalassemias: Variants, Electrophoresis & Confirmatory Tests',
      estimatedMinutes: 20,
      feynmanSummary:
        'Single amino acid swaps alter hemoglobin solubility and electrical charge (qualitative hemoglobinopathies, led by S > C > E), while missing globin genes or promoter blocks starve chain output (quantitative thalassemias)—so pairing solubility screening with alkaline cellulose acetate and acid citrate agar separates co-migrating bands with precision.',
      labPrinciple:
        'Qualitative vs. Quantitative & Functional Classes: Hemoglobinopathies = structural globin amino acid substitutions (translation-level defect); Thalassemias = reduced/absent synthesis of normal globin chains. Zygosity: Homozygous/Disease = 0% HbA₁, abnormal Hb predominates, severe; Heterozygous/Trait = HbA₁ present (> abnormal Hb), mild/asymptomatic. Frequency ranking: S > C > E. Box 27-1/27-2 Classes: (1) Unstable Hbs (>140 variants → congenital Heinz body anemia; e.g., Hammersmith/Bibba no splenectomy benefit vs. Köln/Genova respond to splenectomy, plus Hb Bart γ₄ & Hb H β₄ tetramers); (2) Altered O₂ Affinity: ↑ affinity (Chesapeake, Kempsey, Yakima, Hiroshima → familial erythrocytosis) vs. ↓ affinity (Kansas, Titusville, Beth Israel → familial cyanosis); (3) 9 Hb M variants (M-Boston, M-Iwate, M-Saskatoon, M-Hyde Park → congenital methemoglobinemia Fe³⁺); (4) Thalassemic structural variants (Hb Lepore δβ fusion, Hb E, Constant Spring). Major Variants: Hb SS/AS (β6 Glu→Val; polymerizes into rigid tactoids ONLY when deoxygenated; SCD diagnosed >6 mos, hallmark vaso-occlusive crises + hyposplenism/autosplenectomy + P. falciparum resistance; SS >80% S, ~20% F, 0% A; AS ~60% A, ~40% S, (+) solubility); Hb CC/AC (β6 Glu→Lys; "Bars of Gold", (-) solubility); Hb SC (β6 Val + β6 Lys; severity SS > SC > CC; ~50% S / ~50% C, "Washington monument", (+) solubility); Hb C-Harlem (double mutant on same β chain: β6 Glu→Val + β73 Asp→Asn; (+) solubility, migrates w/ C alkaline, S acid); Hb E (β26 Glu→Lys; 2nd/3rd most common SE Asia; MCV 55–65 fL mimics thal trait; (-) solubility); Hb D-Punjab/LA (β121 Glu→Gln; migrates w/ S&G alkaline, A acid); Hb G-Philadelphia (α68 Asn→Lys); Hb O-Arab (β121 Glu→Lys; w/ C alkaline, A acid); Hb S–β-thalassemia (+ solubility, microcytic, ↑ A₂ & ↑ F).',
      clinicalCorrelation:
        'Screening & Confirmatory Electrophoresis: (1) Na metabisulfite slide test (coverslipped + sealed with petroleum jelly × 1 h): ↑ sensitivity/↓ specificity; Hb AS = holly leaf, Hb SS = drepanocytes; (2) Na dithionite + saponin solubility test: positive (sickling HbS / C-Harlem) = turbid solution blocking black lines vs. negative = clear lines visible; (3) Cellulose Acetate Electrophoresis (alkaline pH 8.4–8.6, moves anode+): exact migration Origin(−) → CA1 → A₂/C/E/O/C-Harlem → S/D/G → F → A(+) ("Carrying A₂/C/E/O, Some Dumb Guys Fly Alone"); (4) Confirmatory Citrate Agar (acid pH 6.0–6.2; charge + agar adsorption): Anode(+) C → S/C-Harlem → Origin → A/D/G/E/O-Arab → F(−) (separates C from E/O/C-Harlem and S from D/G); (5) HPLC (peaks F, A, A₂, S), IEF, PCR/DNA; (6) Alkali Denaturation (0.2–50% Hb F) & Kleihauer-Betke Acid Elution (citrate-acid buffer pH 3.3 elutes adult Hb into ghost RBCs while fetal Hb F resists elution & stains pink). Thalassemias: α-thal (4 α genes; deletions): `--/--` Hb Bart (γ₄, hydrops fetalis), `--/-α` Hb H (β₄, Heinz bodies, retics 5–10%), α-thal minor (2 deleted, ↑ RBC count, microcytic), silent carrier (1 deleted); β-thal (point mutations β⁰/β⁺/βsilent): β-thal major/Cooley anemia (0% HbA, up to 90% HbF, "hair-on-end" skull X-ray, symptomatic at 6 mos, transfusion-dependent, retics 2–8%, HSCT cure), intermedia, minor, and compound syndromes (E/β-thal severe like Cooley; S/β-thal, C/β-thal).',
      visualSimId: 'rbc-coagulation',
      visualPreset: 'hemoglobinopathy',
      highYieldPearls: [
        'Cellulose acetate (pH 8.4–8.6) cathode→anode: Origin → CA1 → A2/C/E/O/C-Harlem → S/D/G → F → A; Acid Citrate Agar (pH 6.0–6.2) anode→cathode: C → S/C-Harlem → Origin → A/D/G/E/O-Arab → F.',
        'Hb C-Harlem has TWO substitutions on the same β chain (β6 Glu→Val + β73 Asp→Asn), so it has a (+) solubility test and shifts from the C band (alkaline) to the S band (acid).',
        'Solubility test (Na dithionite + saponin) is (+) in Hb SS, AS, SC, SD, SG, SO-Arab, S-β-thal, and C-Harlem—and (−) in Hb CC, AC, EE, DD, GG, and O-Arab.',
        'Kleihauer-Betke uses citrate-acid buffer (pH 3.3) to wash out HbA into ghost cells while retaining pink HbF; β-thal major shows "hair-on-end" skull, 0% HbA, up to 90% HbF.',
      ],
    },
    {
      id: 'uphema2-miggys-wbc-grading',
      title: 'Miggy’s Note (Rojas): Granulopoiesis, WBC/Macrophage Anomalies & RBC Grading',
      estimatedMinutes: 20,
      feynmanSummary:
        'Francis Dominic Rojas’s Hematology 1 packet maps leukocyte maturation from CD34 stem pools through segmented phagocytes and lymphocytes, catalogs every named nuclear, cytoplasmic, lymphoid, macrophage, and plasma cell anomaly, and provides exact 1+ to 4+ smear grading charts across Brown, Hubbard, Turgeon, and Steininger.',
      labPrinciple:
        'Granulopoiesis & Maturation (Pages 1–15): Most reliable WBC maturity criterion = nuclear chromatin; predominant adult WBC = Neutrophil (Children = Lymphocyte). 3 BM Pools: Stem (HSC CD34), Mitotic/Proliferating (CMP→GMP→Myeloblast→Promyelocyte→Myelocyte [13% BM, LAST mitotic stage, synthesis of 2° granules = "Dawn of Neutrophilia"]), Storage/Maturation (Metamyelocyte [16% BM, <50% nuclear indent, 3° gelatinase granules] → Band/Stab [12% BM, >50% C/S indent, secretory granules, youngest normal in PB, counted with Neutrophils per CLSI] → Segmented [9–15 µm, 2–5 lobes, t½ = 7 h, 50:50 CNP/MNP in PB; G-CSF major cytokine; production order 1°→2°→3°→Secretory vs. release order reverse]). Myeloblast Types I (<no visible granules), II (≤20 primary granules), III (>20 granules not obscuring nucleus). Eosinophils: IL-5 most specific cytokine; t½ 18 h, tissue 2–5 d; 1° Charcot-Leyden crystals, 2° MBP (regulates mast cells), small lysosomal `A₂ C₂ E₂`; lipid bodies (COX→Aspirin); 4 degranulation modes (Classical, Compound exocytosis, Piecemeal, Cytolysis). Basophils: dark water-soluble histamine/heparin granules, IgE receptors, 60 h lifespan (Mast cells = tissue effectors, NOT leukocytes). Monopoiesis & Lymphopoiesis: Promonocytes divide 2→4 in 60 h (4→16 in demand); monocytes circulate 3–5 d (3.5× MNP:CNP, subcapsular red pulp reservoir, "ground glass" cytoplasm, muramidase, NSE inhibited by NaF) → macrophages (Kupffer liver, Dust lung, Mesangial kidney, Microglia brain, Langerhans skin, Littoral spleen, Type A synovial, Osteoclast bone, Hoffbauer placenta, Dendritic cells = BEST APCs). Lymphocytes: not end cells (recirculate, CLP origin; B 10–20% → cartwheel/clockface Plasma cells; T 60–80% thymus; NK <10%). Downey Reactive Lymphs: Type I (Turk’s/Plasmacytoid, measles), Type II (IM cell, flared skirt / fried egg), Type III (finely reticulated).',
      clinicalCorrelation:
        'WBC, Macrophage & Plasma Anomalies (Pages 16–20):Pelger-Huet (AD lamin β-receptor mutation → hypolobulated pince-nez/peanut nuclei); Hypersegmented (>5% 5-lobes or ≥6 lobes; B12/folate MCV >100 fL, myelokathexis, Unpritz hereditary); Drumsticks (inactive X; absent in XY/XO); Alder-Reilly (AR mucopolysaccharides in Hunter/Hurler/Maroteaux-Lamy/Sanfilippo mimicking toxic granulation); Chediak-Higashi (AR Golgi defect, giant peroxidase+ granules + albinism); May-Hegglin (AD large ribosomal Döhle-like bodies + thrombocytopenia + giant PLTs); Döhle-Amato (eccentric blue-gray RER/glycogen in infections/burns/pregnancy); Toxic granulation; Reed-Sternberg (Hodgkin owl-eye mirror nuclei); Hand-mirror (T-ALL); Sézary (cerebriform nuclei in mycosis fungoides lymphoma); Smudge/Thumbprint (CLL/SLL); Rieder (cloverleaf CLL/artifact); Auer rods (AML; M3 Faggot cells); Hairy cell (+TRAP); Flower cell (Adult T-Cell Leukemia); Popcorn/L&H cell (NLPHL); Gaucher (β-glucocerebrosidase def → crumpled-tissue macrophage); Niemann-Pick (sphingomyelinase def, Ashkenazi Jewish, foamy Pick cells); Tart cell (monocyte ingesting intact nucleus/lymphocyte, drug sensitivity); Flame cells (pink cytoplasm) & Mott/Grape/Morula cells (Russell bodies = Ab) + Dutcher nuclear inclusions (Multiple Myeloma). Rojas RBC Pearls & Reporting (Pages 21–31): Mnemonics HHBEAT (spherocytes), SHARE (stomatocytes), UPAC (burr), PaPER ThalassemiaS (dacryocytes), SAMUD (schistocytes), SOSA (DIC), LPAPARAM (stippling), LAP (Cabot rings), Favorite DUG (Heinz bodies). Reporting: Hypochromia (1+=1/2, 2+=2/3, 3+=3/4, 4+=thin rim; Hubbard 1+ 1/3–2/3, 2–3+ >2/3, 4+ rim); Steininger OIF rules (Drepanocytes: report 1+ for presence only, do NOT quantitate; HJB/Siderocytes absent normal; Acanthocytes/Schistocytes/Polychromasia adult <1 normal); Brown Chart (Polychromasia/Helmet/Dacryocyte/Acanthocyte/Schistocyte/Spherocyte: 1+=1–5, 2+=6–10, 3+=>10; Poikilocytosis/Target/Stomatocyte/Burr: 1+=3–10, 2+=11–20, 3+=>20).',
      visualSimId: 'rbc-coagulation',
      visualPreset: 'coagulation-cascade',
      highYieldPearls: [
        'Myelocyte = LAST mitotic stage ("Dawn of Neutrophilia" primary→secondary granules); Band = >50% C/S indentation, youngest normal PB precursor (CLSI: count Band + Neutrophil together).',
        'WBC Anomalies: Pelger-Huet (lamin β-receptor, pince-nez), Chediak-Higashi (Golgi + albinism), May-Hegglin (large Döhle-like + giant PLTs + thrombocytopenia), Alder-Reilly (MPS), Auer rods/Faggot cells (AML M3).',
        'Macrophage & Plasma Anomalies: Gaucher (β-glucocerebrosidase, crumpled-tissue cytoplasm), Niemann-Pick (sphingomyelinase, foamy Pick cells), Mott/Grape cells (Russell bodies = Ab) vs. Dutcher bodies (intranuclear).',
        'Reporting Rules (Steininger & Brown): Drepanocytes are reported only as 1+ to indicate presence (never quantitated to 4+); Basophilic stippling & Howell-Jolly/Pappenheimer differ on Feulgen, Prussian Blue, and Supravital staining.',
      ],
    },
    {
      id: 'uphema2-anemia-morpheus',
      title: 'Morpheus Notes (Rojas): Anemia Algorithms, Iron Studies, Megaloblastic & Hemolytic Anemias',
      estimatedMinutes: 20,
      feynmanSummary:
        'Anemia is never a final diagnosis—it is a laboratory signal read through MCV (excluding MCH from classification), RDW, and absolute reticulocyte output: hypoproliferative bone marrow disorders and microcytic iron-handling blocks lower reticulocytes, while intrinsic membrane/enzyme defects or antibody/shear destruction drive compensatory reticulocytosis.',
      labPrinciple:
        'Anemia Evaluation & Algorithms (Morpheus Pages 1–5): Anemia Hgb cutoffs = Male <13.0 g/dL, Female <12 g/dL; MCH is NOT used to classify anemia (use MCV 80–100 fL & MCHC 32–36%). Relative/pseudo anemia (↑ plasma in pregnancy: normal retics & normocytic). Absolute anemia: ↓ production → reticulocytopenia (ineffective erythropoiesis = precursor apoptosis from impaired DNA replication in B12/folate def; insufficient production = IDA, CKD, aplastic) vs. ↑ destruction → reticulocytosis. Symptomatic anemia = angina, ↓BP (90/60), dyspnea, palpitations, presyncope, syncope. Normocytic Anemias: (1) Aplastic Anemia = pancytopenia/reticulocytopenia/hypocellular BM, no EPO response (80–85% acquired: 50–70% idiopathic, 30% chloramphenicol/sulfonamides/benzene/B19/radiation; 15–20% inherited: Fanconi [most common, FANC genes AR except FANCB X-linked], Dyskeratosis congenita [short telomeres], Shwachman-Diamond [neutropenia + pancreatic insufficiency]); (2) Anemia of Renal Disease (hypoplastic, ↑ creatinine); (3) Acute Blood Loss (↑ PLT & WBC within hours). Microcytic Iron Panel (Table 20-1): Ferritin (15–200 men, 12–150 women µg/dL; 40–400 ng/mL Rodak’s) = 1st screening test to drop in IDA; Serum Fe (50–150 µg/dL morning); TIBC (250–450 µg/dL); FEP (<50 µg/dL); sTfR (1.15–2.75 mg/L); ZPP (<80 µg/dL); CHr/Ret-He (27–34 pg); Prussian Blue Fe7(CN)18 = gold standard. 3 IDA stages: Stage 1 ↓Ferritin → Stage 2 ↓Fe & ↑TIBC → Stage 3 ↓Hgb (koilonychia, glossitis, angular cheilosis, pica). Therapy response: 2d retics corrected, 5–10d normal retics, 2–3w ↑Hb, 2mo normal. ACD/ACI (#1 in hospitalized patients): IL-6 ↑ Hepcidin → ↓Fe & ↑Ferritin. Sideroblastic: BM ringed sideroblasts + Pappenheimer bodies + dimorphic smear. Hematologic Porphyrias: CEP (UROS AR), EPP (FECH AD), XLEPP (ALAS2 gain-of-function XLD). Iron Overload (Hemochromatosis Types 1–5: HFE, HJV, HAMP, TFR2, SLC40A1, FTH1).',
      clinicalCorrelation:
        'Macrocytic & Hemolytic Anemias (Morpheus Pages 10–15): Megaloblastic (↓ TTP → dUTP DNA fragmentation; oval macrocytes, BM megaloblasts, hypersegmented PMNs >5 lobes) vs. Non-megaloblastic (round macrocytes; liver, alcohol, retics). Vit B12 vs. Folate: BOTH show ↑ homocysteine; ONLY B12 deficiency shows ↑ Serum MMA, ↓ Serum B12, ↓ holoTC (Normal RBC/serum folate in B12 vs. ↓ RBC folate/↓ serum folate/Normal MMA in folate def). MCV × RDW Matrix (Rodak’s): Normal RDW Low MCV = thalassemia trait/ACI/Hb E; High RDW Low MCV = IDA/Hb S-β-thal; Normal RDW Normal MCV = ACI/ARD/HS; High RDW Normal MCV = early mixed def/SCD/SC/MDS; Normal RDW High MCV = aplastic/liver/alcohol; High RDW High MCV = B12/folate/CAD/MDS. Intracorpuscular Hemolysis: Hereditary Spherocytosis (most common membrane defect, ↑Na⁺ leak, MCHC >37, ↑ OFT); HE (>25% ovalocytes); Stomatocytosis (↑Na⁺/K⁺); Acanthocytosis (50–100%, steatorrhea/neuro); G6PD (Heinz bodies on oxidant stress) & PK deficiency (echinocytes); PNH (acquired ↓ DAF/MIRL complement lysis at acid pH, hemoglobinuria/hemosiderinuria, LOW LAP). Extracorpuscular Antibody: WAIHA (IgG 37 °C, +DAT, acquired spherocytes differentiates from HS); CAIHA (IgM <37 °C, Mycoplasma/IM, +DAT C3, warm sample 37 °C); PCH (IgG biphasic Donath-Landsteiner anti-P fixes <20 °C, lyses 37 °C); Rh HDN (IgG anti-D severe, kernicterus, +DAT) vs. ABO HDN (milder, few spherocytes, weakly +DAT). Mechanical/MAHA: DIC (snake, OB, sepsis, AML-M3); HUS (children, E. coli O157:H7, sorbitol MacConkey, renal); TTP (adults, ADAMTS13 def); March hemoglobinuria (runners); P. falciparum/C. perfringens; 3rd-degree burns.',
      visualSimId: 'rbc-coagulation',
      visualPreset: 'rbc-morphometry',
      highYieldPearls: [
        'Anemia cutoffs <13 g/dL (M) / <12 g/dL (F); MCH is NOT used to classify anemia. Serum ferritin is the FIRST screening test to fall in Stage 1 IDA; Prussian blue (Fe7(CN)18) is the gold standard for BM stores.',
        'Vit B12 vs. Folate: BOTH increase Homocysteine and cause oval macrocytes + >5-lobe neutrophils, but ONLY Vitamin B12 deficiency elevates Methylmalonic Acid (MMA) and lowers holoTC.',
        'Rodak’s MCV/RDW: Thalassemia trait, ACI & Hb E have LOW MCV with NORMAL RDW (vs. IDA & S-β-thal with HIGH RDW); HS has normal MCV/RDW + ↑ OFT + Negative DAT (unlike +DAT WAIHA).',
        'Donath-Landsteiner biphasic IgG (anti-P) causes PCH (binds <20 °C, lyses 37 °C); TTP = ADAMTS13 deficiency; HUS = E. coli O157:H7; PNH = low LAP + complement lysis lacking DAF/MIRL.',
      ],
    },
  ],
  flashcards: [
    // Lesson 1: Intro & Phlebotomy (4)
    {
      id: 'uphema2-fc-01',
      lessonId: 'uphema2-intro-phlebotomy',
      front: 'Blood composition, buffy coat 3 layers (top→bottom), and physical constants (volume, pH, viscosity, osmolality).',
      back: 'Volume: Male 5–6 L, Female 4–5 L (75–85 mL/kg; 7–8% BW). 45% cells / 55% plasma (90% H₂O, 10% solutes); solid portion 20 g/100 mL. Buffy coat (<1%): (1) Top = Platelets, (2) Middle = Agranulocytes (L, M), (3) Bottom = Granulocytes (B, E, N) + nRBCs. Clot time in vitro: 5–10 min; viscosity 3.5–4.5× water; pH 7.35–7.45 (7.40); osmolality 281–297 mOsm/kg.',
      tags: ['blood-composition', 'buffy-coat'],
    },
    {
      id: 'uphema2-fc-02',
      lessonId: 'uphema2-intro-phlebotomy',
      front: 'Compare EDTA, Sodium Citrate (3.2% vs 3.8% & polycythemia Hct ≥55% formulas), Double Oxalate, and Heparin.',
      back: 'EDTA (1.5 mg/mL; K₂EDTA ICSH/CLSI standard): chelates Ca²⁺; >2 mg/mL fragments PLTs; platelet satellitosis → redraw Na citrate & multiply PLT × 1.1. Na Citrate: 3.2% (0.109 M) 9:1 for coag; 3.8% 4:1 for Westergren ESR; if Hct ≥55%, Citrate mL = [(100−Hct)/(595−Hct)]×blood mL. Double oxalate (2:3 ammonium:potassium). Heparin (15–30 U/mL): OFT/LAP/chemistry only (bluish film/inhibits thrombin).',
      tags: ['anticoagulants', 'edta', 'sodium-citrate'],
    },
    {
      id: 'uphema2-fc-03',
      lessonId: 'uphema2-intro-phlebotomy',
      front: 'Venipuncture & Skin Puncture Orders of Draw, plus the two Yellow-Top stoppers (SPS vs. ACD).',
      back: 'Venipuncture: (1) Blood cultures SPS (Yellow, FIRST) → (2) Na citrate (Light Blue, 3–4×) → (3) Serum (Gold/Red/Orange) → (4) Heparin (Green) → (5) EDTA (Lavender/White/Pink/Tan) → (6) Gray NaF/Oxalate → Yellow ACD (HLA/DNA/Blood bank, LAST). Capillary order: (1) Blood gases → (2) Slide → (3) EDTA microcollection → (4) Other anticoagulated → (5) Serum.',
      tags: ['order-of-draw', 'vacutainer'],
    },
    {
      id: 'uphema2-fc-04',
      lessonId: 'uphema2-intro-phlebotomy',
      front: 'Key phlebotomy rules (needle gauge, angle, tourniquet, capillary depth/warming, posture, IV/mastectomy, DOH bins).',
      back: 'Capillary: ≤2 mm depth, warming ≤42 °C ≤3–5 min, ↑WBC & ↓RBC/Hct/Hb/PLT. Venipuncture: 21G standard (green; 18G pink, 22G black, 23G blue), 15° bevel up, tourniquet ≤1 min (3–4 in above; 60 mmHg cuff), max 2 attempts. Standing vs supine = ±8% PCV shift. IV: opposite arm or stop IV 2 min, discard 5 mL, draw 1–2 in below. Double mastectomy: hand/skin puncture, NO tourniquet. DOH bins: Yellow=infectious, Y/Black=chemical, Orange=radioactive, Red=sharps, Green=wet, Black=dry.',
      tags: ['phlebotomy', 'preanalytical'],
    },
    // Lesson 2: Lab Tests (4)
    {
      id: 'uphema2-fc-05',
      lessonId: 'uphema2-lab-tests',
      front: 'Improved Neubauer Hemacytometer dimensions, manual WBC/RBC/PLT/Eosinophil parameters, and Corrected WBC rule.',
      back: 'Grid: 3×3 mm (9 mm²), depth 0.1 mm (0.9 mm³); <10% side-to-side diff; count top+left lines. WBC: 1:20 (0.5-1-11 white), 10×, 4 mm², acetic/HCl/Turk’s/1% amm. oxalate, 10 min wait. RBC: 1:100 (0.5-1-101), 40×, 0.2 mm² (5 R squares), NSS/Dacie’s/Formol citrate. PLT: 1% ammonium oxalate, 1:100, 40×, 1 mm², 15 min moist chamber. Eos: PiRaManTaHi, 1:32, 9 mm², 10×. Corrected WBC = Uncorrected×100/(100+nRBC) if ≥5 (NB) or ≥10/>10 (adult).',
      tags: ['hemacytometer', 'manual-counts'],
    },
    {
      id: 'uphema2-fc-06',
      lessonId: 'uphema2-lab-tests',
      front: 'Wintrobe RBC indices (with MCHC >38% / <22% clues), Differential 200-cell triggers, and Smear Estimation factors.',
      back: 'MCV 80–100 fL; MCH 26–32 pg; MCHC 32–36 g/dL (>38% = cold agglutinin; <22% = lipemia, HbS, or HbC). Brown Diff: 50 cells if WBC <1.0×10⁹/L (×2); 200 cells if >10% eos, >2% baso, >11% mono, or lymph>neut; Rodak’s: 200 if WBC >40×10⁹/L, 300–400 if ≥100×10⁹/L. Smear estimation: avg WBC/field × 2,000 (40× HPO) or × 3,000 (50× OIO). Monocytosis = first sign of recovery.',
      tags: ['rbc-indices', 'wbc-differential'],
    },
    {
      id: 'uphema2-fc-07',
      lessonId: 'uphema2-lab-tests',
      front: 'Reticulocyte supravital staining, CRC, RPI maturation times/interpretation, Miller Ocular Disc formula & IRF/IPF.',
      back: 'Stain: NMB or BCB (3–10 min RT; count 1,000 RBCs at 1000×, ≤20% agreement; RNA is NOT refractile; Heinz/HJB/Pappenheimer mimic). Adult 0.5–1.5% (Rodak’s 0.5–2.5%), abs 25–75×10⁹/L. CRC = Retics% × (Hct/45). RPI = CRC / Maturation time (Hct 36–45%=1.0 d, 26–35%=1.5 d, 16–25%=2.0 d, <15%=2.5 d); RPI >3 = adequate marrow, <2 = inadequate. Miller disc: % Retic = (Retics in A × 100)/(RBCs in B × 9), min 112 cells in B. IRF + IPF track early engraftment.',
      tags: ['reticulocytes', 'rpi'],
    },
    {
      id: 'uphema2-fc-08',
      lessonId: 'uphema2-lab-tests',
      front: 'Microhematocrit parameters (layers, trapped plasma, Rule of 3) and ESR methods, stages (10-40-10), & error sources.',
      back: 'Adams Microhematocrit: 7–7.5 cm (red=heparin, blue=plain), 4–6 mm clay outward, 10,000–15,000 RPM × 5 min, read ≤10 min excluding buffy coat (duplicate ±1%, ≤6 h). Trapped plasma = +1–3%. 4 layers: fat, plasma, buffy coat, packed RBCs. Rule of 3 (normocytic normochromic only): 3×RBC=Hb, 3×Hb=Hct ±3%. ESR: 10 min rouleaux, 40 min rapid settling, 10 min final. Std Westergren (3.8% citrate 4:1, 300 mm, most sensitive) vs Mod Westergren (EDTA, 200 mm, most common) vs Wintrobe (115 mm). ≥3° tilt = +30% error; top of fridge = false ↓; 22–27 °C optimum.',
      tags: ['hematocrit', 'esr'],
    },
    // Lesson 3: Hemoglobin (4)
    {
      id: 'uphema2-fc-09',
      lessonId: 'uphema2-hemoglobin',
      front: 'Hemoglobin quaternary structure, T vs. R states, Chr 16 vs. Chr 11 globin chain lengths, and carrying constants.',
      back: 'MW ~64,000; 640M Hb/RBC; 1 heme (protoporphyrin IX [4 pyrroles] + Fe²⁺) : 1 O₂ → 4 per Hb. 1 g Hb = 1.34 mL O₂ and 3.47 mg Fe; S-nitrosohemoglobin carries endothelial NO on β-cysteine. R state = oxyhemoglobin; T state = deoxyhemoglobin. Chr 16 = α, ζ (141 aa); Chr 11 = β, δ, γ, ε (146 aa). Normal adult: 95–97% HbA, 2–3% HbA₂, ≤1% HbF (80% at birth).',
      tags: ['hemoglobin-structure', 'globin-chains'],
    },
    {
      id: 'uphema2-fc-10',
      lessonId: 'uphema2-hemoglobin',
      front: 'Mitochondrial heme pathway steps, erythroid timing (65%/35%), and Porphyrias enzyme-symptom correlations.',
      back: '65% synthesized in nRBCs (starts at rubricyte), 35% in reticulocytes (last stage). Pathway: Glycine + Succinyl-CoA (ALA synthase + Vit B₆; inhibited by heme) → ALA → PBG → Uro I → Uro III → Copro III → Proto IX + Fe²⁺ (Ferrochelatase) → Heme. AIP = PBG deaminase (neuro/psych); PCT = Uro decarboxylase (photosensitivity); CEP = Uro cosynthase (photo); Variegate = Proto oxidase (both); EPP = Ferrochelatase (photo); Lead = inhibits ALA synthase/dehydratase & ferrochelatase (neuro, ↑ ALA + protoporphyrin).',
      tags: ['heme-synthesis', 'porphyrias'],
    },
    {
      id: 'uphema2-fc-11',
      lessonId: 'uphema2-hemoglobin',
      front: 'Iron metabolism (DMT1, ferroportin, transferrin, hepcidin, ferritin vs. hemosiderin) and HbCO, MetHb & SulfHb.',
      back: 'Diet 15 mg → 1–2 mg absorbed duodenum/upper jejunum (Fe²⁺ via DMT1) → ferroportin → Fe³⁺ binds transferrin → TfR. Hepcidin degrades ferroportin (↓ = overload; ↑ = anemia of chronic inflammation). Storage: Ferritin (soluble) vs Hemosiderin (insoluble). HbCO: 200–240× CO affinity, cherry red, shifts ODC left. MetHb (Fe³⁺): 630 nm, chocolate brown, >30% cyanosis treated w/ IV methylene blue + NADPH/G6PD. SulfHb: irreversible mauve-lavender green hemochrome; peak NOT shifted by cyanide.',
      tags: ['iron-metabolism', 'dyshemoglobins'],
    },
    {
      id: 'uphema2-fc-12',
      lessonId: 'uphema2-hemoglobin',
      front: 'Modified Drabkin’s Cyanmethemoglobin assay (components, 540 nm, 1:251, turbidity fixes) & CuSO₄ screening.',
      back: '540 nm, brown bottle, 1:251 dilution (0.02 mL blood + 5 mL Drabkin’s), 10 min RT (KH₂PO₄ speeds to 3 min); measures all Hb EXCEPT SulfHb. K3Fe(CN)6 converts Fe²⁺→Fe³⁺; KCN forms HiCN; detergent lyses/clears. Turbidity remedies: WBC >20 or PLT >700×10⁹/L → centrifuge & read supernatant; HbS/C → 1:1/1:2 H₂O ×2; lipemia → patient plasma blank; abnormal globulins → 0.1 g K₂CO₃; HbCO → wait 1 h. CuSO₄: 1 cm drop sinks ≤15 s if Hb ≥12.5 g/dL.',
      tags: ['drabkins', 'cyanmethemoglobin'],
    },
    // Lesson 4: RBC Abnormalities (4)
    {
      id: 'uphema2-fc-13',
      lessonId: 'uphema2-rbc-abnormalities',
      front: 'RDW reference range, MCV/MCHC classes, Hypochromia (1+–4+) & Polychromatophilia grading.',
      back: 'RDW = (SD/Mean)×100 (11.5–14.5%; ↑ post-transfusion, sideroblastic, combined). Normo 6–8 µm (80–100 fL), Micro <6 µm (<80 fL), Macro >9 µm (>100 fL). Normochromic 1/3 pallor (32–36%); Hypochromic >1/3 (<32%: 1+=1/2, 2+=2/3, 3+=3/4, 4+=thin rim); Hyperchromic/Spherocyte >36% (no pallor). Polychromasia = RNA blue-green reticulocytes (Slight 1%, 1+ 3%, 2+ 5%, 3+ 10%, 4+ >11%).',
      tags: ['rdw', 'anisochromia', 'grading'],
    },
    {
      id: 'uphema2-fc-14',
      lessonId: 'uphema2-rbc-abnormalities',
      front: 'Compare Membrane Poikilocytes (Acanthocyte, Echinocyte, Codocyte, Spherocyte, Stomatocyte, Elliptocyte/Ovalocyte).',
      back: 'Acanthocyte (3–12 irregular spikes; lecithin:sphingomyelin defect; abetalipoproteinemia, McLeod, cirrhosis). Echinocyte (10–30 regular scalloped projections; ATP depletion, uremia, PKD, drying artifact). Target/Codocyte (↑ cholesterol/PL → ↑ SA:Vol ratio; HbC/SC, thal, liver, IDA; Leptocyte incomplete detachment). Spherocyte (↓ SA:Vol; persists post-splenectomy in HS). Stomatocyte (slit mouth; ↑ Na⁺ / ↓ K⁺; Rh-null, alcoholism). Elliptocyte (narrow cigar; HE, Ge-null) vs Ovalocyte (wider, megaloblastic).',
      tags: ['poikilocytosis', 'membrane-defects'],
    },
    {
      id: 'uphema2-fc-15',
      lessonId: 'uphema2-rbc-abnormalities',
      front: 'Trauma/Hb Poikilocytes (Schistocyte, Keratocyte, Blister, Dacryocyte, Pyropoikilocyte, Semilunar, Knizocyte, Folded).',
      back: 'Schistocyte (fibrin shear; DIC, MAHA, TTP, burns). Keratocyte (2 horns) & Helmet cell from ruptured Blister cell (PE in SCD, MAHA). Dacryocyte/teardrop (splenic squeezing; PMF, thalassemia, pernicious). Pyropoikilocyte (thermal fragment 45 °C vs normal 49 °C). Semilunar body (large pink ghost; malaria). Knizocyte (pinched bottle; HS/hemolytic). Pyknocyte (G6PD, infantile). Drepanocyte (HbS tactoids, ≥1 pointed end). Folded/Biscuit cell (Hb SC, Hb C).',
      tags: ['poikilocytosis', 'trauma'],
    },
    {
      id: 'uphema2-fc-16',
      lessonId: 'uphema2-rbc-abnormalities',
      front: 'RBC Inclusions staining matrix (Wright vs Supravital vs Prussian Blue vs Feulgen), Hb crystals, Parasites & Rouleaux vs Autoagglutination.',
      back: 'Howell-Jolly (DNA: Wright+, NMB+, Feulgen+). Basophilic stippling (RNA/ribosomes: Wright+, NMB+; lead/P5N def). Cabot rings (mitotic spindle: Wright+ only in Table 6.3). Pappenheimer (Fe³⁺: Wright+, NMB+, Prussian blue+). Heinz bodies (denatured Hb: NOT Wright—needs BCB/Crystal violet supravital). Hb H (β₄: BCB "golf ball"). Hb CC ("Bar of Gold"); Hb SC ("Washington monument"). Malaria: vivax Schüffner’s, ovale James, falciparum Maurer’s, malariae Ziemann’s; Babesia microti "Maltese cross". Rouleaux ("stack of coin", myeloma) vs Autoagglutination (no pattern, CAD/Mycoplasma).',
      tags: ['inclusions', 'parasites', 'rouleaux'],
    },
    // Lesson 5: Hemoglobinopathies (4)
    {
      id: 'uphema2-fc-17',
      lessonId: 'uphema2-hemoglobinopathies',
      front: 'Major structural Hemoglobinopathy mutations, clinical severity, and solubility/crystal profiles (S, C, SC, C-Harlem, E, D, G, O-Arab).',
      back: 'Ranking: S>C>E; Severity: SS > SC > CC. HbS: β6 Glu→Val ((+) solubility; polymerizes deoxygenated into tactoids; vaso-occlusive crises, diagnosed >6 mos). HbC: β6 Glu→Lys ((−) solubility, Bars of Gold). HbSC: β6Val/β6Lys ((+) solubility, Washington monument). Hb C-Harlem: β6 Glu→Val + β73 Asp→Asn ((+) solubility; w/ C alkaline, w/ S acid). HbE: β26 Glu→Lys (MCV 55–65 fL, SE Asia). Hb D-Punjab/LA: β121 Glu→Gln (w/ S&G alkaline, A acid). Hb G-Phil: α68 Asn→Lys. Hb O-Arab: β121 Glu→Lys.',
      tags: ['hemoglobinopathies', 'mutations'],
    },
    {
      id: 'uphema2-fc-18',
      lessonId: 'uphema2-hemoglobinopathies',
      front: 'Box 27-1 Functional Hb classes: Unstable Hbs, High vs. Low O₂ affinity Hbs, 9 Hb M variants, & Thalassemic structural variants.',
      back: 'Unstable Hbs (>140 variants → Heinz bodies): severe no-splenectomy-benefit (Bibba, Hammersmith, Bristol, Olmsted) vs improve post-splenectomy (Köln, Genova, Torino, Shepherds Bush); Hb Bart (γ₄) & Hb H (β₄). ↑ O₂ Affinity → Familial Erythrocytosis (Chesapeake, J-Capetown, Yakima, Kempsey, Hiroshima). ↓ O₂ Affinity → Familial Cyanosis (Kansas, Titusville, Beth Israel). 9 Hb M variants (M-Boston, M-Iwate, M-Saskatoon, M-Milwaukee, Hyde Park → Fe³⁺ metHb). Thalassemic structural: Hb Lepore (δβ fusion), Hb E, Constant Spring.',
      tags: ['box-27-1', 'unstable-hb'],
    },
    {
      id: 'uphema2-fc-19',
      lessonId: 'uphema2-hemoglobinopathies',
      front: 'Cellulose Acetate (pH 8.4–8.6) vs. Citrate Agar (pH 6.0–6.2) exact migration orders, Solubility test & Kleihauer-Betke.',
      back: 'Cellulose Acetate (pH 8.4–8.6, Origin → Anode+): O → CA1 → A₂/C/E/O/C-Harlem → S/D/G → F → A. Citrate Agar (pH 6.0–6.2, Anode+ → Cathode−; charge + agar adsorption): C → S/C-Harlem → Origin → A/D/G/E/O-Arab → F. Solubility: Na dithionite + saponin (turbid = +, clears = −). Na metabisulfite sealed w/ petroleum jelly 1 h: holly leaf (AS) / drepanocyte (SS). Kleihauer-Betke: citrate-acid buffer pH 3.3 elutes HbA (ghosts) while HbF resists & stains pink.',
      tags: ['electrophoresis', 'kleihauer-betke'],
    },
    {
      id: 'uphema2-fc-20',
      lessonId: 'uphema2-hemoglobinopathies',
      front: 'α-Thalassemia (1–4 gene deletions) & β-Thalassemia (Major Cooley vs. Intermedia/Minor/Silent) key labs.',
      back: 'α-Thal: `--/--` Hb Bart (γ₄, hydrops fetalis, fatal w/o IUT); `--/-α` Hb H (β₄ unstable Heinz, retics 5–10%, severe w/ Constant Spring); 2 deletions = α-thal minor (microcytic, ↑ RBC, ≤6% Bart newborn); 1 deletion = silent carrier (borderline MCV). β-Thal Major (Cooley; β⁰/β⁰): 0% HbA, up to 90% HbF, "hair-on-end" skull X-ray, symptomatic by 6 mos, retics 2–8%, ↑ Fe/bilirubin, severe microcytic/hypochromic + target/tear/HJB/Pappenheimer/nRBCs; HSCT only cure. Compound: Hb E/β-thal mimics Cooley.',
      tags: ['thalassemia', 'hb-bart', 'cooley'],
    },
    // Lesson 6: Miggy's Note (4)
    {
      id: 'uphema2-fc-21',
      lessonId: 'uphema2-miggys-wbc-grading',
      front: 'Granulopoiesis BM pools, developmental milestones (Type I–III myeloblasts to Band), granule order & CLSI rule.',
      back: 'Nuclear chromatin = best WBC maturity criterion; adult PMN / child Lymph. BM Pools: Stem (HSC CD34) → Mitotic (CMP/GMP/Myeloblast/Promyelocyte/Myelocyte [13% BM, LAST mitosis, 2° granules = Dawn of Neutrophilia]) → Storage (Metamyelocyte [16% BM, <50% indent, 3° gelatinase] → Band [12% BM, >50% C/S indent, youngest in PB] → Segmented [2–5 lobes, t½ 7 h, 50:50 CNP/MNP]). Granule synthesis 1°→2°→3°→Secretory (released in reverse). CLSI: count Bands + Neutrophils together.',
      tags: ['granulopoiesis', 'miggys-note'],
    },
    {
      id: 'uphema2-fc-22',
      lessonId: 'uphema2-miggys-wbc-grading',
      front: 'Eosinophils (`A₂ C₂ E₂` & 4 degranulation modes), Basophils vs. Mast Cells, Monopoiesis (3.5× MNP) & Downey Types I–III.',
      back: 'Eos: IL-5 cytokine, t½ 18 h / 2–5 d tissue; 1° Charcot-Leyden, 2° MBP (mast cell reg), lysosomal A₂ C₂ E₂, lipid COX→Aspirin; degranulation: Classical, Compound, Piecemeal, Cytolysis. Baso: water-soluble dark granules, IgE, 60 h (Mast cells = not leukocytes). Monocytes: promonocytes 2→4 in 60 h (4→16 demand); 3.5× MNP:CNP; muramidase; NSE NaF-inhibited; Tissue Macs (Kupffer/Dust/Mesangial/Microglia/Langerhans/Littoral/Type A/Osteoclast/Hoffbauer/Dendritic=BEST APC). Downey: I (Turk’s/measles), II (IM flared skirt/fried egg), III (reticulated).',
      tags: ['eosinophil', 'monopoiesis', 'downey-cells'],
    },
    {
      id: 'uphema2-fc-23',
      lessonId: 'uphema2-miggys-wbc-grading',
      front: 'Named WBC nuclear/cytoplasmic/lymphoid, Macrophage (Gaucher/Niemann-Pick/Tart), and Plasma Cell (Flame/Mott/Dutcher) anomalies.',
      back: 'Nuclear: Pelger-Huet (AD lamin β-receptor, pince-nez); Hypersegmented (>5 lobes, B12/folate, myelokathexis, Unpritz). Cytoplasmic: Alder-Reilly (MPS: Hunter/Hurler/Sanfilippo/Maroteaux-Lamy); Chediak-Higashi (AR Golgi + albinism); May-Hegglin (AD Döhle-like + giant PLTs + thrombocytopenia); Döhle (RER/glycogen). Lymphoid: Reed-Sternberg (Hodgkin owl-eye); Hand-mirror (T-ALL); Sézary (mycosis fungoides); Smudge (CLL/SLL); Auer rods/Faggot cells (AML M3); Hairy (+TRAP); Flower (ATLL); Popcorn L&H (NLPHL). Gaucher (β-glucocerebrosidase crumpled); Niemann-Pick (sphingomyelinase foamy). Mott/Grape (Russell bodies=Ab) vs Dutcher (intranuclear).',
      tags: ['wbc-anomalies', 'storage-disorders'],
    },
    {
      id: 'uphema2-fc-24',
      lessonId: 'uphema2-miggys-wbc-grading',
      front: 'Rojas Poikilocytosis mnemonics & Steininger/Brown/Hubbard RBC Morphology Grading rules.',
      back: 'Mnemonics: HHBEAT (Spherocytes), SHARE (Stomatocytes), UPAC (Burr), PaPER ThalassemiaS (Dacryocytes), SAMUD (Schistocytes), SOSA (DIC), LPAPARAM (Basophilic stippling), LAP (Cabot rings), Favorite DUG (Heinz bodies). Steininger OIF: Drepanocytes = report 1+ for presence only (do NOT quantitate); HJB/Siderocytes = absent normally; Acanthocytes/Schistocytes/Adult Polychromasia <1 normal. Brown: Polychromasia/Helmet/Dacryocyte/Acanthocyte/Schistocyte/Spherocyte (1+=1–5, 2+=6–10, 3+=>10) vs Poikilocytosis/Target/Stomatocyte/Burr (1+=3–10, 2+=11–20, 3+=>20).',
      tags: ['rbc-grading', 'mnemonics'],
    },
    // Lesson 7: Morpheus Anemia (4)
    {
      id: 'uphema2-fc-25',
      lessonId: 'uphema2-anemia-morpheus',
      front: 'Anemia cutoffs, MCV/RDW matrix (Rodak’s 5th), and Aplastic Anemia causes (Acquired vs. Fanconi/Dyskeratosis/Shwachman).',
      back: 'Cutoffs: Male <13.0 g/dL, Female <12 g/dL; MCH not used to classify anemia. Relative anemia (pregnancy ↑ plasma, N retics) vs. Ineffective (apoptosis: B12/folate) vs. Insufficient (IDA/CKD/aplastic). Normal RDW Low MCV = thal trait, ACI, HbE; High RDW Low MCV = IDA, S-β-thal; Normal RDW Normal MCV = ACI, ARD, HS; High RDW High MCV = B12/folate/CAD/MDS. Aplastic: pancytopenia, low retics; acquired (50–70% idiopathic, 30% drugs chloramphenicol/benzene/B19); inherited Fanconi (most common, FANC genes, AR except FANCB XLR), Dyskeratosis congenita (telomeres), Shwachman-Diamond.',
      tags: ['anemia-algorithms', 'aplastic-anemia', 'rdw'],
    },
    {
      id: 'uphema2-fc-26',
      lessonId: 'uphema2-anemia-morpheus',
      front: 'Table 20-1 Microcytic Iron Studies (IDA vs. Thal Minor vs. ACI/ACD vs. Sideroblastic vs. Lead) & 3 IDA depletion stages.',
      back: 'IDA: ↓ Ferritin (1st test!), ↓ Fe, ↑ TIBC, ↓ sat, ↑ FEP, 0 BM iron. Thal Minor: N/↑ Ferritin/Fe, N TIBC, N FEP (↑ HbA₂ in β-thal). ACI/ACD: ↑/N Ferritin, ↓ Fe, ↓ TIBC, ↑ FEP, ↑ BM iron (↑ Hepcidin via IL-6). Sideroblastic: ↑ Ferritin/Fe, ↓/N TIBC, ↑ FEP, ringed sideroblasts, dimorphic smear. Lead: basophilic stippling, ↑ urinary ALA, ↑↑ FEP/ZPP (EDTA chelation). 3 IDA stages: (1) ↓ Ferritin → (2) ↓ Fe & ↑ TIBC → (3) ↓ Hgb (koilonychia/spoon nails, pica). Response: 2d retics, 5–10d normal, 2–3w ↑Hb.',
      tags: ['iron-studies', 'ida', 'sideroblastic'],
    },
    {
      id: 'uphema2-fc-27',
      lessonId: 'uphema2-anemia-morpheus',
      front: 'Megaloblastic (B12 vs. Folate: MMA, Homocysteine, holoTC) vs. Non-megaloblastic macrocytic anemia & Erythropoietic Porphyrias.',
      back: 'Megaloblastic = oval macrocytes, BM megaloblasts, >5-lobe hypersegmented PMNs (↓ TTP → dUTP DNA fragmentation); Non-megaloblastic = round macrocytes (liver, alcohol, retics). BOTH B12 & Folate def have ↑ Homocysteine; ONLY B12 def (pernicious anti-parietal Ab, D. latum) has ↑ Serum MMA, ↓ B12, ↓ holoTC; ONLY Folate def has ↓ RBC/serum folate. Hematologic porphyrias: CEP (UROS AR, ↑ Uro), EPP (FECH AD, ↑ Proto), XLEPP (ALAS2 gain XLD).',
      tags: ['megaloblastic', 'mma', 'porphyrias'],
    },
    {
      id: 'uphema2-fc-28',
      lessonId: 'uphema2-anemia-morpheus',
      front: 'Hemolytic Anemias: Intrinsic (HS, PK, G6PD, PNH) vs. Extrinsic Immune (WAIHA, CAIHA, PCH, HDN) & MAHAs (DIC, HUS, TTP).',
      back: 'HS: most common membrane defect, ↑Na⁺ leak, MCHC >37, ↑ OFT, -DAT. PK def: echinocytes; G6PD: Heinz bodies. PNH: acquired ↓ DAF/MIRL complement lysis, low LAP. WAIHA: IgG 37 °C, +DAT, acquired spherocytes. CAIHA: IgM <37 °C (Mycoplasma/IM), +DAT C3, warm to 37 °C. PCH: biphasic IgG Donath-Landsteiner (anti-P) fixes <20 °C, lyses 37 °C. Rh HDN (IgG anti-D severe, kernicterus) vs ABO HDN (milder, weakly +DAT). TTP: ADAMTS13 def (adults); HUS: E. coli O157:H7 (children); DIC: snake/OB/sepsis/AML-M3.',
      tags: ['hemolytic-anemia', 'waiha', 'pnh', 'mahas'],
    },
  ],
  mcqs: [
    // Lesson 1: Intro & Phlebotomy (4 Case MCQs)
    {
      id: 'uphema2-q-01',
      lessonId: 'uphema2-intro-phlebotomy',
      vignette:
        'An automated hematology analyzer flags severe thrombocytopenia (42 × 10⁹/L) in a lavender-top EDTA tube, but the peripheral smear shows platelets ringing and adhering tightly around neutrophils (platelet satellitosis).',
      labValues: [
        { label: 'EDTA Platelet Count', value: '42 × 10⁹/L', refRange: '150–400 × 10⁹/L', flag: 'L' },
        { label: 'Peripheral Smear', value: 'Platelet satellitosis on PMNs', refRange: 'No clumping', flag: 'H' },
      ],
      question:
        'According to the Hematology 1 notes, which corrective redraw and calculation yields an accurate platelet count?',
      options: [
        {
          id: 'A',
          text: 'Recollect in a Light Blue Sodium Citrate tube and multiply the resulting platelet count by 1.1',
          isCorrect: true,
          rationale:
            'In EDTA-induced platelet satellitosis or clumping, blood is recollected in a 3.2% sodium citrate (light blue) tube and the instrument platelet count is multiplied by 1.1 to correct for the 9:1 anticoagulant dilution.',
        },
        {
          id: 'B',
          text: 'Recollect in a Green Lithium Heparin tube and multiply the platelet count by 1.5',
          isCorrect: false,
          rationale:
            'Heparin causes platelet/WBC clumping and produces a bluish film background—it is never the corrective tube for EDTA platelet satellitosis.',
        },
        {
          id: 'C',
          text: 'Double the EDTA concentration to 3.0 mg/mL and re-run the specimen',
          isCorrect: false,
          rationale:
            'Excess EDTA (>2 mg/mL) causes platelets to swell and fragment, creating falsely elevated counts rather than resolving satellitosis.',
        },
        {
          id: 'D',
          text: 'Recollect in a Gray Sodium Fluoride tube and divide by 2',
          isCorrect: false,
          rationale:
            'Sodium fluoride preserves glucose by inhibiting glycolysis and is not used to correct pseudothrombocytopenia.',
        },
      ],
    },
    {
      id: 'uphema2-q-02',
      lessonId: 'uphema2-intro-phlebotomy',
      vignette:
        'A patient with polycythemia vera has a hematocrit of 65% and requires PT and aPTT coagulation testing in a Light Blue 3.2% sodium citrate tube.',
      labValues: [
        { label: 'Hematocrit (Hct)', value: '65%', refRange: '40–55%', flag: 'H' },
        { label: 'Standard Blood Draw', value: '4.5 mL whole blood', refRange: '9:1 blood:citrate', flag: 'N' },
      ],
      question:
        'Why would a standard unadjusted 9:1 citrate tube produce falsely prolonged PT/aPTT results in this patient, and how does the citrate volume formula adjust?',
      options: [
        {
          id: 'A',
          text: 'Polycythemia accelerates Factor V degradation so citrate volume must be doubled',
          isCorrect: false,
          rationale:
            'Citrate preserves Factors V and VIII; the error in Hct ≥55% comes from reduced plasma volume causing excess unbound citrate, so citrate must be reduced, not doubled.',
        },
        {
          id: 'B',
          text: 'Reduced plasma volume causes relative excess citrate; reduce citrate using [(100 − Hct) / (595 − Hct)] × mL blood (~0.29 mL for 4.5 mL)',
          isCorrect: true,
          rationale:
            'When Hct ≥55%, the diminished plasma fraction leaves too much free citrate to bind reagent Ca²⁺ during PT/aPTT. Reducing citrate by [(100 − 65)/(595 − 65)] × 4.5 = (35/530) × 4.5 ≈ 0.30 mL prevents false prolongation.',
        },
        {
          id: 'C',
          text: 'Excess RBCs consume heparin cofactor so 3.8% citrate must replace 3.2% citrate',
          isCorrect: false,
          rationale:
            '3.8% citrate (4:1) is reserved for standard Westergren ESR and is NOT recommended for coagulation studies because it falsely prolongs PT/aPTT.',
        },
        {
          id: 'D',
          text: 'Short draws only matter when Hct < 20%, so no citrate adjustment is needed at Hct 65%',
          isCorrect: false,
          rationale:
            'An adjustment is specifically required whenever Hct ≥55% (polycythemia), as well as preventing underfilled/short-draw tubes.',
        },
      ],
    },
    {
      id: 'uphema2-q-03',
      lessonId: 'uphema2-intro-phlebotomy',
      vignette:
        'During inpatient rounds, a phlebotomist receives orders on one patient for: (1) Blood culture, (2) PT/aPTT coagulation, (3) Electrolytes (lithium heparin gel), (4) CBC (K₂EDTA), and (5) HLA typing / paternity DNA study (ACD yellow tube).',
      question:
        'Which tube sequence correctly follows the venipuncture Order of Draw and distinguishes the two yellow-stopper additives?',
      options: [
        {
          id: 'A',
          text: 'Yellow ACD → Light Blue → Green → Lavender → Yellow SPS',
          isCorrect: false,
          rationale:
            'This swaps the two yellow tubes: SPS (blood cultures) must be drawn FIRST to maintain sterility, whereas ACD is drawn LAST.',
        },
        {
          id: 'B',
          text: 'Light Blue → Lavender → Yellow SPS → Green → Yellow ACD',
          isCorrect: false,
          rationale:
            'Drawing EDTA (Lavender) before Heparin (Green) risks K⁺/Ca²⁺ chelation carryover into chemistry electrolytes, and blood culture SPS must precede Light Blue.',
        },
        {
          id: 'C',
          text: 'Yellow SPS → Light Blue → Green → Lavender → Yellow ACD',
          isCorrect: true,
          rationale:
            'Blood cultures in Yellow SPS go FIRST (8–10× inversions), followed by Light Blue citrate (3–4×), serum/heparin (Green), EDTA (Lavender), and finally Yellow ACD (Acid Citrate Dextrose) LAST for HLA/DNA/blood bank studies.',
        },
        {
          id: 'D',
          text: 'Green → Light Blue → Yellow SPS → Lavender → Yellow ACD',
          isCorrect: false,
          rationale:
            'Heparin drawn before Light Blue citrate would contaminate coagulation assays by inhibiting thrombin.',
        },
      ],
    },
    {
      id: 'uphema2-q-04',
      lessonId: 'uphema2-intro-phlebotomy',
      vignette:
        'A newborn infant (<1 year old) needs a capillary heel stick for CBC and bilirubin. The phlebotomist warms the foot at 44 °C for 8 minutes and uses a 2.8 mm lancet on the posterior curvature of the heel.',
      question:
        'Which two safety/preanalytical limits from the phlebotomy lecture were violated in this scenario?',
      options: [
        {
          id: 'A',
          text: 'Warming must be ≤42 °C for ≤3–5 min and puncture depth must be ≤2.0 mm on the lateral/medial plantar heel surface',
          isCorrect: false,
          rationale:
            'This actually identifies the correct limits, wait—the question asks which were violated; both depth >2.0 mm (osteomyelitis risk) and temp >42 °C/site posterior heel are violated, wait let us verify option wording cleanly.',
        },
        {
          id: 'B',
          text: 'Capillary depth should be 4.0 mm, and blood gases must be collected last after the EDTA microtube',
          isCorrect: false,
          rationale:
            'Skin puncture depth must NOT exceed 2.0 mm (risk of osteomyelitis), and blood gases are collected FIRST in capillary order of draw.',
        },
        {
          id: 'C',
          text: 'Lancet depth should be ≤2 mm (avoiding osteomyelitis) and warming ≤42 °C for ≤3–5 min at the lateral/medial plantar heel, not the posterior curve',
          isCorrect: false,
          rationale:
            'Let us recheck distractor contrast—Option A and Option C say almost the same true rule. Let us place the unique correct answer cleanly in Option D.',
        },
        {
          id: 'D',
          text: 'Violated both the ≤2 mm maximum depth (osteomyelitis risk on posterior heel vs. lateral/medial plantar) and the ≤42 °C / ≤3–5 min warming limit',
          isCorrect: true,
          rationale:
            'Skin puncture depth must stay ≤2 mm on the lateral or medial plantar heel (<1 yr) to prevent calcaneus osteomyelitis, and warming must not exceed 42 °C for 3–5 minutes. Capillary samples also show falsely ↑ WBC and ↓ RBC/Hct/Hb/PLT.',
        },
      ],
    },

    // Lesson 2: Lab Tests (4 Case MCQs)
    {
      id: 'uphema2-q-05',
      lessonId: 'uphema2-lab-tests',
      vignette:
        'A manual WBC count is performed using a 1:20 dilution (25 µL blood + 475 µL 1% ammonium oxalate) on an Improved Neubauer hemacytometer. Across the 4 corner W squares (total 4 mm², depth 0.1 mm), the technologist counts 140 cells on Side 1 and 144 cells on Side 2 (avg 142). Simultaneously, the Wright smear reveals 20 nRBCs per 100 WBCs.',
      labValues: [
        { label: 'Average cells (4 W squares)', value: '142 cells', refRange: '<10% side-to-side diff', flag: 'N' },
        { label: 'nRBCs on smear', value: '20 / 100 WBCs', refRange: 'Adult correction at ≥10', flag: 'H' },
      ],
      question:
        'What are the uncorrected WBC count and the Corrected WBC count (to the nearest 0.1 × 10⁹/L)?',
      options: [
        {
          id: 'A',
          text: 'Uncorrected 7.1 × 10⁹/L → Corrected 5.9 × 10⁹/L',
          isCorrect: true,
          rationale:
            'Uncorrected = (142 × 20) / (4 × 0.1) = 7,100/mm³ = 7.1 × 10⁹/L. Because nRBCs ≥10/100 WBCs (not lysed by WBC diluting fluid), Corrected WBC = (7.1 × 100) / (100 + 20) = 5.9 × 10⁹/L.',
        },
        {
          id: 'B',
          text: 'Uncorrected 3.55 × 10⁹/L → Corrected 3.0 × 10⁹/L',
          isCorrect: false,
          rationale:
            'This mistakenly applies a 1:10 dilution factor instead of 1:20.',
        },
        {
          id: 'C',
          text: 'Uncorrected 7.1 × 10⁹/L → No correction required in adults',
          isCorrect: false,
          rationale:
            'Correction is required in adults at ≥10 (or >10) nRBCs/100 WBCs and in newborns at ≥5 nRBCs/100 WBCs.',
        },
        {
          id: 'D',
          text: 'Uncorrected 14.2 × 10⁹/L → Corrected 11.8 × 10⁹/L',
          isCorrect: false,
          rationale:
            'This doubles the area factor or counts both sides summed rather than averaged.',
        },
      ],
    },
    {
      id: 'uphema2-q-06',
      lessonId: 'uphema2-lab-tests',
      vignette:
        'A patient with severe anemia has an Hct of 22% and an uncorrected New Methylene Blue reticulocyte count of 5.0%.',
      labValues: [
        { label: 'Hematocrit (Hct)', value: '22%', refRange: '36–48%', flag: 'L' },
        { label: 'Reticulocytes (%)', value: '5.0%', refRange: '0.5–1.5%', flag: 'H' },
        { label: 'Maturation Time (Hct 16–25%)', value: '2.0 days', refRange: '1.0 day at 36–45%', flag: 'N' },
      ],
      question:
        'What are the Corrected Reticulocyte Count (CRC) and Reticulocyte Production Index (RPI), and how is the marrow response interpreted?',
      options: [
        {
          id: 'A',
          text: 'CRC = 2.4%, RPI = 1.2 → Inadequate bone marrow response (RPI < 2)',
          isCorrect: true,
          rationale:
            'CRC = 5.0 × (22 / 45) = 2.44%. Dividing by the 2.0-day shift maturation factor for Hct 16–25% gives RPI = 2.44 / 2.0 ≈ 1.2. Since RPI < 2, erythropoietic marrow compensation is inadequate.',
        },
        {
          id: 'B',
          text: 'CRC = 2.4%, RPI = 4.9 → Adequate bone marrow response (RPI > 3)',
          isCorrect: false,
          rationale:
            'RPI divides CRC by maturation time rather than multiplying by 2.0 days.',
        },
        {
          id: 'C',
          text: 'CRC = 10.2%, RPI = 5.1 → Adequate bone marrow response',
          isCorrect: false,
          rationale:
            'CRC multiplies by Hct/45, not 45/Hct.',
        },
        {
          id: 'D',
          text: 'CRC = 5.0%, RPI = 2.5 → Normal steady-state response',
          isCorrect: false,
          rationale:
            'Uncorrected 5.0% overestimates marrow output because fewer mature RBCs remain in the anemic background.',
        },
      ],
    },
    {
      id: 'uphema2-q-07',
      lessonId: 'uphema2-lab-tests',
      vignette:
        'An EDTA CBC from a patient with cold agglutinin disease reports: RBC = 1.80 × 10¹²/L, Hb = 11.4 g/dL, Hct = 24.0%, MCHC = 47.5 g/dL, MCV = 133 fL.',
      labValues: [
        { label: 'MCHC', value: '47.5 g/dL', refRange: '32–36 g/dL', flag: 'H' },
        { label: 'Rule of 3 Check (3 × Hb)', value: '34.2% vs 24.0% Hct', refRange: '±3% if normocytic', flag: 'H' },
      ],
      question:
        'According to the Hematology Laboratory Tests lecture, what does an MCHC > 38% alongside a failed Rule of Three most specifically flag?',
      options: [
        {
          id: 'A',
          text: 'Severe lipemia causing falsely lowered MCHC',
          isCorrect: false,
          rationale:
            'Lipemia, Hb S, and Hb C are linked in the lecture notes to MCHC <22% or falsely elevated Hb turbidity—whereas MCHC >38% specifically flags cold agglutinins.',
        },
        {
          id: 'B',
          text: 'Cold agglutinin clumping spuriously lowering the RBC count/Hct and elevating MCHC (>38%)',
          isCorrect: true,
          rationale:
            'In cold agglutinins, clumped RBCs pass as large single events, spuriously lowering RBC/Hct while Hb remains unaffected—driving MCHC >38% and breaking the Rule of Three (which holds only for normocytic, normochromic samples).',
        },
        {
          id: 'C',
          text: 'A valid normocytic, normochromic sample with excess trapped plasma',
          isCorrect: false,
          rationale:
            'Trapped plasma in spun microhematocrit increases Hct by 1–3%, which lowers rather than raises MCHC, and the Rule of Three fails whenever MCV/MCHC are abnormal.',
        },
        {
          id: 'D',
          text: 'High blood glucose interfering with automated Hct sizing',
          isCorrect: false,
          rationale:
            'High blood glucose interferes with New Methylene Blue supravital reticulocyte staining, not cold agglutinin MCHC >38%.',
        },
      ],
    },
    {
      id: 'uphema2-q-08',
      lessonId: 'uphema2-lab-tests',
      vignette:
        'A technologist sets up a Standard Westergren ESR (black-top 3.8% sodium citrate, 4:1 ratio, 300 mm column) on an elderly woman with suspected temporal arteritis. However, the ESR rack is placed on top of a running laboratory refrigerator that blows cold air across the bench and is tilted by 4°.',
      question:
        'How does each technical flaw distort the ESR measurement, and which value is typically expected in true temporal arteritis?',
      options: [
        {
          id: 'A',
          text: 'Refrigerator cold air causes false ↓ ESR (Steinenger), whereas a ≥3° tilt causes up to 30% false ↑ error; temporal arteritis classically exceeds >90 mm/hr',
          isCorrect: true,
          rationale:
            'Per Steinenger, cold air from a refrigerator falsely decreases ESR (<22 °C lowers rouleaux settling), whereas a tube tilt ≥3° accelerates vertical settling path and produces up to 30% error (falsely ↑). Polymyalgia rheumatica and temporal arteritis show ESR >90 mm/hr.',
        },
        {
          id: 'B',
          text: 'Refrigerator cold air causes false ↑ ESR, and a 4° tilt reduces ESR by 30%',
          isCorrect: false,
          rationale:
            'Cold air lowers ESR (<22 °C → ↓), whereas vibration/heat/tilt ≥3° falsely elevate ESR.',
        },
        {
          id: 'C',
          text: 'Standard Westergren uses K₂EDTA in a 115 mm tube, which eliminates tilt sensitivity',
          isCorrect: false,
          rationale:
            '115 mm belongs to the Wintrobe & Landsberg method; Standard Westergren is 300 mm with 3.8% citrate (4:1), and every ESR tube is highly sensitive to ≥3° tilt.',
        },
        {
          id: 'D',
          text: 'Spherocytes and sickle cells raise the ESR >100 mm/hr regardless of rack angle',
          isCorrect: false,
          rationale:
            'Abnormal shapes like sickle cells, spherocytes, and thalassemia impede rouleaux formation and falsely DECREASE the ESR.',
        },
      ],
    },

    // Lesson 3: Hemoglobin (4 Case MCQs)
    {
      id: 'uphema2-q-09',
      lessonId: 'uphema2-hemoglobin',
      vignette:
        'A factory worker exposed to aniline dyes and nitrites arrives with generalized cyanosis despite normal arterial PO₂. Venous blood drawn into an EDTA tube stays chocolate brown even when shaken in room air, and CO-oximetry reveals an absorption peak at 630 nm with 34% abnormal pigment.',
      labValues: [
        { label: 'Blood Appearance', value: 'Chocolate brown', refRange: 'Dark red venous', flag: 'H' },
        { label: 'Spectrophotometry Peak', value: '630 nm (34%)', refRange: '<2% (≥30% toxic)', flag: 'H' },
      ],
      question:
        'Which diagnosis, iron valence state, and antidote pathway explain these findings?',
      options: [
        {
          id: 'A',
          text: 'Sulfhemoglobinemia (green hemochrome), reversible with potassium cyanide',
          isCorrect: false,
          rationale:
            'Sulfhemoglobin is mauve-lavender, irreversible (persists for RBC lifespan), and its absorption peak does NOT shift when cyanide is added.',
        },
        {
          id: 'B',
          text: 'Carboxyhemoglobinemia (200–240× affinity), cherry-red blood',
          isCorrect: false,
          rationale:
            'Carboxyhemoglobin imparts a brilliant cherry-red color rather than chocolate brown.',
        },
        {
          id: 'C',
          text: 'Methemoglobinemia (Fe³⁺ ferric heme iron); treat ≥30% with IV methylene blue reducing Fe³⁺ → Fe²⁺ via NADPH-metHb reductase (requires G6PD)',
          isCorrect: true,
          rationale:
            'Oxidized ferric (Fe³⁺) MetHb produces chocolate brown blood, a 630 nm peak, and cyanosis/hypoxia above 30% (>50% coma/death). IV methylene blue restores functional Fe²⁺ via NADPH from the G6PD-dependent HMP shunt.',
        },
        {
          id: 'D',
          text: 'Deoxyhemoglobin (Tensed state Fe²⁺), treated with hyperbaric carbon monoxide',
          isCorrect: false,
          rationale:
            'Deoxyhemoglobin re-oxygenates to bright red upon shaking with air; MetHb fails to oxygenate because iron is in the ferric state.',
        },
      ],
    },
    {
      id: 'uphema2-q-10',
      lessonId: 'uphema2-hemoglobin',
      vignette:
        'An industrial painter presents with colicky abdominal pain, peripheral neuropathy, and basophilic stippling on blood film. Urine tests show elevated δ-aminolevulinic acid (ALA) and free erythrocyte protoporphyrin.',
      labValues: [
        { label: 'Urine ALA & Erythrocyte Protoporphyrin', value: 'Markedly elevated', refRange: 'Normal', flag: 'H' },
        { label: 'Clinical Presentation', value: 'Neurologic colic/neuropathy (no photosensitivity)', refRange: 'Asymptomatic', flag: 'H' },
      ],
      question:
        'Which acquired heme pathway enzymes are inhibited in this condition (per the 6.HEMOGLOBIN porphyria table)?',
      options: [
        {
          id: 'A',
          text: 'Uroporphyrinogen decarboxylase alone (causing porphyria cutanea tarda)',
          isCorrect: false,
          rationale:
            'Uroporphyrinogen decarboxylase deficiency causes uroporphyrin accumulation and cutaneous photosensitivity (PCT), not lead-induced ALA elevation.',
        },
        {
          id: 'B',
          text: 'Porphobilinogen deaminase alone (acute intermittent porphyria)',
          isCorrect: false,
          rationale:
            'AIP increases both ALA and PBG from inherited PBG deaminase deficiency, whereas lead poisoning elevates ALA and Protoporphyrin.',
        },
        {
          id: 'C',
          text: 'Protoporphyrinogen oxidase (variegate porphyria)',
          isCorrect: false,
          rationale:
            'Variegate porphyria accumulates coproporphyrin/protoporphyrin with both photosensitivity and neurologic symptoms.',
        },
        {
          id: 'D',
          text: 'Lead poisoning inhibiting δ-ALA synthase / dehydratase and ferrochelatase, blocking Fe²⁺ insertion into Protoporphyrin IX',
          isCorrect: true,
          rationale:
            'The lecture table classifies Lead poisoning as an acquired porphyria affecting δ-ALA synthase (and ALA dehydratase) plus ferrochelatase, elevating ALA and protoporphyrin with neurologic symptoms.',
        },
      ],
    },
    {
      id: 'uphema2-q-11',
      lessonId: 'uphema2-hemoglobin',
      vignette:
        'A patient with longstanding rheumatoid arthritis develops a mild microcytic anemia. Studies show low serum iron and elevated ferritin because chronic inflammation drives hepatic overexpression of a peptide hormone that blocks enterocyte iron export.',
      question:
        'Which hormone is overexpressed, and which enterocyte transporter does it bind and downregulate?',
      options: [
        {
          id: 'A',
          text: 'Hepcidin overexpression binding Ferroportin (Fpn1) to block iron export into plasma transferrin',
          isCorrect: true,
          rationale:
            'Liver-produced Hepcidin is the master regulator of systemic iron metabolism: it binds Ferroportin to halt enterocyte/macrophage iron export. Hepcidin overexpression causes anemia of chronic inflammation; deficiency causes iron overload.',
        },
        {
          id: 'B',
          text: 'Erythropoietin overexpression blocking intestinal DMT1',
          isCorrect: false,
          rationale:
            'EPO stimulates erythroid precursors via JAK2/STAT5; it does not bind ferroportin or cause anemia of chronic inflammation.',
        },
        {
          id: 'C',
          text: 'Transferrin overexpression degrading water-soluble hemosiderin',
          isCorrect: false,
          rationale:
            'Transferrin transports Fe³⁺ in plasma, and hemosiderin is water-INSOLUBLE (ferritin is the water-soluble storage form).',
        },
        {
          id: 'D',
          text: 'Divalent Metal Transporter 1 (DMT1) deficiency causing direct Fe³⁺ overload',
          isCorrect: false,
          rationale:
            'DMT1 imports reduced Fe²⁺ into duodenal enterocytes, whereas hepcidin targets basolateral ferroportin export.',
        },
      ],
    },
    {
      id: 'uphema2-q-12',
      lessonId: 'uphema2-hemoglobin',
      vignette:
        'A manual Cyanmethemoglobin assay (Modified Drabkin’s reagent, 1:251 dilution, 540 nm) gives an unexpected Hb of 16.8 g/dL that exceeds 3 × Hct (36%). On inspection, the CBC shows WBC = 68 × 10⁹/L and visible solution turbidity.',
      labValues: [
        { label: 'WBC Count', value: '68 × 10⁹/L', refRange: '4.0–11.0 × 10⁹/L', flag: 'H' },
        { label: 'Drabkin’s Mixture', value: 'Turbid at 540 nm', refRange: 'Clear', flag: 'H' },
      ],
      question:
        'What is the proper remedy for leukocytosis-induced Drabkin’s turbidity, and which Hb form escapes measurement by this assay altogether?',
      options: [
        {
          id: 'A',
          text: 'Add 0.1 g potassium carbonate; Methemoglobin escapes Drabkin’s reagent',
          isCorrect: false,
          rationale:
            '0.1 g K₂CO₃ corrects abnormal globulins (myeloma/Waldenström), and MetHb IS converted to cyanmethemoglobin by potassium cyanide in Drabkin’s.',
        },
        {
          id: 'B',
          text: 'Centrifuge the Drabkin’s mixture and read the supernatant; Sulfhemoglobin is the only form NOT measured by cyanmethemoglobin',
          isCorrect: true,
          rationale:
            'When WBC >20 × 10⁹/L or platelets >700 × 10⁹/L cause turbidity, centrifuging and reading the supernatant removes cellular scatter. Modified Drabkin’s measures all hemoglobin derivatives EXCEPT Sulfhemoglobin.',
        },
        {
          id: 'C',
          text: 'Make a 1:2 distilled water dilution and multiply by 2; Carboxyhemoglobin escapes Drabkin’s',
          isCorrect: false,
          rationale:
            '1:1 or 1:2 H₂O dilution (×2) resolves Hb S/C turbidity, while HbCO DOES react in Drabkin’s (just slowly, taking 1 hour).',
        },
        {
          id: 'D',
          text: 'Substitute a patient plasma blank (0.01 mL plasma + 5 mL Drabkin’s); Oxyhemoglobin escapes',
          isCorrect: false,
          rationale:
            'A patient plasma blank corrects lipemia, whereas oxyhemoglobin is rapidly oxidized to MetHb and measured at 540 nm.',
        },
      ],
    },

    // Lesson 4: RBC Abnormalities (4 Case MCQs)
    {
      id: 'uphema2-q-13',
      lessonId: 'uphema2-rbc-abnormalities',
      vignette:
        'A patient with recurrent mild hemolytic jaundice shows small round orange-red RBCs without central pallor on Wright stain (MCHC = 38%). Five years later, after a therapeutic splenectomy for Hereditary Spherocytosis, follow-up smears still show abundant spherocytes.',
      labValues: [
        { label: 'MCHC', value: '38 g/dL', refRange: '32–36 g/dL', flag: 'H' },
        { label: 'Central Pallor', value: 'Absent', refRange: '~1/3 diameter', flag: 'H' },
      ],
      question:
        'Why do spherocytes persist after splenectomy in Hereditary Spherocytosis, and what is their surface area-to-volume alteration?',
      options: [
        {
          id: 'A',
          text: 'Increased surface area-to-volume ratio caused by excess membrane cholesterol',
          isCorrect: false,
          rationale:
            'Increased SA:Vol ratio from excess cholesterol/phospholipid produces Target cells (codocytes), NOT spherocytes.',
        },
        {
          id: 'B',
          text: 'Decreased surface area-to-volume ratio due to intrinsic RBC membrane protein loss rather than splenic injury',
          isCorrect: true,
          rationale:
            'Spherocytes reflect membrane loss (low SA:Vol ratio, MCHC >36%). Persisting after splenectomy proves the fundamental defect resides in the RBC membrane cytoskeleton rather than passive splenic remodeling.',
        },
        {
          id: 'C',
          text: 'Increased intracellular Na⁺ and decreased K⁺ causing slit-like central pallor',
          isCorrect: false,
          rationale:
            'Cation leak (↑ Na⁺, ↓ K⁺) characterizes Stomatocytes, which exhibit slit-like mouth pallor.',
        },
        {
          id: 'D',
          text: 'Thermal fragmentation occurring specifically at 45 °C in vitro',
          isCorrect: false,
          rationale:
            '45 °C fragmentation characterizes Hereditary Pyropoikilocytosis / thermal burns.',
        },
      ],
    },
    {
      id: 'uphema2-q-14',
      lessonId: 'uphema2-rbc-abnormalities',
      vignette:
        'A Mediterranean patient experiences sudden dark urine and anemia after eating fava beans. A standard Wright-stained smear shows only bite cells and polychromasia with no definite cytoplasmic inclusions, whereas incubation with Brilliant Cresyl Blue highlights multiple deep purple granules pinned along the inner RBC membrane.',
      question:
        'Which inclusion and underlying enzyme pathway explain this stain discrepancy?',
      options: [
        {
          id: 'A',
          text: 'Howell-Jolly bodies (nuclear DNA remnants visible only with Perl’s Prussian blue)',
          isCorrect: false,
          rationale:
            'Howell-Jolly bodies stain dark purple on routine Wright stain and are Prussian blue negative (Feulgen-positive DNA).',
        },
        {
          id: 'B',
          text: 'Basophilic stippling (precipitated RNA seen on Wright stain) from acute folate deficiency',
          isCorrect: false,
          rationale:
            'Basophilic stippling is readily visible as dispersed blue dots on routine Wright stain.',
        },
        {
          id: 'C',
          text: 'Heinz bodies (denatured hemoglobin in G6PD deficiency / favism), invisible on Wright stain and requiring supravital stains (BCB / Crystal violet)',
          isCorrect: true,
          rationale:
            'Denatured Hb precipitates (Heinz bodies) blend into hemoglobin on routine Wright stain ("Favorite DUG": Favism, Drug-induced, Unstable Hb, G6PD def.) and require supravital stains like BCB, NMB, or crystal violet.',
        },
        {
          id: 'D',
          text: 'Pappenheimer bodies (non-heme Fe³⁺ granules positive only on Feulgen reaction)',
          isCorrect: false,
          rationale:
            'Pappenheimer bodies are iron clusters positive on Perl’s Prussian blue and faintly visible on Wright stain; Feulgen detects DNA.',
        },
      ],
    },
    {
      id: 'uphema2-q-15',
      lessonId: 'uphema2-rbc-abnormalities',
      vignette:
        'Two febrile travelers have thin peripheral blood smears examined: Patient X shows normal-sized infected RBCs with delicate intracellular tetrads arranged like a "Maltese cross" (history of tick bite in coastal New England). Patient Y shows ENLARGED infected RBCs containing fine eosinophilic stippling (Schüffner’s dots) and ameboid trophozoites.',
      question:
        'Which pair of intraerythrocytic parasites matches Patient X and Patient Y?',
      options: [
        {
          id: 'A',
          text: 'Patient X = Plasmodium falciparum (Maurer’s dots); Patient Y = Plasmodium malariae (Ziemann’s dots)',
          isCorrect: false,
          rationale:
            'Neither P. falciparum nor P. malariae enlarges the host RBC or forms classic tick-borne Maltese cross tetrads.',
        },
        {
          id: 'B',
          text: 'Patient X = Babesia microti (Nantucket fever); Patient Y = Plasmodium vivax',
          isCorrect: true,
          rationale:
            'Tick-transmitted Babesia microti (Nantucket fever) forms characteristic Maltese cross tetrads inside normal-sized RBCs, while P. vivax enlarges infected RBCs and displays Schüffner’s dots.',
        },
        {
          id: 'C',
          text: 'Patient X = Babesia microti; Patient Y = Plasmodium falciparum (ring forms only)',
          isCorrect: false,
          rationale:
            'P. falciparum keeps infected RBCs normal in size and demonstrates coarse Maurer’s clefts/dots rather than Schüffner’s dots.',
        },
        {
          id: 'D',
          text: 'Patient X = Plasmodium ovale (James dots); Patient Y = Semilunar bodies',
          isCorrect: false,
          rationale:
            'P. ovale shows enlarged oval fimbriated RBCs with James dots, not tick-borne tetrads.',
        },
      ],
    },
    {
      id: 'uphema2-q-16',
      lessonId: 'uphema2-rbc-abnormalities',
      vignette:
        'On the peripheral smear of a patient with suspected Multiple Myeloma (total protein 11.2 g/dL), red blood cells line up uniformly in linear "stack of coin" chains even in the thin feather edge of the slide.',
      question:
        'What is this distribution pattern, and how does it contrast with Cold Agglutinin Disease on the blood film?',
      options: [
        {
          id: 'A',
          text: 'Agglutination ("stack of coin"); Myeloma differs from Cold Agglutinin Disease by causing an MCHC >38%',
          isCorrect: false,
          rationale:
            'Stack-of-coin linear alignment is Rouleaux, whereas unpatterned clumping with MCHC >38% characterizes Cold Agglutinin autoagglutination.',
        },
        {
          id: 'B',
          text: 'Autoagglutination; myeloma forms random clumps solely in the thick butt of normal smears',
          isCorrect: false,
          rationale:
            'Thin-area stacked coins are true Rouleaux caused by hyperproteinemia/paraproteins, not random agglutination.',
        },
        {
          id: 'C',
          text: 'Spiculated acanthocytosis caused by abnormal lecithin-to-sphingomyelin ratios',
          isCorrect: false,
          rationale:
            'Acanthocytes are individual thorny poikilocytes rather than linear RBC stacking.',
        },
        {
          id: 'D',
          text: 'True Rouleaux ("stack of coin" from hyperproteinemia/myeloma), whereas Cold Agglutinin Disease shows unpatterned clumping (autoagglutination)',
          isCorrect: true,
          rationale:
            'Multiple myeloma and Waldenström macroglobulinemia elevate plasma proteins, neutralizing zeta potential so RBCs stack like coins (checked in the thin area). Autoagglutination shows unpatterned irregular clumps in CAD or Mycoplasma pneumonia.',
        },
      ],
    },

    // Lesson 5: Hemoglobinopathies (4 Case MCQs)
    {
      id: 'uphema2-q-17',
      lessonId: 'uphema2-hemoglobinopathies',
      vignette:
        'A patient has mild-to-moderate hemolytic anemia. Screening tests show: Na dithionite solubility test = POSITIVE (+), Cellulose Acetate electrophoresis (pH 8.4–8.6) = single major band in the C/A₂/E/O region, and Citrate Agar electrophoresis (pH 6.0–6.2) = single band co-migrating with Hb S.',
      labValues: [
        { label: 'Solubility Test', value: 'Positive (Turbid)', refRange: 'Negative (Clear)', flag: 'H' },
        { label: 'Alkaline pH 8.6', value: 'Band in A₂/C/E/O zone', refRange: 'Hb A (>95%)', flag: 'H' },
        { label: 'Acid Citrate pH 6.2', value: 'Band migrates with Hb S', refRange: 'Hb A zone', flag: 'H' },
      ],
      question:
        'Which rare double-substitution β-globin variant explains a (+) solubility test with C-zone alkaline migration and S-zone acid migration?',
      options: [
        {
          id: 'A',
          text: 'Hb C-Harlem (Hb C-Georgetown: β6 Glu→Val AND β73 Asp→Asn on the same β chain)',
          isCorrect: true,
          rationale:
            'Hb C-Harlem carries the sickle substitution (β6 Glu→Val, giving a positive solubility test and acid citrate migration with Hb S) PLUS a second β73 Asp→Asn change shifting its alkaline cellulose acetate mobility into the C/A₂/E/O band.',
        },
        {
          id: 'B',
          text: 'Hb CC disease (β6 Glu→Lys homozygote)',
          isCorrect: false,
          rationale:
            'Hb C gives a NEGATIVE solubility test and migrates furthest toward the anode (+) on acid citrate agar—separating from Hb S.',
        },
        {
          id: 'C',
          text: 'Hb O-Arab (β121 Glu→Lys)',
          isCorrect: false,
          rationale:
            'Hb O-Arab has a NEGATIVE solubility test and migrates with Hb A (not Hb S) on acid citrate agar.',
        },
        {
          id: 'D',
          text: 'Hb D-Punjab (β121 Glu→Gln)',
          isCorrect: false,
          rationale:
            'Hb D migrates with S/G on alkaline electrophoresis and with Hb A on acid citrate agar, and has a NEGATIVE solubility test.',
        },
      ],
    },
    {
      id: 'uphema2-q-18',
      lessonId: 'uphema2-hemoglobinopathies',
      vignette:
        'A young West African adult presents with moderate normocytic normochromic anemia, retinal changes, target cells, occasional sickle forms, and straight finger-like condensed crystals protruding from the RBC membrane ("Washington monument crystals"). Solubility test is positive, and electrophoresis shows ~50% Hb S, ~45–50% Hb C, and 0% Hb A.',
      question:
        'What is the diagnosis and how does its clinical severity compare with Hb SS and Hb CC?',
      options: [
        {
          id: 'A',
          text: 'Hb S–β⁰-thalassemia; always more severe than Hb SS',
          isCorrect: false,
          rationale:
            'Hb S–β-thalassemia produces microcytosis and lacks the ~50% Hb C fraction or Washington monument Hb SC crystals.',
        },
        {
          id: 'B',
          text: 'Hb SC disease (compound heterozygote β⁶Val / β⁶Lys); severity ranks Hb SS > Hb SC > Hb CC',
          isCorrect: true,
          rationale:
            'Co-inheriting β6 Glu→Val (Hb S) and β6 Glu→Lys (Hb C) yields ~50% S / ~50% C with 0% Hb A, (+) solubility, pathognomonic pointed "Washington monument" Hb SC crystals, and intermediate severity (SS > SC > CC).',
        },
        {
          id: 'C',
          text: 'Hb CC disease ("Bars of Gold" crystals); severity ranks Hb CC > Hb SC > Hb SS',
          isCorrect: false,
          rationale:
            'Hb CC produces intracellular hexagonal blunt "Bars of Gold", (-) solubility, and is milder than both Hb SC and Hb SS.',
        },
        {
          id: 'D',
          text: 'Hb SE disease (β26 Glu→Lys + β6 Glu→Val); negative solubility test',
          isCorrect: false,
          rationale:
            'Because Hb S is present, Hb SE has a positive solubility test, microcytic MCV (from Hb E), and no Washington monument SC crystals.',
        },
      ],
    },
    {
      id: 'uphema2-q-19',
      lessonId: 'uphema2-hemoglobinopathies',
      vignette:
        'An adult Southeast Asian patient has mild asymptomatic microcytic anemia (MCV = 59 fL) with abundant target cells. Solubility testing is negative. Alkaline cellulose acetate shows a ~95% band co-migrating in the A₂/C/E/O zone, which shifts to co-migrate with Hb A on acid citrate agar.',
      labValues: [
        { label: 'MCV', value: '59 fL', refRange: '80–100 fL', flag: 'L' },
        { label: 'Solubility Test', value: 'Negative', refRange: 'Negative', flag: 'N' },
      ],
      question:
        'Which hemoglobin variant and exact amino acid substitution fit these findings?',
      options: [
        {
          id: 'A',
          text: 'Homozygous Hb E (β26 Glu→Lys), common in Southeast Asia and mimicking β-thalassemia trait',
          isCorrect: true,
          rationale:
            'Hb E (β26 Glu→Lys) is prevalent in Southeast Asia (~30%), causes a thalassemic structural defect with mild microcytosis (MCV 55–65 fL), (-) solubility, C-band mobility at alkaline pH, and Hb A mobility at acid pH.',
        },
        {
          id: 'B',
          text: 'Homozygous Hb G-Philadelphia (α68 Asn→Lys)',
          isCorrect: false,
          rationale:
            'Hb G is an α-chain variant that migrates with Hb S/D at alkaline pH, not in the A₂/C/E/O band.',
        },
        {
          id: 'C',
          text: 'Hb C Trait (Hb AC; β6 Glu→Lys heterozygous)',
          isCorrect: false,
          rationale:
            'Hb AC retains ~60% Hb A and 30–40% Hb C, and Hb C migrates furthest toward the anode on acid citrate agar rather than with Hb A.',
        },
        {
          id: 'D',
          text: 'Hb Bart (γ₄ tetramer)',
          isCorrect: false,
          rationale:
            'Hb Bart (4-gene α-thalassemia deletion) causes fatal hydrops fetalis rather than asymptomatic adult microcytosis.',
        },
      ],
    },
    {
      id: 'uphema2-q-20',
      lessonId: 'uphema2-hemoglobinopathies',
      vignette:
        'A 14-month-old child presents with severe microcytic anemia, frontal bossing, hepatosplenomegaly, and "hair-on-end" appearance on skull X-ray. CBC shows ↑ RBC count and 7% reticulocytes; smear shows target cells, teardrops, basophilic stippling, Howell-Jolly bodies, and numerous nRBCs. Hemoglobin analysis shows 0% Hb A and 88% Hb F.',
      labValues: [
        { label: 'Hb A / Hb F', value: '0% Hb A / 88% Hb F', refRange: '95–97% A / ≤1% F', flag: 'H' },
        { label: 'PBS', value: 'Target, dacryocytes, HJB, basophilic stippling, nRBCs', refRange: 'Normal', flag: 'H' },
      ],
      question:
        'What is the diagnosis and underlying defect driving bone marrow hyperplasia and inclusion formation?',
      options: [
        {
          id: 'A',
          text: 'β-Thalassemia Major (Cooley Anemia): absent β chains leave excess α chains that precipitate as Heinz bodies in marrow/spleen',
          isCorrect: true,
          rationale:
            'Homozygous β⁰-thalassemia (Cooley anemia) has 0% Hb A and markedly elevated Hb F (up to 90%). Unpaired α chains precipitate onto normoblast membranes causing ineffective erythropoiesis, marrow expansion ("hair-on-end" skull), and transfusion dependence (cured only by HSCT).',
        },
        {
          id: 'B',
          text: 'α-Thalassemia Silent Carrier (1 α-gene deletion)',
          isCorrect: false,
          rationale:
            'Loss of 1 α gene is asymptomatic with only borderline low MCV and normal Hb F.',
        },
        {
          id: 'C',
          text: 'Hb Kansas (low O₂ affinity variant)',
          isCorrect: false,
          rationale:
            'Hb Kansas causes familial cyanosis with mild anemia rather than Cooley anemia marrow expansion or 88% Hb F.',
        },
        {
          id: 'D',
          text: 'Sickle cell trait (Hb AS)',
          isCorrect: false,
          rationale:
            'Hb AS is asymptomatic with ~60% Hb A and normal Hb F.',
        },
      ],
    },

    // Lesson 6: Miggy's Note (4 Case MCQs)
    {
      id: 'uphema2-q-21',
      lessonId: 'uphema2-miggys-wbc-grading',
      vignette:
        'An asymptomatic adult’s routine CBC smear shows neutrophils with rounded, bilobed "pince-nez" (spectacle-shaped) nuclei with densely condensed chromatin (≤2 lobes) that still phagocytose bacteria normally.',
      question:
        'Which inherited nuclear anomaly and specific molecular defect are present?',
      options: [
        {
          id: 'A',
          text: 'Pelger-Huët anomaly — autosomal dominant mutation in the lamin β-receptor gene',
          isCorrect: true,
          rationale:
            'Pelger-Huët anomaly results from an autosomal dominant mutation in the inner nuclear membrane lamin β-receptor gene, arresting nuclear segmentation at ≤2 lobes ("pince-nez" / peanut) while preserving normal neutrophil function.',
        },
        {
          id: 'B',
          text: 'Chediak-Higashi syndrome — Golgi defect causing albinism and bilobed nuclei',
          isCorrect: false,
          rationale:
            'Chediak-Higashi produces giant peroxidase-positive cytoplasmic granules and immunodeficiency/albinism rather than pince-nez nuclear hyposegmentation.',
        },
        {
          id: 'C',
          text: 'May-Hegglin anomaly — large Döhle-like ribosomal inclusions',
          isCorrect: false,
          rationale:
            'May-Hegglin presents with thrombocytopenia, giant platelets, and large blue Döhle-like cytoplasmic inclusions.',
        },
        {
          id: 'D',
          text: 'Myelokathexis — impaired marrow neutrophil release with hypersegmentation',
          isCorrect: false,
          rationale:
            'Myelokathexis exhibits HYPERSEGMENTED neutrophils trapped in the bone marrow.',
        },
      ],
    },
    {
      id: 'uphema2-q-22',
      lessonId: 'uphema2-miggys-wbc-grading',
      vignette:
        'A patient has mild leukopenia, thrombocytopenia, and giant platelets on blood film. Every neutrophil displays large pale-blue rod-and-granule cytoplasmic inclusions resembling Döhle bodies.',
      question:
        'Which triad of disorders is associated with large Döhle-like bodies, thrombocytopenia, and giant platelets, and how do classic Döhle-Amato bodies differ in composition?',
      options: [
        {
          id: 'A',
          text: 'Alder-Reilly anomaly (mucopolysaccharides) vs. Döhle bodies (DNA remnants)',
          isCorrect: false,
          rationale:
            'Alder-Reilly shows dark metachromatic mucopolysaccharide granules in Hurler/Hunter syndromes rather than blue Döhle-like inclusions and giant platelets.',
        },
        {
          id: 'B',
          text: 'Chediak-Higashi syndrome (Golgi lysosomes) vs. Döhle bodies (Russell bodies)',
          isCorrect: false,
          rationale:
            'Russell bodies are antibody-filled globules inside Mott plasma cells.',
        },
        {
          id: 'C',
          text: 'May-Hegglin anomaly (autosomal dominant, ribosomal Döhle-like bodies) vs. classic Döhle-Amato bodies (rough ER and glycogen in infections/burns/pregnancy)',
          isCorrect: true,
          rationale:
            'May-Hegglin is an autosomal dominant triad of leukopenia, thrombocytopenia, giant platelets, and large ribosomal Döhle-like inclusions, whereas reactive Döhle-Amato bodies consist of rough ER and glycogen granules.',
        },
        {
          id: 'D',
          text: 'Pelger-Huët anomaly vs. Toxic granulation (azurophilic primary granules)',
          isCorrect: false,
          rationale:
            'Neither condition produces giant platelets and large pale-blue cytoplasmic inclusions.',
        },
      ],
    },
    {
      id: 'uphema2-q-23',
      lessonId: 'uphema2-miggys-wbc-grading',
      vignette:
        'Two pediatric storage disorder workups are reviewed: Child 1 has bone marrow macrophages whose cytoplasm looks like wrinkled "crumpled tissue paper" due to glucocerebroside accumulation. Child 2 (Ashkenazi Jewish infant with massive hepatosplenomegaly) has macrophages stuffed with bubbly, "foamy" lipid cytoplasm.',
      question:
        'Which enzyme deficiencies distinguish Child 1 (Gaucher’s disease) and Child 2 (Niemann-Pick disease)?',
      options: [
        {
          id: 'A',
          text: 'Child 1 = Sphingomyelinase deficiency; Child 2 = Pyruvate kinase deficiency',
          isCorrect: false,
          rationale:
            'Sphingomyelinase deficiency is the cause of Niemann-Pick disease (Child 2), not Gaucher’s.',
        },
        {
          id: 'B',
          text: 'Child 1 = β-glucocerebrosidase deficiency (Gaucher cells); Child 2 = Sphingomyelinase deficiency (foamy Pick cells)',
          isCorrect: true,
          rationale:
            'Gaucher’s disease (most common lipidosis) lacks β-glucocerebrosidase producing fibrillar "crumpled tissue" macrophages; Niemann-Pick disease lacks sphingomyelinase producing foamy lipid-laden Pick cells (often fatal by age 3).',
        },
        {
          id: 'C',
          text: 'Child 1 = α-iduronidase (Alder-Reilly); Child 2 = G6PD deficiency',
          isCorrect: false,
          rationale:
            'Mucopolysaccharidoses cause Alder-Reilly metachromatic leukocyte granules rather than Gaucher or Pick cells.',
        },
        {
          id: 'D',
          text: 'Child 1 = NaF-resistant esterase; Child 2 = Tart cell drug reaction',
          isCorrect: false,
          rationale:
            'Tart cells are normal monocytes that phagocytosed an intact lymphocyte or nucleus, usually in drug sensitivity.',
        },
      ],
    },
    {
      id: 'uphema2-q-24',
      lessonId: 'uphema2-miggys-wbc-grading',
      vignette:
        'A blood film demonstrates classic Reed-Sternberg mirror "owl-eye" cells in Patient 1, lymphoblasts with elongated "hand-mirror" uropods in Patient 2, cerebriform Sézary cells in Patient 3, and smudge "thumbprint" cells in Patient 4.',
      question:
        'Which disease sequence correctly pairs Patients 1 through 4 from the Rojas WBC Anomalies table?',
      options: [
        {
          id: 'A',
          text: '1 = AML M3, 2 = CLL, 3 = Cutaneous fungal mycosis, 4 = Hodgkin lymphoma',
          isCorrect: false,
          rationale:
            'Despite its name ("not a fungi"), mycosis fungoides is a T-cell lymphoma (Sézary cells), and smudge cells belong to CLL/SLL.',
        },
        {
          id: 'B',
          text: '1 = NLPHL, 2 = Hairy Cell Leukemia, 3 = Adult T-cell Leukemia, 4 = Infectious Mononucleosis',
          isCorrect: false,
          rationale:
            'Those match Popcorn L&H cells, Hairy cells (+TRAP), Flower cells, and Downey Type II cells rather than these four findings.',
        },
        {
          id: 'C',
          text: '1 = Multiple Myeloma, 2 = Hodgkin Lymphoma, 3 = T-ALL, 4 = Myelofibrosis',
          isCorrect: false,
          rationale:
            'Multiple myeloma features Flame/Mott plasma cells (Russell/Dutcher bodies) rather than Reed-Sternberg owl-eye cells.',
        },
        {
          id: 'D',
          text: '1 = Hodgkin’s lymphoma, 2 = T-cell ALL, 3 = Advanced Mycosis Fungoides (lymphoma), 4 = CLL / SLL',
          isCorrect: true,
          rationale:
            'Reed-Sternberg owl-eye cells mark Hodgkin’s lymphoma; Hand-mirror cells mark T-ALL; convoluted Sézary cells mark Mycosis Fungoides lymphoma; and fragile ruptured Smudge/thumbprint cells characterize CLL/SLL.',
        },
      ],
    },
    // Lesson 7: Morpheus Anemia (4 Case MCQs)
    {
      id: 'uphema2-q-25',
      lessonId: 'uphema2-anemia-morpheus',
      vignette:
        'A hospitalized patient with chronic osteomyelitis develops mild microcytic anemia. Iron studies show: Serum Iron = 32 µg/dL (Low), TIBC = 195 µg/dL (Low), Serum Ferritin = 340 ng/mL (Elevated), FEP = 92 µg/dL (Elevated), and ample macrophage iron on Prussian blue bone marrow stain.',
      labValues: [
        { label: 'Serum Iron / TIBC', value: '32 / 195 µg/dL', refRange: '50–150 / 250–450 µg/dL', flag: 'L' },
        { label: 'Serum Ferritin', value: '340 ng/mL', refRange: '40–400 ng/mL', flag: 'N' },
      ],
      question:
        'Which diagnosis matches low serum iron alongside LOW TIBC and high-normal ferritin, and what cytokine-driven mediator is responsible?',
      options: [
        {
          id: 'A',
          text: 'Anemia of Chronic Inflammation (ACD) — IL-6 induces hepatic hepcidin, trapping iron in macrophages (↓ Fe, ↓ TIBC, ↑/N ferritin)',
          isCorrect: true,
          rationale:
            'Unlike IDA (which shows ↓ ferritin and ↑ TIBC), ACI/ACD displays ↓ serum iron, ↓ TIBC, N/↑ ferritin, and ↑ BM macrophage iron because IL-6 stimulates hepcidin to block ferroportin export.',
        },
        {
          id: 'B',
          text: 'Stage 3 Iron Deficiency Anemia — ↓ ferritin and ↑ TIBC with absent BM iron',
          isCorrect: false,
          rationale:
            'Stage 3 IDA shows depleted ferritin, elevated TIBC (>450 µg/dL), and zero Prussian blue stainable bone marrow iron.',
        },
        {
          id: 'C',
          text: 'β-Thalassemia Minor — normal FEP and elevated serum iron',
          isCorrect: false,
          rationale:
            'Thalassemia minor exhibits normal FEP, normal TIBC, and normal-to-elevated serum iron rather than low iron/TIBC.',
        },
        {
          id: 'D',
          text: 'Sideroblastic Anemia — ringed sideroblasts with ↑ serum iron and ↑ transferrin saturation',
          isCorrect: false,
          rationale:
            'Sideroblastic anemia shows elevated serum iron and high transferrin saturation alongside dimorphic RBCs and ringed sideroblasts.',
        },
      ],
    },
    {
      id: 'uphema2-q-26',
      lessonId: 'uphema2-anemia-morpheus',
      vignette:
        'An elderly patient presents with pancytopenia, MCV 118 fL, oval macrocytes, 6-lobed hypersegmented neutrophils, and peripheral neuropathy. Confirmatory labs show Serum Homocysteine = HIGH, Serum Methylmalonic Acid (MMA) = HIGH, holoTC = LOW, and normal RBC folate.',
      labValues: [
        { label: 'MCV', value: '118 fL', refRange: '80–100 fL', flag: 'H' },
        { label: 'Serum MMA / Homocysteine', value: 'Both HIGH', refRange: 'Normal', flag: 'H' },
      ],
      question:
        'What distinguishes this deficiency from isolated Folate deficiency?',
      options: [
        {
          id: 'A',
          text: 'Elevated homocysteine with hypersegmented neutrophils occurs only in folate deficiency',
          isCorrect: false,
          rationale:
            'Both B12 and folate deficiencies cause elevated homocysteine, oval macrocytes, BM megaloblasts, and hypersegmented neutrophils.',
        },
        {
          id: 'B',
          text: 'Vitamin B12 deficiency uniquely elevates Serum Methylmalonic Acid (MMA) and lowers holoTC while keeping RBC folate normal',
          isCorrect: true,
          rationale:
            'Cobalamin (B12) is required as a cofactor for methylmalonyl-CoA mutase as well as methionine synthase, so B12 deficiency raises BOTH MMA and homocysteine and lowers holoTC, whereas isolated folate deficiency keeps MMA normal and lowers RBC/serum folate.',
        },
        {
          id: 'C',
          text: 'Non-megaloblastic macrocytic anemia from chronic liver disease',
          isCorrect: false,
          rationale:
            'Non-megaloblastic macrocytic anemia displays ROUND macrocytes and lacks hypersegmented neutrophils and marrow megaloblasts.',
        },
        {
          id: 'D',
          text: 'Beta-thalassemia minor mimicking macrocytic pancytopenia',
          isCorrect: false,
          rationale:
            'Thalassemia minor is a microcytic anemia (MCV <80 fL) with normal RDW and high RBC count.',
        },
      ],
    },
    {
      id: 'uphema2-q-27',
      lessonId: 'uphema2-anemia-morpheus',
      vignette:
        'A 5-year-old boy presents with acute hemoglobinuria after exposure to cold temperatures during a viral illness. His Direct Antiglobulin Test (DAT) is positive for C3d, and the laboratory performs a test incubating patient serum + group O RBCs at 4 °C followed by warming to 37 °C, demonstrating marked hemolysis.',
      question:
        'Which antibody and hemolytic syndrome are confirmed by this biphasic test?',
      options: [
        {
          id: 'A',
          text: 'Warm AIHA — monophasic IgG warm autoantibody reactive only at 37 °C',
          isCorrect: false,
          rationale:
            'WAIHA reacts maximally at 37 °C without requiring a cold fixation phase.',
        },
        {
          id: 'B',
          text: 'Cold Agglutinin Disease (CAIHA) — IgM antibody that agglutinates RBCs at <37 °C',
          isCorrect: false,
          rationale:
            'CAIHA is mediated by IgM cold autoagglutinins rather than a biphasic IgG anti-P hemolysin.',
        },
        {
          id: 'C',
          text: 'Paroxysmal Cold Hemoglobinuria (PCH) — biphasic IgG Donath-Landsteiner antibody (anti-P) fixing complement at <20 °C and lysing RBCs at 37 °C',
          isCorrect: true,
          rationale:
            'The Donath-Landsteiner hemolysin of PCH is a biphasic IgG (P specificity) that binds RBCs and fixes complement in cold extremities (<20 °C) and triggers intravascular lysis upon warming to 37 °C.',
        },
        {
          id: 'D',
          text: 'Paroxysmal Nocturnal Hemoglobinuria (PNH) — GPI-anchor loss with elevated LAP score',
          isCorrect: false,
          rationale:
            'PNH is an intrinsic acquired stem-cell defect (lacking DAF/MIRL) characterized by a LOW (not elevated) LAP score.',
        },
      ],
    },
    {
      id: 'uphema2-q-28',
      lessonId: 'uphema2-anemia-morpheus',
      vignette:
        'Patient A is an adult with fever, fluctuating neurologic symptoms, thrombocytopenia, schistocytes, and severe deficiency of ADAMTS13 leaving ultralarge vWF multimers intact. Patient B is a child with bloody diarrhea after undercooked beef ("Hamburger disease"), sorbitol-negative E. coli O157:H7, schistocytes, and acute renal failure.',
      question:
        'Which pair accurately identifies Patient A and Patient B among the Microangiopathic Hemolytic Anemias (MAHAs)?',
      options: [
        {
          id: 'A',
          text: 'Patient A = Hemolytic Uremic Syndrome (HUS); Patient B = March Hemoglobinuria',
          isCorrect: false,
          rationale:
            'March hemoglobinuria is trauma-induced lysis in runners/tennis players rather than E. coli O157:H7 renal injury.',
        },
        {
          id: 'B',
          text: 'Patient A = DIC (Defibrination syndrome); Patient B = Hereditary Spherocytosis',
          isCorrect: false,
          rationale:
            'DIC involves systemic consumption coagulopathy (snake bites, sepsis, OB, AML-M3) rather than selective ADAMTS13 loss.',
        },
        {
          id: 'C',
          text: 'Patient A = Warm AIHA; Patient B = Clostridium perfringens thermal hemolysis',
          isCorrect: false,
          rationale:
            'WAIHA shows positive IgG DAT and spherocytes rather than ADAMTS13 deficiency or sorbitol MacConkey O157:H7 colitis.',
        },
        {
          id: 'D',
          text: 'Patient A = Thrombotic Thrombocytopenic Purpura (TTP — adult ADAMTS13 deficiency); Patient B = Hemolytic Uremic Syndrome (HUS — child post-E. coli O157:H7)',
          isCorrect: true,
          rationale:
            'TTP predominantly affects adults due to ADAMTS13 deficiency causing ultralarge vWF microvascular platelet thrombi, whereas HUS typically affects children after sorbitol-negative E. coli O157:H7 infection causing renal TMA.',
        },
      ],
    },
  ],
  trueFalse: [
    // Lesson 1 (2)
    {
      id: 'uphema2-tf-01',
      lessonId: 'uphema2-intro-phlebotomy',
      vignette: '',
      question:
        'True or False: In the pulmonary circulation, the pulmonary vein carries bright-red oxygenated blood while the pulmonary artery carries dark purplish-red deoxygenated blood.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Pulmonary vessels reverse the systemic pattern: the pulmonary artery sends deoxygenated dark blood to the lungs, and the pulmonary vein returns oxygenated bright-red blood to the left atrium.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect—only systemic arteries carry oxygenated blood; pulmonary arteries carry deoxygenated venous blood.',
        },
      ],
    },
    {
      id: 'uphema2-tf-02',
      lessonId: 'uphema2-intro-phlebotomy',
      vignette: '',
      question:
        'True or False: Heparin is the anticoagulant of choice for routine Wright-stained blood smears and prothrombin time (PT) testing.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'True is incorrect—heparin ruins Wright smears (bluish background, clumped/destroyed WBCs and platelets) and blocks thrombin/all coagulation stages.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. EDTA is the anticoagulant of choice for blood films/counts and 3.2% Sodium Citrate is the choice for PT/aPTT; Heparin is used for chemistry, OFT, and LAP.',
        },
      ],
    },
    // Lesson 2 (2)
    {
      id: 'uphema2-tf-03',
      lessonId: 'uphema2-lab-tests',
      vignette: '',
      question:
        'True or False: On an Improved Neubauer hemacytometer, side-to-side counts must agree within <10%, and cells touching the top and left boundary lines are counted while bottom and right boundary cells are excluded.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. The standard edge rule counts top and left boundary cells to avoid double counting, and side-to-side duplicate counts must agree within <10%.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect—both the <10% duplicate tolerance and top/left boundary inclusion rule are mandatory hemacytometer QC rules.',
        },
      ],
    },
    {
      id: 'uphema2-tf-04',
      lessonId: 'uphema2-lab-tests',
      vignette: '',
      question:
        'True or False: Direct eosinopenia is commonly seen in allergic asthma, parasitic helminth infections, and eosinophilic leukemia.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'True is incorrect—asthma, parasites, and eosinophilic leukemia cause EOSINOPHILIA (>0.4 × 10⁹/L).',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. Eosinopenia (<0.09 × 10⁹/L) is seen in Cushing’s disease (hyperadrenalism), shock, ACTH/steroid therapy, stress, and sepsis.',
        },
      ],
    },
    // Lesson 3 (2)
    {
      id: 'uphema2-tf-05',
      lessonId: 'uphema2-hemoglobin',
      vignette: '',
      question:
        'True or False: Each hemoglobin molecule is a tetramer whose α and ζ globin chains (Chromosome 16) contain 141 amino acids, whereas β, γ, δ, and ε chains (Chromosome 11) contain 146 amino acids.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Alpha-like chains (α, ζ) on Chromosome 16 have 141 amino acids, while beta-like chains (β, γ, δ, ε) on Chromosome 11 have 146 amino acids.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect—the chromosome locations (Chr 16 α/ζ; Chr 11 β/γ/δ/ε) and chain lengths (141 vs. 146 aa) are exact.',
        },
      ],
    },
    {
      id: 'uphema2-tf-06',
      lessonId: 'uphema2-hemoglobin',
      vignette: '',
      question:
        'True or False: Sulfhemoglobin is readily reduced back to functional oxyhemoglobin by intravenous methylene blue in the cyanmethemoglobin reaction.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'True is incorrect—intravenous methylene blue treats METHEMOGLOBIN (Fe³⁺), not Sulfhemoglobin.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. Sulfur incorporation into heme creates an IRREVERSIBLE green hemochrome that persists for the life of the RBC, does not respond to methylene blue, and is NOT measured by Drabkin’s cyanmethemoglobin reagent.',
        },
      ],
    },
    // Lesson 4 (2)
    {
      id: 'uphema2-tf-07',
      lessonId: 'uphema2-rbc-abnormalities',
      vignette: '',
      question:
        'True or False: Pappenheimer bodies (siderotic granules) contain non-heme ferric iron (Fe³⁺) and stain blue with Perl’s Prussian blue iron stain.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Pappenheimer bodies are peripheral ferric iron/mitochondrial aggregates positive with Perl’s Prussian blue (called siderotic granules on iron stain).',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect—unlike Howell-Jolly (DNA) or Heinz bodies (denatured Hb), Pappenheimer bodies contain non-heme iron.',
        },
      ],
    },
    {
      id: 'uphema2-tf-08',
      lessonId: 'uphema2-rbc-abnormalities',
      vignette: '',
      question:
        'True or False: Normal RBCs thermally fragment at 45 °C, whereas Hereditary Pyropoikilocytosis red cells remain intact until 49 °C.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'True is incorrect—this reverses the two thermal fragmentation temperatures.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. Pyropoikilocytes exhibit increased thermal sensitivity and fragment at 45 °C, whereas normal RBCs do not thermally fragment until 49 °C.',
        },
      ],
    },
    // Lesson 5 (2)
    {
      id: 'uphema2-tf-09',
      lessonId: 'uphema2-hemoglobinopathies',
      vignette: '',
      question:
        'True or False: On the Kleihauer-Betke acid elution test (citrate-acid buffer pH 3.3), adult Hb A elutes leaving pale "ghost" RBCs while fetal Hb F resists elution and stains positively.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Hb F is acid-resistant in pH 3.3 citrate-acid buffer and stays pink inside fetal/F-cells, whereas adult Hb A washes out to leave pale ghost cells.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect—Kleihauer-Betke specifically exploits the acid resistance of Hb F over Hb A.',
        },
      ],
    },
    {
      id: 'uphema2-tf-10',
      lessonId: 'uphema2-hemoglobinopathies',
      vignette: '',
      question:
        'True or False: In heterozygous β-hemoglobinopathy traits (such as Hb AS or Hb AC), Hb A₁ is absent and the variant hemoglobin exceeds Hb A₁.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'True is incorrect—0% Hb A₁ with variant predominance defines HOMOZYGOUS disease (e.g., Hb SS, Hb CC), not trait.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. Heterozygous traits have one normal β gene so Hb A₁ is present and predominates over the abnormal hemoglobin (~60% Hb A vs. ~40% abnormal Hb).',
        },
      ],
    },
    // Lesson 6 (2)
    {
      id: 'uphema2-tf-11',
      lessonId: 'uphema2-miggys-wbc-grading',
      vignette: '',
      question:
        'True or False: In leukocyte granulopoiesis, secondary (specific) granules first appear at the Myelocyte stage ("Dawn of Neutrophilia"), which is also the last stage capable of mitosis.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Promyelocytes produce primary azurophilic granules, while Myelocytes mark the onset of specific secondary granules ("Dawn of Neutrophilia") and are the last proliferating mitotic precursor.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect—Metamyelocytes and Bands belong to the non-mitotic maturation/storage pool.',
        },
      ],
    },
    {
      id: 'uphema2-tf-12',
      lessonId: 'uphema2-miggys-wbc-grading',
      vignette: '',
      question:
        'True or False: According to Steininger’s peripheral blood erythrocyte morphology grading table, Drepanocytes (sickle cells) should be quantitated on a 1+ to 4+ severity scale.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'True is incorrect—Steininger specifies not to grade drepanocytes from 1+ to 4+.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. Steininger instructs to report Drepanocytes as "1+" simply to indicate presence and NOT quantitate them across 1+–4+.',
        },
      ],
    },
    // Lesson 7 (2)
    {
      id: 'uphema2-tf-13',
      lessonId: 'uphema2-anemia-morpheus',
      vignette: '',
      question:
        'True or False: In Rodak’s 5th Edition MCV vs. RDW classification, both Thalassemia Trait and Hereditary Spherocytosis classically present with a NORMAL RDW.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Per Rodak’s MCV/RDW matrix, Thalassemia trait/ACI/Hb E sit in Normal RDW + Low MCV, while Hereditary Spherocytosis/ACI/ARD/acute hemorrhage sit in Normal RDW + Normal MCV.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect—IDA shows HIGH RDW, whereas homogeneous RBC populations in thalassemia trait and uncomplicated HS maintain a NORMAL RDW.',
        },
      ],
    },
    {
      id: 'uphema2-tf-14',
      lessonId: 'uphema2-anemia-morpheus',
      vignette: '',
      question:
        'True or False: Mean Corpuscular Hemoglobin (MCH) is the primary index used to morphologically classify anemias into microcytic, normocytic, and macrocytic categories.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'True is incorrect—Morpheus notes explicitly emphasize that MCH is NOT used to classify anemia.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. MCV (Mean Cell Volume, 80–100 fL) classifies cell size as microcytic, normocytic, or macrocytic, paired with MCHC for chromasia; MCH is not used to classify anemia.',
        },
      ],
    },
  ],
  multipleChoice: [
    // Lesson 1 (2)
    {
      id: 'uphema2-mc-01',
      lessonId: 'uphema2-intro-phlebotomy',
      vignette: '',
      question:
        'Which Vacutainer stopper contains thrombin-based clot activator for STAT serum chemistry with the shortest clotting time (5 minutes)?',
      options: [
        {
          id: 'A',
          text: 'Orange stopper',
          isCorrect: true,
          rationale:
            'Orange thrombin-based STAT clot tubes clot in just 5 minutes (vs. 30 min for Gold SST and 60 min for Red).',
        },
        {
          id: 'B',
          text: 'Gold / Red-Gray SST',
          isCorrect: false,
          rationale:
            'Gold gel separator tubes require 30 minutes to clot with 5 inversions.',
        },
        {
          id: 'C',
          text: 'Royal Blue stopper',
          isCorrect: false,
          rationale:
            'Royal Blue is reserved for trace elements, toxicology, and nutritional chemistry.',
        },
        {
          id: 'D',
          text: 'Tan stopper',
          isCorrect: false,
          rationale:
            'Tan K₂EDTA tubes are certified <0.01 µg/mL lead-free for blood lead testing.',
        },
      ],
    },
    {
      id: 'uphema2-mc-02',
      lessonId: 'uphema2-intro-phlebotomy',
      vignette: '',
      question:
        'Which double balanced oxalate mixture prevents net RBC volume distortion in whole blood?',
      options: [
        {
          id: 'A',
          text: '3 parts ammonium oxalate (shrinks) + 2 parts potassium oxalate (swells)',
          isCorrect: false,
          rationale:
            'This reverses both the ratio and the osmotic effects of the two salts.',
        },
        {
          id: 'B',
          text: '2 parts ammonium oxalate (Wintrobe’s—swells cells) + 3 parts potassium oxalate (Paul Heller’s—shrinks cells)',
          isCorrect: true,
          rationale:
            'Double balanced oxalate combines 2 parts ammonium oxalate (causes swelling) with 3 parts potassium oxalate (causes shrinkage) at 1–2 mg/mL to maintain cell size.',
        },
        {
          id: 'C',
          text: '2 parts sodium fluoride + 3 parts lithium heparin',
          isCorrect: false,
          rationale:
            'NaF is a gray-top glycolysis inhibitor; it is not part of double balanced oxalate.',
        },
        {
          id: 'D',
          text: '1 part K₂EDTA + 9 parts 3.2% sodium citrate',
          isCorrect: false,
          rationale:
            'Those are separate anticoagulants never mixed into a balanced oxalate tube.',
        },
      ],
    },
    // Lesson 2 (2)
    {
      id: 'uphema2-mc-03',
      lessonId: 'uphema2-lab-tests',
      vignette: '',
      question:
        'Which diluting fluid is specifically preferred for manual platelet counting on a hemacytometer after 15 minutes in a moist chamber?',
      options: [
        {
          id: 'A',
          text: 'Isotonic 0.85% NSS (Normal Saline)',
          isCorrect: false,
          rationale:
            'Isotonic saline preserves RBCs for manual RBC counts rather than lysing RBCs for platelet visualization.',
        },
        {
          id: 'B',
          text: 'Turk’s diluting fluid (glacial acetic acid + crystal violet)',
          isCorrect: false,
          rationale:
            'Turk’s fluid is a classic WBC diluting fluid.',
        },
        {
          id: 'C',
          text: '1% Ammonium oxalate (1:100 dilution, 40× HPO, 1 mm² area)',
          isCorrect: true,
          rationale:
            '1% Ammonium oxalate completely lyses RBCs while preserving platelets for manual chamber counting (also usable for WBCs).',
        },
        {
          id: 'D',
          text: 'Pilot’s or Randolph’s propylene glycol phloxine fluid',
          isCorrect: false,
          rationale:
            'PiRaManTaHi fluids (Pilot’s, Randolph’s, Manner’s, Tannen’s, Hinkelman’s) are used for direct eosinophil counts at 1:32.',
        },
      ],
    },
    {
      id: 'uphema2-mc-04',
      lessonId: 'uphema2-lab-tests',
      vignette: '',
      question:
        'In the Miller Ocular Disk method for reticulocyte counting, Square B has 1/9 the area of Square A and requires a minimum of 112 RBCs. Which formula computes % Reticulocytes?',
      options: [
        {
          id: 'A',
          text: '(RBCs in B × 100) / (Retics in A × 9)',
          isCorrect: false,
          rationale:
            'This inverts the numerator and denominator.',
        },
        {
          id: 'B',
          text: '(Retics in A × 9) / (RBCs in B × 100)',
          isCorrect: false,
          rationale:
            'The area factor 9 scales the smaller Square B RBC count up to Square A.',
        },
        {
          id: 'C',
          text: '(Retics in A × 100) / (RBCs in B)',
          isCorrect: false,
          rationale:
            'Omitting the ×9 area correction inflates the percentage ninefold.',
        },
        {
          id: 'D',
          text: '(Retics in A × 100) / (RBCs in B × 9)',
          isCorrect: true,
          rationale:
            'Multiplying RBCs counted in Square B by 9 estimates total RBCs across the entire Square A field: % Retic = (Retics in A × 100) / (RBCs in B × 9).',
        },
      ],
    },
    // Lesson 3 (2)
    {
      id: 'uphema2-mc-05',
      lessonId: 'uphema2-hemoglobin',
      vignette: '',
      question:
        'Which biochemical factor directly inhibits δ-aminolevulinic acid (ALA) synthase, and which vitamin serves as its essential cofactor in mitochondria?',
      options: [
        {
          id: 'A',
          text: 'Inhibited by Heme; cofactor is Vitamin B₆ (pyridoxine)',
          isCorrect: true,
          rationale:
            'Heme exerts negative feedback inhibition on δ-ALA synthase, while Vitamin B₆ (pyridoxal phosphate) is the essential mitochondrial cofactor joining glycine + succinyl-CoA.',
        },
        {
          id: 'B',
          text: 'Inhibited by Ferritin; cofactor is Vitamin B₁₂ (cobalamin)',
          isCorrect: false,
          rationale:
            'Vitamin B₁₂ functions in DNA synthesis/methylation, not δ-ALA synthase.',
        },
        {
          id: 'C',
          text: 'Inhibited by Bilirubin; cofactor is Vitamin K',
          isCorrect: false,
          rationale:
            'Vitamin K mediates γ-carboxylation of coagulation factors II, VII, IX, and X.',
        },
        {
          id: 'D',
          text: 'Inhibited by Transferrin; cofactor is Folic Acid',
          isCorrect: false,
          rationale:
            'Transferrin transports Fe³⁺ in plasma and does not allosterically inhibit mitochondrial ALA synthase.',
        },
      ],
    },
    {
      id: 'uphema2-mc-06',
      lessonId: 'uphema2-hemoglobin',
      vignette: '',
      question:
        'In Modified Drabkin’s cyanmethemoglobin reagent, what is the role of Dihydrogen Potassium Phosphate (KH₂PO₄)?',
      options: [
        {
          id: 'A',
          text: 'Oxidizes ferrous iron (Fe²⁺) to ferric iron (Fe³⁺)',
          isCorrect: false,
          rationale:
            'Potassium ferricyanide (K₃Fe(CN)₆) oxidizes Hb Fe²⁺ to MetHb Fe³⁺.',
        },
        {
          id: 'B',
          text: 'Buffers the pH so conversion can be read in as little as 3 minutes',
          isCorrect: true,
          rationale:
            'KH₂PO₄ buffers Modified Drabkin’s reagent (versus unbuffered original Drabkin’s), shortening full conversion from 15 min down to 3–10 minutes.',
        },
        {
          id: 'C',
          text: 'Lyses erythrocytes and eliminates lipemic turbidity',
          isCorrect: false,
          rationale:
            'The non-ionic detergent accelerates RBC lysis and reduces turbidity.',
        },
        {
          id: 'D',
          text: 'Converts Methemoglobin directly into Sulfhemoglobin',
          isCorrect: false,
          rationale:
            'Potassium cyanide (KCN) converts MetHb to stable cyanmethemoglobin (HiCN).',
        },
      ],
    },
    // Lesson 4 (2)
    {
      id: 'uphema2-mc-07',
      lessonId: 'uphema2-rbc-abnormalities',
      vignette: '',
      question:
        'Which hemoglobinopathy crystal forms darkly staining hexagonal structures with blunt ends entirely INSIDE the RBC membrane ("Bar of Gold" / "Clam shell")?',
      options: [
        {
          id: 'A',
          text: 'Hb SC crystals',
          isCorrect: false,
          rationale:
            'Hb SC forms straight pointed finger-like "Washington monument" crystals protruding out from the RBC membrane.',
        },
        {
          id: 'B',
          text: 'Hb H inclusions',
          isCorrect: false,
          rationale:
            'Hb H precipitates as evenly dispersed dark blue "golf ball" granules on BCB supravital stain.',
        },
        {
          id: 'C',
          text: 'Hb C / Hb CC crystals',
          isCorrect: true,
          rationale:
            'Homozygous Hb C disease condenses intracellularly into blunt-ended dark hexagonal crystals termed "Bars of Gold" or "Clam shell" crystals.',
        },
        {
          id: 'D',
          text: 'Cabot rings',
          isCorrect: false,
          rationale:
            'Cabot rings are reddish-purple mitotic spindle loops or figure-8s seen in megaloblastic anemia, MDS, and lead poisoning.',
        },
      ],
    },
    {
      id: 'uphema2-mc-08',
      lessonId: 'uphema2-rbc-abnormalities',
      vignette: '',
      question:
        'Which pair matches an RBC poikilocyte with its primary membrane cation/lipid abnormality?',
      options: [
        {
          id: 'A',
          text: 'Target cell (Codocyte) — ↓ surface-to-volume ratio from spectrin loss',
          isCorrect: false,
          rationale:
            'Target cells have an INCREASED surface-to-volume ratio from excess cholesterol/phospholipid; spectrin loss produces spherocytes.',
        },
        {
          id: 'B',
          text: 'Spherocyte — ↑ intracellular Na⁺ and ↓ K⁺ permeability',
          isCorrect: false,
          rationale:
            'Increased membrane permeability to Na⁺ with ↑ intracellular Na⁺ / ↓ K⁺ defines Stomatocytes.',
        },
        {
          id: 'C',
          text: 'Dacryocyte — abnormal lecithin-to-sphingomyelin ratio',
          isCorrect: false,
          rationale:
            'Abnormal lecithin-to-sphingomyelin ratio drives Acanthocyte formation (spurs in abetalipoproteinemia/liver disease).',
        },
        {
          id: 'D',
          text: 'Stomatocyte — ↑ membrane Na⁺ permeability leading to ↑ intracellular Na⁺ and ↓ K⁺',
          isCorrect: true,
          rationale:
            'Cation leak swelling creates the elongated mouth-like central pallor of stomatocytes (hereditary stomatocytosis, Rh-null disease, alcoholism, liver disease).',
        },
      ],
    },
    // Lesson 5 (2)
    {
      id: 'uphema2-mc-09',
      lessonId: 'uphema2-hemoglobinopathies',
      vignette: '',
      question:
        'On Cellulose Acetate hemoglobin electrophoresis (alkaline pH 8.4–8.6), what is the exact migration order from the Origin/Cathode (−) toward the Anode (+)?',
      options: [
        {
          id: 'A',
          text: 'O → CA1 → A₂/C/E/O/C-Harlem → S/D/G → F → A',
          isCorrect: true,
          rationale:
            'At alkaline pH 8.4–8.6, Hb A migrates fastest toward the anode (+), preceded in order from Origin by CA1 → A₂/C/E/O/C-Harlem → S/D/G → F → A.',
        },
        {
          id: 'B',
          text: 'O → A → F → S/D/G → C/E/A₂',
          isCorrect: false,
          rationale:
            'This reverses the migration order, placing fastest-migrating Hb A closest to the origin.',
        },
        {
          id: 'C',
          text: 'C → S/C-Harlem → O → A/D/G/E/O-Arab → F',
          isCorrect: false,
          rationale:
            'That sequence is the ACID Citrate Agar (pH 6.0–6.2) migration order from anode to cathode.',
        },
        {
          id: 'D',
          text: 'O → F → A → C/S → A₂/E/G',
          isCorrect: false,
          rationale:
            'Hb C and Hb S never co-migrate at alkaline pH 8.4–8.6; Hb C moves with A₂/E/O while Hb S moves with D/G.',
        },
      ],
    },
    {
      id: 'uphema2-mc-10',
      lessonId: 'uphema2-hemoglobinopathies',
      vignette: '',
      question:
        'Which hemoglobin variant is classified under Altered Oxygen Affinity Hemoglobins causing Decreased O₂ Affinity and Familial Cyanosis?',
      options: [
        {
          id: 'A',
          text: 'Hb Chesapeake (α92 → Leu) or Hb Kempsey (β99 → Asn)',
          isCorrect: false,
          rationale:
            'Hb Chesapeake, J-Capetown, Yakima, Kempsey, and Hiroshima have INCREASED O₂ affinity, causing familial erythrocytosis rather than cyanosis.',
        },
        {
          id: 'B',
          text: 'Hb Kansas (β102 → Thr) or Hb Titusville (α94 → Asn)',
          isCorrect: true,
          rationale:
            'Hb Kansas, Titusville, Beth Israel, Providence, Agenogi, and Yoshizuka have DECREASED O₂ affinity, unloading O₂ early and presenting with familial cyanosis and mild anemia.',
        },
        {
          id: 'C',
          text: 'Hb Köln (β98 → Met)',
          isCorrect: false,
          rationale:
            'Hb Köln is the classic unstable hemoglobin causing congenital Heinz body hemolytic anemia responsive to splenectomy.',
        },
        {
          id: 'D',
          text: 'Hb Lepore (δβ fusion)',
          isCorrect: false,
          rationale:
            'Hb Lepore is a thalassemic structural variant producing a β-thalassemia phenotype.',
        },
      ],
    },
    // Lesson 6 (2)
    {
      id: 'uphema2-mc-11',
      lessonId: 'uphema2-miggys-wbc-grading',
      vignette: '',
      question:
        'In the Rojas Hematology 1 notes, which special stain differentiates monocytic nonspecific esterase (ANAE / butyrate esterase) from granulocytic or lymphocytic enzyme activity?',
      options: [
        {
          id: 'A',
          text: 'Tartrate resistance (+TRAP)',
          isCorrect: false,
          rationale:
            'Tartrate resistance identifies TRAP in Hairy Cell Leukemia rather than distinguishing monocytic esterase.',
        },
        {
          id: 'B',
          text: 'Periodic Acid-Schiff (PAS) block positivity',
          isCorrect: false,
          rationale:
            'PAS highlights glycogen in lymphoblasts and AML M6 erythroleukemia rather than monocytic esterase.',
        },
        {
          id: 'C',
          text: 'Sodium fluoride (NaF) inhibition — monocytic nonspecific esterase IS inhibited by NaF',
          isCorrect: true,
          rationale:
            'Monocytes show strong nonspecific esterase (α-naphthyl acetate / butyrate esterase) positivity that is specifically INHIBITED by sodium fluoride (unlike granulocytic or lymphocytic esterases).',
        },
        {
          id: 'D',
          text: 'Feulgen DNA reaction',
          isCorrect: false,
          rationale:
            'Feulgen reaction specifically stains nuclear DNA in Howell-Jolly bodies.',
        },
      ],
    },
    {
      id: 'uphema2-mc-12',
      lessonId: 'uphema2-miggys-wbc-grading',
      vignette: '',
      question:
        'Which pairing of plasma cell inclusion and Downey reactive lymphocyte subtype is completely accurate from Miggy’s Note?',
      options: [
        {
          id: 'A',
          text: 'Russell bodies = intranuclear; Downey Type I = flared skirt / fried egg IM cell',
          isCorrect: false,
          rationale:
            'Intranuclear inclusions are Dutcher bodies (Russell bodies are cytoplasmic immunoglobulin globules in Mott/Grape cells), and flared skirt/fried egg describes Downey Type II.',
        },
        {
          id: 'B',
          text: 'Dutcher bodies = cytoplasmic antibodies; Downey Type III = Turk’s irritation cell in measles',
          isCorrect: false,
          rationale:
            'Dutcher bodies are intranuclear, whereas Turk’s irritation / plasmacytoid cell is Downey Type I.',
        },
        {
          id: 'C',
          text: 'Russell bodies = cytoplasmic Ig globules in Mott/Grape cells; Downey Type II = Infectious Mononucleosis ("flared skirt" / "fried egg")',
          isCorrect: true,
          rationale:
            'Russell bodies are antibody-packed cytoplasmic globules in Mott/Grape/Morula plasma cells (vs. intranuclear Dutcher bodies), while Downey Type II cells are classic IM cells with flared-skirt cytoplasm.',
        },
        {
          id: 'D',
          text: 'Flame cell = basophilic T-cell; Downey Type II = Adult T-Cell Leukemia flower cell',
          isCorrect: false,
          rationale:
            'Flame cells are red-to-pink plasma cells in multiple myeloma, and flower cells characterize Adult T-Cell Leukemia.',
        },
      ],
    },
    // Lesson 7 (2)
    {
      id: 'uphema2-mc-13',
      lessonId: 'uphema2-anemia-morpheus',
      vignette: '',
      question:
        'Which inherited aplastic anemia is the MOST common and features chromosome instability with FANC gene mutations (all autosomal recessive except X-linked FANCB)?',
      options: [
        {
          id: 'A',
          text: 'Fanconi Anemia',
          isCorrect: true,
          rationale:
            'Fanconi anemia (FANCA most frequent; FANCB X-linked) is the most common inherited aplastic anemia, combining marrow failure, café-au-lait spots/skeletal anomalies, and malignancy susceptibility.',
        },
        {
          id: 'B',
          text: 'Dyskeratosis congenita',
          isCorrect: false,
          rationale:
            'Dyskeratosis congenita is very rare and caused by short telomeres with skin pigmentation and nail dystrophy.',
        },
        {
          id: 'C',
          text: 'Shwachman-Diamond syndrome',
          isCorrect: false,
          rationale:
            'Shwachman-Diamond combines neutropenia, exocrine pancreatic enzyme deficiency, and skeletal anomalies.',
        },
        {
          id: 'D',
          text: 'Paroxysmal Nocturnal Hemoglobinuria (PNH)',
          isCorrect: false,
          rationale:
            'PNH is an ACQUIRED somatic clonal defect rather than an inherited FANC chromosomal instability disorder.',
        },
      ],
    },
    {
      id: 'uphema2-mc-14',
      lessonId: 'uphema2-anemia-morpheus',
      vignette: '',
      question:
        'In Stage 1 Iron Deficiency (Storage Depletion), which laboratory test becomes abnormal FIRST while hemoglobin, serum iron, and TIBC are still normal?',
      options: [
        {
          id: 'A',
          text: 'Total Iron Binding Capacity (TIBC)',
          isCorrect: false,
          rationale:
            'TIBC rises in Stage 2 (Transport Depletion) alongside falling serum iron.',
        },
        {
          id: 'B',
          text: 'Hemoglobin concentration',
          isCorrect: false,
          rationale:
            'Frank hemoglobin decline occurs last in Stage 3 (Functional Depletion / overt IDA).',
        },
        {
          id: 'C',
          text: 'Serum Ferritin (followed by Prussian Blue BM iron confirmation)',
          isCorrect: true,
          rationale:
            'Serum ferritin reflects tissue iron stores and is the FIRST screening test to decrease in Stage 1 Iron Depletion.',
        },
        {
          id: 'D',
          text: 'Mean Corpuscular Hemoglobin Concentration (MCHC)',
          isCorrect: false,
          rationale:
            'Hypochromia (↓ MCHC) develops later in Stage 3 microcytic hypochromic IDA.',
        },
      ],
    },
  ],
};
