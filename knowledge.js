// ============================================
// THE FABRIC COMPANION — Knowledge library
// --------------------------------------------
// The fibre facts that the Check and the Library rely on, kept apart from
// the screens so they can be reviewed, updated (and, later, licensed) on
// their own.
//
// STATUS: drafted with AI assistance from the sources listed below and
// checked against those sources by reading them. It has NOT been
// independently reviewed by a textile scientist. Describe it that way.
//
// HOW AN ENTRY IS BUILT
//   id          stable reference (FIB-001...). Never reuse or renumber.
//   keys        which fibres in fibres.js this entry covers
//   summary     one or two plain sentences
//   properties  [{ name, text, level, src }] - each statement carries its
//               own evidence level and source ids (from SOURCES)
//   pros, cons, uses, limitations, blends: plain-English lists
//   care        general care advice (the garment's care label always wins)
//   careSensitivity 1 (robust) .. 3 (delicate): picks which fibre in a
//               blend sets the care advice. Practical guidance only.
//   reviewed    date the entry was last checked against its sources
//
// EVIDENCE LEVELS (see EVIDENCE_LEVELS):
//   established  measured property or law, repeatedly confirmed
//   context      supported by studies, but depends on fabric, yarn or use
//   industry     a standard, regulation or industry body's rule
//   practical    common practical advice; not tested by us or a source
//   research     plausible and often repeated, but no source read yet
//
// RULES FOR EDITING
// - Write in your own words. Link to sources; never copy their text.
// - Never add a source you have not read. A claim without one is
//   'practical' or 'research', not 'established'.
// - Never describe a fibre as simply good or bad.
// - Update `reviewed` when you re-check an entry.
// ============================================

const KNOWLEDGE_META = {
  version: '1.0',
  reviewed: '2026-12-06',
  status: 'AI-assisted draft, checked against the listed sources. Not independently reviewed by a textile scientist.'
};

const EVIDENCE_LEVELS = {
  established: { label: 'Established', about: 'A measured property or a legal rule, repeatedly confirmed.' },
  context:     { label: 'Depends on the fabric', about: 'Supported by studies, but the result depends on yarn, weave, weight or use.' },
  industry:    { label: 'Standard or industry rule', about: 'Set by a regulation, a standard or an industry body.' },
  practical:   { label: 'Practical advice', about: 'Common practical guidance that has not been tested for this app.' },
  research:    { label: 'Needs research', about: 'Often repeated, but we have not yet read a source that supports it.' }
};

// Every source here has been read (at least the part cited). `note` says
// exactly what it supports and its main limits.
const SOURCES = {
  S01: { title: 'Regulation (EU) No 1007/2011 on textile fibre names and labelling (as retained in UK law)', author: 'European Parliament and Council', year: 2011,
    url: 'https://www.legislation.gov.uk/eur/2011/1007/contents', type: 'Regulation',
    note: 'Sets the legal fibre names (Annex I) and a 3% manufacturing tolerance between the label and lab analysis (Article 20).' },
  S02: { title: 'The Footwear (Indication of Composition) Labelling Regulations 1995', author: 'UK Government', year: 1995,
    url: 'https://www.legislation.gov.uk/uksi/1995/2489/made', type: 'Regulation',
    note: 'Footwear must show the material of the upper, the lining and sock, and the outer sole. Business Companion explains it: https://businesscompanion.info/en/quick-guides/goods/labelling-of-footwear' },
  S03: { title: 'EN 15987 leather terminology, summarised by SATRA', author: 'SATRA Technology', year: '',
    url: 'https://satra.com/spotlight/article.php?id=512', type: 'Standard summary',
    note: 'Explains the European definitions of leather and that bonded leather must contain at least 50% leather fibre by weight.' },
  S04: { title: 'F-7 Wool Blend Products specification (2026)', author: 'The Woolmark Company', year: 2026,
    url: 'https://files.woolmark.com/download/assets/F-7+Wool+Blend+Products+2026+FV.pdf/a16789605fce11f1a614f276cdc61770', type: 'Industry specification',
    note: 'Licensing rule for the Wool Blend logo (at least 30% new wool). An industry body with a commercial interest in wool.' },
  S05: { title: 'Thermal insulation of fabrics (report ADA955736)', author: 'Winston, Backer', year: 1948,
    url: 'https://apps.dtic.mil/sti/citations/ADA955736', type: 'Research report',
    note: 'Found that thickness (trapped air) mattered more than fibre type for insulation. Old, but its conclusion is widely used.' },
  S06: { title: 'Effect of wetting on the insulation of down and synthetic battings (report ADA222291)', author: 'Gibson, P.', year: 1990,
    url: 'https://apps.dtic.mil/sti/citations/ADA222291', type: 'Research report',
    note: 'US Army Natick lab study. Synthetic batting kept more insulation than down when wet; down was best when dry.' },
  S07: { title: 'Microbial odor profile of polyester and cotton clothes after a fitness session', author: 'Callewaert, C. et al.', year: 2014,
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4249026/', type: 'Peer-reviewed study',
    note: 'Applied and Environmental Microbiology 80(21). Polyester shirts smelled less pleasant than cotton after exercise. 26 volunteers.' },
  S08: { title: 'Determination of abrasive strength of fabrics through mass loss at various washing intervals', author: 'Ijaz, M., Namood-e-Sahar, Rasheed, A.', year: 2022,
    url: 'https://doaj.org/article/a37c823d17604d4f897966ba94ff48f3', type: 'Peer-reviewed study',
    note: 'Mehran University Research Journal of Engineering and Technology 41(4). Polyester/cotton lost less mass than cotton, but weave and weight also differed. Small sample.' },
  S09: { title: 'Pilling of acrylic knitted fabrics (Research Journal of Textile and Apparel 7(2):26-34)', author: 'Lohrasbi, Behzadan, Mosavi Pour Gharbi', year: 2003,
    url: '', type: 'Peer-reviewed study',
    note: 'Linked pilling in acrylic knits to fibre properties. Did not compare acrylic with other fibres.' },
  S10: { title: 'Fibres for sportswear (book chapter, repository copy)', author: 'Venkatraman, P.', year: '',
    url: 'https://e-space.mmu.ac.uk/605921/', type: 'Book chapter',
    note: 'Reproduces commercial moisture regain values from ASTM D1909-04: wool 13.6%, rayon (viscose) 11.0%, cotton 7.0%, nylon 4.5%, acrylic 1.5%, spandex 1.3%, polyester 0.4%.' },
  S11: { title: 'Viscose rayon: an absorbing problem (conservation research)', author: 'Gamper, C., Thompson, K., Quye, A.', year: 2013,
    url: 'https://core.ac.uk/download/46165607.pdf', type: 'Research dissertation',
    note: 'Reports that viscose loses roughly half its strength when wet (40-51% in their modern samples) and mostly recovers when dry. Historic fabrics.' },
  S12: { title: 'A review of the sustainable methods in imparting shrink resistance to wool fabrics', author: 'Hassan, M. M., Carr, C. M.', year: 2019,
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6369147/', type: 'Peer-reviewed review',
    note: 'Journal of Advanced Research 18. Explains felting: wool scales lock together under moisture, heat and agitation, and the shrinkage is permanent.' },
  S13: { title: 'Innovative approach to textile pilling assessment using uniform digital imaging', author: 'Živičnjak, J., Tomljenović, A., Zjakić, I.', year: 2026,
    url: 'https://doi.org/10.3390/fib14020021', type: 'Peer-reviewed study',
    note: 'Fibers 14(2):21. Six plain-weave fabrics on a Martindale tester. Polyamide pilled most; acrylic least; strong synthetic fibres kept pills anchored. Woven fabrics only, not knits.' }
};

const FIBRE_KNOWLEDGE = [
  { id: 'FIB-001', name: 'Cotton', keys: ['cotton', 'organic_cotton', 'pima_cotton', 'supima_cotton', 'egyptian_cotton'],
    summary: 'A plant fibre that absorbs moisture well and is used for most everyday clothing. How it wears depends a lot on fibre length, yarn and fabric weight.',
    properties: [
      { name: 'Moisture', text: 'Absorbs a fair amount of moisture (commercial regain about 7%), far more than polyester.', level: 'established', src: ['S10'] },
      { name: 'Odour after exercise', text: 'In one study, cotton shirts smelled less than polyester shirts after a workout.', level: 'context', src: ['S07'] },
      { name: 'Pilling', text: 'Pills form, but weaker cotton fibres tend to break off with further rubbing.', level: 'context', src: ['S13'] },
      { name: 'Abrasion', text: 'Adding polyester can reduce wear from rubbing, though fabric construction matters too.', level: 'context', src: ['S08'] },
      { name: 'Creasing', text: 'Creases easily unless blended or finished.', level: 'practical', src: [] }
    ],
    pros: ['Comfortable next to the skin', 'Absorbs sweat', 'Easy to wash'],
    cons: ['Creases', 'Can shrink in hot washes or dryers', 'Dries slowly'],
    uses: ['T-shirts', 'Shirts', 'Denim', 'Underwear', 'Casual trousers'],
    limitations: ['Thin, light cotton can lose shape and turn see-through sooner', 'Long-fibre names (Pima, Supima, Egyptian) do not guarantee a better fabric on their own'],
    blends: ['With elastane: adds stretch and recovery', 'With polyester: dries faster, creases less, may resist rubbing better, absorbs less'],
    care: 'Wash at 30-40°C, line-dry or tumble on low, iron slightly damp.', careSensitivity: 1, reviewed: '2026-12-06' },

  { id: 'FIB-002', name: 'Linen, hemp and ramie', keys: ['linen', 'hemp', 'ramie'],
    summary: 'Stiff plant (bast) fibres that make crisp, cool fabrics which crease easily.',
    properties: [
      { name: 'Feel in heat', text: 'Commonly chosen for hot weather because the fabrics are crisp and stand away from the skin.', level: 'practical', src: [] },
      { name: 'Creasing', text: 'Creases readily.', level: 'practical', src: [] },
      { name: 'Strength', text: 'Often described as stronger than cotton.', level: 'research', src: [] }
    ],
    pros: ['Cool and crisp', 'Softens with washing'],
    cons: ['Creases', 'Can feel stiff when new'],
    uses: ['Summer shirts', 'Trousers', 'Dresses', 'Unstructured jackets'],
    limitations: ['Loosely woven linen can lose shape at the seat and knees'],
    blends: ['With cotton or viscose: softer and less stiff, still creases', 'With polyester: creases less, feels less like linen'],
    care: 'Machine wash cool; press while damp.', careSensitivity: 1, reviewed: '2026-12-06' },

  { id: 'FIB-003', name: 'Wool (including merino and lambswool)', keys: ['wool', 'merino_wool', 'virgin_wool', 'lambswool', 'recycled_wool'],
    summary: 'An animal fibre that absorbs a lot of moisture and recovers well from creasing. It can felt and shrink if washed warm with rubbing.',
    properties: [
      { name: 'Moisture', text: 'Absorbs the most moisture of common fibres (commercial regain about 13.6%).', level: 'established', src: ['S10'] },
      { name: 'Felting', text: 'Its scaled surface lets fibres lock together with moisture, heat and agitation, which shrinks the fabric permanently.', level: 'established', src: ['S12'] },
      { name: 'Warmth', text: 'Warmth comes mainly from thickness and trapped air, so a thin wool knit is not automatically warmer than a thick synthetic one.', level: 'established', src: ['S05'] },
      { name: 'Pilling', text: 'In one woven-fabric test, wool pills tended to fall away rather than build up.', level: 'context', src: ['S13'] },
      { name: '"Wool blend" labelling', text: 'The Woolmark Wool Blend logo requires at least 30% new wool.', level: 'industry', src: ['S04'] }
    ],
    pros: ['Handles moisture well', 'Recovers from creasing', 'Often needs washing less often'],
    cons: ['Felts and shrinks if washed warm or tumble dried', 'Some people find coarser wool itchy', 'Moths can damage it in storage'],
    uses: ['Jumpers', 'Coats', 'Tailoring', 'Base layers', 'Socks'],
    limitations: ['Recycled wool often has shorter fibres and is usually blended for strength'],
    blends: ['With polyamide (nylon): commonly added to help it resist wear', 'With acrylic or polyester: cheaper and easier care; less moisture absorption'],
    care: 'Wash rarely, on a wool cycle or by hand in cool water; dry flat; store clean.', careSensitivity: 2, reviewed: '2026-12-06' },

  { id: 'FIB-004', name: 'Cashmere, alpaca and other fine hair', keys: ['cashmere', 'alpaca', 'mohair', 'camel', 'yak', 'angora'],
    summary: 'Soft animal hair fibres, often used in small amounts or in fine knits. Softness comes at the cost of some delicacy.',
    properties: [
      { name: 'Softness', text: 'Valued for a soft handle and warmth for the weight.', level: 'practical', src: [] },
      { name: 'Wear', text: 'Often described as less hard-wearing than sheep\'s wool, especially in thin, loose knits.', level: 'research', src: [] }
    ],
    pros: ['Very soft', 'Light for the warmth'],
    cons: ['More delicate', 'Usually hand-wash or gentle wash only', 'Some pilling early on is common'],
    uses: ['Fine jumpers', 'Scarves', 'Coats (as a blend)'],
    limitations: ['A small percentage of cashmere in a blend changes little about how it wears'],
    blends: ['With wool: adds softness', 'With polyamide: helps durability'],
    care: 'Hand-wash cool with a wool or cashmere detergent, dry flat.', careSensitivity: 3, reviewed: '2026-12-06' },

  { id: 'FIB-005', name: 'Silk', keys: ['silk'],
    summary: 'A smooth protein filament with a natural sheen and fluid drape.',
    properties: [
      { name: 'Care', text: 'Can mark with water, sweat and perfume; often hand-wash or dry-clean.', level: 'practical', src: [] },
      { name: 'Sunlight', text: 'Often said to weaken with long sunlight exposure.', level: 'research', src: [] }
    ],
    pros: ['Smooth and light', 'Drapes well'],
    cons: ['Delicate care', 'Marks easily'],
    uses: ['Shirts and blouses', 'Dresses', 'Scarves', 'Ties', 'Linings'],
    limitations: ['Thin silk shows wear quickly at seams under strain'],
    blends: ['With cotton or wool: easier care, less sheen'],
    care: 'Hand-wash cool with a gentle detergent, or dry-clean; iron low on the reverse.', careSensitivity: 3, reviewed: '2026-12-06' },

  { id: 'FIB-006', name: 'Down and feather', keys: ['down', 'feather'],
    summary: 'Filling from ducks or geese. Down clusters trap air; feathers add weight with less warmth.',
    properties: [
      { name: 'When wet', text: 'Synthetic filling kept more insulation than down when wet; down was best when dry.', level: 'context', src: ['S06'] },
      { name: 'Warmth', text: 'Warmth depends on how much filling there is and its loft (fill power), not just the down percentage.', level: 'established', src: ['S05'] }
    ],
    pros: ['Very warm for its weight when dry', 'Packs small'],
    cons: ['Loses warmth when wet', 'Needs careful washing and drying'],
    uses: ['Puffer jackets', 'Gilets'],
    limitations: ['The label rarely shows fill weight or fill power'],
    blends: ['Higher down-to-feather ratio: usually lighter for the warmth'],
    care: 'Wash rarely on a gentle cycle with a down detergent; dry thoroughly on low heat.', careSensitivity: 2, reviewed: '2026-12-06' },

  { id: 'FIB-007', name: 'Viscose (rayon)', keys: ['viscose'],
    summary: 'A regenerated fibre made from wood pulp. Soft and fluid, but much weaker when wet.',
    properties: [
      { name: 'Moisture', text: 'Absorbs a lot of moisture (commercial regain about 11%).', level: 'established', src: ['S10'] },
      { name: 'Wet strength', text: 'Loses roughly half its strength while wet, then mostly recovers when dry.', level: 'context', src: ['S11'] },
      { name: 'Pilling', text: 'Pilled quickly in one woven-fabric test.', level: 'context', src: ['S13'] }
    ],
    pros: ['Soft, fluid drape', 'Takes colour well', 'Inexpensive'],
    cons: ['Weak when wet', 'Can shrink or distort if washed warm', 'Creases'],
    uses: ['Dresses', 'Blouses', 'Linings'],
    limitations: ['"Bamboo" fabric is usually viscose made from bamboo pulp'],
    blends: ['With polyester or polyamide: stronger, less absorbent', 'With elastane: stretch jersey'],
    care: 'Wash cool and gently or dry-clean; reshape and dry flat.', careSensitivity: 3, reviewed: '2026-12-06' },

  { id: 'FIB-008', name: 'Modal and lyocell (incl. TENCEL™)', keys: ['modal', 'lyocell'],
    summary: 'Regenerated fibres from wood pulp, made by processes designed to give a stronger fibre than standard viscose.',
    properties: [
      { name: 'Wet strength', text: 'Usually described by makers as stronger than viscose, including when wet.', level: 'research', src: [] },
      { name: 'Feel', text: 'Smooth and soft with a fluid drape.', level: 'practical', src: [] }
    ],
    pros: ['Soft and smooth', 'Usually machine-washable'],
    cons: ['Can crease', 'Some fabrics fibrillate (turn fuzzy) with rough washing'],
    uses: ['T-shirts', 'Underwear', 'Shirts', 'Dresses'],
    limitations: ['Brand names describe the fibre, not the fabric quality'],
    blends: ['With cotton: softer drape', 'With elastane: stretch jersey'],
    care: 'Machine wash cool on a gentle cycle.', careSensitivity: 2, reviewed: '2026-12-06' },

  { id: 'FIB-009', name: 'Cupro, acetate and triacetate', keys: ['cupro', 'acetate', 'triacetate'],
    summary: 'Smooth manufactured cellulose fibres, mostly used for linings and occasionwear.',
    properties: [
      { name: 'Use as lining', text: 'Smooth and slippery, so a garment slides on easily.', level: 'practical', src: [] }
    ],
    pros: ['Smooth', 'Sheen and drape'],
    cons: ['Delicate', 'Acetate can be damaged by heat and some solvents'],
    uses: ['Linings', 'Occasionwear'],
    limitations: [],
    blends: [],
    care: 'Hand-wash cool or dry-clean; press on low.', careSensitivity: 3, reviewed: '2026-12-06' },

  { id: 'FIB-010', name: 'Polyester (incl. recycled)', keys: ['polyester', 'recycled_polyester'],
    summary: 'The most widely used synthetic fibre. Strong, quick-drying and creases little, but absorbs very little moisture.',
    properties: [
      { name: 'Moisture', text: 'Absorbs very little moisture (commercial regain about 0.4%), so it dries fast but can feel clammy in heat.', level: 'established', src: ['S10'] },
      { name: 'Odour after exercise', text: 'In one study, polyester shirts smelled worse than cotton after a workout.', level: 'context', src: ['S07'] },
      { name: 'Pilling', text: 'Strong fibres can keep pills anchored on the surface instead of letting them fall off.', level: 'context', src: ['S13'] },
      { name: 'Recycled polyester', text: 'Recycled polyester is used in the same way as new polyester.', level: 'practical', src: [] },
      { name: 'Microfibres', text: 'Often said to shed microfibres in the wash; amounts vary widely by fabric.', level: 'research', src: [] }
    ],
    pros: ['Strong', 'Dries quickly', 'Holds shape and creases little', 'Easy care'],
    cons: ['Absorbs little moisture', 'May hold on to odour', 'Pills can stay attached'],
    uses: ['Sportswear', 'Outerwear shells', 'Linings', 'Synthetic filling', 'Blends with cotton or wool'],
    limitations: ['Fabric construction (knit, weave, finish) changes comfort a lot'],
    blends: ['With cotton: easier care, less absorbent', 'With elastane: stretch sportswear and swimwear'],
    care: 'Wash cool, inside out; air-dry.', careSensitivity: 1, reviewed: '2026-12-06' },

  { id: 'FIB-011', name: 'Polyamide / nylon (incl. recycled)', keys: ['polyamide', 'recycled_polyamide'],
    summary: 'A strong, light synthetic used for hosiery, swimwear, outerwear and as a reinforcing fibre in blends.',
    properties: [
      { name: 'Moisture', text: 'Absorbs a little moisture (commercial regain about 4.5%): more than polyester, much less than cotton.', level: 'established', src: ['S10'] },
      { name: 'Pilling', text: 'Pilled the most of six fabrics in one woven-fabric test, with pills held on by strong fibres.', level: 'context', src: ['S13'] },
      { name: 'Reinforcement', text: 'Commonly added to wool socks and knits to help them wear longer.', level: 'practical', src: [] }
    ],
    pros: ['Strong and light', 'Dries quickly'],
    cons: ['Can pill, with pills that stay attached', 'Static'],
    uses: ['Tights', 'Socks (as a blend)', 'Swimwear', 'Jacket shells'],
    limitations: [],
    blends: ['With wool: helps wear resistance', 'With elastane: stretch and recovery'],
    care: 'Wash cool; air-dry.', careSensitivity: 1, reviewed: '2026-12-06' },

  { id: 'FIB-012', name: 'Acrylic (incl. modacrylic)', keys: ['acrylic'],
    summary: 'A synthetic often used as a lower-cost alternative to wool in knitwear.',
    properties: [
      { name: 'Moisture', text: 'Absorbs little moisture (commercial regain about 1.5%).', level: 'established', src: ['S10'] },
      { name: 'Pilling', text: 'Pilling depends on fibre type and knit. Acrylic knits do pill, but acrylic pilled least of six woven fabrics in one test, so a blanket statement is not justified.', level: 'context', src: ['S09', 'S13'] },
      { name: 'Warmth', text: 'Warmth depends mainly on thickness, so a thick acrylic knit can be warm.', level: 'established', src: ['S05'] }
    ],
    pros: ['Light and soft', 'Inexpensive', 'Easy to wash'],
    cons: ['Absorbs little moisture', 'Loose knits may pill'],
    uses: ['Budget knitwear', 'Hats and scarves', 'Blends with wool'],
    limitations: ['Hard to judge pilling from the label: check the knit'],
    blends: ['With wool: lower cost and easier care, less moisture absorption'],
    care: 'Wash cool; air-dry; avoid high heat.', careSensitivity: 1, reviewed: '2026-12-06' },

  { id: 'FIB-013', name: 'Polypropylene', keys: ['polypropylene'],
    summary: 'A very light synthetic used in base layers and some sportswear.',
    properties: [
      { name: 'Moisture', text: 'Absorbs almost no moisture.', level: 'research', src: [] }
    ],
    pros: ['Very light', 'Dries fast'],
    cons: ['Sensitive to heat (no hot drying or ironing)'],
    uses: ['Base layers', 'Sports socks'],
    limitations: [], blends: [],
    care: 'Wash cool; never tumble dry hot or iron.', careSensitivity: 2, reviewed: '2026-12-06' },

  { id: 'FIB-014', name: 'Elastane (spandex, Lycra®)', keys: ['elastane'],
    summary: 'A very stretchy synthetic used in small amounts to add stretch and recovery.',
    properties: [
      { name: 'Moisture', text: 'Absorbs little moisture (commercial regain about 1.3%).', level: 'established', src: ['S10'] },
      { name: 'Ageing', text: 'Often said to lose stretch faster with heat and chlorine.', level: 'research', src: [] },
      { name: 'Amount', text: 'A few per cent is typical in jeans and tailoring; swimwear and activewear use more.', level: 'practical', src: [] }
    ],
    pros: ['Stretch and recovery', 'Comfort and closer fit'],
    cons: ['Slowly loses stretch over time', 'Makes recycling harder'],
    uses: ['Jeans', 'Activewear', 'Swimwear', 'Hosiery', 'Underwear'],
    limitations: ['The label cannot show how well this elastane recovers'],
    blends: ['Almost always blended'],
    care: 'Wash cool; avoid hot tumble drying.', careSensitivity: 2, reviewed: '2026-12-06' },

  { id: 'FIB-015', name: 'Elastomultiester', keys: ['elastomultiester'],
    summary: 'A polyester-type fibre made from two components, giving gentle built-in stretch. A separate legal fibre name from elastane.',
    properties: [
      { name: 'Legal name', text: 'Listed as its own fibre name in the textile labelling rules.', level: 'industry', src: ['S01'] },
      { name: 'Stretch', text: 'Gives gentler stretch than elastane.', level: 'practical', src: [] }
    ],
    pros: ['Gentle stretch', 'Easy care'], cons: ['Absorbs little moisture'],
    uses: ['Stretch trousers', 'Tailoring', 'Shirts'], limitations: [], blends: [],
    care: 'Wash cool; low or no tumble drying.', careSensitivity: 1, reviewed: '2026-12-06' },

  { id: 'FIB-016', name: 'Polyurethane / PVC (faux leather)', keys: ['polyurethane'],
    summary: 'A plastic coating on a fabric backing, used for faux or "vegan" leather. In small amounts in stretch fabric it may be the stretch fibre.',
    properties: [
      { name: 'Wear', text: 'Coatings can crack or peel, especially at folds and edges.', level: 'research', src: [] },
      { name: 'Breathability', text: 'A continuous coating lets little air or moisture through.', level: 'practical', src: [] }
    ],
    pros: ['Leather look at lower cost', 'Wipe-clean', 'No animal hide'],
    cons: ['Does not breathe much', 'Coatings may crack or peel'],
    uses: ['Jackets', 'Skirts', 'Trousers', 'Bags and shoes'],
    limitations: ['The label rarely shows coating thickness or backing quality'], blends: [],
    care: 'Wipe clean; keep away from heat; follow the label.', careSensitivity: 2, reviewed: '2026-12-06' },

  { id: 'FIB-017', name: 'Leather', keys: ['leather'],
    summary: 'Animal hide, not a textile fibre. Quality varies widely by type and finish.',
    properties: [
      { name: 'Bonded leather', text: 'Bonded leather must contain at least 50% leather fibre by weight; the rest is binder.', level: 'industry', src: ['S03'] },
      { name: 'Footwear labels', text: 'Shoes must show the material of the upper, the lining and the sole.', level: 'established', src: ['S02'] },
      { name: 'Durability', text: 'Full-grain leather is generally considered the most durable type.', level: 'practical', src: [] }
    ],
    pros: ['Can last many years with care', 'Can be repaired and reconditioned'],
    cons: ['Needs specialist cleaning', 'Quality varies widely'],
    uses: ['Jackets', 'Shoes', 'Bags', 'Belts'],
    limitations: ['"Genuine leather" does not tell you the grade'], blends: [],
    care: 'Specialist cleaning; condition now and then; keep away from direct heat.', careSensitivity: 3, reviewed: '2026-12-06' },

  { id: 'FIB-018', name: 'Metallic and other fibres', keys: ['metallic', 'other'],
    summary: 'Decorative fibres, or small amounts grouped as "other fibres" under labelling rules.',
    properties: [
      { name: 'Labelling', text: 'Labelling rules allow some small amounts to be listed as "other fibres", within a 3% manufacturing tolerance.', level: 'industry', src: ['S01'] }
    ],
    pros: ['Decoration (metallic)'], cons: ['Metallic yarn can feel scratchy'], uses: ['Occasionwear'], limitations: [], blends: [],
    care: 'Follow the care label; metallic yarns often need gentle washing.', careSensitivity: 2, reviewed: '2026-12-06' }
];

// Look-up: fibre key -> knowledge entry.
const KNOWLEDGE_BY_KEY = {};
FIBRE_KNOWLEDGE.forEach(k => k.keys.forEach(key => { KNOWLEDGE_BY_KEY[key] = k; }));
