import type { SubjectModule } from '../types';

export const hematologySubject: SubjectModule = {
  meta: {
    id: 'hematology',
    name: 'Hematology 1',
    shortCode: 'HEMA1',
    tagline: 'Erythropoiesis, RBC morphometry, anemia classification, and hemostasis pathways.',
    accent: 'crimson',
    examFocus: 'MCV/MCHC/RDW calculations, iron studies vs. thalassemia vs. megaloblastic anemia, and PT/aPTT mixing studies.',
  },
  lessons: [
    {
      id: 'hema1-erythropoiesis-indices',
      title: 'Erythropoiesis, RBC Indices & Smear Morphology',
      estimatedMinutes: 15,
      feynmanSummary:
        'Think of red blood cells as delivery trucks carrying oxygen packed in hemoglobin. Complete blood count indices measure truck size (MCV), how much hemoglobin sits inside each truck (MCH), how concentrated that cargo is (MCHC), and whether all the trucks look the same size (RDW).',
      labPrinciple:
        'Wintrobe indices: MCV (fL) = (Hct % × 10) / RBC (×10¹²/L), ref 80–100 fL; MCH (pg) = (Hb g/dL × 10) / RBC, ref 27–31 pg; MCHC (g/dL) = (Hb / Hct) × 100, ref 32–36 g/dL. Rule of Three (normocytic, normochromic): RBC × 3 ≈ Hb, and Hb × 3 ≈ Hct ± 3%. Corrected Reticulocyte Count (CRC) = Retic % × (Patient Hct / 45).',
      clinicalCorrelation:
        'MCHC > 36 g/dL signals either true spherocytosis (loss of membrane surface area) or an analytical artifact such as cold agglutinins (falsely low RBC, falsely elevated MCV and MCHC—resolved by warming sample to 37°C) or lipemia/hemolysis (falsely high Hb). Elevated RDW indicates anisocytosis, often an early marker of iron deficiency or mixed nutritional deficiency.',
      visualSimId: 'rbc-coagulation',
      visualPreset: 'rbc-morphometry',
      highYieldPearls: [
        'Maturation sequence: Pronormoblast → Basophilic → Polychromatic (first hemoglobin synthesis) → Orthochromatic (nucleus extruded) → Reticulocyte (polychromasia on Wright stain, RNA network on New Methylene Blue) → Mature Erythrocyte.',
        'Rule of Three fails in microcytic/hypochromic anemias, macrocytosis, or lipemia/cold agglutinins.',
        'Reticulocyte Production Index (RPI) = CRC / maturation factor; RPI < 2 indicates hypoproliferative marrow, while RPI ≥ 3 reflects appropriate marrow compensation.',
        'Howell-Jolly bodies (DNA nuclear remnants) indicate hyposplenism/asplenia; basophilic stippling (precipitated RNA) occurs in lead poisoning and thalassemia.',
      ],
    },
    {
      id: 'hema1-anemias-hemoglobinopathies',
      title: 'Microcytic vs. Macrocytic Anemias & Hemoglobinopathies',
      estimatedMinutes: 18,
      feynmanSummary:
        'Anemia falls into size buckets: small pale cells happen when you lack iron, globin chains, or heme (microcytic), while oversized cells happen when DNA synthesis stalls so the cytoplasm keeps growing before the cell can divide (macrocytic). Iron panels and hemoglobin electrophoresis separate look-alikes.',
      labPrinciple:
        'Microcytic anemias (MCV < 80 fL): Iron Deficiency Anemia (IDA: ↓ ferritin, ↑ TIBC, ↓ serum iron, ↑ RDW), Anemia of Chronic Disease (ACD: normal/↑ ferritin, ↓ TIBC, ↓ serum iron via hepcidin), Thalassemia trait (normal/↑ RBC count, Mentzer index MCV/RBC < 13, normal RDW, ↑ HbA2 in β-thal minor), and Sideroblastic anemia (ringed sideroblasts, ↑ ferritin/iron). Macrocytic anemias (MCV > 100 fL): Megaloblastic (vitamin B12 or folate deficiency; hypersegmented neutrophils ≥ 6 lobes, oval macrocytes, ↑ LDH/indirect bilirubin from ineffective erythropoiesis) vs. non-megaloblastic (liver disease, alcoholism, reticulocytosis).',
      clinicalCorrelation:
        'Mentzer Index (MCV / RBC) < 13 favors β-thalassemia minor (microcytic erythrocytosis), whereas > 13 favors IDA. On alkaline cellulose acetate electrophoresis (pH 8.4–8.6), migration from anode (+) to cathode (-) follows "C-S-F-A" slow-to-fast: HbC/E/O-Arab/A2 (slowest), HbS/D/G, HbF, HbA (fastest). Citrate agar (pH 6.0–6.2) separates HbS from HbD/G and HbC from HbE/O-Arab.',
      visualSimId: 'rbc-coagulation',
      visualPreset: 'hemoglobinopathy',
      highYieldPearls: [
        'Serum ferritin is the single best screening test for total body iron stores (but is also an acute-phase reactant!).',
        'Differentiate B12 vs. Folate deficiency with metabolites: Methylmalonic acid (MMA) and homocysteine are both elevated in B12 deficiency, whereas only homocysteine rises in folate deficiency.',
        'Alkaline electrophoresis (pH 8.6): "A Fast Car" — HbA fastest toward anode, then F, then S, then C near cathode.',
        'Target cells (codocytes) appear in hemoglobinopathies (HbC, HbS, thalassemia), liver disease, and post-splenectomy.',
      ],
    },
    {
      id: 'hema1-hemostasis-coagulation',
      title: 'Hemostasis & Coagulation Cascade',
      estimatedMinutes: 17,
      feynmanSummary:
        'Stopping bleeding takes two rapid waves: first, platelets plug the hole (primary hemostasis); second, soluble clotting factors weave a fibrin mesh to lock the plug down (secondary hemostasis). Lab tests time each branch separately to pinpoint exactly which factor or inhibitor is failing.',
      labPrinciple:
        'Extrinsic pathway (Factor VII + Tissue Factor) → assessed by Prothrombin Time (PT/INR). Intrinsic pathway (Factors XII, XI, IX, VIII) → assessed by activated Partial Thromboplastin Time (aPTT). Common pathway (Factors X, V, II [prothrombin], I [fibrinogen]) → prolongs BOTH PT and aPTT. Thrombin Time (TT) isolates fibrinogen-to-fibrin conversion (prolonged by heparin, hypofibrinogenemia, or FDPs/D-dimer).',
      clinicalCorrelation:
        'In a 1:1 mixing study (patient plasma + normal pooled plasma), correction of a prolonged PT or aPTT indicates a factor deficiency (e.g., Hemophilia A [VIII], Hemophilia B [IX], Vitamin K deficiency [II, VII, IX, X]). Failure to correct—especially after 1–2 h incubation at 37°C—indicates a circulating inhibitor (e.g., Factor VIII autoantibody or Lupus Anticoagulant, confirmed with DRVVT/phospholipid neutralization). Sodium citrate (3.2%, light-blue top) requires an exact 9:1 blood-to-anticoagulant ratio.',
      visualSimId: 'rbc-coagulation',
      visualPreset: 'coagulation-cascade',
      highYieldPearls: [
        'Underfilled light-blue citrate tubes (excess citrate relative to plasma) falsely prolong PT and aPTT; polycythemia (Hct > 55%) requires citrate volume adjustment.',
        'Factor VII has the shortest half-life (~4–6 h), so PT prolongs first in early liver disease or warfarin initiation.',
        'Factor XII, prekallikrein, and HMWK markedly prolong aPTT without causing clinical bleeding.',
        'DIC hallmark: ↑ PT, ↑ aPTT, ↓ fibrinogen, ↑ D-dimer, ↓ platelets, and schistocytes on peripheral blood smear.',
      ],
    },
  ],
  flashcards: [
    {
      id: 'hema1-fc-01',
      lessonId: 'hema1-erythropoiesis-indices',
      front: 'A patient has RBC = 2.50 × 10¹²/L, Hb = 10.0 g/dL, and Hct = 30.0%. Calculate MCV, MCH, and MCHC.',
      back: 'MCV = (30 × 10) / 2.5 = 120 fL (macrocytic); MCH = (10 × 10) / 2.5 = 40 pg; MCHC = (10 / 30) × 100 = 33.3 g/dL (normochromic).',
      mnemonic: 'MCV = Hct×10/RBC; MCH = Hb×10/RBC; MCHC = (Hb/Hct)×100.',
      tags: ['rbc-indices', 'calculations', 'wintrobe'],
    },
    {
      id: 'hema1-fc-02',
      lessonId: 'hema1-erythropoiesis-indices',
      front: 'Why does a cold agglutinin produce an MCHC > 38 g/dL on an automated hematology analyzer, and how do you correct it?',
      back: 'Clumped RBCs are counted as single large events, falsely lowering the RBC count and raising MCV while leaving Hb accurate—producing an impossible MCHC > 36–38 g/dL. Warming the EDTA tube at 37°C for 15–30 minutes disperses the agglutinates.',
      tags: ['cold-agglutinin', 'cbc-artifacts', 'mchc'],
    },
    {
      id: 'hema1-fc-03',
      lessonId: 'hema1-erythropoiesis-indices',
      front: 'Which RBC maturation stage first shows visible hemoglobin synthesis, and which stain demonstrates reticulocytes?',
      back: 'The polychromatic normoblast (polychromatophilic rubricyte) first synthesizes visible pink hemoglobin alongside blue RNA. Reticulocytes require a supravital stain (New Methylene Blue) to precipitate residual ribosomal RNA.',
      tags: ['erythropoiesis', 'stains', 'reticulocyte'],
    },
    {
      id: 'hema1-fc-04',
      lessonId: 'hema1-erythropoiesis-indices',
      front: 'What is the diagnostic significance of Howell-Jolly bodies versus basophilic stippling on a Wright-stained smear?',
      back: 'Howell-Jolly bodies are round basophilic DNA nuclear remnants cleared by a functioning spleen (seen in splenectomy/functional asplenia). Basophilic stippling represents precipitated ribosomal RNA seen in lead poisoning, thalassemia, and sideroblastic anemia.',
      tags: ['rbc-inclusions', 'morphology'],
    },
    {
      id: 'hema1-fc-05',
      lessonId: 'hema1-anemias-hemoglobinopathies',
      front: 'How do serum ferritin, TIBC, and Mentzer index (MCV/RBC) distinguish Iron Deficiency Anemia from β-Thalassemia Minor?',
      back: 'IDA shows low ferritin, high TIBC, high RDW, and Mentzer index > 13. β-Thalassemia minor shows normal/elevated ferritin, normal TIBC, normal RDW, elevated RBC count, Mentzer index < 13, and ↑ HbA2 (>3.5%).',
      mnemonic: 'Mentzer < 13 = Thalassemia; > 13 = Iron Deficiency.',
      tags: ['microcytic-anemia', 'iron-studies', 'thalassemia'],
    },
    {
      id: 'hema1-fc-06',
      lessonId: 'hema1-anemias-hemoglobinopathies',
      front: 'How do methylmalonic acid (MMA) and homocysteine levels distinguish Vitamin B12 deficiency from Folate deficiency?',
      back: 'Both B12 and folate deficiency elevate homocysteine, but only Vitamin B12 deficiency elevates methylmalonic acid (MMA) because B12 is the sole cofactor for methylmalonyl-CoA mutase.',
      mnemonic: 'B12 = Both MMA & homocysteine high; Folate = normal MMA.',
      tags: ['megaloblastic-anemia', 'b12', 'folate'],
    },
    {
      id: 'hema1-fc-07',
      lessonId: 'hema1-anemias-hemoglobinopathies',
      front: 'Order the major hemoglobins from anode (+) to cathode (-) on alkaline cellulose acetate electrophoresis (pH 8.6), and identify comigrating variants.',
      back: 'Fastest (anode) to slowest (cathode): HbA → HbF → HbS (comigrates with D & G) → HbC (comigrates with A2, E, & O-Arab). Citrate agar (pH 6.2) resolves comigrating bands.',
      mnemonic: 'Anode to Cathode: A-F-S-C ("All Fast Runners Slow at Cathode").',
      tags: ['electrophoresis', 'hemoglobinopathy'],
    },
    {
      id: 'hema1-fc-08',
      lessonId: 'hema1-hemostasis-coagulation',
      front: 'Which coagulation factors are Vitamin K-dependent, and which pathway test prolongs first on warfarin therapy?',
      back: 'Factors II, VII, IX, and X (plus Proteins C and S). PT/INR prolongs first because Factor VII (extrinsic pathway) has the shortest plasma half-life (~4–6 hours).',
      mnemonic: '1972: Factors X, IX, VII, II (+ Proteins C & S).',
      tags: ['coagulation', 'vitamin-k', 'pt-inr'],
    },
    {
      id: 'hema1-fc-09',
      lessonId: 'hema1-hemostasis-coagulation',
      front: 'How do you interpret a 1:1 aPTT mixing study that corrects immediately versus one that fails to correct?',
      back: 'Immediate and sustained correction indicates a coagulation factor deficiency (normal pooled plasma supplies ≥50% factor activity). Failure to correct indicates a circulating inhibitor (e.g., lupus anticoagulant or Factor VIII antibody).',
      tags: ['mixing-study', 'aptt', 'inhibitors'],
    },
    {
      id: 'hema1-fc-10',
      lessonId: 'hema1-hemostasis-coagulation',
      front: 'What is the required blood-to-citrate ratio in a light-blue top tube, and what happens if the tube is underfilled?',
      back: '9:1 blood to 3.2% sodium citrate. An underfilled tube leaves excess unbound citrate in the plasma, which binds reagent calcium during testing and falsely prolongs PT and aPTT.',
      tags: ['preanalytical', 'coagulation', 'specimen-rejection'],
    },
  ],
  mcqs: [
    {
      id: 'hema1-q-01',
      lessonId: 'hema1-erythropoiesis-indices',
      vignette:
        'A routine CBC on a 64-year-old man with Raynaud phenomenon shows an unusually high MCHC and markedly reduced RBC count. Examination of the EDTA tube shows visible fine clumping along the tube wall at room temperature.',
      labValues: [
        { label: 'WBC', value: '7.4 × 10⁹/L', refRange: '4.5–11.0 × 10⁹/L', flag: 'N' },
        { label: 'RBC', value: '2.10 × 10¹²/L', refRange: '4.50–5.90 × 10¹²/L', flag: 'L' },
        { label: 'Hemoglobin', value: '12.6 g/dL', refRange: '13.5–17.5 g/dL', flag: 'L' },
        { label: 'Hematocrit', value: '24.8%', refRange: '41.0–50.0%', flag: 'L' },
        { label: 'MCV', value: '118.1 fL', refRange: '80.0–100.0 fL', flag: 'H' },
        { label: 'MCHC', value: '50.8 g/dL', refRange: '32.0–36.0 g/dL', flag: 'H' },
      ],
      question: 'Which corrective step should the technologist take before releasing these CBC results?',
      options: [
        {
          id: 'A',
          text: 'Warm the EDTA specimen at 37°C for 15–30 minutes and re-analyze immediately.',
          isCorrect: true,
          rationale:
            'An MCHC > 36–38 g/dL with elevated MCV and low RBC count indicates a cold agglutinin. Warming the sample to 37°C dissociates IgM autoagglutinins so the analyzer counts individual erythrocytes accurately.',
        },
        {
          id: 'B',
          text: 'Dilute the sample 1:2 with saline and multiply all parameters by 2.',
          isCorrect: false,
          rationale:
            'Saline dilution at room temperature will not dissociate temperature-dependent IgM cold agglutinins and is inappropriate for resolving MCHC agglutination artifacts.',
        },
        {
          id: 'C',
          text: 'Reject the specimen as clotted and request a heparinized green-top tube.',
          isCorrect: false,
          rationale:
            'Cold agglutinins are reversible antibody-mediated RBC agglutinates, not fibrin clots, and heparin is unsuitable for standard CBC morphology.',
        },
        {
          id: 'D',
          text: 'Release the results with a comment for megaloblastic anemia.',
          isCorrect: false,
          rationale:
            'The MCV of 118.1 fL is a spurious result of doublets/triplets passing through the aperture, as proven by the physiologically impossible MCHC of 50.8 g/dL.',
        },
      ],
    },
    {
      id: 'hema1-q-02',
      lessonId: 'hema1-anemias-hemoglobinopathies',
      vignette:
        'A 24-year-old woman of Mediterranean ancestry undergoes a pre-employment physical. She is asymptomatic, and her peripheral smear shows target cells and mild microcytosis with basophilic stippling.',
      labValues: [
        { label: 'RBC', value: '5.85 × 10¹²/L', refRange: '4.00–5.20 × 10¹²/L', flag: 'H' },
        { label: 'Hemoglobin', value: '11.4 g/dL', refRange: '12.0–15.5 g/dL', flag: 'L' },
        { label: 'MCV', value: '63.0 fL', refRange: '80.0–100.0 fL', flag: 'L' },
        { label: 'RDW', value: '13.2%', refRange: '11.5–14.5%', flag: 'N' },
        { label: 'Serum Ferritin', value: '95 ng/mL', refRange: '15–150 ng/mL', flag: 'N' },
      ],
      question: 'Which confirmatory test is most likely to establish the diagnosis?',
      options: [
        {
          id: 'A',
          text: 'Serum methylmalonic acid and homocysteine levels.',
          isCorrect: false,
          rationale:
            'MMA and homocysteine evaluate macrocytic (megaloblastic) B12/folate anemias, not microcytic anemias with MCV 63.0 fL.',
        },
        {
          id: 'B',
          text: 'Oral iron supplementation trial followed by reticulocyte count in 7 days.',
          isCorrect: false,
          rationale:
            'Serum ferritin is normal (95 ng/mL), ruling out iron deficiency; empirical iron therapy can worsen iron overload in thalassemia patients.',
        },
        {
          id: 'C',
          text: 'Hemoglobin electrophoresis / HPLC demonstrating elevated HbA2 (>3.5%).',
          isCorrect: true,
          rationale:
            'Microcytosis with erythrocytosis (Mentzer index = 63 / 5.85 = 10.8 < 13), normal RDW, normal ferritin, and target cells strongly indicate β-thalassemia minor, confirmed by elevated HbA2.',
        },
        {
          id: 'D',
          text: 'Direct antiglobulin test (DAT) with polyspecific anti-IgG and anti-C3d.',
          isCorrect: false,
          rationale:
            'DAT evaluates immune-mediated hemolytic anemias, which typically present with normocytic or macrocytic reticulocytosis rather than microcytic erythrocytosis.',
        },
      ],
    },
    {
      id: 'hema1-q-03',
      lessonId: 'hema1-anemias-hemoglobinopathies',
      vignette:
        'A 68-year-old vegan man presents with progressive fatigue, paresthesias in both feet, and glossitis. His peripheral blood smear shows oval macrocytes and neutrophils with six or more nuclear lobes.',
      labValues: [
        { label: 'Hemoglobin', value: '8.2 g/dL', refRange: '13.5–17.5 g/dL', flag: 'L' },
        { label: 'MCV', value: '119.0 fL', refRange: '80.0–100.0 fL', flag: 'H' },
        { label: 'Reticulocytes', value: '0.4%', refRange: '0.5–2.0%', flag: 'L' },
        { label: 'LD (Lactate Dehydrogenase)', value: '1,120 U/L', refRange: '120–246 U/L', flag: 'H' },
        { label: 'Methylmalonic Acid (MMA)', value: '1,450 nmol/L', refRange: '70–270 nmol/L', flag: 'H' },
      ],
      question: 'Which deficiency explains both the hematologic picture and neurologic symptoms?',
      options: [
        {
          id: 'A',
          text: 'Folate (Vitamin B9) deficiency',
          isCorrect: false,
          rationale:
            'Folate deficiency produces identical megaloblastic marrow and hypersegmented neutrophils, but MMA remains normal and neurologic paresthesias do not occur.',
        },
        {
          id: 'B',
          text: 'Vitamin B12 (Cobalamin) deficiency',
          isCorrect: true,
          rationale:
            'Macrocytic anemia with hypersegmented neutrophils, ineffective erythropoiesis (high LD, low reticulocytes), neuropathy (subacute combined degeneration), and elevated MMA are classic for Vitamin B12 deficiency.',
        },
        {
          id: 'C',
          text: 'Sideroblastic anemia',
          isCorrect: false,
          rationale:
            'Sideroblastic anemia typically presents as a microcytic or dimorphic anemia with ringed sideroblasts and elevated iron/ferritin, not elevated MMA.',
        },
        {
          id: 'D',
          text: 'Anemia of chronic inflammation',
          isCorrect: false,
          rationale:
            'Anemia of chronic disease is normocytic-to-microcytic with low TIBC and normal/elevated ferritin, without megaloblastic changes or elevated MMA.',
        },
      ],
    },
    {
      id: 'hema1-q-04',
      lessonId: 'hema1-hemostasis-coagulation',
      vignette:
        'A 9-year-old boy develops prolonged bleeding and a painful knee hemarthrosis after minor playground trauma. Coagulation workup includes a 1:1 mixing study with normal pooled plasma.',
      labValues: [
        { label: 'Platelet Count', value: '265 × 10⁹/L', refRange: '150–400 × 10⁹/L', flag: 'N' },
        { label: 'PT', value: '11.4 s', refRange: '10.0–13.0 s', flag: 'N' },
        { label: 'aPTT (initial)', value: '68.5 s', refRange: '25.0–35.0 s', flag: 'H' },
        { label: 'aPTT (1:1 Mix, immediate)', value: '31.2 s', refRange: '25.0–35.0 s', flag: 'N' },
        { label: 'Thrombin Time', value: '15.0 s', refRange: '13.0–18.0 s', flag: 'N' },
      ],
      question: 'Which coagulation abnormality is most consistent with these results?',
      options: [
        {
          id: 'A',
          text: 'Unfractionated heparin contamination',
          isCorrect: false,
          rationale:
            'Heparin markedly prolongs Thrombin Time (and usually fails to correct in a 1:1 mix), whereas here Thrombin Time is normal and the mix corrects completely.',
        },
        {
          id: 'B',
          text: 'Factor VII deficiency',
          isCorrect: false,
          rationale:
            'Factor VII deficiency belongs to the extrinsic pathway and causes an isolated prolonged PT with a normal aPTT.',
        },
        {
          id: 'C',
          text: 'Lupus anticoagulant inhibitor',
          isCorrect: false,
          rationale:
            'Lupus anticoagulant causes a prolonged aPTT that fails to correct on a 1:1 mixing study and typically predisposes to thrombosis rather than hemarthrosis.',
        },
        {
          id: 'D',
          text: 'Intrinsic pathway factor deficiency (e.g., Factor VIII or IX)',
          isCorrect: true,
          rationale:
            'Isolated prolongation of aPTT with normal PT, normal platelets, and complete correction on 1:1 mixing with normal pooled plasma indicates an intrinsic factor deficiency (Hemophilia A [VIII] or B [IX] given the hemarthrosis).',
        },
      ],
    },
    {
      id: 'hema1-q-05',
      lessonId: 'hema1-hemostasis-coagulation',
      vignette:
        'A postpartum patient in the ICU develops oozing from venipuncture sites and surgical incisions. A STAT coagulation panel and peripheral blood smear are evaluated.',
      labValues: [
        { label: 'Platelet Count', value: '42 × 10⁹/L', refRange: '150–400 × 10⁹/L', flag: 'L' },
        { label: 'PT', value: '24.6 s', refRange: '10.0–13.0 s', flag: 'H' },
        { label: 'aPTT', value: '62.0 s', refRange: '25.0–35.0 s', flag: 'H' },
        { label: 'Fibrinogen (Clauss)', value: '72 mg/dL', refRange: '200–400 mg/dL', flag: 'L' },
        { label: 'D-dimer', value: '8.4 µg/mL FEU', refRange: '<0.50 µg/mL FEU', flag: 'H' },
      ],
      question: 'Which peripheral smear finding and diagnosis match this laboratory profile?',
      options: [
        {
          id: 'A',
          text: 'Hypersegmented neutrophils; Vitamin K deficiency',
          isCorrect: false,
          rationale:
            'Vitamin K deficiency prolongs PT/aPTT but leaves platelets, fibrinogen, and D-dimer normal.',
        },
        {
          id: 'B',
          text: 'Spherocytes; Immune Thrombocytopenic Purpura (ITP)',
          isCorrect: false,
          rationale:
            'ITP causes isolated thrombocytopenia with normal PT, aPTT, fibrinogen, and D-dimer.',
        },
        {
          id: 'C',
          text: 'Schistocytes; Disseminated Intravascular Coagulation (DIC)',
          isCorrect: true,
          rationale:
            'Thrombocytopenia, prolonged PT and aPTT, hypofibrinogenemia, and markedly elevated D-dimer reflect consumptive coagulopathy with secondary fibrinolysis (DIC). Microvascular fibrin strands shear RBCs into schistocytes.',
        },
        {
          id: 'D',
          text: 'Target cells; von Willebrand disease',
          isCorrect: false,
          rationale:
            'von Willebrand disease affects primary hemostasis and may mildly prolong aPTT (via low Factor VIII), without thrombocytopenia, low fibrinogen, or markedly elevated D-dimer.',
        },
      ],
    },
  ],
};
