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
        'A 24-year-old man presents with a generalized non-pruritic maculopapular rash involving his palms and soles, plus patchy alopecia. The screening treponemal chemiluminescent immunoassay (CIA) is strongly reactive, but the undiluted reflex RPR card test is reported as "Nonreactive." When the technologist repeats the RPR at serial twofold dilutions, the test becomes strongly flocculating from 1:4 through 1:64.',
      labValues: [
        { label: 'Treponemal CIA', value: 'Reactive (S/CO 18.4)', refRange: 'Nonreactive (<1.0)', flag: 'H' },
        { label: 'RPR (undiluted)', value: 'Nonreactive', refRange: 'Nonreactive', flag: 'N' },
        { label: 'RPR (serial dilution)', value: 'Reactive 1:64', refRange: 'Nonreactive', flag: 'H' },
      ],
      question: 'Which immunologic phenomenon explains the false-negative undiluted RPR result?',
      options: [
        {
          id: 'A',
          text: 'Postzone phenomenon due to cardiolipin antigen excess',
          isCorrect: false,
          rationale:
            'Postzone reflects excess antigen rather than excess patient antibody; diluting patient serum lowers antibody concentration—confirming prozone.',
        },
        {
          id: 'B',
          text: 'Complement interference inactivating IgG reagin antibodies',
          isCorrect: false,
          rationale:
            'RPR antigen contains choline chloride/EDTA so heat inactivation is unnecessary, and complement would not be overcome by simple saline dilution.',
        },
        {
          id: 'C',
          text: 'Prozone phenomenon due to massive antibody excess in secondary syphilis',
          isCorrect: true,
          rationale:
            'In secondary syphilis, exceptionally high anticardiolipin antibody concentrations coat all antigen particles individually, preventing cross-linking lattice formation until diluted into the zone of equivalence.',
        },
        {
          id: 'D',
          text: 'Biological false-positive reaction from heterophile antibodies',
          isCorrect: false,
          rationale:
            'A biological false positive produces a positive (usually low-titer ≤1:4) RPR with a negative treponemal confirmatory test—the exact opposite of this case.',
        },
      ],
    },
    {
      id: 'is-q-02',
      lessonId: 'is-zone-of-equivalence',
      vignette:
        'A 26-year-old woman with hyperemesis gravidarum, uterine size larger than dates, and an ultrasound showing a "snowstorm" intrauterine pattern has serum total β-hCG measured on an automated one-step sandwich chemiluminescent analyzer. The undiluted specimen reads 180 mIU/mL, which contradicts the clinical picture. On 1:100 dilution, the corrected result is 485,000 mIU/mL.',
      labValues: [
        { label: 'Serum β-hCG (undiluted)', value: '180 mIU/mL', refRange: '<5 mIU/mL (non-pregnant)', flag: 'H' },
        { label: 'Serum β-hCG (1:100 dilution)', value: '485,000 mIU/mL', refRange: 'Gestational reference', flag: 'H' },
      ],
      question: 'What caused the markedly underestimated undiluted β-hCG value?',
      options: [
        {
          id: 'A',
          text: 'Prozone effect caused by endogenous anti-hCG autoantibodies',
          isCorrect: false,
          rationale:
            'Prozone refers to excess antibody blocking lattice formation; here the excess is the patient’s analyte (hCG antigen), producing a high-dose hook effect.',
        },
        {
          id: 'B',
          text: 'Heterophile antibody bridging creating a false-positive elevation',
          isCorrect: false,
          rationale:
            'Heterophile antibodies bridge capture and detection antibodies in the absence of analyte, causing falsely HIGH undiluted results that typically drop non-linearly on dilution.',
        },
        {
          id: 'C',
          text: 'Cross-reactivity with luteinizing hormone (LH)',
          isCorrect: false,
          rationale:
            'LH cross-reactivity would mildly elevate, not falsely suppress, an undiluted β-hCG result.',
        },
        {
          id: 'D',
          text: 'High-dose hook effect saturating both capture and detection antibodies',
          isCorrect: true,
          rationale:
            'In a one-step sandwich immunoassay, extreme analyte concentrations (as in molar pregnancy or choriocarcinoma) saturate solid-phase capture and soluble signal antibodies separately, preventing sandwich formation until diluted.',
        },
      ],
    },
    {
      id: 'is-q-03',
      lessonId: 'is-elisa-principles',
      vignette:
        'A laboratory evaluates a competitive ELISA for serum free thyroxine (FT4) where horseradish peroxidase (HRP)-labeled T4 competes with patient FT4 for limiting solid-phase anti-T4 antibodies. After adding TMB substrate, absorbance is read at 450 nm.',
      labValues: [
        { label: 'Zero Calibrator (0.0 ng/dL)', value: 'A450 = 2.10', refRange: 'Calibration curve', flag: 'N' },
        { label: 'High Calibrator (4.0 ng/dL)', value: 'A450 = 0.35', refRange: 'Calibration curve', flag: 'N' },
        { label: 'Patient Serum', value: 'A450 = 0.22', refRange: 'Calibrator curve (low A450 = high FT4)' },
      ],
      question: 'How should the patient’s absorbance of 0.22 be interpreted?',
      options: [
        {
          id: 'A',
          text: 'The patient has severe hypothyroidism (<0.1 ng/dL) because low absorbance indicates low analyte',
          isCorrect: false,
          rationale:
            'Direct proportionality (low signal = low analyte) applies to sandwich/non-competitive ELISA, not competitive assays where the calibration curve slopes downward.',
        },
        {
          id: 'B',
          text: 'The patient has a markedly elevated FT4 (>4.0 ng/dL) because signal is inversely proportional to analyte concentration',
          isCorrect: true,
          rationale:
            'In a competitive immunoassay, abundant unlabeled patient FT4 outcompetes HRP-T4 tracer for the limited capture antibody sites, leaving less enzyme bound and generating a lower absorbance than the 4.0 ng/dL calibrator.',
        },
        {
          id: 'C',
          text: 'Substrate depletion occurred in the zero calibrator',
          isCorrect: false,
          rationale:
            'A450 of 2.10 in the zero calibrator is expected maximum tracer binding in a competitive assay, not an error.',
        },
        {
          id: 'D',
          text: 'The washing step failed to remove unbound HRP-T4 in the patient well',
          isCorrect: false,
          rationale:
            'Incomplete washing leaves excess HRP enzyme in the well, which would falsely INCREASE absorbance, not decrease it to 0.22.',
        },
      ],
    },
    {
      id: 'is-q-04',
      lessonId: 'is-elisa-principles',
      vignette:
        'A 19-year-old college student presents with 5 days of fever, exudative pharyngitis, and posterior cervical lymphadenopathy. A CBC shows 54% lymphocytes with many large reactive lymphocytes. Serology results are reported below.',
      labValues: [
        { label: 'Monospot (Heterophile Ab)', value: 'Positive', refRange: 'Negative', flag: 'H' },
        { label: 'EBV VCA-IgM', value: 'Positive', refRange: 'Negative', flag: 'H' },
        { label: 'EBV VCA-IgG', value: 'Positive', refRange: 'Negative', flag: 'H' },
        { label: 'EBV EBNA-IgG', value: 'Negative', refRange: 'Negative', flag: 'N' },
      ],
      question: 'Which stage of Epstein-Barr virus infection is demonstrated by this serologic profile?',
      options: [
        {
          id: 'A',
          text: 'Acute primary EBV infectious mononucleosis',
          isCorrect: true,
          rationale:
            'Positive heterophile antibody and VCA-IgM combined with negative EBNA-IgG is the classic serologic signature of acute primary EBV infection. Anti-EBNA IgG does not appear until weeks to months into convalescence.',
        },
        {
          id: 'B',
          text: 'Past resolved EBV infection with lifelong immunity',
          isCorrect: false,
          rationale:
            'Past infection displays negative VCA-IgM and positive VCA-IgG plus positive EBNA-IgG.',
        },
        {
          id: 'C',
          text: 'False-positive Monospot caused by cytomegalovirus (CMV)',
          isCorrect: false,
          rationale:
            'CMV causes heterophile-negative mononucleosis and would not produce positive EBV VCA-IgM.',
        },
        {
          id: 'D',
          text: 'EBV-naive susceptible host',
          isCorrect: false,
          rationale:
            'An EBV-naive individual is negative for all EBV markers (VCA-IgM, VCA-IgG, and EBNA-IgG).',
        },
      ],
    },
    {
      id: 'is-q-05',
      lessonId: 'is-complement-hypersensitivity',
      vignette:
        'A 27-year-old woman with malar rash, arthralgias, and new-onset proteinuria undergoes autoimmune and complement evaluation. A HEp-2 indirect immunofluorescence ANA shows a bright homogeneous nuclear pattern at 1:640.',
      labValues: [
        { label: 'ANA (HEp-2 IFA)', value: '1:640 Homogeneous', refRange: '<1:40', flag: 'H' },
        { label: 'Anti-dsDNA', value: '240 IU/mL', refRange: '<30 IU/mL', flag: 'H' },
        { label: 'Serum C3', value: '42 mg/dL', refRange: '88–201 mg/dL', flag: 'L' },
        { label: 'Serum C4', value: '7 mg/dL', refRange: '16–47 mg/dL', flag: 'L' },
        { label: 'CH50', value: '12 U/mL', refRange: '31–60 U/mL', flag: 'L' },
      ],
      question: 'Which hypersensitivity mechanism accounts for the low C3, low C4, and lupus nephritis?',
      options: [
        {
          id: 'A',
          text: 'Type I hypersensitivity (IgE-mediated mast cell activation)',
          isCorrect: false,
          rationale:
            'Type I reactions involve IgE cross-linking on mast cells/basophils and do not consume C3, C4, or CH50.',
        },
        {
          id: 'B',
          text: 'Type II hypersensitivity against glomerular basement membrane type IV collagen',
          isCorrect: false,
          rationale:
            'Linear anti-GBM IgG deposition describes Goodpasture syndrome (Type II) rather than anti-dsDNA immune-complex lupus nephritis with hypocomplementemia.',
        },
        {
          id: 'C',
          text: 'Type III hypersensitivity (circulating immune complex deposition activating classical complement)',
          isCorrect: true,
          rationale:
            'Anti-dsDNA antibodies bind circulating DNA to form immune complexes that deposit in glomeruli and consume classical pathway complement components (decreasing C4, C3, and CH50)—classic Type III hypersensitivity.',
        },
        {
          id: 'D',
          text: 'Type IV delayed-type hypersensitivity mediated solely by CD8+ T cells',
          isCorrect: false,
          rationale:
            'Type IV hypersensitivity is antibody- and complement-independent, whereas this patient demonstrates marked classical complement consumption (low C4, C3, CH50).',
        },
      ],
    },
    {
      id: 'is-q-06',
      lessonId: 'is-zone-of-equivalence',
      vignette:
        'A 38-year-old immunocompromised patient with severe cryptococcal meningitis has cerebrospinal fluid tested by a latex agglutination assay for Cryptococcus neoformans capsular polysaccharide antigen. The undiluted CSF shows no visible agglutination, yet a 1:100 dilution produces strong 4+ agglutination. Adding extra soluble cryptococcal antigen to the undiluted reaction fails to restore clumping.',
      labValues: [
        { label: 'CSF Cryptococcal Antigen (undiluted)', value: 'Negative (0+)', refRange: 'Negative', flag: 'N' },
        { label: 'CSF Cryptococcal Antigen (1:100)', value: 'Positive (4+)', refRange: 'Negative', flag: 'H' },
        { label: 'CSF India Ink / Culture', value: 'Encapsulated budding yeast', refRange: 'Negative', flag: 'H' },
      ],
      question: 'Which kinetic phenomenon explains the negative undiluted latex agglutination result?',
      options: [
        {
          id: 'A',
          text: 'Postzone phenomenon caused by overwhelming free soluble antigen saturating the reagent antibody sites',
          isCorrect: true,
          rationale:
            'In an antigen-detection latex agglutination test, massive fungal polysaccharide concentration in CSF saturates all Fab sites on the antibody-coated latex beads without bridging them (postzone/antigen excess). Diluting the CSF reduces antigen concentration back into the zone of equivalence.',
        },
        {
          id: 'B',
          text: 'Prozone phenomenon caused by excess patient IgM autoantibodies',
          isCorrect: false,
          rationale:
            'Prozone refers to excess patient ANTIBODY preventing cross-linking (such as in RPR). Here the assay detects fungal ANTIGEN in CSF, so excess CSF polysaccharide represents the postzone.',
        },
        {
          id: 'C',
          text: 'Rheumatoid factor cross-linking the Fc portion of reagent IgG',
          isCorrect: false,
          rationale:
            'Rheumatoid factor causes a FALSE-POSITIVE latex agglutination in undiluted specimens, not a false-negative result.',
        },
        {
          id: 'D',
          text: 'Loss of avidity due to low-affinity IgE antibodies',
          isCorrect: false,
          rationale:
            'Reagent latex beads use high-avidity IgG/IgM anti-cryptococcal antibodies, not IgE, and avidity does not explain recovery of 4+ reactivity upon 1:100 dilution.',
        },
      ],
    },
    {
      id: 'is-q-07',
      lessonId: 'is-zone-of-equivalence',
      vignette:
        'A newborn infant presents with hepatosplenomegaly, microcephaly, and periventricular calcifications. Paired maternal and neonatal sera are evaluated for anti-Toxoplasma gondii antibodies, and a 2-mercaptoethanol (2-ME) / dithiothreitol (DTT) reduction treatment is performed on the infant serum before re-testing.',
      labValues: [
        { label: 'Maternal Anti-Toxoplasma IgG', value: 'Positive (1:256)', refRange: 'Negative', flag: 'H' },
        { label: 'Neonatal Anti-Toxoplasma IgG', value: 'Positive (1:256)', refRange: 'Negative', flag: 'H' },
        { label: 'Neonatal Anti-Toxoplasma IgM (untreated)', value: 'Positive (1:64)', refRange: 'Negative', flag: 'H' },
        { label: 'Neonatal Serum Post-DTT Treatment', value: 'IgM reactivity abolished; IgG unchanged', refRange: 'N/A', flag: 'N' },
      ],
      question: 'Why does the neonatal anti-Toxoplasma IgM confirm congenital infection whereas maternal-matched IgG alone does not?',
      options: [
        {
          id: 'A',
          text: 'IgG cannot cross the placenta, so neonatal IgG must be synthesized in utero',
          isCorrect: false,
          rationale:
            'Maternal IgG actively crosses the placenta via the neonatal Fc receptor (FcRn), so neonatal IgG at birth routinely reflects passive maternal transfer.',
        },
        {
          id: 'B',
          text: 'Pentameric IgM does not cross the placenta, so infant IgM proves fetal immune synthesis; DTT cleaves its J-chain disulfide bonds',
          isCorrect: true,
          rationale:
            'IgM is a large ~900 kDa pentamer that cannot cross the placenta, so pathogen-specific IgM in neonatal blood confirms congenital infection. Sulfhydryl reducing agents (2-ME or DTT) break disulfide bonds in pentameric IgM, abolishing IgM agglutination while leaving monomeric IgG intact.',
        },
        {
          id: 'C',
          text: 'IgM has lower avidity than IgG and therefore crosses the placenta only during acute infection',
          isCorrect: false,
          rationale:
            'IgM has high functional avidity (10 binding sites) and never crosses the intact placental barrier regardless of maternal infection acuity.',
        },
        {
          id: 'D',
          text: 'DTT selectively denatures maternal IgG heavy chains while preserving fetal IgM',
          isCorrect: false,
          rationale:
            'DTT/2-ME selectively dissociates pentameric IgM into inactive subunits while preserving monomeric IgG reactivity.',
        },
      ],
    },
    {
      id: 'is-q-08',
      lessonId: 'is-elisa-principles',
      vignette:
        'A 25-year-old woman undergoing pre-employment screening has an unexpected reactive RPR card test at a 1:2 titer. She has no history of genital ulcers, rash, or antibiotic therapy for syphilis, and she recently started hydroxychloroquine for joint pain and photosensitivity. Reflex treponemal testing is performed.',
      labValues: [
        { label: 'RPR Card Test', value: 'Reactive (1:2)', refRange: 'Nonreactive', flag: 'H' },
        { label: 'TP-PA (Treponema pallidum particle agglutination)', value: 'Nonreactive', refRange: 'Nonreactive', flag: 'N' },
        { label: 'FTA-ABS', value: 'Nonreactive', refRange: 'Nonreactive', flag: 'N' },
        { label: 'ANA (HEp-2 IFA)', value: '1:320 Homogeneous', refRange: '<1:40', flag: 'H' },
      ],
      question: 'How should this discordant syphilis serology profile be interpreted?',
      options: [
        {
          id: 'A',
          text: 'Successfully treated past syphilis infection',
          isCorrect: false,
          rationale:
            'Successfully treated syphilis typically shows a NONREACTIVE (or ≥4-fold decreased) RPR and a persistently REACTIVE treponemal test (TP-PA/FTA-ABS).',
        },
        {
          id: 'B',
          text: 'Secondary syphilis masked by the prozone phenomenon',
          isCorrect: false,
          rationale:
            'Secondary syphilis produces strongly reactive treponemal antibodies (TP-PA/FTA-ABS) and high RPR titers once diluted.',
        },
        {
          id: 'C',
          text: 'Tertiary neurosyphilis requiring CSF VDRL confirmation',
          isCorrect: false,
          rationale:
            'Tertiary syphilis retains reactive treponemal tests (TP-PA/FTA-ABS) for life; negative treponemal assays argue against syphilis.',
        },
        {
          id: 'D',
          text: 'Biological false-positive (BFP) nontreponemal reaction associated with SLE/antiphospholipid antibodies',
          isCorrect: true,
          rationale:
            'RPR detects anticardiolipin reagin antibodies, which can cross-react in systemic lupus erythematosus (antiphospholipid antibodies), pregnancy, or acute viral illness. Negative specific treponemal tests (TP-PA and FTA-ABS) confirm a biological false-positive RPR.',
        },
      ],
    },
    {
      id: 'is-q-09',
      lessonId: 'is-elisa-principles',
      vignette:
        'A 49-year-old woman presents with Raynaud phenomenon, esophageal dysmotility, sclerodactyly, and facial telangiectasias. An indirect immunofluorescence assay (IFA) on HEp-2 substrate shows discrete fluorescent dots clustered across the equatorial plate of metaphase mitotic cells and dispersed throughout interphase nuclei.',
      labValues: [
        { label: 'ANA (HEp-2 IFA)', value: '1:640 Centromere pattern', refRange: '<1:40', flag: 'H' },
        { label: 'Anti-dsDNA', value: 'Negative', refRange: 'Negative', flag: 'N' },
        { label: 'Anti-Scl-70 (Topoisomerase I)', value: 'Negative', refRange: 'Negative', flag: 'N' },
      ],
      question: 'Which specific autoantibody and clinical syndrome correspond to this HEp-2 IFA pattern?',
      options: [
        {
          id: 'A',
          text: 'Anti-histone antibodies associated with drug-induced lupus',
          isCorrect: false,
          rationale:
            'Anti-histone antibodies produce a smooth, diffuse homogeneous nuclear staining pattern on HEp-2 cells rather than discrete mitotic kinetochore dots.',
        },
        {
          id: 'B',
          text: 'Anti-SSA/Ro and anti-SSB/La antibodies associated with Sjögren syndrome',
          isCorrect: false,
          rationale:
            'Anti-SSA/SSB antibodies produce a fine speckled nuclear pattern in interphase cells without staining the mitotic chromatin plate.',
        },
        {
          id: 'C',
          text: 'Anti-centromere antibodies associated with limited cutaneous systemic sclerosis (CREST syndrome)',
          isCorrect: true,
          rationale:
            'Discrete ~40–60 nuclear dots aligning along the metaphase chromosome plate are pathognomonic for anti-centromere (kinetochore) antibodies, strongly associated with limited systemic sclerosis / CREST (Calcinosis, Raynaud, Esophageal dysmotility, Sclerodactyly, Telangiectasia).',
        },
        {
          id: 'D',
          text: 'Anti-Sm antibodies associated with mixed connective tissue disease',
          isCorrect: false,
          rationale:
            'Anti-Sm produces a coarse speckled nuclear pattern specific for SLE, whereas high-titer anti-U1 RNP characterizes MCTD.',
        },
      ],
    },
    {
      id: 'is-q-10',
      lessonId: 'is-complement-hypersensitivity',
      vignette:
        'A 17-year-old boy is hospitalized for his third episode of invasive Neisseria meningitidis serogroup Y bacteremia in two years. Quantitative immunoglobulins (IgG, IgA, IgM) and neutrophil oxidative burst are normal. A functional complement workup is ordered.',
      labValues: [
        { label: 'CH50 (Classical Pathway)', value: '0 U/mL', refRange: '31–60 U/mL', flag: 'L' },
        { label: 'AH50 (Alternative Pathway)', value: '0 U/mL', refRange: '75–170 U/mL', flag: 'L' },
        { label: 'Serum C3', value: '132 mg/dL', refRange: '88–201 mg/dL', flag: 'N' },
        { label: 'Serum C4', value: '28 mg/dL', refRange: '16–47 mg/dL', flag: 'N' },
      ],
      question: 'Which complement defect best explains both undetectable CH50/AH50 with normal C3 and C4?',
      options: [
        {
          id: 'A',
          text: 'Terminal Membrane Attack Complex (C5–C9) deficiency',
          isCorrect: true,
          rationale:
            'Both CH50 and AH50 measure end-stage osmotic lysis of target erythrocytes, requiring intact C5–C9 (MAC). Normal C3 and C4 exclude early-component deficiency or consumption, pinpointing a terminal C5–C9 defect that selectively predisposes to recurrent Neisseria infections.',
        },
        {
          id: 'B',
          text: 'Hereditary C2 deficiency',
          isCorrect: false,
          rationale:
            'C2 deficiency abolishes CH50 (classical pathway) while leaving AH50 (alternative pathway, which bypasses C1/C4/C2) completely normal.',
        },
        {
          id: 'C',
          text: 'C1-esterase inhibitor (C1-INH) deficiency',
          isCorrect: false,
          rationale:
            'C1-INH deficiency (hereditary angioedema) causes unopposed C1 activation with markedly LOW C4 levels, not normal C4 and recurrent Neisseria sepsis.',
        },
        {
          id: 'D',
          text: 'Active immune-complex consumption in SLE',
          isCorrect: false,
          rationale:
            'Immune-complex consumption depresses both C3 and C4 serum levels proportionally alongside CH50.',
        },
      ],
    },
    {
      id: 'is-q-11',
      lessonId: 'is-complement-hypersensitivity',
      vignette:
        'A 30-year-old man presents 14 days after unprotected sexual exposure with fever, maculopapular rash, myalgias, and oral ulcers. Blood is tested using the CDC recommended HIV diagnostic algorithm.',
      labValues: [
        { label: '4th-Gen HIV-1/2 Ag/Ab Combo CIA', value: 'Reactive (S/CO 42.6)', refRange: 'Nonreactive', flag: 'H' },
        { label: 'HIV-1/HIV-2 Ab Differentiation Assay', value: 'HIV-1 Negative / HIV-2 Negative', refRange: 'Negative', flag: 'N' },
        { label: 'Reflex HIV-1 RNA NAAT (Viral Load)', value: '1,850,000 copies/mL', refRange: 'Not detected', flag: 'H' },
      ],
      question: 'What is the correct interpretation of this HIV diagnostic profile?',
      options: [
        {
          id: 'A',
          text: 'False-positive screening CIA requiring no follow-up',
          isCorrect: false,
          rationale:
            'If the screening CIA were a false positive, the reflex HIV-1 RNA NAAT would be "Not detected." A viral load of 1.85 million copies/mL confirms true acute infection.',
        },
        {
          id: 'B',
          text: 'Acute primary HIV-1 infection detected via p24 antigenemia prior to antibody seroconversion',
          isCorrect: true,
          rationale:
            '4th/5th-generation combo assays detect both HIV-1 p24 capsid antigen and anti-HIV-1/2 antibodies. During acute infection (~2 weeks post-exposure), p24 antigen and viral RNA peak before detectable IgG antibodies form, yielding a reactive combo screen, negative Ab differentiation, and positive NAAT.',
        },
        {
          id: 'C',
          text: 'Chronic established HIV-2 infection',
          isCorrect: false,
          rationale:
            'Chronic HIV-2 would yield a positive HIV-2 band on the differentiation assay and would not be detected by an HIV-1-specific RNA NAAT.',
        },
        {
          id: 'D',
          text: 'Elite viral control with cleared viremia',
          isCorrect: false,
          rationale:
            'Elite controllers maintain undetectable HIV-1 RNA (<50 copies/mL) while remaining strongly antibody-positive on differentiation assays.',
        },
      ],
    },
    {
      id: 'is-q-12',
      lessonId: 'is-complement-hypersensitivity',
      vignette:
        'A 33-year-old healthcare worker receives a routine Mantoux tuberculin purified protein derivative (PPD) intradermal skin test. Immediate reading at 15 minutes shows no wheal or flare, but at 48 hours the injection site exhibits a firm, erythematous 18 mm area of induration. Histopathology of a similar reaction shows perivascular lymphocytic and macrophage infiltration.',
      labValues: [
        { label: '15-Minute Wheal/Flare', value: 'Absent (0 mm)', refRange: 'Absent', flag: 'N' },
        { label: '48-Hour Induration', value: '18 mm (firm)', refRange: '<10 mm (healthcare worker)', flag: 'H' },
        { label: 'Serum Total IgE', value: '32 IU/mL', refRange: '<100 IU/mL', flag: 'N' },
      ],
      question: 'Which Gell & Coombs hypersensitivity mechanism drives the 48-hour induration?',
      options: [
        {
          id: 'A',
          text: 'Type I immediate hypersensitivity via IgE-sensitized mast cells',
          isCorrect: false,
          rationale:
            'Type I reactions peak within 15–30 minutes with histamine-mediated wheal and flare, which was absent here.',
        },
        {
          id: 'B',
          text: 'Type II cytotoxic hypersensitivity via IgG-mediated complement lysis',
          isCorrect: false,
          rationale:
            'Type II hypersensitivity targets cell-surface or matrix antigens via IgG/IgM antibodies (e.g., AIHA, Goodpasture syndrome), not soluble PPD peptides.',
        },
        {
          id: 'C',
          text: 'Type III Arthus reaction via local IgG immune-complex vasculitis',
          isCorrect: false,
          rationale:
            'An Arthus reaction is a Type III immune-complex reaction peaking at 4–10 hours with neutrophil-predominant fibrinoid necrosis, whereas PPD peaks at 48–72 hours.',
        },
        {
          id: 'D',
          text: 'Type IV delayed-type hypersensitivity mediated by sensitized CD4+ Th1 cells and macrophages',
          isCorrect: true,
          rationale:
            'The tuberculin PPD test is the classic example of Type IV cell-mediated (delayed) hypersensitivity: antigen-presenting cells activate sensitized CD4+ Th1 lymphocytes, which secrete IFN-γ and TNF to recruit and activate macrophages over 48–72 hours without antibody or complement participation.',
        },
      ],
    },
  ],
};
