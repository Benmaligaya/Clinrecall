import type { SubjectModule } from '../types';

export const microbiologySubject: SubjectModule = {
  meta: {
    id: 'microbiology',
    name: 'Microbiology / Bacteriology',
    shortCode: 'MICRO',
    tagline: 'Gram stain mechanics, catalase/coagulase algorithms, and Enterobacterales profiling.',
    accent: 'emerald',
    examFocus: 'Gram-stain pitfalls, Staph vs. Strep/Enterococcus trees, MRSA/D-test, and TSI/IMViC/oxidase workups.',
  },
  lessons: [
    {
      id: 'micro-gram-stain',
      title: 'Gram Stain Mechanism, Culture Media & Specimen QC',
      estimatedMinutes: 15,
      feynmanSummary:
        'The Gram stain is a quick structural test of bacterial armor: thick peptidoglycan walls trap the purple dye-iodine lock inside, while thin-walled Gram-negatives with leaky outer lipid membranes lose the purple during the alcohol wash and take up pink safranin instead.',
      labPrinciple:
        'Four steps: 1) Crystal violet (primary stain, 1 min) colors all cells purple; 2) Gram’s iodine (mordant, 1 min) forms a large crystal violet–iodine (CV-I) complex; 3) Acetone-alcohol (decolorizer, critical timed step) dissolves the Gram-negative outer LPS membrane and shrinks/washes CV-I out of thin peptidoglycan while dehydrating thick Gram-positive peptidoglycan pores; 4) Safranin (counterstain, 30–60 s) stains decolorized Gram-negative bacteria pink-red.',
      clinicalCorrelation:
        'Over-decolorization or aging/antibiotic-damaged cultures causes Gram-positive organisms (e.g., Streptococcus pneumoniae or Clostridium) to appear pink/Gram-variable; under-decolorization leaves Gram-negative rods purple. Before culturing expectorated sputum, Bartlett/Murray-Washington Q-score screening checks Gram stain under 10× LPF: acceptable lower respiratory specimens show <10 squamous epithelial cells/LPF and >25 PMNs/LPF.',
      visualSimId: 'gram-biochem',
      visualPreset: 'gram-stain',
      highYieldPearls: [
        'Sequence: Crystal Violet → Iodine → Acetone-Alcohol → Safranin ("Come In And Stain").',
        'Chocolate agar supplies both X factor (hemin) and V factor (NAD) released from lysed RBCs—required for Haemophilus influenzae.',
        'MacConkey agar (bile salts + crystal violet) inhibits Gram-positive bacteria and differentiates lactose fermenters (pink/red, e.g., E. coli, Klebsiella) from non-fermenters (colorless, e.g., Salmonella, Shigella, Pseudomonas).',
        'Modified Thayer-Martin agar (chocolate base + vancomycin, colistin, nystatin, trimethoprim) selectively isolates pathogenic Neisseria.',
      ],
    },
    {
      id: 'micro-gram-pos-cocci',
      title: 'Gram-Positive Cocci Identification & Resistance',
      estimatedMinutes: 17,
      feynmanSummary:
        'When purple spheres appear under oil immersion, one drop of hydrogen peroxide splits the family tree in half: bubbling catalase-positive Staphylococci versus silent catalase-negative Streptococci and Enterococci. From there, hemolysis and targeted antibiotic disks nail down the species.',
      labPrinciple:
        'Catalase (3% H2O2 → O2 bubbles) separates Staphylococcus (+) from Streptococcus/Enterococcus (−); always pick colonies from a blood-free medium or avoid touching sheep blood agar, because RBC peroxidase causes false-positive bubbling. Coagulase (slide test = bound clumping factor; tube test = free coagulase at 4–24 h) identifies Staphylococcus aureus (+). Coagulase-negative staphylococci (CoNS) are split by Novobiocin (5 µg): S. epidermidis is susceptible (≥16 mm), whereas S. saprophyticus (UTI in young women) is resistant (≤15 mm).',
      clinicalCorrelation:
        'β-Hemolytic Streptococci: Group A (S. pyogenes) is Bacitracin (A-disk)-susceptible and PYR-positive; Group B (S. agalactiae) is CAMP-positive (arrowhead hemolysis with S. aureus β-lysin) and hippurate-positive. α-Hemolytic Streptococci: S. pneumoniae (lancet-shaped diplococci) is Optochin (P-disk)-susceptible (≥14 mm) and bile-soluble, whereas viridans streptococci are Optochin-resistant and bile-insoluble. Enterococcus (E. faecalis/faecium) is Bile Esculin (+), 6.5% NaCl (+), and PYR (+).',
      visualSimId: 'gram-biochem',
      visualPreset: 'gram-pos-cocci',
      highYieldPearls: [
        'MRSA detection: mecA gene encodes altered PBP2a; screen on Mueller-Hinton agar with Cefoxitin (30 µg) disk—more reliable than oxacillin.',
        'Inducible clindamycin resistance (erm gene) in erythromycin-resistant/clindamycin-susceptible S. aureus is detected by a flattened zone ("D-zone") on the D-test.',
        'Slide coagulase false-negatives occur in ~10–15% of S. aureus strains; confirm negative slide tests with a 4-hour/24-hour tube coagulase test.',
        'Group B Streptococcus (S. agalactiae) rectovaginal screening at 35–37 weeks gestation prevents neonatal sepsis and meningitis.',
      ],
    },
    {
      id: 'micro-enterobacterales-biochem',
      title: 'Enterobacterales & Non-Fermenters Biochemical Profiling',
      estimatedMinutes: 18,
      feynmanSummary:
        'Gram-negative rods look identical on a slide, so bacteriologists interrogate what they eat and breathe. An oxidase strip instantly separates true fermenters (Enterobacterales) from strict aerobic non-fermenters like Pseudomonas, while TSI slants and IMViC tests reveal sugar fermentation, gas, and H2S fingerprints.',
      labPrinciple:
        'All Enterobacterales are oxidase-negative, reduce nitrate to nitrite, and ferment glucose. Triple Sugar Iron (TSI) agar contains 1% lactose, 1% sucrose, 0.1% glucose, phenol red, and ferrous sulfate: A/A (yellow slant/yellow butt) indicates lactose/sucrose + glucose fermentation (E. coli, Klebsiella, Enterobacter); K/A (red slant/yellow butt) indicates glucose-only fermentation (Salmonella, Shigella, Proteus); K/NC (red slant/no-change butt) indicates a non-fermenter (Pseudomonas aeruginosa). Black precipitate in the butt indicates H2S production (Salmonella, Proteus mirabilis, Citrobacter freundii).',
      clinicalCorrelation:
        'IMViC (Indole, Methyl Red, Voges-Proskauer, Citrate) separates lactose fermenters: Escherichia coli is (+ + − −), whereas Klebsiella pneumoniae and Enterobacter are (− − + +). Proteus mirabilis exhibits swarming motility on BAP, rapid urease positivity, and phenylalanine deaminase (PAD) positivity. Pseudomonas aeruginosa is oxidase-positive, non-fermentative (K/NC), produces blue-green pyocyanin pigment with a grape/corn-taco odor, and grows at 42°C.',
      visualSimId: 'gram-biochem',
      visualPreset: 'enterobacterales-biochem',
      highYieldPearls: [
        'Enterobacterales hallmarks: Gram-negative rods, Oxidase-negative, Glucose-fermenting, Nitrate-reductase positive.',
        'Salmonella vs. Shigella on TSI & motility: Salmonella = K/A + H2S (+), motile; Shigella = K/A, H2S (−), non-motile, no gas.',
        'On MacConkey agar: rapid lactose fermenters (E. coli, Klebsiella, Enterobacter) form bright pink colonies; slow/late fermenters (Serratia, Citrobacter, Shigella sonnei) look colorless at 24 h.',
        'Campylobacter jejuni: curved/gull-wing Gram-negative rods, oxidase-positive, hippurate-positive, microaerophilic growth at 42°C on Campy-BAP.',
      ],
    },
  ],
  flashcards: [
    {
      id: 'micro-fc-01',
      lessonId: 'micro-gram-stain',
      front: 'List the four Gram stain reagents in order, their roles, and the effect of over-decolorizing with acetone-alcohol.',
      back: '1) Crystal violet (primary stain), 2) Gram’s iodine (mordant forming CV-I complex), 3) Acetone-alcohol (decolorizer), 4) Safranin (counterstain). Over-decolorizing washes CV-I out of Gram-positive cells, making them appear falsely pink/Gram-negative.',
      tags: ['gram-stain', 'bacteriology-qc'],
    },
    {
      id: 'micro-fc-02',
      lessonId: 'micro-gram-stain',
      front: 'What microscopic criteria qualify an expectorated sputum specimen as acceptable for bacterial culture?',
      back: '<10 squamous epithelial cells per low-power field (10× LPF) and >25 polymorphonuclear neutrophils (PMNs) per LPF, confirming lower respiratory origin without heavy oropharyngeal saliva contamination.',
      tags: ['specimen-qc', 'sputum', 'gram-stain'],
    },
    {
      id: 'micro-fc-03',
      lessonId: 'micro-gram-stain',
      front: 'Compare the selective/differential roles of MacConkey agar, Chocolate agar, and Modified Thayer-Martin agar.',
      back: 'MacConkey inhibits Gram+ (bile salts + crystal violet) and differentiates lactose fermenters (pink) from non-fermenters (colorless). Chocolate agar supplies X (hemin) + V (NAD) factors for fastidious Haemophilus/Neisseria. Modified Thayer-Martin adds VCNT antibiotics to select pathogenic Neisseria.',
      tags: ['culture-media', 'macconkey', 'chocolate-agar'],
    },
    {
      id: 'micro-fc-04',
      lessonId: 'micro-gram-pos-cocci',
      front: 'Why must a catalase test never be performed directly by scraping RBCs from sheep blood agar?',
      back: 'Erythrocytes contain endogenous peroxidase/catalase that splits 3% H2O2 into oxygen bubbles, producing a false-positive catalase result on catalase-negative Streptococci.',
      tags: ['catalase', 'qc', 'gram-positive-cocci'],
    },
    {
      id: 'micro-fc-05',
      lessonId: 'micro-gram-pos-cocci',
      front: 'Contrast the key identification tests for Staphylococcus aureus, S. epidermidis, and S. saprophyticus.',
      back: 'All three are catalase (+). S. aureus is coagulase (+); S. epidermidis is coagulase (−) and Novobiocin-susceptible (≥16 mm); S. saprophyticus is coagulase (−) and Novobiocin-resistant (≤15 mm).',
      tags: ['staphylococcus', 'coagulase', 'novobiocin'],
    },
    {
      id: 'micro-fc-06',
      lessonId: 'micro-gram-pos-cocci',
      front: 'Distinguish Group A Streptococcus (S. pyogenes), Group B (S. agalactiae), S. pneumoniae, and Enterococcus.',
      back: 'S. pyogenes: β-hemolytic, Bacitracin-S, PYR+. S. agalactiae: β-hemolytic, CAMP+, Hippurate+. S. pneumoniae: α-hemolytic, Optochin-S, Bile-soluble. Enterococcus: γ/α-hemolytic, Bile Esculin+, 6.5% NaCl+, PYR+.',
      tags: ['streptococcus', 'enterococcus', 'algorithms'],
    },
    {
      id: 'micro-fc-07',
      lessonId: 'micro-gram-pos-cocci',
      front: 'What does a flattened "D-shaped" zone around the clindamycin disk adjacent to erythromycin signify in Staphylococcus aureus?',
      back: 'Inducible macrolide-lincosamide-streptogramin B (MLSB) resistance via the erm gene. Erythromycin induces methylase expression, making clindamycin clinically ineffective despite apparent susceptibility.',
      tags: ['d-test', 'clindamycin', 'antimicrobial-resistance'],
    },
    {
      id: 'micro-fc-08',
      lessonId: 'micro-enterobacterales-biochem',
      front: 'How do you interpret TSI slant/butt reactions of A/A, K/A + H2S, and K/NC?',
      back: 'A/A (yellow/yellow) = glucose + lactose and/or sucrose fermentation (e.g., E. coli, Klebsiella). K/A + H2S (red/yellow + black butt) = glucose-only fermentation with H2S (e.g., Salmonella, Proteus mirabilis). K/NC (red/red-orange) = non-fermenter (e.g., Pseudomonas aeruginosa).',
      tags: ['tsi', 'enterobacterales', 'biochemicals'],
    },
    {
      id: 'micro-fc-09',
      lessonId: 'micro-enterobacterales-biochem',
      front: 'State the IMViC profiles for Escherichia coli versus Klebsiella pneumoniae / Enterobacter.',
      back: 'E. coli: Indole (+), Methyl Red (+), Voges-Proskauer (−), Citrate (−) [+ + − −]. Klebsiella/Enterobacter: Indole (−), Methyl Red (−), Voges-Proskauer (+), Citrate (+) [− − + +].',
      tags: ['imvic', 'ecoli', 'klebsiella'],
    },
    {
      id: 'micro-fc-10',
      lessonId: 'micro-enterobacterales-biochem',
      front: 'List four hallmark laboratory features of Pseudomonas aeruginosa.',
      back: '1) Oxidase-positive Gram-negative rod, 2) TSI K/NC (non-fermenter), 3) Blue-green pyocyanin pigment with grape-like odor, and 4) Growth at 42°C (differentiates it from P. fluorescens/putida).',
      tags: ['pseudomonas', 'non-fermenters', 'oxidase'],
    },
  ],
  mcqs: [
    {
      id: 'micro-q-01',
      lessonId: 'micro-gram-stain',
      vignette:
        'An expectorated sputum sample from a patient with suspected pneumonia is screened by Gram stain at 10× low-power magnification before culture. The slide shows 28 squamous epithelial cells/LPF, 3 neutrophils (PMNs)/LPF, and mixed oral bacteria.',
      labValues: [
        { label: 'Squamous Epithelial Cells', value: '28 /LPF', refRange: '<10 /LPF (acceptable)', flag: 'H' },
        { label: 'Neutrophils (PMNs)', value: '3 /LPF', refRange: '>25 /LPF (acceptable)', flag: 'L' },
      ],
      question: 'What is the proper laboratory action for this sputum specimen?',
      options: [
        {
          id: 'A',
          text: 'Perform full identification and susceptibility testing on all growing colonies',
          isCorrect: false,
          rationale:
            'Working up normal oral flora from a poor-quality sputum gives misleading results and can lead to unnecessary antibiotic treatment.',
        },
        {
          id: 'B',
          text: 'Repeat the Gram stain using a longer acetone-alcohol decolorization step',
          isCorrect: false,
          rationale:
            'High squamous epithelial cells and low PMNs reflect specimen collection quality, not a staining error.',
        },
        {
          id: 'C',
          text: 'Report "No pathogens isolated" without requesting a new sample',
          isCorrect: false,
          rationale:
            'Because this sample is mostly saliva, a true lung infection cannot be ruled out—a fresh deep-cough specimen is needed.',
        },
        {
          id: 'D',
          text: 'Reject the specimen as saliva-contaminated and request a newly collected deep-cough sputum',
          isCorrect: true,
          rationale:
            'More than 10 squamous epithelial cells/LPF with very few PMNs shows heavy saliva contamination rather than a lower-airway exudate, so the sample should be rejected and recollected.',
        },
      ],
    },
    {
      id: 'micro-q-02',
      lessonId: 'micro-gram-pos-cocci',
      vignette:
        'A 22-year-old woman presents with dysuria and urinary frequency. Urine culture grows >100,000 CFU/mL of white, non-hemolytic colonies on sheep blood agar and no growth on MacConkey agar. Gram stain reveals Gram-positive cocci in clusters.',
      labValues: [
        { label: 'Catalase', value: 'Positive', refRange: 'Positive in Staph', flag: 'N' },
        { label: 'Slide & Tube Coagulase', value: 'Negative', refRange: 'Positive in S. aureus', flag: 'N' },
        { label: 'Novobiocin (5 µg) Zone', value: '8 mm (Resistant)', refRange: '≥16 mm (Susceptible)', flag: 'L' },
      ],
      question: 'Which organism is the most likely pathogen?',
      options: [
        {
          id: 'A',
          text: 'Staphylococcus epidermidis',
          isCorrect: false,
          rationale:
            'S. epidermidis is also coagulase-negative, but it is Novobiocin-susceptible (zone ≥16 mm) rather than resistant.',
        },
        {
          id: 'B',
          text: 'Staphylococcus saprophyticus',
          isCorrect: true,
          rationale:
            'Catalase-positive, coagulase-negative Gram-positive cocci in clusters that are Novobiocin-resistant (≤15 mm) identify S. saprophyticus, a classic UTI pathogen in young women.',
        },
        {
          id: 'C',
          text: 'Enterococcus faecalis',
          isCorrect: false,
          rationale:
            'Enterococcus is catalase-negative and grows as cocci in pairs or short chains, not clusters.',
        },
        {
          id: 'D',
          text: 'Staphylococcus aureus',
          isCorrect: false,
          rationale:
            'S. aureus is coagulase-positive, whereas this isolate is coagulase-negative.',
        },
      ],
    },
    {
      id: 'micro-q-03',
      lessonId: 'micro-gram-pos-cocci',
      vignette:
        'A 68-year-old man with pneumonia has blood cultures growing Gram-positive lancet-shaped diplococci. Colonies on 5% sheep blood agar are mucoid and show green α-hemolysis.',
      labValues: [
        { label: 'Catalase', value: 'Negative', refRange: 'N/A', flag: 'N' },
        { label: 'Optochin (P-disk) Zone', value: '19 mm (Susceptible)', refRange: '≥14 mm (Susceptible)', flag: 'N' },
        { label: 'Bile Solubility', value: 'Positive (colonies lyse)', refRange: 'Positive', flag: 'N' },
      ],
      question: 'Which organism is identified by these findings?',
      options: [
        {
          id: 'A',
          text: 'Viridans streptococci (e.g., Streptococcus mitis)',
          isCorrect: false,
          rationale:
            'Viridans streptococci are α-hemolytic and catalase-negative, but they are Optochin-resistant (<14 mm) and bile-insoluble.',
        },
        {
          id: 'B',
          text: 'Enterococcus faecium',
          isCorrect: false,
          rationale:
            'Enterococci grow in bile (bile-esculin positive) instead of lysing, and they are Optochin-resistant.',
        },
        {
          id: 'C',
          text: 'Streptococcus pneumoniae',
          isCorrect: true,
          rationale:
            'Catalase-negative, α-hemolytic lancet-shaped diplococci that are Optochin-susceptible (≥14 mm) and bile-soluble confirm Streptococcus pneumoniae.',
        },
        {
          id: 'D',
          text: 'Streptococcus agalactiae (Group B)',
          isCorrect: false,
          rationale:
            'S. agalactiae shows narrow β-hemolysis (not α-hemolysis) and is CAMP-positive rather than Optochin-susceptible.',
        },
      ],
    },
    {
      id: 'micro-q-04',
      lessonId: 'micro-enterobacterales-biochem',
      vignette:
        'A 31-year-old patient develops diarrhea and fever 3 days after eating undercooked poultry. Stool culture on Hektoen Enteric (HE) agar grows green colonies with black centers, and biochemical testing is performed.',
      labValues: [
        { label: 'Oxidase', value: 'Negative', refRange: 'Negative in Enterobacterales', flag: 'N' },
        { label: 'TSI Slant / Butt', value: 'K/A with H2S (+)', refRange: 'N/A', flag: 'N' },
        { label: 'Urease', value: 'Negative', refRange: 'Positive in Proteus', flag: 'N' },
        { label: 'Motility', value: 'Positive', refRange: 'N/A', flag: 'N' },
      ],
      question: 'Which enteric pathogen matches this biochemical profile?',
      options: [
        {
          id: 'A',
          text: 'Salmonella enterica',
          isCorrect: true,
          rationale:
            'Salmonella produces green colonies with black H2S centers on HE agar, K/A + H2S on TSI, negative urease, and positive motility.',
        },
        {
          id: 'B',
          text: 'Shigella flexneri',
          isCorrect: false,
          rationale:
            'Shigella is K/A on TSI without H2S (no black centers) and is strictly non-motile.',
        },
        {
          id: 'C',
          text: 'Proteus mirabilis',
          isCorrect: false,
          rationale:
            'Proteus mirabilis also shows K/A + H2S and motility, but it is strongly urease-positive, unlike Salmonella.',
        },
        {
          id: 'D',
          text: 'Escherichia coli',
          isCorrect: false,
          rationale:
            'Typical E. coli ferments lactose/sucrose to produce yellow-orange colonies on HE agar and an A/A TSI reaction without H2S.',
        },
      ],
    },
    {
      id: 'micro-q-05',
      lessonId: 'micro-enterobacterales-biochem',
      vignette:
        'A burn patient develops a wound infection. Culture grows flat Gram-negative rods with a blue-green pigment on Mueller-Hinton agar, a fruity grape-like odor, and colorless (non-lactose-fermenting) colonies on MacConkey agar.',
      labValues: [
        { label: 'Oxidase', value: 'Positive (purple <10 s)', refRange: 'Negative in Enterobacterales', flag: 'H' },
        { label: 'TSI Slant / Butt', value: 'K/NC (non-fermenter)', refRange: 'N/A', flag: 'N' },
        { label: 'Growth at 42°C', value: 'Positive', refRange: 'N/A', flag: 'N' },
      ],
      question: 'Which organism is causing this wound infection?',
      options: [
        {
          id: 'A',
          text: 'Klebsiella pneumoniae',
          isCorrect: false,
          rationale:
            'Klebsiella pneumoniae is oxidase-negative, ferments lactose (pink on MacConkey, A/A on TSI), and forms mucoid colonies without blue-green pigment.',
        },
        {
          id: 'B',
          text: 'Acinetobacter baumannii',
          isCorrect: false,
          rationale:
            'Acinetobacter baumannii is also a non-fermenter (K/NC), but it is oxidase-negative and lacks pyocyanin pigment.',
        },
        {
          id: 'C',
          text: 'Vibrio cholerae',
          isCorrect: false,
          rationale:
            'Vibrio cholerae is oxidase-positive, but it ferments glucose on TSI and does not produce blue-green pyocyanin pigment.',
        },
        {
          id: 'D',
          text: 'Pseudomonas aeruginosa',
          isCorrect: true,
          rationale:
            'Pseudomonas aeruginosa is an oxidase-positive, non-fermentative (K/NC) Gram-negative rod known for its blue-green pyocyanin pigment, grape-like odor, and growth at 42°C.',
        },
      ],
    },
    {
      id: 'micro-q-06',
      lessonId: 'micro-gram-stain',
      vignette:
        'A 3-year-old unvaccinated child presents with fever and meningitis. CSF Gram stain shows tiny Gram-negative coccobacilli. Translucent dewdrop colonies grow on Chocolate agar, but fail to grow on 5% sheep blood agar (SBA) unless streaked near a Staphylococcus aureus colony.',
      labValues: [
        { label: 'Growth on Chocolate Agar', value: 'Positive', refRange: 'Supplies lysed-RBC X & V factors', flag: 'N' },
        { label: 'Growth on 5% SBA Alone', value: 'Negative', refRange: 'Intact RBCs lack free V factor', flag: 'N' },
        { label: 'Factor Requirement', value: 'Requires BOTH X (hemin) & V (NAD)', refRange: 'N/A', flag: 'N' },
      ],
      question: 'Which organism matches these growth requirements?',
      options: [
        {
          id: 'A',
          text: 'Haemophilus influenzae (requires both X and V factors supplied by Chocolate agar)',
          isCorrect: true,
          rationale:
            'Haemophilus influenzae requires both X (hemin) and V (NAD) factors. Chocolate agar releases both from heat-lysed RBCs, whereas intact SBA only supports satellite growth around S. aureus (which secretes V factor).',
        },
        {
          id: 'B',
          text: 'Haemophilus parainfluenzae (requires V factor only, not X factor)',
          isCorrect: false,
          rationale:
            'H. parainfluenzae needs only V factor (NAD), whereas this isolate requires both X and V factors.',
        },
        {
          id: 'C',
          text: 'Neisseria meningitidis (Gram-negative diplococci requiring neither X nor V factor)',
          isCorrect: false,
          rationale:
            'N. meningitidis appears as kidney-bean diplococci (not coccobacilli) and grows on SBA without needing X and V factors.',
        },
        {
          id: 'D',
          text: 'Streptococcus pneumoniae (Gram-positive diplococci growing readily on SBA)',
          isCorrect: false,
          rationale:
            'S. pneumoniae is a Gram-positive lancet-shaped diplococcus that grows readily on SBA with α-hemolysis.',
        },
      ],
    },
    {
      id: 'micro-q-07',
      lessonId: 'micro-gram-stain',
      vignette:
        'A trainee performs a Gram stain on a positive blood culture bottle. Instead of a quick 5–10 second decolorization, the trainee leaves acetone-alcohol on the slide for 60 seconds before applying safranin. Under the microscope, cocci in clusters stain pink, yet subculture grows golden β-hemolytic Staphylococcus aureus.',
      labValues: [
        { label: 'Trainee Gram Stain', value: 'Pink cocci in clusters', refRange: 'Expected: purple cocci in clusters', flag: 'H' },
        { label: 'BAP Subculture', value: 'Golden β-hemolytic colonies', refRange: 'N/A', flag: 'N' },
        { label: 'Catalase / Coagulase', value: 'Positive / Positive', refRange: 'S. aureus profile', flag: 'N' },
      ],
      question: 'What went wrong during the Gram stain procedure?',
      options: [
        {
          id: 'A',
          text: 'Safranin was omitted, turning crystal violet pink',
          isCorrect: false,
          rationale:
            'Omitting safranin leaves decolorized bacteria colorless rather than pink.',
        },
        {
          id: 'B',
          text: 'Over-decolorization with acetone-alcohol washed crystal violet–iodine out of Gram-positive cells',
          isCorrect: true,
          rationale:
            'Leaving acetone-alcohol on for 60 seconds strips the crystal violet–iodine complex even from thick Gram-positive cell walls, letting safranin stain S. aureus falsely pink.',
        },
        {
          id: 'C',
          text: 'Under-decolorization trapped crystal violet inside Gram-negative cells',
          isCorrect: false,
          rationale:
            'Under-decolorization makes Gram-negative organisms appear falsely PURPLE, whereas here a true Gram-positive organism appeared pink.',
        },
        {
          id: 'D',
          text: 'Gram’s iodine dissolved the peptidoglycan cell wall',
          isCorrect: false,
          rationale:
            'Gram’s iodine acts as a mordant that locks crystal violet into peptidoglycan; it does not dissolve cell walls.',
        },
      ],
    },
    {
      id: 'micro-q-08',
      lessonId: 'micro-gram-stain',
      vignette:
        'A 23-year-old man presents with purulent urethral discharge. Direct Gram stain shows intracellular Gram-negative kidney-bean diplococci inside neutrophils. The specimen grows on Modified Thayer-Martin (MTM) agar in 5% CO2.',
      labValues: [
        { label: 'Modified Thayer-Martin (MTM)', value: 'Positive growth', refRange: 'Selective for pathogenic Neisseria', flag: 'N' },
        { label: 'Oxidase / Catalase', value: 'Positive / Positive', refRange: 'Neisseria spp.', flag: 'N' },
        { label: 'Carbohydrate Utilization', value: 'Glucose (+), Maltose (−), Sucrose (−)', refRange: 'N/A', flag: 'N' },
      ],
      question: 'Which pathogen is isolated, and what selective agents are in Modified Thayer-Martin agar?',
      options: [
        {
          id: 'A',
          text: 'Moraxella catarrhalis; bile salts and crystal violet',
          isCorrect: false,
          rationale:
            'M. catarrhalis does not utilize glucose, and bile salts + crystal violet are the selective agents in MacConkey agar (not MTM).',
        },
        {
          id: 'B',
          text: 'Neisseria meningitidis; polymyxin B and bacitracin',
          isCorrect: false,
          rationale:
            'N. meningitidis uses both glucose and maltose (this isolate uses glucose only), and MTM uses VCNT antibiotics.',
        },
        {
          id: 'C',
          text: 'Neisseria gonorrhoeae; vancomycin, colistin, nystatin, and trimethoprim (VCNT)',
          isCorrect: true,
          rationale:
            'Intracellular Gram-negative diplococci that utilize glucose only identify N. gonorrhoeae. MTM agar selects for pathogenic Neisseria using VCNT (inhibiting Gram-positives, most Gram-negative rods, yeast, and swarming Proteus).',
        },
        {
          id: 'D',
          text: 'Neisseria lactamica; cefsulodin, irgasan, and novobiocin (CIN)',
          isCorrect: false,
          rationale:
            'N. lactamica ferments glucose, maltose, and lactose, and CIN agar is used to isolate Yersinia enterocolitica.',
        },
      ],
    },
    {
      id: 'micro-q-09',
      lessonId: 'micro-gram-pos-cocci',
      vignette:
        'A wound culture grows Staphylococcus aureus. On Mueller-Hinton disk diffusion testing, the isolate is resistant to cefoxitin and erythromycin. The clindamycin zone measures 22 mm but has a flattened, D-shaped edge on the side facing the erythromycin disk.',
      labValues: [
        { label: 'Cefoxitin (30 µg) Zone', value: '14 mm (Resistant)', refRange: '≥22 mm (Susceptible)', flag: 'L' },
        { label: 'Erythromycin (15 µg) Zone', value: '6 mm (Resistant)', refRange: '≥23 mm (Susceptible)', flag: 'L' },
        { label: 'Clindamycin (2 µg) Zone', value: '22 mm with D-shaped flattening toward erythromycin', refRange: 'Circular ≥21 mm', flag: 'L' },
      ],
      question: 'How should the laboratory interpret and report these susceptibility results?',
      options: [
        {
          id: 'A',
          text: 'MRSA with inducible clindamycin resistance (positive D-test); report clindamycin as RESISTANT',
          isCorrect: true,
          rationale:
            'Cefoxitin resistance (≤21 mm) confirms MRSA (mecA/PBP2a). The flattened D-zone shows inducible clindamycin resistance (erm gene), so clindamycin can fail clinically and must be reported resistant.',
        },
        {
          id: 'B',
          text: 'MSSA with a negative D-test; report clindamycin as SUSCEPTIBLE',
          isCorrect: false,
          rationale:
            'A negative D-test shows a fully round clindamycin zone, and a 14 mm cefoxitin zone confirms MRSA rather than MSSA.',
        },
        {
          id: 'C',
          text: 'Vancomycin-resistant S. aureus (VRSA); repeat testing on MacConkey agar',
          isCorrect: false,
          rationale:
            'Cefoxitin screens for methicillin resistance (MRSA), not vancomycin resistance, and S. aureus cannot grow on MacConkey agar.',
        },
        {
          id: 'D',
          text: 'Antibiotic synergy between erythromycin and clindamycin',
          isCorrect: false,
          rationale:
            'Flattening of the clindamycin zone toward erythromycin represents antagonism/inducible resistance, not synergy.',
        },
      ],
    },
    {
      id: 'micro-q-10',
      lessonId: 'micro-gram-pos-cocci',
      vignette:
        'A 2-day-old newborn develops sepsis. Blood cultures grow small gray colonies with narrow β-hemolysis on 5% sheep blood agar, and Gram stain shows Gram-positive cocci in chains.',
      labValues: [
        { label: 'Catalase', value: 'Negative', refRange: 'N/A', flag: 'N' },
        { label: 'Bacitracin (A-disk)', value: 'Resistant', refRange: 'Susceptible in Group A', flag: 'N' },
        { label: 'CAMP Test', value: 'Positive (arrowhead hemolysis)', refRange: 'Negative', flag: 'H' },
        { label: 'Hippurate Hydrolysis', value: 'Positive', refRange: 'Negative', flag: 'H' },
      ],
      question: 'Which organism is causing this neonatal sepsis?',
      options: [
        {
          id: 'A',
          text: 'Streptococcus pyogenes (Group A)',
          isCorrect: false,
          rationale:
            'Group A Streptococcus shows wide β-hemolysis and is Bacitracin-susceptible, CAMP-negative, and hippurate-negative.',
        },
        {
          id: 'B',
          text: 'Listeria monocytogenes',
          isCorrect: false,
          rationale:
            'Listeria can also cause neonatal sepsis, but it is a catalase-POSITIVE Gram-positive rod, not catalase-negative cocci in chains.',
        },
        {
          id: 'C',
          text: 'Enterococcus faecalis',
          isCorrect: false,
          rationale:
            'Enterococci are usually non-hemolytic, bile-esculin positive, 6.5% NaCl positive, and CAMP-negative.',
        },
        {
          id: 'D',
          text: 'Streptococcus agalactiae (Group B)',
          isCorrect: true,
          rationale:
            'Group B Streptococcus (S. agalactiae) is a classic cause of neonatal sepsis and is identified by narrow β-hemolysis, Bacitracin resistance, positive CAMP test, and positive hippurate hydrolysis.',
        },
      ],
    },
    {
      id: 'micro-q-11',
      lessonId: 'micro-enterobacterales-biochem',
      vignette:
        'A 59-year-old man with pneumonia produces thick "currant-jelly" sputum. Culture grows large, very mucoid pink (lactose-fermenting) colonies on MacConkey agar.',
      labValues: [
        { label: 'Oxidase', value: 'Negative', refRange: 'Negative in Enterobacterales', flag: 'N' },
        { label: 'TSI Slant / Butt', value: 'A/A with gas, H2S (−)', refRange: 'N/A', flag: 'N' },
        { label: 'IMViC Profile', value: 'Indole (−), MR (−), VP (+), Citrate (+)', refRange: 'N/A', flag: 'N' },
        { label: 'Motility', value: 'Non-motile', refRange: 'N/A', flag: 'N' },
      ],
      question: 'Which encapsulated Enterobacterales species matches this profile?',
      options: [
        {
          id: 'A',
          text: 'Escherichia coli',
          isCorrect: false,
          rationale:
            'E. coli also ferments lactose (pink on MacConkey, A/A on TSI), but its IMViC profile is (+ + − −) (Indole +, MR +) and it is usually motile.',
        },
        {
          id: 'B',
          text: 'Klebsiella pneumoniae',
          isCorrect: true,
          rationale:
            'Klebsiella pneumoniae forms mucoid pink colonies from its large polysaccharide capsule, gives TSI A/A with gas and IMViC (− − + +), and is strictly non-motile.',
        },
        {
          id: 'C',
          text: 'Enterobacter cloacae',
          isCorrect: false,
          rationale:
            'Enterobacter shares the (− − + +) IMViC pattern, but unlike Klebsiella it is motile and lacks the heavy mucoid capsule.',
        },
        {
          id: 'D',
          text: 'Serratia marcescens',
          isCorrect: false,
          rationale:
            'Serratia marcescens is a slow lactose fermenter (colorless at 24 h on MacConkey) and is motile.',
        },
      ],
    },
    {
      id: 'micro-q-12',
      lessonId: 'micro-enterobacterales-biochem',
      vignette:
        'A 74-year-old catheterized patient develops a UTI with alkaline urine (pH 8.5). Urine culture shows waves of swarming colonies across the blood agar plate and colorless colonies on MacConkey agar.',
      labValues: [
        { label: 'Oxidase', value: 'Negative', refRange: 'Negative in Enterobacterales', flag: 'N' },
        { label: 'TSI Slant / Butt', value: 'K/A with H2S (+)', refRange: 'N/A', flag: 'N' },
        { label: 'Urease', value: 'Rapidly Positive (bright pink <2 h)', refRange: 'Negative in Salmonella', flag: 'H' },
        { label: 'PAD / Indole', value: 'PAD (+), Indole (−)', refRange: 'N/A', flag: 'N' },
      ],
      question: 'Which organism matches this profile and key distinguishing reactions?',
      options: [
        {
          id: 'A',
          text: 'Salmonella enterica (H2S-positive, urease-negative, PAD-negative)',
          isCorrect: false,
          rationale:
            'Salmonella produces K/A + H2S on TSI, but it is urease-negative, PAD-negative, and does not swarm on blood agar.',
        },
        {
          id: 'B',
          text: 'Proteus vulgaris (rapidly urease-positive, PAD-positive, and indole-positive)',
          isCorrect: false,
          rationale:
            'Proteus vulgaris is indole-POSITIVE, whereas this isolate is indole-negative.',
        },
        {
          id: 'C',
          text: 'Proteus mirabilis (rapidly urease-positive, PAD-positive, and indole-negative)',
          isCorrect: true,
          rationale:
            'Proteus mirabilis swarms on blood agar, produces K/A + H2S on TSI, and is separated from Salmonella by rapid urease (+) and PAD (+), and from P. vulgaris by negative indole.',
        },
        {
          id: 'D',
          text: 'Morganella morganii (H2S-negative, indole-positive, and non-swarming)',
          isCorrect: false,
          rationale:
            'Morganella morganii does not produce H2S, is indole-positive, and does not swarm on blood agar.',
        },
      ],
    },
  ],
};
