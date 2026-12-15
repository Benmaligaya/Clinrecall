import type { CaseMCQ, MCQOption, SubjectId } from '../types';

type ReserveOption = readonly [text: string, rationale: string];

const OPTION_IDS = ['A', 'B', 'C', 'D'] as const;

function reserveCase(
  id: string,
  lessonId: string,
  vignette: string,
  question: string,
  correctId: MCQOption['id'],
  options:
    | readonly [ReserveOption, ReserveOption]
    | readonly [ReserveOption, ReserveOption, ReserveOption, ReserveOption],
): CaseMCQ {
  return {
    id,
    lessonId,
    vignette,
    question,
    options: options.map(([text, rationale], index) => {
      const optionId = OPTION_IDS[index]!;
      return {
        id: optionId,
        text,
        isCorrect: optionId === correctId,
        rationale,
      };
    }),
  };
}

export const RESERVE_CASES: Record<SubjectId, readonly CaseMCQ[]> = {
  'clinical-chemistry': [
    reserveCase(
      'cc1-reserve-01',
      'cc1-spectrophotometry',
      "A chemistry analyzer uses the same wavelength and cuvette for a 100 mg/dL calibrator and a patient sample within the linear range (C_sample = C_cal × A_sample ÷ A_cal). The blank-corrected absorbances are 0.200 for the calibrator and 0.300 for the patient sample.",
      "What concentration should the technologist calculate?",
      'B',
      [
        ["67 mg/dL", "This reverses the sample-to-calibrator absorbance ratio (0.200 ÷ 0.300)."],
        ["150 mg/dL", "Multiply the sample-to-calibrator ratio (0.300 ÷ 0.200 = 1.5) by the calibrator concentration (100 mg/dL)."],
        ["100 mg/dL", "This would require equal blank-corrected absorbances."],
        ["300 mg/dL", "Absorbance is unitless. The calibrator supplies the concentration scale in mg/dL."],
      ],
    ),
    reserveCase(
      'cc1-reserve-02',
      'cc1-enzymology',
      "Two enzyme preparations are compared at the same pH and temperature. Both reach a Vmax of 120 units. Preparation X reaches 60 units at 2 mmol/L substrate, while preparation Y reaches 60 units at 8 mmol/L.",
      "Which kinetic statement is supported?",
      'C',
      [
        ["Y has a higher Vmax.", "They reach the same maximum measured rate."],
        ["X and Y have the same Km.", "They reach half their shared Vmax at different substrate concentrations."],
        ["X has a lower apparent Km than Y.", "For this model, Km is the substrate concentration at half Vmax. X reaches it at 2 mmol/L and Y at 8 mmol/L."],
        ["Y compensates for its lower Km by a higher Vmax.", "Y has the higher apparent Km, and their Vmax values match."],
      ],
    ),
  ],
  'hematology': [
    reserveCase(
      'hema1-reserve-01',
      'hema1-erythropoiesis-indices',
      "The automated analyzer is unavailable and the technologist calculates MCH (MCH = Hgb × 10 ÷ RBC) from a verified hemoglobin of 10.0 g/dL and an RBC count of 4.00 × 10¹²/L.",
      "What is the calculated mean corpuscular hemoglobin?",
      'A',
      [
        ["25.0 pg", "MCH = hemoglobin × 10 ÷ RBC count in millions per µL, so 10.0 × 10 ÷ 4.00 = 25.0 pg."],
        ["2.5 pg", "This result omits the factor of 10 used with the supplied units."],
        ["40.0 pg", "This reverses the ratio of hemoglobin to cell count."],
        ["400 pg", "MCH divides by the RBC count rather than multiplying, because it expresses hemoglobin mass per cell."],
      ],
    ),
    reserveCase(
      'hema1-reserve-02',
      'hema1-hemostasis-coagulation',
      "An isolated prolonged aPTT initially corrects after a 1:1 mix with normal plasma. The mixed sample becomes prolonged after incubation, while incubated normal control plasma remains within limits.",
      "What best explains the change after incubation?",
      'D',
      [
        ["The sample contains a simple factor deficiency.", "A simple deficiency usually stays corrected when the missing factor is supplied by normal plasma."],
        ["The patient has isolated factor VII deficiency.", "Factor VII belongs to the pathway screened primarily by PT."],
        ["The initial aPTT was a reporting typo.", "The controlled change after incubation provides evidence of a measurable laboratory effect."],
        ["A time-dependent inhibitor should be investigated.", "Loss of correction on incubation can occur with a time-dependent factor inhibitor. Specific assays are needed to identify it."],
      ],
    ),
  ],
  'clinical-microscopy': [
    reserveCase(
      'cm-reserve-01',
      'cm-dipstick-chemistry',
      "A dilute urine sample has a positive heme pad but very few intact red cells on sediment microscopy. A promptly examined sample from the same patient has the same dipstick reaction and numerous intact red cells.",
      "What best accounts for the difference between microscopic counts?",
      'B',
      [
        ["The dipstick only detects intact erythrocytes.", "A heme pad can react with both intact cells and free heme-containing pigment."],
        ["Some red cells lysed in the first sample.", "Dilute urine and delayed examination can reduce the number of intact cells while the released hemoglobin still reacts on the strip."],
        ["The second sample proves the patient has myoglobinuria.", "Recovery of intact erythrocytes supports a red-cell contribution to the heme reaction."],
        ["The strip detected albumin on its blood pad.", "The blood reaction detects heme activity. Albumin is assessed on a separate protein pad."],
      ],
    ),
    reserveCase(
      'cm-reserve-02',
      'cm-urine-casts',
      "A technologist is checking a sediment slide for true casts. One structure is nearly transparent, has parallel sides and rounded ends, and has no embedded cells or granules.",
      "Which description best fits this finding?",
      'C',
      [
        ["A red-cell cast.", "A red-cell cast has recognizable red cells embedded in its matrix."],
        ["A waxy cast.", "Waxy casts are more refractile and can have blunt or cracked edges."],
        ["A hyaline cast.", "The transparent protein matrix and lack of inclusions fit a hyaline cast."],
        ["A white-cell cast.", "A white-cell cast has visible leukocytes embedded in its matrix."],
      ],
    ),
  ],
  'immunology-serology': [
    reserveCase(
      'is-reserve-01',
      'is-elisa-principles',
      "During a sandwich immunoassay run, samples and the positive control produce strong signal, but the blank does too. The operator suspects the final wash steps were skipped.",
      "How would that issue contribute to the blank signal?",
      'A',
      [
        ["Unbound enzyme label remained in the blank well.", "A wash removes free labeled reagent. Label left in the blank well can act on the substrate and give background signal."],
        ["The blank had too much patient antigen.", "The blank has no patient sample, so this does not explain its signal."],
        ["The capture antibody switched from binding antigen to producing substrate.", "Capture antibody supports binding. The enzyme label generates the measured signal."],
        ["The missed washes removed too much enzyme label.", "Skipping a wash leaves more unbound label behind."],
      ],
    ),
    reserveCase(
      'is-reserve-02',
      'is-zone-of-equivalence',
      "In a teaching model of precipitation, one tube contains excess soluble antigen relative to a fixed amount of antibody. Visible precipitation is weak.",
      "Which change would tend to strengthen precipitation if it moves the mixture toward equivalence?",
      'D',
      [
        ["Add more antigen to the tube.", "Adding antigen would deepen the antigen excess."],
        ["Replace the antibody with unrelated antibody.", "An unrelated antibody cannot bridge the relevant antigen."],
        ["Dilute the already mixed tube uniformly.", "Uniform dilution preserves the antigen-to-antibody ratio."],
        ["Reduce the antigen concentration before adding the same quantity of specific antibody.", "Moving from antigen excess toward equivalence makes larger cross-linked lattices more likely."],
      ],
    ),
  ],
  'microbiology': [
    reserveCase(
      'micro-reserve-01',
      'micro-gram-stain',
      "A teaching slide contains known Gram-positive and Gram-negative controls. Both appear purple on the same slide, while a separately prepared reference slide shows each with its expected color.",
      "Which staining error best explains this pattern?",
      'B',
      [
        ["Over-decolorization.", "Excess decolorization tends to make the Gram-positive control appear pink."],
        ["Insufficient decolorization.", "The Gram-negative control can retain the primary stain when decolorization is inadequate."],
        ["Omission of the primary stain.", "Without the primary stain, the purple signal would be missing."],
        ["Omission of the counterstain alone.", "With adequate decolorization, the Gram-negative control would be very faint or colorless without counterstain."],
      ],
    ),
    reserveCase(
      'micro-reserve-02',
      'micro-gram-pos-cocci',
      "In a laboratory teaching exercise, a Gram-positive coccus appears in clusters. The catalase result is positive, but no coagulase result or species-specific identification is available.",
      "Which preliminary interpretation is best supported?",
      'C',
      [
        ["The isolate is definitely Staphylococcus aureus.", "Catalase and the arrangement alone cannot determine the species."],
        ["The isolate is a beta-hemolytic Streptococcus.", "The catalase-positive, clustered pattern favors staphylococci in this teaching differential."],
        ["The pattern is consistent with a staphylococcus, with species identification still pending.", "The screening observations support a preliminary group assignment. Species confirmation requires additional evidence."],
        ["The organism is methicillin-resistant.", "Species-level identification and susceptibility are separate questions. These findings do not determine resistance."],
      ],
    ),
  ],
  'uploaded-pdf': [
    reserveCase(
      'up-reserve-01',
      'up-csf-meningitis',
      "In a paired classroom panel, the CSF glucose is 40 mg/dL and plasma glucose is 80 mg/dL. Both samples use the same reporting units.",
      "What is the CSF-to-plasma glucose ratio?",
      'D',
      [
        ["40", "The absolute difference is 40 mg/dL, which is not a ratio."],
        ["2.00", "This divides plasma glucose by CSF glucose (80 ÷ 40)."],
        ["0.40", "This would be the ratio only if plasma glucose were 100 mg/dL."],
        ["0.50", "Divide CSF glucose by plasma glucose: 40 ÷ 80 = 0.50, or 50%."],
      ],
    ),
    reserveCase(
      'up-reserve-02',
      'up-amniotic-hcg',
      "In an amniotic-fluid spectrophotometry exercise, measured absorbance at 450 nm is 0.200 and the extrapolated baseline at 450 nm is 0.120.",
      "What is the baseline-corrected ΔA450?",
      'A',
      [
        ["0.080", "Subtract the baseline from the measured absorbance: 0.200 − 0.120 = 0.080."],
        ["0.320", "Adding the baseline increases the result instead of removing background absorbance."],
        ["0.600", "Dividing the baseline by the measured absorbance gives a ratio, not an absorbance difference."],
        ["1.67", "This is the ratio of measured absorbance to baseline, not the requested difference."],
      ],
    ),
  ],
  'uploaded-pdf-synovial': [
    reserveCase(
      'up-synovial-reserve-01',
      'up-synovial-fluid',
      "A synovial fluid sample is paired with an 8-hour fasting blood glucose (Blood = 95 mg/dL, Synovial Fluid = 90 mg/dL). Normal blood − synovial glucose difference is <10 mg/dL.",
      "True or False: A blood − synovial fluid glucose difference of 5 mg/dL is within the normal range.",
      'A',
      [
        ["True", "True. Normally Blood glucose − SF glucose is <10 mg/dL; 95 − 90 = 5 mg/dL is normal (the difference widens in joint infections)."],
        ["False", "An infectious process widens the glucose gap (>10 mg/dL) as bacteria and PMNs consume synovial glucose."],
      ],
    ),
    reserveCase(
      'up-synovial-reserve-02',
      'up-synovial-fluid',
      "A patient with acute hot knee swelling has cloudy yellow-green synovial fluid with 75,000 WBCs/µL, 84% neutrophils, low glucose, and elevated lactate.",
      "Which joint disorder group matches this cloudy yellow-green fluid with >75% neutrophils?",
      'C',
      [
        ["Group I (Non-inflammatory)", "Group I shows clear yellow fluid, <1,000 WBC/µL, <30% neutrophils, and normal glucose."],
        ["Group IIa (Inflammatory Immunologic)", "Group IIa typically shows cloudy yellow fluid, >50% neutrophils, and positive autoantibodies without bacterial sepsis."],
        ["Group III (Septic Arthritis)", "Group III septic arthritis presents with cloudy yellow-green fluid, 50–100,000 WBCs/µL, >75% neutrophils, decreased glucose, and positive Gram/culture."],
        ["Group IV (Hemorrhagic)", "Group IV presents with cloudy red fluid, blood-equivalent cell counts, and normal glucose."],
      ],
    ),
  ],
  'uploaded-pdf-hema': [
    reserveCase(
      'uphema-reserve-01',
      'uphema-rojas-review',
      "A patient with suspected Hereditary Spherocytosis (spectrin/ankyrin deficiency) has a peripheral smear packed with microspherocytes and an increased Osmotic Fragility Test (0–0.85% NSS). The attending physician requests the gold-standard flow cytometry confirmatory test.",
      "Which test is the flow cytometry-based confirmatory test for Hereditary Spherocytosis?",
      'A',
      [
        ["EMA-binding test (Eosin-5'-maleimide)", "Flow cytometry-based Eosin-5'-maleimide (EMA) binding is the confirmatory assay for Hereditary Spherocytosis (reduced band 3/spectrin fluorescence)."],
        ["Sodium dithionite tube test", "The solubility test using saponin and sodium dithionite screens for Sickle Cell Hemoglobin (HbS), not Hereditary Spherocytosis."],
        ["Prussian blue iron stain", "Perl's Prussian blue demonstrates siderotic granules and ringed sideroblasts, not spherocyte membrane protein loss."],
        ["Tartrate-resistant acid phosphatase (TRAP)", "TRAP is the cytochemical marker for Hairy Cell Leukemia."],
      ],
    ),
    reserveCase(
      'uphema-reserve-02',
      'uphema-rojas-review',
      "A laboratory technologist performs a manual WBC differential on a peripheral smear from an acute hemolytic crisis and encounters 14 nucleated red blood cells (NRBCs) per 100 WBCs counted.",
      "Because >5 NRBCs per 100 WBCs are present on the smear, which corrective step is required?",
      'B',
      [
        ["Perform a 50-cell differential using unstained saline", "A 50-cell differential is reserved for leukopenic samples with WBC <1.0 × 10⁹/L rather than elevated NRBC counts."],
        ["Calculate the Corrected WBC count to subtract nucleated RBCs counted as leukocytes", "When >5 NRBCs per 100 WBCs appear, the uncorrected WBC is falsely elevated and must be recalculated using the Corrected WBC formula."],
        ["Report the patient as having Chronic Myelogenous Leukemia", "Nucleated RBCs in hemolytic crisis reflect marrow compensation rather than t(9;22) CML."],
        ["Exclude lymphocytes and monocytes from the peripheral WBC differential", "Monocytes and lymphocytes are excluded from the bone marrow M:E ratio, not a peripheral WBC differential."],
      ],
    ),
  ],
  'uploaded-pdf-hema-2': [
    reserveCase(
      'uphema2-reserve-01',
      'uphema2-intro-phlebotomy',
      "A patient with polycythemia (hematocrit = 62%) needs coagulation studies (PT/aPTT). The routine 4.5 mL blue-top 3.2% sodium citrate tube normally contains 0.50 mL anticoagulant (9:1 ratio).",
      "Using the standard polycythemia adjustment formula, why must excess sodium citrate be removed before drawing the blood?",
      'C',
      [
        ["Because excess red cells convert sodium citrate into heparin", "Sodium citrate never turns into heparin; the error is purely volumetric."],
        ["Because citrate lyses red blood cells when hematocrit exceeds 55%", "The adjustment prevents plasma dilution/over-chelation rather than RBC lysis."],
        ["Because reduced plasma volume increases free citrate per mL of plasma, falsely prolonging PT and aPTT", "When Hct ≥55%, smaller plasma volume leaves disproportionate free citrate that chelates added reagent Ca²⁺, falsely prolonging coagulation times."],
        ["Because polycythemia requires upgrading from 3.2% to 3.8% sodium citrate", "3.8% citrate (4:1) is reserved for standard Westergren ESR and is not recommended for coagulation assays."],
      ],
    ),
    reserveCase(
      'uphema2-reserve-02',
      'uphema2-lab-tests',
      "An Improved Neubauer manual platelet count is charged using 1% ammonium oxalate (1:100 dilution), rested 15 minutes in a moist chamber, and read under 40× HPO across 1 mm² (depth 0.1 mm). An average of 125 platelets is counted across both sides (<10% difference).",
      "What is the calculated manual platelet count?",
      'D',
      [
        ["12.5 × 10⁹/L (12,500/mm³)", "This forgets to divide by the 0.1 mm chamber depth."],
        ["25.0 × 10⁹/L (25,000/mm³)", "Check the division by area (1 mm²) × depth (0.1 mm) = 0.1 mm³."],
        ["500 × 10⁹/L (500,000/mm³)", "A 4× multiplier applies to a 0.25 mm² or 1:400 calculation rather than 1 mm² at 1:100."],
        ["125 × 10⁹/L (125,000/mm³)", "Cell count = (125 × 100) / (1 mm² × 0.1 mm) = 125,000/mm³ = 125 × 10⁹/L."],
      ],
    ),
  ],
};
