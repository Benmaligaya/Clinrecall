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
        'An expectorated sputum specimen from a hospitalized patient with suspected pneumonia is submitted to the microbiology lab for Gram stain and routine bacterial culture. At 10× low-power magnification, the technologist counts 28 squamous epithelial cells/LPF and 3 neutrophils (PMNs)/LPF, with mixed Gram-positive cocci and Gram-negative rods.',
      labValues: [
        { label: 'Squamous Epithelial Cells', value: '28 /LPF', refRange: '<10 /LPF (acceptable)', flag: 'H' },
        { label: 'Neutrophils (PMNs)', value: '3 /LPF', refRange: '>25 /LPF (acceptable)', flag: 'L' },
      ],
      question: 'What is the correct laboratory action for this sputum specimen?',
      options: [
        {
          id: 'A',
          text: 'Proceed with full workup and susceptibility testing on all colonies growing on BAP and MacConkey',
          isCorrect: false,
          rationale:
            'Working up mixed oral flora from a rejected-quality sputum wastes resources and risks inappropriate broad-spectrum antibiotic therapy.',
        },
        {
          id: 'B',
          text: 'Repeat the Gram stain with extended acetone-alcohol decolorization',
          isCorrect: false,
          rationale:
            'Epithelial cell and PMN counts reflect specimen collection quality, not staining technique.',
        },
        {
          id: 'C',
          text: 'Report "No pathogens isolated" immediately without requesting recollection',
          isCorrect: false,
          rationale:
            'Because the specimen was inadequate/contaminated, true lower respiratory pathogens cannot be excluded; the clinician must be notified to collect a proper sample.',
        },
        {
          id: 'D',
          text: 'Reject the specimen as saliva-contaminated and request a newly collected deep-cough sputum',
          isCorrect: true,
          rationale:
            'Presence of >10–25 squamous epithelial cells/LPF with minimal PMNs indicates heavy upper respiratory/oral saliva contamination rather than a lower respiratory exudate; culturing it yields misleading normal oral flora.',
        },
      ],
    },
    {
      id: 'micro-q-02',
      lessonId: 'micro-gram-pos-cocci',
      vignette:
        'A 22-year-old sexually active woman presents with dysuria and urinary frequency. Urine culture grows >100,000 CFU/mL of medium, white, non-hemolytic colonies on sheep blood agar and no growth on MacConkey agar. Gram stain shows Gram-positive cocci in clusters.',
      labValues: [
        { label: 'Catalase (from nutrient agar)', value: 'Positive', refRange: 'Differentiates Staph vs Strep', flag: 'N' },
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
            'S. epidermidis is coagulase-negative but Novobiocin-susceptible (zone ≥16 mm) and more commonly associated with catheter/prosthetic infections.',
        },
        {
          id: 'B',
          text: 'Staphylococcus saprophyticus',
          isCorrect: true,
          rationale:
            'Catalase-positive, coagulase-negative Gram-positive cocci in clusters that are resistant to Novobiocin (≤15 mm) identify Staphylococcus saprophyticus, a classic cause of uncomplicated UTIs in young women.',
        },
        {
          id: 'C',
          text: 'Enterococcus faecalis',
          isCorrect: false,
          rationale:
            'Enterococcus is catalase-negative and grows as cocci in pairs/short chains rather than clusters.',
        },
        {
          id: 'D',
          text: 'Staphylococcus aureus',
          isCorrect: false,
          rationale:
            'S. aureus is coagulase-positive (and typically β-hemolytic/golden-pigmented), whereas this isolate is coagulase-negative.',
        },
      ],
    },
    {
      id: 'micro-q-03',
      lessonId: 'micro-gram-pos-cocci',
      vignette:
        'A 68-year-old man with community-acquired pneumonia has blood cultures grow Gram-positive lancet-shaped diplococci. On 5% sheep blood agar, the colonies are mucoid, umbilicated ("checker-piece"), and surrounded by a zone of green α-hemolysis.',
      labValues: [
        { label: 'Catalase', value: 'Negative', refRange: 'N/A', flag: 'N' },
        { label: 'Optochin (5 µg P-disk) Zone', value: '19 mm', refRange: '≥14 mm (Susceptible)', flag: 'N' },
        { label: 'Bile Solubility (10% Na deoxycholate)', value: 'Positive (colonies lyse)', refRange: 'Positive', flag: 'N' },
      ],
      question: 'Which organism is identified by these findings?',
      options: [
        {
          id: 'A',
          text: 'Viridans streptococci (e.g., Streptococcus mitis)',
          isCorrect: false,
          rationale:
            'Viridans streptococci are also α-hemolytic and catalase-negative, but they are Optochin-resistant (<14 mm) and bile-insoluble.',
        },
        {
          id: 'B',
          text: 'Enterococcus faecium',
          isCorrect: false,
          rationale:
            'Enterococci are bile-esculin-positive (they grow in bile rather than lysing) and Optochin-resistant.',
        },
        {
          id: 'C',
          text: 'Streptococcus pneumoniae',
          isCorrect: true,
          rationale:
            'S. pneumoniae is a catalase-negative, α-hemolytic lancet-shaped diplococcus that is Optochin-susceptible (≥14 mm) and soluble in bile (sodium deoxycholate activates autolysin LytA).',
        },
        {
          id: 'D',
          text: 'Streptococcus agalactiae (Group B)',
          isCorrect: false,
          rationale:
            'S. agalactiae produces narrow β-hemolysis (not α-hemolysis) and is CAMP-positive rather than Optochin-susceptible.',
        },
      ],
    },
    {
      id: 'micro-q-04',
      lessonId: 'micro-enterobacterales-biochem',
      vignette:
        'A 31-year-old traveler develops watery-turned-bloody diarrhea, fever, and abdominal cramps 3 days after eating undercooked poultry. Stool culture on Hektoen Enteric (HE) agar yields green colonies with black centers. Further biochemical testing is completed.',
      labValues: [
        { label: 'Oxidase', value: 'Negative', refRange: 'Negative in Enterobacterales', flag: 'N' },
        { label: 'TSI Slant / Butt', value: 'K/A with H2S (+)', refRange: 'N/A', flag: 'N' },
        { label: 'Urease', value: 'Negative', refRange: 'Positive in Proteus', flag: 'N' },
        { label: 'Motility (SIM medium)', value: 'Positive', refRange: 'N/A', flag: 'N' },
      ],
      question: 'Which enteric pathogen matches this biochemical profile?',
      options: [
        {
          id: 'A',
          text: 'Salmonella enterica',
          isCorrect: true,
          rationale:
            'Salmonella produces colorless/green colonies with black H2S centers on HE agar, K/A + H2S on TSI, negative urease, and positive motility.',
        },
        {
          id: 'B',
          text: 'Shigella flexneri',
          isCorrect: false,
          rationale:
            'Shigella is K/A on TSI without H2S (no black centers on HE) and is strictly non-motile.',
        },
        {
          id: 'C',
          text: 'Proteus mirabilis',
          isCorrect: false,
          rationale:
            'Proteus mirabilis also produces K/A + H2S on TSI and is motile, but it is strongly urease-positive (unlike Salmonella) and is not a primary poultry-borne gastroenteritis pathogen.',
        },
        {
          id: 'D',
          text: 'Escherichia coli',
          isCorrect: false,
          rationale:
            'Most E. coli ferment lactose/sucrose yielding yellow-orange colonies on HE agar and an A/A (yellow/yellow) TSI reaction without H2S.',
        },
      ],
    },
    {
      id: 'micro-q-05',
      lessonId: 'micro-enterobacterales-biochem',
      vignette:
        'A burn-unit patient develops wound sepsis. Blood and wound cultures grow flat, spreading colonies with a metallic sheen, blue-green pigmentation on Mueller-Hinton agar, and a fruity grape-like odor. The organism does not ferment lactose on MacConkey agar.',
      labValues: [
        { label: 'Oxidase', value: 'Positive (purple in <10 s)', refRange: 'Negative in Enterobacterales', flag: 'H' },
        { label: 'TSI Slant / Butt', value: 'K/NC (red/red)', refRange: 'N/A', flag: 'N' },
        { label: 'Growth at 42°C', value: 'Positive', refRange: 'N/A', flag: 'N' },
      ],
      question: 'Which organism is responsible for this infection?',
      options: [
        {
          id: 'A',
          text: 'Klebsiella pneumoniae',
          isCorrect: false,
          rationale:
            'Klebsiella pneumoniae is oxidase-negative, mucoid, lactose-fermenting (pink on MacConkey), and produces an A/A TSI reaction.',
        },
        {
          id: 'B',
          text: 'Acinetobacter baumannii',
          isCorrect: false,
          rationale:
            'Although Acinetobacter baumannii is also a non-fermenter (K/NC), it is oxidase-negative and does not produce blue-green pyocyanin.',
        },
        {
          id: 'C',
          text: 'Vibrio cholerae',
          isCorrect: false,
          rationale:
            'Vibrio cholerae is oxidase-positive, but it is a glucose fermenter (A/A or K/A on TSI) and grows as yellow sucrose-fermenting colonies on TCBS rather than producing pyocyanin.',
        },
        {
          id: 'D',
          text: 'Pseudomonas aeruginosa',
          isCorrect: true,
          rationale:
            'Pseudomonas aeruginosa is an oxidase-positive, non-fermentative (TSI K/NC) Gram-negative rod that produces pyocyanin (blue-green pigment), a grape-like aminoacetophenone odor, and grows at 42°C.',
        },
      ],
    },
    {
      id: 'micro-q-06',
      lessonId: 'micro-gram-stain',
      vignette:
        'A 3-year-old unvaccinated child presents with fever, drooling, inspiratory stridor, and CSF pleocytosis. CSF Gram stain shows numerous PMNs and tiny pleomorphic Gram-negative coccobacilli. After 24 hours of incubation in 5% CO2, translucent dewdrop colonies grow on Chocolate agar but fail to grow on 5% sheep blood agar (SBA) unless streaked near a Staphylococcus aureus nurse colony.',
      labValues: [
        { label: 'Growth on Chocolate Agar', value: 'Positive (translucent dewdrop)', refRange: 'N/A', flag: 'N' },
        { label: 'Growth on 5% SBA Alone', value: 'Negative', refRange: 'N/A', flag: 'N' },
        { label: 'X (Hemin) & V (NAD) Disk Requirement', value: 'Requires BOTH X and V factors', refRange: 'N/A', flag: 'N' },
      ],
      question: 'Which organism and media principle explain this growth pattern?',
      options: [
        {
          id: 'A',
          text: 'Haemophilus influenzae; Chocolate agar provides lysed-RBC X (hemin) and V (NAD) factors unavailable on intact SBA',
          isCorrect: true,
          rationale:
            'Haemophilus influenzae requires both X factor (hemin) and V factor (NAD). Intact sheep RBCs in SBA retain NAD intracellularly and contain NADases, so H. influenzae only grows on Chocolate agar (heat-lysed RBCs) or as tiny satellite colonies around β-hemolytic S. aureus that secretes excess V factor.',
        },
        {
          id: 'B',
          text: 'Haemophilus parainfluenzae; requires only X factor',
          isCorrect: false,
          rationale:
            'H. parainfluenzae requires V factor only (NOT X factor) and is typically normal oral flora rather than the classic invasive epiglottitis/meningitis pathogen.',
        },
        {
          id: 'C',
          text: 'Neisseria meningitidis; requires V factor supplemented by MacConkey bile salts',
          isCorrect: false,
          rationale:
            'N. meningitidis appears as kidney-bean Gram-negative diplococci (not coccobacilli), grows on SBA as well as Chocolate/MTM, and is inhibited by MacConkey agar.',
        },
        {
          id: 'D',
          text: 'Streptococcus pneumoniae; requires V factor released by autoclaving blood',
          isCorrect: false,
          rationale:
            'S. pneumoniae is a Gram-positive lancet-shaped diplococcus that grows readily on 5% SBA with α-hemolysis and does not require X/V factors.',
        },
      ],
    },
    {
      id: 'micro-q-07',
      lessonId: 'micro-gram-stain',
      vignette:
        'A trainee medical technologist prepares a Gram stain from a positive aerobic blood culture bottle. Instead of a brief 5–10 second rinse with acetone-alcohol, the trainee leaves the decolorizer on the slide for 60 seconds before applying safranin. Under oil immersion, clusters of uniform round cocci stain bright pink, yet subculture grows golden β-hemolytic catalase-positive colonies.',
      labValues: [
        { label: 'Trainee Gram Stain', value: 'Pink cocci in clusters', refRange: 'Purple cocci in clusters', flag: 'H' },
        { label: 'BAP Subculture', value: 'Golden β-hemolytic colonies', refRange: 'N/A', flag: 'N' },
        { label: 'Catalase / Tube Coagulase', value: 'Positive / Positive', refRange: 'S. aureus profile', flag: 'N' },
      ],
      question: 'What step failed during the Gram stain procedure?',
      options: [
        {
          id: 'A',
          text: 'Omission of safranin caused crystal violet to turn pink',
          isCorrect: false,
          rationale:
            'Omitting safranin leaves decolorized cells completely colorless/transparent rather than staining them pink.',
        },
        {
          id: 'B',
          text: 'Over-decolorization with acetone-alcohol washed the CV-I complex out of the Gram-positive peptidoglycan',
          isCorrect: true,
          rationale:
            'Acetone-alcohol is the most critical timed step. Leaving it on too long (or staining old/antibiotic-damaged cells) extracts the crystal violet–iodine (CV-I) complex even from thick Gram-positive peptidoglycan, allowing safranin to stain S. aureus falsely pink.',
        },
        {
          id: 'C',
          text: 'Under-decolorization prevented safranin from displacing crystal violet',
          isCorrect: false,
          rationale:
            'Under-decolorization leaves Gram-negative organisms falsely PURPLE, whereas here a true Gram-positive organism appeared pink.',
        },
        {
          id: 'D',
          text: 'Excessive Gram’s iodine mordant dissolved the peptidoglycan layer',
          isCorrect: false,
          rationale:
            'Gram’s iodine stabilizes crystal violet as a large insoluble CV-I complex inside peptidoglycan; it does not dissolve cell walls or produce pink staining.',
        },
      ],
    },
    {
      id: 'micro-q-08',
      lessonId: 'micro-gram-stain',
      vignette:
        'A 23-year-old man presents with purulent urethral discharge and dysuria. Direct Gram stain shows intracellular Gram-negative kidney-bean-shaped diplococci within polymorphonuclear neutrophils. The specimen is plated onto Modified Thayer-Martin (MTM) agar and incubated in 5% CO2.',
      labValues: [
        { label: 'Growth on Modified Thayer-Martin', value: 'Positive (small gray-tan colonies)', refRange: 'Selective for pathogenic Neisseria', flag: 'N' },
        { label: 'Oxidase / Catalase', value: 'Positive / Positive', refRange: 'Neisseria spp.', flag: 'N' },
        { label: 'CTA Carbohydrate Utilization', value: 'Glucose (+), Maltose (−), Sucrose (−)', refRange: 'N/A', flag: 'N' },
      ],
      question: 'Which antimicrobial combination in MTM agar selects for this organism, and what is the pathogen?',
      options: [
        {
          id: 'A',
          text: 'Bile salts and crystal violet; Moraxella catarrhalis',
          isCorrect: false,
          rationale:
            'Bile salts and crystal violet are the selective agents in MacConkey agar (which inhibits Neisseria and Moraxella), and M. catarrhalis is asaccharolytic (glucose-negative).',
        },
        {
          id: 'B',
          text: 'Polymyxin B and bacitracin; Neisseria meningitidis',
          isCorrect: false,
          rationale:
            'N. meningitidis utilizes BOTH glucose and maltose (unlike glucose-only N. gonorrhoeae), and MTM uses VCNT rather than bacitracin.',
        },
        {
          id: 'C',
          text: 'Vancomycin, colistin, nystatin, and trimethoprim (VCNT); Neisseria gonorrhoeae',
          isCorrect: true,
          rationale:
            'MTM is an enriched chocolate agar containing VCNT: vancomycin inhibits Gram-positive bacteria, colistin inhibits most Gram-negative rods, nystatin inhibits yeast, and trimethoprim suppresses swarming Proteus. Oxidase-positive Gram-negative diplococci fermenting glucose only identify Neisseria gonorrhoeae.',
        },
        {
          id: 'D',
          text: 'Cefsulodin, irgasan, and novobiocin (CIN); Neisseria lactamica',
          isCorrect: false,
          rationale:
            'CIN agar is selective for Yersinia enterocolitica, and N. lactamica ferments lactose, glucose, and maltose.',
        },
      ],
    },
    {
      id: 'micro-q-09',
      lessonId: 'micro-gram-pos-cocci',
      vignette:
        'A skin abscess culture grows Staphylococcus aureus (catalase-positive, coagulase-positive). Disk diffusion susceptibility testing on Mueller-Hinton agar shows resistance to cefoxitin and erythromycin, with apparent susceptibility to clindamycin except for a blunted, flattened zone edge facing the adjacent erythromycin disk.',
      labValues: [
        { label: 'Cefoxitin (30 µg) Zone', value: '14 mm (Resistant)', refRange: '≥22 mm (Susceptible)', flag: 'L' },
        { label: 'Erythromycin (15 µg) Zone', value: '6 mm (Resistant)', refRange: '≥23 mm (Susceptible)', flag: 'L' },
        { label: 'Clindamycin (2 µg) Zone (D-test)', value: '22 mm with D-shaped flattening toward erythromycin', refRange: 'Circular ≥21 mm', flag: 'L' },
      ],
      question: 'How should the laboratory interpret and report the cefoxitin and D-test findings?',
      options: [
        {
          id: 'A',
          text: 'Methicillin-resistant S. aureus (MRSA, mecA/PBP2a) with inducible clindamycin resistance (erm gene); report clindamycin as RESISTANT',
          isCorrect: true,
          rationale:
            'Cefoxitin ≤21 mm detects mecA-mediated PBP2a alteration (MRSA, resistant to nearly all β-lactams except ceftaroline). A flattened "D-zone" demonstrates inducible MLSB resistance (erm methylase induced by erythromycin), meaning clindamycin treatment risks in vivo failure and must be reported resistant.',
        },
        {
          id: 'B',
          text: 'Methicillin-susceptible S. aureus (MSSA) with efflux-mediated erythromycin resistance (msrA); clindamycin is safe to use',
          isCorrect: false,
          rationale:
            'Efflux-mediated msrA resistance produces a fully circular clindamycin zone (negative D-test), and a 14 mm cefoxitin zone confirms MRSA rather than MSSA.',
        },
        {
          id: 'C',
          text: 'Vancomycin-resistant S. aureus (VRSA); repeat cefoxitin on MacConkey agar',
          isCorrect: false,
          rationale:
            'Cefoxitin and D-test do not assess vancomycin resistance, and S. aureus does not grow on MacConkey agar.',
        },
        {
          id: 'D',
          text: 'Synergistic bactericidal activity between erythromycin and clindamycin',
          isCorrect: false,
          rationale:
            'Flattening of the clindamycin zone toward erythromycin represents antagonism/inducible resistance, never synergy.',
        },
      ],
    },
    {
      id: 'micro-q-10',
      lessonId: 'micro-gram-pos-cocci',
      vignette:
        'A 2-day-old neonate develops tachypnea, lethargy, and bacteremia. Blood cultures grow small, gray, translucent colonies with a narrow zone of β-hemolysis on 5% sheep blood agar. Gram stain shows Gram-positive cocci in chains. Biochemical workup is completed.',
      labValues: [
        { label: 'Catalase', value: 'Negative', refRange: 'N/A', flag: 'N' },
        { label: 'Bacitracin (0.04 U A-disk)', value: 'Resistant (no zone)', refRange: 'Susceptible in GAS', flag: 'N' },
        { label: 'CAMP Test (with S. aureus)', value: 'Positive (arrowhead β-hemolysis)', refRange: 'Negative', flag: 'H' },
        { label: 'Sodium Hippurate Hydrolysis', value: 'Positive (deep purple)', refRange: 'Negative', flag: 'H' },
      ],
      question: 'Which organism is causing this neonatal sepsis?',
      options: [
        {
          id: 'A',
          text: 'Streptococcus pyogenes (Group A)',
          isCorrect: false,
          rationale:
            'S. pyogenes shows wide β-hemolysis and is Bacitracin-susceptible, PYR-positive, CAMP-negative, and hippurate-negative.',
        },
        {
          id: 'B',
          text: 'Listeria monocytogenes',
          isCorrect: false,
          rationale:
            'Although L. monocytogenes also causes neonatal sepsis and produces a block-type CAMP reaction, it is a catalase-positive Gram-positive ROD (coccobacillus), not catalase-negative cocci in chains.',
        },
        {
          id: 'C',
          text: 'Enterococcus faecalis',
          isCorrect: false,
          rationale:
            'Enterococci are typically non-hemolytic (γ), bile esculin-positive, 6.5% NaCl-positive, PYR-positive, and CAMP-negative.',
        },
        {
          id: 'D',
          text: 'Streptococcus agalactiae (Group B)',
          isCorrect: true,
          rationale:
            'Group B Streptococcus (S. agalactiae) is a leading cause of neonatal sepsis/meningitis and presents as catalase-negative, narrow β-hemolytic Gram-positive cocci in chains that are Bacitracin-resistant, hippurate-positive, and CAMP-positive (forming an arrowhead of enhanced hemolysis with S. aureus β-lysin).',
        },
      ],
    },
    {
      id: 'micro-q-11',
      lessonId: 'micro-enterobacterales-biochem',
      vignette:
        'A 59-year-old man with chronic alcohol use disorder presents with fever, pleuritic chest pain, and thick "currant-jelly" sputum. Sputum culture grows large, dome-shaped, extremely mucoid pink colonies on MacConkey agar. Biochemical testing is performed.',
      labValues: [
        { label: 'Oxidase', value: 'Negative', refRange: 'Negative in Enterobacterales', flag: 'N' },
        { label: 'TSI Slant / Butt', value: 'A/A with heavy gas, H2S (−)', refRange: 'N/A', flag: 'N' },
        { label: 'IMViC Profile', value: 'Indole (−), MR (−), VP (+), Citrate (+)', refRange: 'N/A', flag: 'N' },
        { label: 'Urease / Motility', value: 'Urease (+ slow), Non-motile', refRange: 'N/A', flag: 'N' },
      ],
      question: 'Which encapsulated Enterobacterales species matches this biochemical fingerprint?',
      options: [
        {
          id: 'A',
          text: 'Escherichia coli',
          isCorrect: false,
          rationale:
            'E. coli is also A/A on TSI and pink on MacConkey, but its IMViC profile is (+ + − −) [Indole +, MR +, VP −, Citrate −] and it is urease-negative and typically motile.',
        },
        {
          id: 'B',
          text: 'Klebsiella pneumoniae',
          isCorrect: true,
          rationale:
            'Klebsiella pneumoniae produces mucoid pink lactose-fermenting colonies (large polysaccharide capsule), an A/A TSI reaction with gas, IMViC (− − + +), slow urease positivity, and strictly non-motile rods (unlike motile Enterobacter).',
        },
        {
          id: 'C',
          text: 'Enterobacter cloacae',
          isCorrect: false,
          rationale:
            'Enterobacter shares the (− − + +) IMViC profile with Klebsiella, but Enterobacter is MOTILE and ornithine decarboxylase-positive rather than non-motile with heavy mucoid capsules.',
        },
        {
          id: 'D',
          text: 'Serratia marcescens',
          isCorrect: false,
          rationale:
            'Serratia marcescens is a late/slow lactose fermenter (colorless at 24 h on MacConkey), motile, and DNase-positive rather than producing early pink mucoid colonies.',
        },
      ],
    },
    {
      id: 'micro-q-12',
      lessonId: 'micro-enterobacterales-biochem',
      vignette:
        'A 74-year-old resident of a long-term care facility with an indwelling Foley catheter develops urosepsis with a urine pH of 8.5. Urine culture grows flat, spreading waves of swarming colonies across the entire 5% sheep blood agar plate and colorless lactose-non-fermenting colonies on MacConkey agar.',
      labValues: [
        { label: 'Oxidase', value: 'Negative', refRange: 'Negative in Enterobacterales', flag: 'N' },
        { label: 'TSI Slant / Butt', value: 'K/A with H2S (+)', refRange: 'N/A', flag: 'N' },
        { label: 'Christensen Urea Agar', value: 'Bright pink within 2 hours (Rapidly +)', refRange: 'Negative in Salmonella', flag: 'H' },
        { label: 'Phenylalanine Deaminase (PAD) / Indole', value: 'PAD (+), Indole (−)', refRange: 'N/A', flag: 'N' },
      ],
      question: 'Which organism is identified, and what key biochemicals separate it from Salmonella and Proteus vulgaris?',
      options: [
        {
          id: 'A',
          text: 'Salmonella enterica; separated by positive urease and swarming motility',
          isCorrect: false,
          rationale:
            'Salmonella is strictly UREASE-negative and PAD-negative, and it does not exhibit swarming motility on blood agar.',
        },
        {
          id: 'B',
          text: 'Proteus vulgaris; separated by being indole-negative',
          isCorrect: false,
          rationale:
            'Proteus vulgaris is Indole-POSITIVE (unlike Indole-negative P. mirabilis).',
        },
        {
          id: 'C',
          text: 'Proteus mirabilis; separated from Salmonella by rapid urease/PAD (+) and from P. vulgaris by negative indole',
          isCorrect: true,
          rationale:
            'Proteus mirabilis exhibits swarming on BAP, K/A + H2S on TSI, rapid urease positivity (alkalinizing urine to pH 8.5), and PAD positivity (which distinguishes tribe Proteeae from Salmonella). Negative indole separates P. mirabilis (~90% of clinical Proteus isolates) from indole-positive P. vulgaris.',
        },
        {
          id: 'D',
          text: 'Morganella morganii; separated by producing heavy H2S on TSI',
          isCorrect: false,
          rationale:
            'Morganella morganii is PAD-positive and urease-positive, but it is H2S-negative, indole-positive, and does not swarm on sheep blood agar.',
        },
      ],
    },
  ],
};
