import type { SubjectModule } from '../types';

export const immunologySerologySubject: SubjectModule = {
  meta: {
    id: 'immunology-serology',
    name: 'Immunology & Serology',
    shortCode: 'IS',
    tagline: 'Antigen-antibody lattice kinetics, immunoassays, and complement/hypersensitivity mechanisms.',
    accent: 'indigo',
    examFocus: 'Prozone/hook effect dilutions, ELISA signal curves, syphilis & ANA serology, and Gell-Coombs types.',
  },
  lessons: [
    {
      id: 'is-zone-of-equivalence',
      title: 'Antigen-Antibody Kinetics, Lattice Theory & Hook Effects',
      estimatedMinutes: 14,
      feynmanSummary:
        'For antibodies and antigens to form a visible clump or capture signal, they have to cross-link in balanced proportions—like dancers holding hands in a chain. Too many antibodies (prozone) or too much antigen (postzone/hook effect) breaks the bridge and tricks the test into reading falsely low or negative.',
      labPrinciple:
        'Marrack’s Lattice Hypothesis states that maximal precipitation or agglutination occurs in the Zone of Equivalence, where multivalent antigens and bivalent/multivalent antibodies cross-link into large insoluble lattices. In the Prozone (antibody excess), every antigenic epitope is coated by separate antibodies without cross-linking; in the Postzone (antigen excess), antibodies are saturated by free soluble antigen. In one-step sandwich immunoassays, extreme analyte excess saturates both capture and label antibodies simultaneously ("high-dose hook effect"), producing a falsely low signal.',
      clinicalCorrelation:
        'A classic board pitfall is a negative undiluted RPR test in a patient with secondary syphilis rash due to prozone; repeating the test at serial dilutions (e.g., 1:2 to 1:64) restores the zone of equivalence and reveals a strongly positive titer. Similarly, massively elevated serum hCG (choriocarcinoma/molar pregnancy), ferritin, or PSA can trigger a high-dose hook effect unless diluted (e.g., 1:10 or 1:100).',
      visualSimId: 'elisa-hook',
      visualPreset: 'zone-of-equivalence',
      highYieldPearls: [
        'Zone of Equivalence = optimal Ag:Ab ratio for maximal visible lattice; Prozone = Ab excess; Postzone = Ag excess.',
        'IgM (pentamer, 10 binding sites, valency 5–10) has high avidity and excels at agglutination and classical complement activation; IgG (monomer) crosses the placenta via FcRn.',
        'Affinity measures the strength of a single Fab-epitope bond; Avidity measures the cumulative functional strength of all multivalent binding sites.',
        'To resolve a suspected prozone or high-dose hook effect, dilute the patient serum and re-assay.',
      ],
    },
    {
      id: 'is-elisa-principles',
      title: 'Immunoassay Formats, ELISA & Serologic Testing',
      estimatedMinutes: 17,
      feynmanSummary:
        'Immunoassays turn invisible molecular binding into measurable color or light. In a sandwich or indirect test, more patient analyte traps more enzyme-labeled tag so the signal goes UP; in a competitive test, the patient’s analyte elbows the labeled tracer off limited binding sites so the signal goes DOWN.',
      labPrinciple:
        'Non-competitive (Sandwich / Indirect) ELISA uses excess solid-phase capture reagent and enzyme-conjugated detection antibody (HRP or ALP): measured signal (absorbance/RLU) is directly proportional to analyte concentration. Competitive ELISA pits unlabeled patient analyte against a fixed amount of enzyme-labeled antigen for a limiting number of antibody binding sites: measured signal is inversely proportional to analyte concentration (highest signal at zero analyte).',
      clinicalCorrelation:
        'Syphilis diagnostics use either traditional screening (nontreponemal RPR/VDRL detecting reagin antibodies against cardiolipin-lecithin-cholesterol; titers fall ≥4-fold with effective treatment) confirmed by treponemal assays (FTA-ABS, TP-PA), or the reverse algorithm (automated treponemal EIA/CIA first, followed by quantitative RPR). Systemic autoimmune screening uses indirect immunofluorescence (IFA) on HEp-2 cells: homogeneous pattern correlates with anti-dsDNA/histone (SLE), speckled with anti-Sm/RNP/SSA/SSB, and centromere with limited scleroderma (CREST).',
      visualSimId: 'elisa-hook',
      visualPreset: 'elisa-principles',
      highYieldPearls: [
        'Sandwich & Indirect ELISA: signal ∝ [analyte]; Competitive ELISA: signal ∝ 1 / [analyte].',
        'RPR/VDRL titers monitor treatment response and reinfection, whereas treponemal tests (FTA-ABS, TP-PA) usually remain reactive for life.',
        'Biological false-positive RPR/VDRL occurs in SLE (antiphospholipid antibodies), pregnancy, infectious mononucleosis, and acute febrile illness.',
        'Acute EBV infectious mononucleosis profile: Heterophile antibody (Monospot) +, VCA-IgM +, VCA-IgG +, EBNA-IgG negative (EBNA rises late during convalescence).',
      ],
    },
    {
      id: 'is-complement-hypersensitivity',
      title: 'Complement Cascade & Gell-Coombs Hypersensitivity',
      estimatedMinutes: 16,
      feynmanSummary:
        'Complement is a domino cascade of plasma proteins that tags microbes for phagocytosis, calls in neutrophils, and punches holes in cell membranes. Meanwhile, hypersensitivity reactions occur when that same immune weaponry misfires against harmless allergens, self cells, or immune complexes.',
      labPrinciple:
        'All three complement pathways—Classical (triggered by IgM or two adjacent IgG Fc regions binding C1qrs → C4b2a), Lectin (mannose-binding lectin [MBL] → C4b2a), and Alternative (spontaneous C3 hydrolysis + Factor B/D/properdin → C3bBb)—converge at C3 convertase to cleave C3 into C3a and C3b. C3b joins to form C5 convertase, generating C5a and assembling the Membrane Attack Complex (MAC, C5b–C9). The CH50 assay measures total classical pathway lytic activity (requires intact C1–C9).',
      clinicalCorrelation:
        'Gell & Coombs classifications: Type I (immediate IgE-mediated mast cell/basophil degranulation: anaphylaxis, allergic rhinitis); Type II (IgG/IgM cytotoxic/receptor-mediated: AIHA, hemolytic transfusion reactions, HDN, Goodpasture syndrome, Graves disease); Type III (soluble Ag-Ab immune complex deposition activating complement: SLE nephritis, post-streptococcal glomerulonephritis, Arthus reaction, serum sickness); Type IV (delayed T-cell/macrophage-mediated, antibody-independent: tuberculin PPD skin test, poison ivy contact dermatitis).',
      visualSimId: 'elisa-hook',
      visualPreset: 'complement-hypersensitivity',
      highYieldPearls: [
        'C3b is the major opsonin; C3a and C5a are potent anaphylatoxins (C5a also drives neutrophil chemotaxis); C5b–C9 forms the MAC.',
        'A CH50 of 0 U/mL with normal AH50 points to a classical early-component deficiency (C1, C4, or C2); low CH50 AND low AH50 points to C3 or terminal MAC (C5–C9, predisposing to recurrent Neisseria infections).',
        'Heat-inactivating serum at 56°C for 30 minutes destroys complement activity (C1q/C2) without denaturing IgG antibodies.',
        '4th/5th-generation HIV assays detect both p24 antigen and HIV-1/2 antibodies, narrowing the window period to ~2 weeks before confirmatory HIV-1/HIV-2 differentiation.',
      ],
    },
  ],
  flashcards: [
    {
      id: 'is-fc-01',
      lessonId: 'is-zone-of-equivalence',
      front: 'Distinguish the Prozone phenomenon from the Postzone phenomenon in serologic agglutination.',
      back: 'Prozone is false-negative/weak reactivity caused by excess antibody saturating antigen epitopes without lattice cross-linking. Postzone is false-negative reactivity caused by excess antigen saturating antibody binding sites.',
      mnemonic: 'Prozone = too much Protein/Antibody; Postzone = antigen overdose.',
      tags: ['prozone', 'lattice-theory', 'serology'],
    },
    {
      id: 'is-fc-02',
      lessonId: 'is-zone-of-equivalence',
      front: 'Why does a one-step sandwich immunoassay show a paradoxically low result at extreme analyte concentrations (high-dose hook effect)?',
      back: 'Excess free antigen simultaneously saturates both the solid-phase capture antibody and the soluble labeled detection antibody, preventing formation of capture-Ab–Ag–label-Ab sandwiches. Serial dilution resolves the hook.',
      tags: ['hook-effect', 'immunoassay', 'sandwich-elisa'],
    },
    {
      id: 'is-fc-03',
      lessonId: 'is-zone-of-equivalence',
      front: 'Compare IgM and IgG regarding molecular structure, placental transfer, complement fixation, and primary vs. secondary immune response.',
      back: 'IgM is a pentamer (10 binding sites), appears first in the primary response, cannot cross the placenta, and is the most efficient complement fixer. IgG is a monomer, dominates the secondary/anamnestic response, and crosses the placenta via FcRn.',
      tags: ['immunoglobulins', 'igm', 'igg'],
    },
    {
      id: 'is-fc-04',
      lessonId: 'is-elisa-principles',
      front: 'How does the signal-to-concentration relationship differ between a Sandwich ELISA and a Competitive ELISA?',
      back: 'In a Sandwich ELISA, signal is directly proportional to analyte concentration (more analyte binds more enzyme conjugate). In a Competitive ELISA, signal is inversely proportional because unlabeled analyte displaces enzyme-labeled tracer.',
      tags: ['elisa', 'immunoassay-kinetics'],
    },
    {
      id: 'is-fc-05',
      lessonId: 'is-elisa-principles',
      front: 'Contrast nontreponemal (RPR/VDRL) and treponemal (FTA-ABS/TP-PA) syphilis tests for screening versus monitoring therapy.',
      back: 'Nontreponemal tests (RPR/VDRL) detect anticardiolipin reagin antibodies and quantitative titers drop ≥4-fold after successful treatment, whereas treponemal tests detect T. pallidum-specific antibodies and typically stay positive for life.',
      tags: ['syphilis', 'rpr', 'fta-abs'],
    },
    {
      id: 'is-fc-06',
      lessonId: 'is-elisa-principles',
      front: 'Match the HEp-2 ANA indirect immunofluorescence pattern to its primary autoantibody and disease association: Homogeneous, Speckled, Centromere.',
      back: 'Homogeneous = anti-dsDNA / anti-histone (SLE, drug-induced lupus); Speckled = anti-Sm, RNP, SSA/Ro, SSB/La (SLE, MCTD, Sjögren); Centromere = anti-centromere (limited systemic sclerosis / CREST).',
      tags: ['ana', 'autoimmune', 'sle'],
    },
    {
      id: 'is-fc-07',
      lessonId: 'is-elisa-principles',
      front: 'What EBV serologic panel distinguishes acute infectious mononucleosis from past resolved infection?',
      back: 'Acute IM: VCA-IgM (+), VCA-IgG (+), EBNA-IgG (−), and usually Monospot (+). Past infection: VCA-IgM (−), VCA-IgG (+), EBNA-IgG (+).',
      mnemonic: 'EBNA appears Late (past infection); VCA-IgM means Acute.',
      tags: ['ebv', 'monospot', 'viral-serology'],
    },
    {
      id: 'is-fc-08',
      lessonId: 'is-complement-hypersensitivity',
      front: 'List the three complement pathways, their C3 convertases, and the principal functions of C3b, C5a, and C5b–C9.',
      back: 'Classical & Lectin form C4b2a; Alternative forms C3bBb. C3b = opsonin; C5a = anaphylatoxin & neutrophil chemoattractant; C5b–C9 = Membrane Attack Complex (MAC) causing osmotic cell lysis.',
      tags: ['complement', 'ch50', 'innate-immunity'],
    },
    {
      id: 'is-fc-09',
      lessonId: 'is-complement-hypersensitivity',
      front: 'Why are patients with terminal complement (C5–C9) deficiency specifically screened with CH50 and susceptible to Neisseria?',
      back: 'CH50 requires all classical components C1 through C9 to lyse antibody-sensitized sheep RBCs, so C5–C9 deficiency yields an undetectable CH50 (<10% or 0) and impairs MAC-mediated bactericidal killing of Neisseria meningitidis/gonorrhoeae.',
      tags: ['complement', 'ch50', 'neisseria'],
    },
    {
      id: 'is-fc-10',
      lessonId: 'is-complement-hypersensitivity',
      front: 'Summarize the immune mediators and classic examples of Gell & Coombs Hypersensitivity Types I–IV.',
      back: 'Type I: IgE + mast cells (anaphylaxis/atopy); Type II: IgG/IgM vs cell-surface Ag (AIHA, HDN, Goodpasture); Type III: soluble Ag-Ab immune complexes + complement (SLE, PSGN, Arthus); Type IV: sensitized T cells/macrophages (PPD, contact dermatitis).',
      mnemonic: 'ACID: Anaphylactic (I), Cytotoxic (II), Immune complex (III), Delayed (IV).',
      tags: ['hypersensitivity', 'gell-coombs'],
    },
  ],
  mcqs: [
    {
      id: 'is-q-01',
      lessonId: 'is-zone-of-equivalence',
      vignette:
        'A 24-year-old man presents with a palm-and-sole rash consistent with secondary syphilis. His treponemal screening assay is strongly reactive, but his undiluted RPR card test is "Nonreactive." When the technologist dilutes the patient serum (keeping the RPR antigen reagent unchanged), strong flocculation appears from 1:4 through 1:64.',
      labValues: [
        { label: 'Treponemal CIA', value: 'Reactive (S/CO 18.4)', refRange: 'Nonreactive (<1.0)', flag: 'H' },
        { label: 'RPR (undiluted serum)', value: 'Nonreactive', refRange: 'Nonreactive', flag: 'N' },
        { label: 'RPR (diluted serum)', value: 'Reactive 1:64', refRange: 'Nonreactive', flag: 'H' },
      ],
      question: 'Which phenomenon explains the false-negative undiluted RPR result?',
      options: [
        {
          id: 'A',
          text: 'Postzone phenomenon caused by excess cardiolipin antigen reagent',
          isCorrect: false,
          rationale:
            'Postzone is caused by excess antigen, not excess antibody. Here, diluting the patient serum lowered the antibody level and restored reactivity.',
        },
        {
          id: 'B',
          text: 'Complement interference destroying patient antibodies',
          isCorrect: false,
          rationale:
            'RPR antigen already contains choline chloride to prevent complement interference, so complement does not explain a dilution-resolved false negative.',
        },
        {
          id: 'C',
          text: 'Prozone phenomenon caused by excess patient antibody blocking lattice formation',
          isCorrect: true,
          rationale:
            'In secondary syphilis, very high antibody levels coat antigen particles individually without cross-linking them. Diluting the serum brings the reaction back into the zone of equivalence.',
        },
        {
          id: 'D',
          text: 'Biological false-positive reaction from another autoimmune condition',
          isCorrect: false,
          rationale:
            'A biological false positive gives a positive RPR with a negative treponemal test—the opposite of this patient’s strongly reactive treponemal CIA.',
        },
      ],
    },
    {
      id: 'is-q-02',
      lessonId: 'is-zone-of-equivalence',
      vignette:
        'A 26-year-old woman with a suspected molar pregnancy (expected markedly elevated β-hCG) has serum β-hCG tested on an automated one-step sandwich immunoassay. The undiluted specimen reads only 200 mIU/mL, but after a 1:100 dilution the corrected result is 500,000 mIU/mL.',
      labValues: [
        { label: 'Serum β-hCG (undiluted)', value: '200 mIU/mL', refRange: '<5 mIU/mL (non-pregnant)', flag: 'H' },
        { label: 'Serum β-hCG (1:100 dilution)', value: '500,000 mIU/mL', refRange: 'Gestational reference', flag: 'H' },
      ],
      question: 'What caused the falsely low undiluted β-hCG result?',
      options: [
        {
          id: 'A',
          text: 'Prozone effect from excess endogenous anti-hCG antibodies',
          isCorrect: false,
          rationale:
            'Prozone involves excess patient antibody. Here, the patient has an overwhelming excess of β-hCG antigen.',
        },
        {
          id: 'B',
          text: 'Heterophile antibody bridging between assay antibodies',
          isCorrect: false,
          rationale:
            'Heterophile antibodies bridge capture and detection antibodies without analyte, producing a falsely HIGH undiluted result rather than a falsely low one.',
        },
        {
          id: 'C',
          text: 'Cross-reactivity with luteinizing hormone (LH)',
          isCorrect: false,
          rationale:
            'LH cross-reactivity would mildly increase an undiluted β-hCG reading, not suppress it to 200 mIU/mL.',
        },
        {
          id: 'D',
          text: 'High-dose hook effect from excess β-hCG saturating capture and detection antibodies separately',
          isCorrect: true,
          rationale:
            'In a one-step sandwich assay, extreme β-hCG excess binds capture and detection antibodies on separate molecules so few complete sandwiches form until the sample is diluted.',
        },
      ],
    },
    {
      id: 'is-q-03',
      lessonId: 'is-elisa-principles',
      vignette:
        'A lab runs a competitive ELISA for serum free T4 (FT4). Unlabeled patient FT4 competes with HRP-labeled T4 tracer for a limited number of solid-phase anti-T4 binding sites. Absorbance is read at 450 nm after adding substrate.',
      labValues: [
        { label: 'Zero Calibrator (0.0 ng/dL)', value: 'A450 = 2.00', refRange: 'Calibration curve', flag: 'N' },
        { label: 'High Calibrator (4.0 ng/dL)', value: 'A450 = 0.40', refRange: 'Calibration curve', flag: 'N' },
        { label: 'Patient Serum', value: 'A450 = 0.20', refRange: 'Compare with calibrators', flag: 'L' },
      ],
      question: 'How should the patient’s absorbance of 0.20 be interpreted?',
      options: [
        {
          id: 'A',
          text: 'Very low FT4 (<0.1 ng/dL) because low signal means low analyte',
          isCorrect: false,
          rationale:
            'Direct proportionality (low signal = low analyte) applies to sandwich ELISA, not competitive assays where signal drops as analyte rises.',
        },
        {
          id: 'B',
          text: 'Markedly elevated FT4 (>4.0 ng/dL) because signal is inversely proportional to analyte concentration',
          isCorrect: true,
          rationale:
            'In a competitive assay, high patient FT4 displaces enzyme-labeled tracer from the limited antibody sites, producing a lower absorbance than the 4.0 ng/dL calibrator.',
        },
        {
          id: 'C',
          text: 'Reagent failure in the zero calibrator well',
          isCorrect: false,
          rationale:
            'A high absorbance (2.00) in the zero calibrator is expected because maximum labeled tracer binds when no unlabeled analyte is present.',
        },
        {
          id: 'D',
          text: 'Incomplete washing leaving unbound enzyme tracer in the patient well',
          isCorrect: false,
          rationale:
            'Leftover unbound enzyme increases color development and falsely raises absorbance, rather than lowering it to 0.20.',
        },
      ],
    },
    {
      id: 'is-q-04',
      lessonId: 'is-elisa-principles',
      vignette:
        'A 19-year-old student presents with fever, sore throat, cervical lymphadenopathy, and reactive lymphocytes on a peripheral blood smear. Epstein-Barr virus (EBV) serology is performed.',
      labValues: [
        { label: 'Monospot (Heterophile Ab)', value: 'Positive', refRange: 'Negative', flag: 'H' },
        { label: 'EBV VCA-IgM', value: 'Positive', refRange: 'Negative', flag: 'H' },
        { label: 'EBV VCA-IgG', value: 'Positive', refRange: 'Negative', flag: 'H' },
        { label: 'EBV EBNA-IgG', value: 'Negative', refRange: 'Negative', flag: 'N' },
      ],
      question: 'Which stage of EBV infection matches this serologic profile?',
      options: [
        {
          id: 'A',
          text: 'Acute primary EBV infectious mononucleosis',
          isCorrect: true,
          rationale:
            'Positive Monospot and VCA-IgM with negative EBNA-IgG is the classic acute primary EBV pattern. Anti-EBNA IgG appears weeks to months later during recovery.',
        },
        {
          id: 'B',
          text: 'Past resolved EBV infection',
          isCorrect: false,
          rationale:
            'Past resolved infection shows negative VCA-IgM with positive VCA-IgG and positive EBNA-IgG.',
        },
        {
          id: 'C',
          text: 'Cytomegalovirus (CMV) mononucleosis',
          isCorrect: false,
          rationale:
            'CMV mononucleosis is heterophile-negative (Monospot negative) and would not generate positive EBV VCA-IgM.',
        },
        {
          id: 'D',
          text: 'EBV-naive (never infected)',
          isCorrect: false,
          rationale:
            'An EBV-naive individual tests negative for all EBV antibodies (VCA-IgM, VCA-IgG, and EBNA-IgG).',
        },
      ],
    },
    {
      id: 'is-q-05',
      lessonId: 'is-complement-hypersensitivity',
      vignette:
        'A 27-year-old woman with systemic lupus erythematosus (SLE) develops proteinuria. Kidney biopsy shows granular IgG and complement deposits in the glomeruli, and serum testing reveals markedly reduced C3, C4, and CH50.',
      labValues: [
        { label: 'ANA (HEp-2 IFA)', value: '1:640 Homogeneous', refRange: '<1:40', flag: 'H' },
        { label: 'Anti-dsDNA', value: '240 IU/mL', refRange: '<30 IU/mL', flag: 'H' },
        { label: 'Serum C3', value: '42 mg/dL', refRange: '88–201 mg/dL', flag: 'L' },
        { label: 'Serum C4', value: '7 mg/dL', refRange: '16–47 mg/dL', flag: 'L' },
        { label: 'CH50', value: '12 U/mL', refRange: '31–60 U/mL', flag: 'L' },
      ],
      question: 'Which Gell & Coombs hypersensitivity mechanism explains the glomerular deposits and low C3/C4?',
      options: [
        {
          id: 'A',
          text: 'Type I hypersensitivity (IgE-mediated mast cell degranulation)',
          isCorrect: false,
          rationale:
            'Type I allergic reactions are driven by IgE and histamine release and do not consume serum C3, C4, or CH50.',
        },
        {
          id: 'B',
          text: 'Type II hypersensitivity (direct cytotoxic antibodies against cell-surface antigens)',
          isCorrect: false,
          rationale:
            'Type II reactions target fixed cell or membrane antigens (as in AIHA or Goodpasture syndrome), whereas SLE nephritis involves circulating DNA–anti-dsDNA complexes.',
        },
        {
          id: 'C',
          text: 'Type III hypersensitivity (soluble immune complex deposition activating complement)',
          isCorrect: true,
          rationale:
            'Circulating anti-dsDNA–DNA immune complexes deposit in glomerular vessels and activate the classical complement pathway, consuming C4, C3, and CH50.',
        },
        {
          id: 'D',
          text: 'Type IV hypersensitivity (T-cell–mediated delayed reaction)',
          isCorrect: false,
          rationale:
            'Type IV hypersensitivity is mediated by T cells and macrophages without antibody deposits or complement consumption.',
        },
      ],
    },
    {
      id: 'is-q-06',
      lessonId: 'is-zone-of-equivalence',
      vignette:
        'An immunocompromised patient with severe cryptococcal meningitis has CSF tested by a latex agglutination assay in which latex beads are coated with anti-Cryptococcus antibodies to detect fungal capsular antigen. Undiluted CSF shows no clumping (0+), but a 1:100 dilution produces strong 4+ agglutination.',
      labValues: [
        { label: 'CSF Cryptococcal Antigen (undiluted)', value: 'Negative (0+)', refRange: 'Negative', flag: 'N' },
        { label: 'CSF Cryptococcal Antigen (1:100)', value: 'Positive (4+)', refRange: 'Negative', flag: 'H' },
        { label: 'CSF India Ink', value: 'Encapsulated budding yeast', refRange: 'Negative', flag: 'H' },
      ],
      question: 'Which phenomenon explains the false-negative undiluted latex agglutination result?',
      options: [
        {
          id: 'A',
          text: 'Postzone phenomenon caused by excess fungal antigen saturating the antibody-coated beads',
          isCorrect: true,
          rationale:
            'Because the patient’s CSF contains massive amounts of free fungal antigen, all antibody sites on the latex beads become saturated without cross-linking (postzone). Diluting the CSF restores lattice formation.',
        },
        {
          id: 'B',
          text: 'Prozone phenomenon caused by excess patient antibodies in the CSF',
          isCorrect: false,
          rationale:
            'Prozone is caused by excess patient antibody (as in RPR). This assay detects fungal antigen in CSF using reagent antibodies on the beads.',
        },
        {
          id: 'C',
          text: 'Rheumatoid factor cross-linking the reagent beads',
          isCorrect: false,
          rationale:
            'Rheumatoid factor causes a false-POSITIVE latex agglutination in undiluted samples, not a false negative.',
        },
        {
          id: 'D',
          text: 'Low-avidity IgE coating on the latex reagent',
          isCorrect: false,
          rationale:
            'Reagent beads use high-avidity IgG/IgM antibodies, not IgE, and avidity does not explain why a 1:100 dilution turns strongly positive.',
        },
      ],
    },
    {
      id: 'is-q-07',
      lessonId: 'is-zone-of-equivalence',
      vignette:
        'A newborn with suspected congenital toxoplasmosis has paired maternal and neonatal serum tested for anti-Toxoplasma antibodies. Both mother and newborn are positive for IgG at identical titers, while the newborn is also positive for anti-Toxoplasma IgM.',
      labValues: [
        { label: 'Maternal Anti-Toxoplasma IgG', value: 'Positive (1:256)', refRange: 'Negative', flag: 'H' },
        { label: 'Neonatal Anti-Toxoplasma IgG', value: 'Positive (1:256)', refRange: 'Negative', flag: 'H' },
        { label: 'Neonatal Anti-Toxoplasma IgM', value: 'Positive (1:64)', refRange: 'Negative', flag: 'H' },
      ],
      question: 'Why does neonatal IgM confirm congenital infection whereas neonatal IgG alone does not?',
      options: [
        {
          id: 'A',
          text: 'IgG cannot cross the placenta, so neonatal IgG must come from fetal infection',
          isCorrect: false,
          rationale:
            'Maternal IgG actively crosses the placenta via FcRn receptors, so matching IgG titers at birth usually reflect passive transfer from the mother.',
        },
        {
          id: 'B',
          text: 'IgG crosses the placenta from the mother, whereas pentameric IgM cannot—so neonatal IgM proves fetal antibody production',
          isCorrect: true,
          rationale:
            'Monomeric IgG crosses the placenta efficiently, so neonatal IgG may simply be maternal. IgM is a large pentamer that cannot cross the placenta, confirming the infant mounted its own in utero immune response.',
        },
        {
          id: 'C',
          text: 'Maternal IgM crosses the placenta only during acute third-trimester infection',
          isCorrect: false,
          rationale:
            'IgM never crosses an intact placenta regardless of when maternal infection occurred.',
        },
        {
          id: 'D',
          text: 'Neonates are unable to synthesize IgM until 6 months of age',
          isCorrect: false,
          rationale:
            'Fetuses and newborns can produce pathogen-specific IgM in response to intrauterine infections like Toxoplasma.',
        },
      ],
    },
    {
      id: 'is-q-08',
      lessonId: 'is-elisa-principles',
      vignette:
        'A 25-year-old woman with systemic lupus erythematosus (SLE) has a reactive screening RPR at a low titer (1:2) on a routine pre-employment check. She has no history or symptoms of syphilis, and both specific treponemal confirmatory tests are nonreactive.',
      labValues: [
        { label: 'RPR Card Test (nontreponemal)', value: 'Reactive (1:2)', refRange: 'Nonreactive', flag: 'H' },
        { label: 'TP-PA (treponemal)', value: 'Nonreactive', refRange: 'Nonreactive', flag: 'N' },
        { label: 'FTA-ABS (treponemal)', value: 'Nonreactive', refRange: 'Nonreactive', flag: 'N' },
        { label: 'ANA (HEp-2 IFA)', value: '1:320 Homogeneous', refRange: '<1:40', flag: 'H' },
      ],
      question: 'How should these discordant syphilis results be interpreted?',
      options: [
        {
          id: 'A',
          text: 'Successfully treated past syphilis',
          isCorrect: false,
          rationale:
            'Successfully treated syphilis typically shows a nonreactive (or falling) RPR alongside persistently REACTIVE treponemal tests (TP-PA/FTA-ABS).',
        },
        {
          id: 'B',
          text: 'Secondary syphilis with a prozone effect',
          isCorrect: false,
          rationale:
            'Secondary syphilis produces strongly reactive treponemal antibodies (TP-PA/FTA-ABS) and high RPR titers once diluted.',
        },
        {
          id: 'C',
          text: 'Late tertiary syphilis',
          isCorrect: false,
          rationale:
            'Specific treponemal tests stay reactive in late syphilis; negative TP-PA and FTA-ABS rule out established syphilis.',
        },
        {
          id: 'D',
          text: 'Biological false-positive (BFP) RPR associated with SLE/antiphospholipid antibodies',
          isCorrect: true,
          rationale:
            'RPR detects anticardiolipin antibodies, which frequently cross-react in SLE, pregnancy, or acute viral illness. Nonreactive treponemal tests confirm a biological false positive.',
        },
      ],
    },
    {
      id: 'is-q-09',
      lessonId: 'is-elisa-principles',
      vignette:
        'A 49-year-old woman presents with Raynaud phenomenon, esophageal dysmotility, sclerodactyly, and telangiectasias. Indirect immunofluorescence (IFA) on HEp-2 cells reveals discrete fluorescent dots lined up neatly along the metaphase chromosome plate.',
      labValues: [
        { label: 'ANA (HEp-2 IFA)', value: '1:640 (discrete dots on metaphase chromosomes)', refRange: '<1:40', flag: 'H' },
        { label: 'Anti-dsDNA', value: 'Negative', refRange: 'Negative', flag: 'N' },
        { label: 'Anti-Scl-70', value: 'Negative', refRange: 'Negative', flag: 'N' },
      ],
      question: 'Which autoantibody and clinical syndrome match this HEp-2 IFA pattern?',
      options: [
        {
          id: 'A',
          text: 'Anti-histone antibodies — drug-induced lupus',
          isCorrect: false,
          rationale:
            'Anti-histone antibodies create a smooth, diffuse homogeneous nuclear stain rather than discrete dots on metaphase chromosomes.',
        },
        {
          id: 'B',
          text: 'Anti-SSA/Ro and anti-SSB/La antibodies — Sjögren syndrome',
          isCorrect: false,
          rationale:
            'Anti-SSA/SSB antibodies yield a fine speckled interphase pattern and leave the metaphase chromosome plate unstained.',
        },
        {
          id: 'C',
          text: 'Anti-centromere antibodies — limited systemic sclerosis (CREST syndrome)',
          isCorrect: true,
          rationale:
            'Discrete fluorescent dots aligned on metaphase chromosomes identify anti-centromere antibodies, which are strongly linked to limited systemic sclerosis (CREST syndrome).',
        },
        {
          id: 'D',
          text: 'Anti-Sm antibodies — systemic lupus erythematosus (SLE)',
          isCorrect: false,
          rationale:
            'Anti-Sm produces a coarse speckled nuclear pattern in interphase cells without discrete centromere dots on metaphase chromosomes.',
        },
      ],
    },
    {
      id: 'is-q-10',
      lessonId: 'is-complement-hypersensitivity',
      vignette:
        'A 17-year-old boy is hospitalized for his third episode of invasive Neisseria meningitidis infection in two years. Quantitative immunoglobulins are normal, so a functional complement workup is performed.',
      labValues: [
        { label: 'CH50 (Classical Pathway)', value: '0 U/mL', refRange: '31–60 U/mL', flag: 'L' },
        { label: 'AH50 (Alternative Pathway)', value: '0 U/mL', refRange: '75–170 U/mL', flag: 'L' },
        { label: 'Serum C3', value: '132 mg/dL', refRange: '88–201 mg/dL', flag: 'N' },
        { label: 'Serum C4', value: '28 mg/dL', refRange: '16–47 mg/dL', flag: 'N' },
      ],
      question: 'Which complement defect explains undetectable CH50 and AH50 with normal C3 and C4?',
      options: [
        {
          id: 'A',
          text: 'Terminal Membrane Attack Complex (C5–C9) deficiency',
          isCorrect: true,
          rationale:
            'Both CH50 and AH50 depend on the shared terminal pathway (C5–C9) to lyse target RBCs. Normal C3 and C4 rule out early-pathway defects and pinpoint a C5–C9 deficiency, which classically predisposes to recurrent Neisseria infections.',
        },
        {
          id: 'B',
          text: 'Hereditary C2 deficiency',
          isCorrect: false,
          rationale:
            'C2 is exclusive to the classical pathway, so C2 deficiency causes CH50 = 0 while leaving AH50 completely normal.',
        },
        {
          id: 'C',
          text: 'C1-esterase inhibitor (C1-INH) deficiency',
          isCorrect: false,
          rationale:
            'C1-INH deficiency (hereditary angioedema) leads to uncontrolled C1 activation and markedly LOW C4 levels, not normal C4 with recurrent Neisseria infections.',
        },
        {
          id: 'D',
          text: 'Immune-complex complement consumption in active SLE',
          isCorrect: false,
          rationale:
            'Active immune-complex consumption lowers serum C3 and C4 levels alongside CH50.',
        },
      ],
    },
    {
      id: 'is-q-11',
      lessonId: 'is-complement-hypersensitivity',
      vignette:
        'A 30-year-old man develops fever, rash, and oral ulcers 14 days after unprotected sexual exposure. Blood is evaluated using the CDC HIV diagnostic algorithm, starting with a 4th-generation combo assay that detects both HIV-1 p24 antigen and HIV-1/2 antibodies.',
      labValues: [
        { label: '4th-Gen HIV-1/2 Ag/Ab Combo', value: 'Reactive', refRange: 'Nonreactive', flag: 'H' },
        { label: 'HIV-1/HIV-2 Ab Differentiation', value: 'Negative / Negative', refRange: 'Negative', flag: 'N' },
        { label: 'Reflex HIV-1 RNA NAAT (Viral Load)', value: '1,500,000 copies/mL', refRange: 'Not detected', flag: 'H' },
      ],
      question: 'What is the correct interpretation of this HIV testing pattern?',
      options: [
        {
          id: 'A',
          text: 'False-positive screening assay with no HIV infection',
          isCorrect: false,
          rationale:
            'A false-positive screen would have an undetectable HIV-1 RNA NAAT. A viral load of 1.5 million copies/mL confirms true infection.',
        },
        {
          id: 'B',
          text: 'Acute primary HIV-1 infection detected before antibody seroconversion',
          isCorrect: true,
          rationale:
            'About 2 weeks after exposure, viral RNA and p24 antigen are high before IgG antibodies become detectable—causing a reactive 4th-gen combo test, negative antibody differentiation, and strongly positive HIV-1 RNA NAAT.',
        },
        {
          id: 'C',
          text: 'Chronic established HIV-2 infection',
          isCorrect: false,
          rationale:
            'Chronic HIV-2 would test positive for HIV-2 antibodies on the differentiation assay and negative on an HIV-1–specific RNA NAAT.',
        },
        {
          id: 'D',
          text: 'Well-controlled chronic HIV-1 on antiretroviral therapy',
          isCorrect: false,
          rationale:
            'Patients with controlled chronic HIV-1 are antibody-positive on differentiation testing and have suppressed (undetectable) viral RNA.',
        },
      ],
    },
    {
      id: 'is-q-12',
      lessonId: 'is-complement-hypersensitivity',
      vignette:
        'A 33-year-old healthcare worker receives a routine Mantoux tuberculin (PPD) skin test. No wheal or flare appears at 15 minutes, but at 48 hours the site shows a firm, 18 mm area of induration. Biopsy of this type of reaction reveals lymphocytes and macrophages.',
      labValues: [
        { label: '15-Minute Wheal/Flare', value: 'Absent (0 mm)', refRange: 'Absent', flag: 'N' },
        { label: '48-Hour Induration', value: '18 mm (firm)', refRange: '<10 mm (healthcare worker)', flag: 'H' },
        { label: 'Serum Total IgE', value: '32 IU/mL', refRange: '<100 IU/mL', flag: 'N' },
      ],
      question: 'Which Gell & Coombs hypersensitivity mechanism causes the 48-hour induration?',
      options: [
        {
          id: 'A',
          text: 'Type I immediate hypersensitivity (IgE and mast cells)',
          isCorrect: false,
          rationale:
            'Type I reactions occur within 15–30 minutes as a histamine-driven wheal and flare, which was absent here.',
        },
        {
          id: 'B',
          text: 'Type II cytotoxic hypersensitivity (IgG/IgM against cell surfaces)',
          isCorrect: false,
          rationale:
            'Type II reactions involve antibodies binding directly to host cell surfaces (such as AIHA or transfusion reactions), not a delayed cellular skin infiltrate.',
        },
        {
          id: 'C',
          text: 'Type III immune-complex hypersensitivity (Arthus reaction)',
          isCorrect: false,
          rationale:
            'An Arthus reaction peaks at 4–10 hours with immune-complex vasculitis and neutrophils, whereas PPD induration peaks at 48–72 hours with lymphocytes and macrophages.',
        },
        {
          id: 'D',
          text: 'Type IV delayed-type hypersensitivity (sensitized T cells and macrophages)',
          isCorrect: true,
          rationale:
            'The PPD skin test is the classic Type IV cell-mediated reaction: sensitized CD4+ Th1 cells release cytokines that recruit macrophages over 48–72 hours without antibodies or complement.',
        },
      ],
    },
  ],
};
