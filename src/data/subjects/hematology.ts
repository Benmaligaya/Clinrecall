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
        'A routine CBC on a 64-year-old man with Raynaud phenomenon shows a very low RBC count, a high MCV, and an impossibly high MCHC of 50.8 g/dL. Visible fine RBC clumping is noted along the EDTA tube wall at room temperature.',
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
          text: 'Warm the EDTA tube at 37°C for 15–30 minutes and re-analyze immediately.',
          isCorrect: true,
          rationale:
            'Clumped RBCs at room temperature with an MCHC > 38 g/dL and falsely low RBC count indicate a cold agglutinin. Warming to 37°C disperses the IgM clumps so cells count accurately.',
        },
        {
          id: 'B',
          text: 'Dilute the sample 1:2 with room-temperature saline and multiply all results by 2.',
          isCorrect: false,
          rationale:
            'Saline dilution at room temperature will not break up cold agglutinins.',
        },
        {
          id: 'C',
          text: 'Reject the tube as a fibrin clot and redraw in a heparinized green-top tube.',
          isCorrect: false,
          rationale:
            'Cold agglutinins are reversible RBC clumps (not fibrin clots), and heparin is not used for routine CBCs.',
        },
        {
          id: 'D',
          text: 'Release the results as-is with a comment for megaloblastic anemia.',
          isCorrect: false,
          rationale:
            'The elevated MCV is an artifact of clumped RBCs passing through the counter, as proved by the impossible MCHC of 50.8 g/dL.',
        },
      ],
    },
    {
      id: 'hema1-q-02',
      lessonId: 'hema1-anemias-hemoglobinopathies',
      vignette:
        'An asymptomatic 24-year-old woman of Mediterranean ancestry has a routine CBC showing microcytosis (MCV 60 fL) alongside an elevated RBC count (Mentzer index MCV/RBC = 10.0), normal RDW, normal ferritin, and target cells on her smear.',
      labValues: [
        { label: 'RBC', value: '6.00 × 10¹²/L', refRange: '4.00–5.20 × 10¹²/L', flag: 'H' },
        { label: 'Hemoglobin', value: '11.4 g/dL', refRange: '12.0–15.5 g/dL', flag: 'L' },
        { label: 'MCV', value: '60.0 fL', refRange: '80.0–100.0 fL', flag: 'L' },
        { label: 'RDW', value: '13.2%', refRange: '11.5–14.5%', flag: 'N' },
        { label: 'Serum Ferritin', value: '95 ng/mL', refRange: '15–150 ng/mL', flag: 'N' },
      ],
      question: 'Which confirmatory test is most likely to establish the diagnosis?',
      options: [
        {
          id: 'A',
          text: 'Serum methylmalonic acid (MMA) and homocysteine levels.',
          isCorrect: false,
          rationale:
            'MMA and homocysteine work up macrocytic (megaloblastic) anemias, not microcytic anemia (MCV 60 fL).',
        },
        {
          id: 'B',
          text: 'Oral iron therapy trial for suspected iron deficiency anemia.',
          isCorrect: false,
          rationale:
            'Normal ferritin (95 ng/mL), high RBC count, and normal RDW rule out uncomplicated iron deficiency.',
        },
        {
          id: 'C',
          text: 'Hemoglobin electrophoresis / HPLC showing elevated HbA2 (>3.5%).',
          isCorrect: true,
          rationale:
            'Microcytosis with an elevated RBC count (Mentzer index < 13), normal RDW, normal ferritin, and target cells strongly point to β-thalassemia minor, confirmed by elevated HbA2.',
        },
        {
          id: 'D',
          text: 'Direct antiglobulin test (DAT) for immune hemolytic anemia.',
          isCorrect: false,
          rationale:
            'DAT evaluates immune-mediated hemolysis, which typically shows normocytic or macrocytic anemia with high reticulocytes rather than microcytic erythrocytosis.',
        },
      ],
    },
    {
      id: 'hema1-q-03',
      lessonId: 'hema1-anemias-hemoglobinopathies',
      vignette:
        'A 68-year-old vegan man presents with fatigue, numbness and tingling in both feet, and glossitis. His smear shows oval macrocytes and hypersegmented neutrophils (≥6 lobes), and his methylmalonic acid (MMA) is markedly elevated.',
      labValues: [
        { label: 'Hemoglobin', value: '8.2 g/dL', refRange: '13.5–17.5 g/dL', flag: 'L' },
        { label: 'MCV', value: '119.0 fL', refRange: '80.0–100.0 fL', flag: 'H' },
        { label: 'Reticulocytes', value: '0.4%', refRange: '0.5–2.0%', flag: 'L' },
        { label: 'LD (Lactate Dehydrogenase)', value: '1,120 U/L', refRange: '120–246 U/L', flag: 'H' },
        { label: 'Methylmalonic Acid (MMA)', value: '1,450 nmol/L', refRange: '70–270 nmol/L', flag: 'H' },
      ],
      question: 'Which deficiency explains both the megaloblastic anemia and the neurologic findings?',
      options: [
        {
          id: 'A',
          text: 'Folate (Vitamin B9) deficiency',
          isCorrect: false,
          rationale:
            'Folate deficiency causes the same megaloblastic smear, but MMA remains normal and it does not cause neurologic symptoms.',
        },
        {
          id: 'B',
          text: 'Vitamin B12 (Cobalamin) deficiency',
          isCorrect: true,
          rationale:
            'Macrocytic anemia with hypersegmented neutrophils, neurologic symptoms (numbness/tingling), and elevated MMA are classic for Vitamin B12 deficiency.',
        },
        {
          id: 'C',
          text: 'Sideroblastic anemia',
          isCorrect: false,
          rationale:
            'Sideroblastic anemia is typically microcytic or dimorphic with ringed sideroblasts and iron overload, not macrocytic with high MMA.',
        },
        {
          id: 'D',
          text: 'Anemia of chronic inflammation',
          isCorrect: false,
          rationale:
            'Anemia of chronic disease is normocytic to microcytic with normal MMA and no hypersegmented neutrophils.',
        },
      ],
    },
    {
      id: 'hema1-q-04',
      lessonId: 'hema1-hemostasis-coagulation',
      vignette:
        'A 9-year-old boy develops prolonged bleeding and a swollen, painful knee (hemarthrosis) after minor trauma. His aPTT is markedly prolonged while PT, platelets, and Thrombin Time are normal, and a 1:1 mix with normal plasma corrects the aPTT.',
      labValues: [
        { label: 'Platelet Count', value: '265 × 10⁹/L', refRange: '150–400 × 10⁹/L', flag: 'N' },
        { label: 'PT', value: '11.4 s', refRange: '10.0–13.0 s', flag: 'N' },
        { label: 'aPTT (initial)', value: '68.5 s', refRange: '25.0–35.0 s', flag: 'H' },
        { label: 'aPTT (1:1 Mix, immediate)', value: '31.2 s (Corrected)', refRange: '25.0–35.0 s', flag: 'N' },
        { label: 'Thrombin Time', value: '15.0 s', refRange: '13.0–18.0 s', flag: 'N' },
      ],
      question: 'Which coagulation disorder best matches these results?',
      options: [
        {
          id: 'A',
          text: 'Heparin contamination',
          isCorrect: false,
          rationale:
            'Heparin markedly prolongs Thrombin Time and fails to correct in a 1:1 mix, whereas here Thrombin Time is normal and the mix corrects.',
        },
        {
          id: 'B',
          text: 'Factor VII deficiency (extrinsic pathway)',
          isCorrect: false,
          rationale:
            'Factor VII deficiency prolongs PT while leaving aPTT normal.',
        },
        {
          id: 'C',
          text: 'Lupus anticoagulant inhibitor',
          isCorrect: false,
          rationale:
            'Lupus anticoagulant fails to correct in a 1:1 mixing study and predisposes to clots rather than joint bleeding.',
        },
        {
          id: 'D',
          text: 'Intrinsic pathway factor deficiency (e.g., Factor VIII or IX)',
          isCorrect: true,
          rationale:
            'An isolated prolonged aPTT that corrects in a 1:1 mix with normal plasma points to an intrinsic factor deficiency—classically Hemophilia A (VIII) or B (IX) with joint bleeding.',
        },
      ],
    },
    {
      id: 'hema1-q-05',
      lessonId: 'hema1-hemostasis-coagulation',
      vignette:
        'A postpartum ICU patient develops diffuse oozing from IV and surgical sites. Her coagulation panel shows low platelets, prolonged PT and aPTT, low fibrinogen, and a markedly elevated D-dimer.',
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
            'ITP causes isolated low platelets with normal PT, aPTT, fibrinogen, and D-dimer.',
        },
        {
          id: 'C',
          text: 'Schistocytes; Disseminated Intravascular Coagulation (DIC)',
          isCorrect: true,
          rationale:
            'Consumption of both platelets and clotting factors (↓ platelets, ↑ PT/aPTT, ↓ fibrinogen) with active fibrinolysis (↑↑ D-dimer) is classic for DIC; microvascular fibrin strands shear RBCs into schistocytes.',
        },
        {
          id: 'D',
          text: 'Target cells; von Willebrand disease',
          isCorrect: false,
          rationale:
            'von Willebrand disease affects platelet adhesion and Factor VIII stability, without causing low platelets, low fibrinogen, or markedly elevated D-dimer.',
        },
      ],
    },
    {
      id: 'hema1-q-06',
      lessonId: 'hema1-erythropoiesis-indices',
      vignette:
        'A 42-year-old woman is evaluated for fatigue and pallor. Using Wintrobe formulas—MCV = (Hct % × 10) / RBC (ref 80–100 fL) and MCHC = (Hb / Hct %) × 100 (ref 32–36 g/dL)—calculate her indices from the measured values below.',
      labValues: [
        { label: 'RBC', value: '3.00 × 10¹²/L', refRange: '4.00–5.20 × 10¹²/L', flag: 'L' },
        { label: 'Hemoglobin', value: '8.1 g/dL', refRange: '12.0–15.5 g/dL', flag: 'L' },
        { label: 'Hematocrit', value: '27.0%', refRange: '36.0–46.0%', flag: 'L' },
      ],
      question: 'What are the calculated MCV and MCHC, and how is this anemia classified?',
      options: [
        {
          id: 'A',
          text: 'MCV 72.0 fL, MCHC 33.3 g/dL; microcytic, normochromic.',
          isCorrect: false,
          rationale:
            'MCV = (27.0 × 10) / 3.00 = 90.0 fL (not 72.0 fL), and MCHC = (8.1 / 27.0) × 100 = 30.0 g/dL.',
        },
        {
          id: 'B',
          text: 'MCV 90.0 fL, MCHC 30.0 g/dL; normocytic, hypochromic.',
          isCorrect: true,
          rationale:
            'MCV = (27.0 × 10) / 3.00 = 90.0 fL (within 80–100 fL = normocytic) and MCHC = (8.1 / 27.0) × 100 = 30.0 g/dL (below 32 g/dL = hypochromic).',
        },
        {
          id: 'C',
          text: 'MCV 90.0 fL, MCHC 35.0 g/dL; normocytic, normochromic.',
          isCorrect: false,
          rationale:
            'MCV is 90.0 fL, but MCHC is (8.1 / 27.0) × 100 = 30.0 g/dL, which is hypochromic (<32 g/dL).',
        },
        {
          id: 'D',
          text: 'MCV 111.0 fL, MCHC 30.0 g/dL; macrocytic, hypochromic.',
          isCorrect: false,
          rationale:
            'MCV divides (Hct × 10) by RBC (270 / 3.00 = 90.0 fL); 111.0 fL inverts the ratio.',
        },
      ],
    },
    {
      id: 'hema1-q-07',
      lessonId: 'hema1-erythropoiesis-indices',
      vignette:
        'A 34-year-old man is evaluated 5 days after a GI bleed. His uncorrected reticulocyte count is 6.0% at a hematocrit of 22.5% (normal Hct = 45.0%; maturation factor = 2.0 days). Recall: CRC = Retic % × (Hct / 45), RPI = CRC / maturation factor, and RPI < 2.0 signals an inadequate marrow response.',
      labValues: [
        { label: 'Hemoglobin', value: '7.5 g/dL', refRange: '13.5–17.5 g/dL', flag: 'L' },
        { label: 'Hematocrit', value: '22.5%', refRange: '41.0–50.0%', flag: 'L' },
        { label: 'Uncorrected Reticulocytes', value: '6.0%', refRange: '0.5–2.0%', flag: 'H' },
      ],
      question: 'What are the CRC and RPI, and what do they indicate about the bone marrow?',
      options: [
        {
          id: 'A',
          text: 'CRC = 6.0%, RPI = 3.0; appropriate marrow compensation.',
          isCorrect: false,
          rationale:
            '6.0% is the uncorrected count—you must first multiply by (22.5 / 45.0) = 0.5 to get the CRC before dividing by 2.0.',
        },
        {
          id: 'B',
          text: 'CRC = 12.0%, RPI = 6.0; excessive marrow response.',
          isCorrect: false,
          rationale:
            'CRC multiplies by (Patient Hct / 45), not (45 / Patient Hct); anemia lowers total RBCs, making the uncorrected percentage look falsely high.',
        },
        {
          id: 'C',
          text: 'CRC = 3.0%, RPI = 1.5; inadequate (hypoproliferative) marrow response.',
          isCorrect: true,
          rationale:
            'CRC = 6.0% × (22.5 / 45.0) = 3.0%, and RPI = 3.0 / 2.0 = 1.5. Because RPI < 2.0, bone marrow erythropoiesis is inadequately low for the degree of anemia.',
        },
        {
          id: 'D',
          text: 'CRC = 1.5%, RPI = 3.0; strong marrow regeneration.',
          isCorrect: false,
          rationale:
            'This swaps CRC (3.0%) and RPI (1.5); dividing by a maturation factor > 1 always makes RPI smaller than CRC.',
        },
      ],
    },
    {
      id: 'hema1-q-08',
      lessonId: 'hema1-erythropoiesis-indices',
      vignette:
        'A 29-year-old man who had an emergency splenectomy returns for follow-up. His Wright-Giemsa smear shows normocytic RBCs with single, round, dense dark-purple eccentric nuclear inclusions and mild thrombocytosis.',
      labValues: [
        { label: 'Hemoglobin', value: '13.8 g/dL', refRange: '13.5–17.5 g/dL', flag: 'N' },
        { label: 'MCV', value: '88.4 fL', refRange: '80.0–100.0 fL', flag: 'N' },
        { label: 'Platelet Count', value: '520 × 10⁹/L', refRange: '150–400 × 10⁹/L', flag: 'H' },
        { label: 'Reticulocytes', value: '1.4%', refRange: '0.5–2.0%', flag: 'N' },
      ],
      question: 'What are these erythrocyte inclusions, and why are they present?',
      options: [
        {
          id: 'A',
          text: 'Basophilic stippling; precipitated RNA granules seen in lead poisoning.',
          isCorrect: false,
          rationale:
            'Basophilic stippling appears as many scattered blue dots across the RBC rather than a single round eccentric nuclear dot.',
        },
        {
          id: 'B',
          text: 'Pappenheimer bodies; iron-containing clusters seen in sideroblastic anemia.',
          isCorrect: false,
          rationale:
            'Pappenheimer bodies are small irregular clusters of iron granules (Prussian blue positive), not solitary dense DNA nuclear dots.',
        },
        {
          id: 'C',
          text: 'Heinz bodies; denatured hemoglobin visible on routine Wright-Giemsa stain.',
          isCorrect: false,
          rationale:
            'Heinz bodies cannot be seen on Wright-Giemsa stain and require a supravital stain like crystal violet.',
        },
        {
          id: 'D',
          text: 'Howell-Jolly bodies; nuclear DNA remnants no longer removed by a functioning spleen.',
          isCorrect: true,
          rationale:
            'Howell-Jolly bodies are solitary round basophilic DNA fragments normally pitted out by splenic macrophages, making them a classic post-splenectomy finding.',
        },
      ],
    },
    {
      id: 'hema1-q-09',
      lessonId: 'hema1-anemias-hemoglobinopathies',
      vignette:
        'A 61-year-old woman with longstanding active rheumatoid arthritis is evaluated for worsening mild microcytic anemia. Her iron studies show low serum iron, low TIBC, and elevated serum ferritin.',
      labValues: [
        { label: 'Hemoglobin', value: '9.8 g/dL', refRange: '12.0–15.5 g/dL', flag: 'L' },
        { label: 'MCV', value: '76.2 fL', refRange: '80.0–100.0 fL', flag: 'L' },
        { label: 'Serum Iron', value: '28 µg/dL', refRange: '50–170 µg/dL', flag: 'L' },
        { label: 'TIBC', value: '210 µg/dL', refRange: '250–450 µg/dL', flag: 'L' },
        { label: 'Serum Ferritin', value: '260 ng/mL', refRange: '15–150 ng/mL', flag: 'H' },
      ],
      question: 'Which condition best matches this iron panel and mechanism?',
      options: [
        {
          id: 'A',
          text: 'Anemia of chronic disease (inflammation); hepcidin traps iron in macrophages, lowering serum iron and TIBC while raising ferritin.',
          isCorrect: true,
          rationale:
            'Inflammation increases hepcidin, blocking iron release from storage cells—producing the classic pattern of low serum iron, low TIBC, and normal-to-high ferritin.',
        },
        {
          id: 'B',
          text: 'Iron deficiency anemia; depleted iron stores lower serum iron and raise ferritin.',
          isCorrect: false,
          rationale:
            'Uncomplicated iron deficiency anemia shows LOW ferritin (<15 ng/mL) and HIGH TIBC (>450 µg/dL).',
        },
        {
          id: 'C',
          text: 'β-Thalassemia minor; reduced globin synthesis markedly lowers serum iron and TIBC.',
          isCorrect: false,
          rationale:
            'β-Thalassemia minor typically has normal serum iron and TIBC alongside an elevated RBC count and high HbA2.',
        },
        {
          id: 'D',
          text: 'Sideroblastic anemia; impaired heme synthesis lowers serum iron and ferritin.',
          isCorrect: false,
          rationale:
            'Sideroblastic anemia causes iron overload with HIGH serum iron and HIGH ferritin, plus ringed sideroblasts in the marrow.',
        },
      ],
    },
    {
      id: 'hema1-q-10',
      lessonId: 'hema1-anemias-hemoglobinopathies',
      vignette:
        'An asymptomatic 22-year-old woman undergoes hemoglobinopathy screening. Alkaline cellulose acetate electrophoresis (pH 8.6) shows 58% HbA and a 40% band in the "C" position. On confirmatory acid citrate agar (pH 6.2), that second band migrates with HbA rather than at the separate HbC position.',
      labValues: [
        { label: 'Hemoglobin', value: '12.1 g/dL', refRange: '12.0–15.5 g/dL', flag: 'N' },
        { label: 'MCV', value: '74.0 fL', refRange: '80.0–100.0 fL', flag: 'L' },
        { label: 'Cellulose Acetate (pH 8.6)', value: '58% HbA / 40% "C" band', refRange: 'Anode → Cathode: A–F–S–C', flag: 'H' },
        { label: 'Citrate Agar (pH 6.2)', value: 'Second band migrates with HbA', refRange: 'Separates HbC from comigrating variants', flag: 'N' },
      ],
      question: 'Which hemoglobin variant is most likely present?',
      options: [
        {
          id: 'A',
          text: 'Hemoglobin C trait (HbAC)',
          isCorrect: false,
          rationale:
            'On acid citrate agar (pH 6.2), true HbC forms a distinct separate band away from HbA rather than migrating with HbA.',
        },
        {
          id: 'B',
          text: 'Hemoglobin S trait (HbAS)',
          isCorrect: false,
          rationale:
            'At alkaline pH 8.6, HbS runs in the "S" position between HbF and HbC—not at the "C" position.',
        },
        {
          id: 'C',
          text: 'Hereditary persistence of fetal hemoglobin (HbF)',
          isCorrect: false,
          rationale:
            'At pH 8.6, HbF migrates just behind HbA (order A–F–S–C), not in the slowest "C" position.',
        },
        {
          id: 'D',
          text: 'Hemoglobin E trait (HbAE)',
          isCorrect: true,
          rationale:
            'HbE comigrates with HbC at alkaline pH 8.6, then separates by migrating with HbA on citrate agar (pH 6.2)—typically presenting with mild microcytosis and ~30–40% variant.',
        },
      ],
    },
    {
      id: 'hema1-q-11',
      lessonId: 'hema1-hemostasis-coagulation',
      vignette:
        'A healthy 26-year-old athlete has prolonged PT and aPTT on a pre-op coagulation screen. Before releasing results, the technologist inspects the light-blue 3.2% sodium citrate tube and sees it was only half filled (52% of the required 9:1 blood-to-citrate fill mark).',
      labValues: [
        { label: 'PT', value: '17.8 s', refRange: '10.0–13.0 s', flag: 'H' },
        { label: 'aPTT', value: '49.5 s', refRange: '25.0–35.0 s', flag: 'H' },
        { label: 'Fibrinogen (Clauss)', value: '280 mg/dL', refRange: '200–400 mg/dL', flag: 'N' },
        { label: 'Citrate Tube Fill Volume', value: '52% of nominal', refRange: '90–100% (9:1 ratio)', flag: 'L' },
      ],
      question: 'Why are PT and aPTT prolonged, and what is the proper laboratory action?',
      options: [
        {
          id: 'A',
          text: 'Excess unbound citrate bound reagent calcium; reject the tube and recollect to the 9:1 fill mark.',
          isCorrect: true,
          rationale:
            'Underfilling leaves excess sodium citrate relative to blood volume, chelating reagent calcium during testing and falsely prolonging PT and aPTT. The specimen must be rejected and redrawn.',
        },
        {
          id: 'B',
          text: 'Excess blood volume caused microclots; run a 1:1 mixing study on the same plasma.',
          isCorrect: false,
          rationale:
            'An underfilled tube has too little blood (excess anticoagulant), and a mixing study cannot fix an invalid collection.',
        },
        {
          id: 'C',
          text: 'Mild Vitamin K deficiency; release the results with a clinical note.',
          isCorrect: false,
          rationale:
            'Results from a short-draw (<90% filled) citrate tube are preanalytically invalid and should never be released.',
        },
        {
          id: 'D',
          text: 'Common pathway Factor X deficiency; add a Thrombin Time on the same specimen.',
          isCorrect: false,
          rationale:
            'Thrombin Time does not test Factor X, and further testing should not be run on an underfilled citrate specimen.',
        },
      ],
    },
    {
      id: 'hema1-q-12',
      lessonId: 'hema1-hemostasis-coagulation',
      vignette:
        'A 36-year-old woman with systemic lupus erythematosus (SLE) and a deep vein thrombosis has an isolated prolonged aPTT. Her aPTT fails to correct in a 1:1 mix with normal plasma, and her DRVVT screen/confirm ratio is elevated (meaning excess phospholipid corrects the clotting time).',
      labValues: [
        { label: 'PT', value: '11.8 s', refRange: '10.0–13.0 s', flag: 'N' },
        { label: 'aPTT (initial)', value: '58.0 s', refRange: '25.0–35.0 s', flag: 'H' },
        { label: 'aPTT (1:1 Mix, immediate)', value: '54.2 s (No correction)', refRange: '25.0–35.0 s', flag: 'H' },
        { label: 'aPTT (1:1 Mix, 2-hr 37°C)', value: '55.0 s (No correction)', refRange: '25.0–35.0 s', flag: 'H' },
        { label: 'DRVVT Screen/Confirm Ratio', value: '1.85', refRange: '<1.20 (High = phospholipid correction)', flag: 'H' },
      ],
      question: 'Which diagnosis best explains these coagulation findings?',
      options: [
        {
          id: 'A',
          text: 'Hemophilia A (Factor VIII deficiency)',
          isCorrect: false,
          rationale:
            'Factor VIII deficiency corrects immediately in a 1:1 mix with normal plasma and causes bleeding rather than thrombosis.',
        },
        {
          id: 'B',
          text: 'Lupus anticoagulant inhibitor',
          isCorrect: true,
          rationale:
            'Failure to correct on 1:1 mixing indicates a circulating inhibitor, and correction with excess phospholipid (positive DRVVT ratio) confirms lupus anticoagulant—which paradoxically increases clotting risk (DVT).',
        },
        {
          id: 'C',
          text: 'Factor XII deficiency',
          isCorrect: false,
          rationale:
            'Factor XII deficiency is a factor deficiency, so it corrects completely on a 1:1 mix and does not give a positive DRVVT.',
        },
        {
          id: 'D',
          text: 'Acquired Factor VIII autoantibody',
          isCorrect: false,
          rationale:
            'Factor VIII autoantibodies typically cause severe bleeding (not DVT), worsen after 2-hour incubation, and are not neutralized by excess phospholipid on DRVVT.',
        },
      ],
    },
  ],
  trueFalse: [
    {
      id: 'hema1-tf-01',
      lessonId: 'hema1-erythropoiesis-indices',
      vignette: '',
      question:
        'True or False: During normoblastic maturation, the polychromatic normoblast is the first erythroid precursor stage to show visible hemoglobin synthesis.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Hemoglobin synthesis begins visibly in the polychromatic normoblast (polychromatophilic rubricyte), giving its cytoplasm a mixed blue-pink appearance.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect because visible pink hemoglobin first appears alongside residual RNA at the polychromatic normoblast stage.',
        },
      ],
    },
    {
      id: 'hema1-tf-02',
      lessonId: 'hema1-erythropoiesis-indices',
      vignette: '',
      question:
        'True or False: A Reticulocyte Production Index (RPI) below 2.0 indicates an appropriate, brisk bone marrow erythropoietic response to anemia.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'True is incorrect because an RPI < 2.0 signifies a hypoproliferative (inadequate) marrow response, whereas an RPI ≥ 3.0 reflects appropriate compensation.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. An RPI < 2.0 indicates an inadequate (hypoproliferative) bone marrow response to anemia, while an RPI ≥ 3.0 indicates appropriate marrow regeneration.',
        },
      ],
    },
    {
      id: 'hema1-tf-03',
      lessonId: 'hema1-anemias-hemoglobinopathies',
      vignette: '',
      question:
        'True or False: Serum ferritin is the single best screening test for total body iron stores, though inflammation can falsely elevate it because it is an acute-phase reactant.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Low serum ferritin reliably reflects depleted iron stores, while acute or chronic inflammation raises ferritin as an acute-phase reactant.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect because serum ferritin is indeed the best screening indicator of storage iron and also behaves as a positive acute-phase reactant.',
        },
      ],
    },
    {
      id: 'hema1-tf-04',
      lessonId: 'hema1-anemias-hemoglobinopathies',
      vignette: '',
      question:
        'True or False: On alkaline cellulose acetate hemoglobin electrophoresis at pH 8.6, HbC migrates fastest toward the anode (+) while HbA remains closest to the cathode (-).',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'True is incorrect because alkaline migration from anode (+) to cathode (-) follows A-F-S-C, making HbA fastest and HbC slowest.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. At pH 8.6, HbA migrates fastest toward the anode (+), followed by HbF, HbS, and finally HbC nearest the cathode (-).',
        },
      ],
    },
    {
      id: 'hema1-tf-05',
      lessonId: 'hema1-hemostasis-coagulation',
      vignette: '',
      question:
        'True or False: Factor XII deficiency markedly prolongs the aPTT in vitro without causing clinical bleeding in vivo.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: true,
          rationale:
            'True. Contact factors (Factor XII, prekallikrein, and HMWK) prolong the aPTT in the laboratory but are not required for physiologic hemostasis.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: false,
          rationale:
            'False is incorrect because Factor XII deficiency is a classic cause of an isolated prolonged aPTT with no clinical bleeding tendency.',
        },
      ],
    },
    {
      id: 'hema1-tf-06',
      lessonId: 'hema1-hemostasis-coagulation',
      vignette: '',
      question:
        'True or False: Because Factor VII belongs to the intrinsic pathway, warfarin therapy prolongs the aPTT before the PT/INR.',
      options: [
        {
          id: 'A',
          text: 'True',
          isCorrect: false,
          rationale:
            'True is incorrect because Factor VII acts in the extrinsic pathway (measured by PT/INR) and has the shortest half-life (~4–6 hours), so PT prolongs first.',
        },
        {
          id: 'B',
          text: 'False',
          isCorrect: true,
          rationale:
            'False. Factor VII is in the extrinsic pathway and has the shortest plasma half-life (~4–6 hours), causing PT/INR to prolong first during warfarin initiation.',
        },
      ],
    },
  ],
  multipleChoice: [
    {
      id: 'hema1-mc-01',
      lessonId: 'hema1-erythropoiesis-indices',
      vignette: '',
      question:
        'Which Wintrobe formula correctly calculates Mean Corpuscular Hemoglobin Concentration (MCHC), and what is its normal adult reference range?',
      options: [
        {
          id: 'A',
          text: '(Hct % × 10) / RBC; 80–100 fL',
          isCorrect: false,
          rationale:
            'That formula and reference range calculate Mean Corpuscular Volume (MCV), not MCHC.',
        },
        {
          id: 'B',
          text: '(Hb g/dL / Hct %) × 100; 32–36 g/dL',
          isCorrect: true,
          rationale:
            'MCHC expresses hemoglobin concentration within packed red cells as (Hb / Hct) × 100, with a normal reference range of 32–36 g/dL.',
        },
        {
          id: 'C',
          text: '(Hb g/dL × 10) / RBC; 27–31 pg',
          isCorrect: false,
          rationale:
            'That formula and reference range calculate Mean Corpuscular Hemoglobin (MCH), which measures hemoglobin mass per cell.',
        },
        {
          id: 'D',
          text: '(Hct % / Hb g/dL) × 100; 11.5–14.5%',
          isCorrect: false,
          rationale:
            'Inverting Hb and Hct does not yield MCHC, and 11.5–14.5% is the normal reference range for RDW.',
        },
      ],
    },
    {
      id: 'hema1-mc-02',
      lessonId: 'hema1-erythropoiesis-indices',
      vignette: '',
      question:
        'Which supravital stain is used to precipitate residual ribosomal RNA and enumerate reticulocytes on a peripheral blood smear?',
      options: [
        {
          id: 'A',
          text: 'Wright-Giemsa stain',
          isCorrect: false,
          rationale:
            'Wright-Giemsa shows polychromasia on dried smears, but a supravital stain on living cells is required to precipitate reticular RNA threads.',
        },
        {
          id: 'B',
          text: 'Prussian blue (Perls) stain',
          isCorrect: false,
          rationale:
            'Prussian blue stains ferric iron granules (such as Pappenheimer bodies or ringed sideroblasts), not ribosomal RNA.',
        },
        {
          id: 'C',
          text: 'Sudan Black B stain',
          isCorrect: false,
          rationale:
            'Sudan Black B stains lipids in granulocytic precursors for acute leukemia differentiation rather than reticulocyte RNA.',
        },
        {
          id: 'D',
          text: 'New Methylene Blue',
          isCorrect: true,
          rationale:
            'New Methylene Blue (or brilliant cresyl blue) is a supravital stain that precipitates residual RNA into blue-staining filaments in reticulocytes.',
        },
      ],
    },
    {
      id: 'hema1-mc-03',
      lessonId: 'hema1-anemias-hemoglobinopathies',
      vignette: '',
      question:
        'Which Mentzer index (MCV / RBC) value and iron study pattern classically point to β-thalassemia minor rather than iron deficiency anemia?',
      options: [
        {
          id: 'A',
          text: 'Mentzer index < 13 with normal/high ferritin and normal RDW',
          isCorrect: true,
          rationale:
            'β-Thalassemia minor features microcytosis with an elevated RBC count (MCV/RBC < 13), uniform cell size (normal RDW), and replete iron stores.',
        },
        {
          id: 'B',
          text: 'Mentzer index > 13 with low ferritin and elevated TIBC',
          isCorrect: false,
          rationale:
            'A Mentzer index > 13 combined with low ferritin and high TIBC is the classic profile of iron deficiency anemia.',
        },
        {
          id: 'C',
          text: 'Mentzer index > 13 with elevated MMA and hypersegmented neutrophils',
          isCorrect: false,
          rationale:
            'Elevated MMA and hypersegmented neutrophils indicate Vitamin B12 deficiency, which produces macrocytic rather than microcytic anemia.',
        },
        {
          id: 'D',
          text: 'Mentzer index < 13 with low serum ferritin and elevated RDW',
          isCorrect: false,
          rationale:
            'Low ferritin and elevated RDW point toward iron deficiency rather than uncomplicated β-thalassemia minor.',
        },
      ],
    },
    {
      id: 'hema1-mc-04',
      lessonId: 'hema1-anemias-hemoglobinopathies',
      vignette: '',
      question:
        'Which hemoglobin variant comigrates with HbS on alkaline cellulose acetate electrophoresis (pH 8.6) and is resolved using acid citrate agar (pH 6.2)?',
      options: [
        {
          id: 'A',
          text: 'HbE',
          isCorrect: false,
          rationale:
            'HbE comigrates with HbC, HbA2, and HbO-Arab at alkaline pH 8.6 rather than with HbS.',
        },
        {
          id: 'B',
          text: 'HbF',
          isCorrect: false,
          rationale:
            'HbF migrates between HbA and HbS on alkaline cellulose acetate electrophoresis.',
        },
        {
          id: 'C',
          text: 'HbD (or HbG)',
          isCorrect: true,
          rationale:
            'HbS, HbD, and HbG share the same band at pH 8.6; citrate agar (pH 6.2) separates HbS from HbD/G, which migrate with HbA.',
        },
        {
          id: 'D',
          text: 'HbA2',
          isCorrect: false,
          rationale:
            'HbA2 migrates in the slowest C position alongside HbC, HbE, and HbO-Arab at alkaline pH 8.6.',
        },
      ],
    },
    {
      id: 'hema1-mc-05',
      lessonId: 'hema1-hemostasis-coagulation',
      vignette: '',
      question:
        'A patient has a normal PT, normal Thrombin Time, and an isolated prolonged aPTT that corrects in a 1:1 mix with normal plasma. Which coagulation factors could be deficient?',
      options: [
        {
          id: 'A',
          text: 'Factor VII only',
          isCorrect: false,
          rationale:
            'Factor VII belongs to the extrinsic pathway, so its deficiency prolongs PT while leaving aPTT normal.',
        },
        {
          id: 'B',
          text: 'Factors II, V, or X',
          isCorrect: false,
          rationale:
            'Common pathway factors (X, V, II, I) prolong both PT and aPTT when deficient.',
        },
        {
          id: 'C',
          text: 'Factor I (fibrinogen) only',
          isCorrect: false,
          rationale:
            'Severe fibrinogen deficiency prolongs PT, aPTT, and Thrombin Time simultaneously.',
        },
        {
          id: 'D',
          text: 'Factors VIII, IX, XI, or XII',
          isCorrect: true,
          rationale:
            'An isolated prolonged aPTT with normal PT and TT localizes to the intrinsic pathway (Factors XII, XI, IX, and VIII), and 1:1 mixing correction confirms a factor deficiency.',
        },
      ],
    },
    {
      id: 'hema1-mc-06',
      lessonId: 'hema1-hemostasis-coagulation',
      vignette: '',
      question:
        'Which coagulation assay specifically evaluates the conversion of fibrinogen to fibrin and is prolonged by heparin, hypofibrinogenemia, or elevated fibrin degradation products?',
      options: [
        {
          id: 'A',
          text: 'Prothrombin Time (PT)',
          isCorrect: false,
          rationale:
            'PT evaluates the extrinsic and common pathways (Factors VII, X, V, II, I) and is relatively insensitive to low-dose heparin due to neutralizers in many reagents.',
        },
        {
          id: 'B',
          text: 'Bleeding Time (PFA-100)',
          isCorrect: false,
          rationale:
            'Bleeding time and PFA-100 assess primary hemostasis (platelet adhesion/aggregation) rather than fibrinogen-to-fibrin cleavage.',
        },
        {
          id: 'C',
          text: 'Thrombin Time (TT)',
          isCorrect: true,
          rationale:
            'Thrombin Time adds exogenous thrombin directly to plasma, isolating the final fibrinogen-to-fibrin step and prolonging with heparin, low fibrinogen, or FDPs.',
        },
        {
          id: 'D',
          text: 'Dilute Russell Viper Venom Time (DRVVT)',
          isCorrect: false,
          rationale:
            'DRVVT directly activates Factor X in a phospholipid-dependent manner to detect lupus anticoagulant.',
        },
      ],
    },
  ],
};
