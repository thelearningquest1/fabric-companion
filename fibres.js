// ============================================
// THE FABRIC COMPANION — Fibre data
// --------------------------------------------
// FIBRES: every fibre the Check recognises.
//   family: plant | animal | regenerated | synthetic | stretch | other
//   (fibre names and families follow the UK/EU textile labelling list,
//    Regulation 1007/2011 Annex I)
//   role:   one line on why this fibre is used, shown in results.
// To add a fibre: add it here, add its label spellings to FIBRE_ALIASES,
// and (optionally) ratings to FIBRE_PROPS and a page to FIBRE_ENCYCLOPEDIA.
// ============================================

const FAMILIES = {
  plant:       { label: 'Natural · plant',  about: 'Grown as a plant fibre, then spun.' },
  animal:      { label: 'Natural · animal', about: 'Hair, fleece or silk from animals.' },
  regenerated: { label: 'Regenerated',      about: 'Made from plant cellulose (usually wood pulp) that is dissolved and re-formed into fibre. Plant-based, but manufactured.' },
  synthetic:   { label: 'Synthetic',        about: 'Made from chemicals, mostly derived from oil.' },
  stretch:     { label: 'Stretch',          about: 'Highly elastic synthetic fibre, used in small amounts.' },
  other:       { label: 'Other',            about: 'Decorative or unspecified fibres.' }
};

const FIBRES = {
  cotton:             { name: 'Cotton', family: 'plant', role: 'Soft, breathable and absorbent: the everyday base fibre.' },
  organic_cotton:     { name: 'Organic cotton', family: 'plant', role: 'Cotton grown to organic standards; it wears like ordinary cotton.' },
  pima_cotton:        { name: 'Pima cotton', family: 'plant', role: 'A long-fibre cotton, usually smoother and stronger than standard cotton.' },
  supima_cotton:      { name: 'Supima cotton', family: 'plant', role: 'A trademarked US Pima cotton: long fibres, smooth and strong.' },
  egyptian_cotton:    { name: 'Egyptian cotton', family: 'plant', role: 'Cotton grown in Egypt. Often long-fibre, but the name alone does not guarantee it.' },
  linen:              { name: 'Linen', family: 'plant', role: 'Cool, crisp and strong; creases easily.' },
  hemp:               { name: 'Hemp', family: 'plant', role: 'Strong and breathable, similar to linen.' },
  ramie:              { name: 'Ramie', family: 'plant', role: 'A crisp, strong plant fibre similar to linen; creases easily.' },
  wool:               { name: 'Wool', family: 'animal', role: 'Warmth, breathability and natural crease recovery.' },
  merino_wool:        { name: 'Merino wool', family: 'animal', role: 'Fine, soft wool that is less likely to itch.' },
  virgin_wool:        { name: 'Virgin (new) wool', family: 'animal', role: 'Wool that has not been recycled. It says nothing else about quality.' },
  lambswool:          { name: 'Lambswool', family: 'animal', role: 'Soft wool from a young sheep\'s first shearing.' },
  recycled_wool:      { name: 'Recycled wool', family: 'animal', role: 'Wool recovered from old textiles; fibres are often shorter, so it is commonly blended for strength.' },
  cashmere:           { name: 'Cashmere', family: 'animal', role: 'Softness and warmth for its weight; more delicate than wool.' },
  alpaca:             { name: 'Alpaca', family: 'animal', role: 'Soft warmth; less springy than sheep\'s wool.' },
  mohair:             { name: 'Mohair', family: 'animal', role: 'From the Angora goat: lustre and a soft halo.' },
  camel:              { name: 'Camel hair', family: 'animal', role: 'Soft warmth, used mainly in coats.' },
  yak:                { name: 'Yak', family: 'animal', role: 'A soft, warm undercoat fibre, used like cashmere.' },
  angora:             { name: 'Angora', family: 'animal', role: 'Very soft, fluffy rabbit hair; sheds easily.' },
  silk:               { name: 'Silk', family: 'animal', role: 'Smooth, lustrous drape; delicate.' },
  down:               { name: 'Down', family: 'animal', role: 'Insulating filling; warmth depends on quantity and fill power.' },
  feather:            { name: 'Feather', family: 'animal', role: 'Filling, usually mixed with down; heavier and less warm than down.' },
  viscose:            { name: 'Viscose', family: 'regenerated', role: 'Soft drape and rich colour at low cost; weaker when wet.' },
  modal:              { name: 'Modal', family: 'regenerated', role: 'Soft and drapey; stronger than standard viscose.' },
  lyocell:            { name: 'Lyocell', family: 'regenerated', role: 'Smooth drape; stronger than viscose, including when wet.' },
  cupro:              { name: 'Cupro', family: 'regenerated', role: 'A silky, breathable fibre, often used for linings.' },
  acetate:            { name: 'Acetate', family: 'regenerated', role: 'Sheen and drape for linings and occasionwear; delicate.' },
  triacetate:         { name: 'Triacetate', family: 'regenerated', role: 'Drape and sheen, with better crease resistance than acetate.' },
  polyester:          { name: 'Polyester', family: 'synthetic', role: 'Strength, shape retention and quick drying; absorbs little moisture.' },
  recycled_polyester: { name: 'Recycled polyester', family: 'synthetic', role: 'Polyester made from recycled material; it performs like polyester.' },
  polyamide:          { name: 'Polyamide (nylon)', family: 'synthetic', role: 'Strong and resists rubbing. Used on its own for shells, swimwear and hosiery, and blended into wool and socks to help them last.' },
  recycled_polyamide: { name: 'Recycled polyamide', family: 'synthetic', role: 'Polyamide made from recycled material; it performs like polyamide.' },
  acrylic:            { name: 'Acrylic', family: 'synthetic', role: 'Wool-like softness and warmth at low cost; prone to pilling.' },
  polypropylene:      { name: 'Polypropylene', family: 'synthetic', role: 'Very light and quick-drying; used in base layers and sportswear.' },
  elastomultiester:   { name: 'Elastomultiester', family: 'synthetic', role: 'Gentle stretch and recovery from a polyester-type fibre. Legally a different fibre from elastane.' },
  polyurethane:       { name: 'Polyurethane (PU)', family: 'synthetic', role: 'Often a coating, as on faux leather. A small amount in stretch fabric may provide stretch.' },
  elastane:           { name: 'Elastane', family: 'stretch', role: 'Stretch and recovery, even at a few per cent.' },
  leather:            { name: 'Leather', family: 'other', role: 'Animal hide, not a textile fibre. Durability depends on the type, such as full-grain or bonded.' },
  metallic:           { name: 'Metallic fibre', family: 'other', role: 'Decorative sparkle, usually a small amount.' },
  other:              { name: 'Other fibres', family: 'other', role: 'Labelling rules allow small amounts of mixed or unlisted fibres to be grouped as "other fibres".' }
};

// What people actually type or see on labels -> fibre key above.
// Trade names (Tencel, Lycra, Ecovero...) map to the generic fibre.
const FIBRE_ALIASES = {
  // Fibre codes printed on some labels (e.g. "CO 100%", "PES 65%").
  'co': 'cotton', 'pes': 'polyester', 'pa': 'polyamide', 'el': 'elastane', 'ea': 'elastane',
  'wo': 'wool', 'wv': 'wool', 'cv': 'viscose', 'vi': 'viscose', 'cmd': 'modal',
  'cly': 'lyocell', 'li': 'linen', 'pan': 'acrylic', 'ws': 'cashmere',
  'cotton': 'cotton', 'coton': 'cotton', 'baumwolle': 'cotton', 'algodon': 'cotton', 'algodón': 'cotton',
  'organic cotton': 'organic_cotton', 'recycled cotton': 'cotton', 'combed cotton': 'cotton',
  'pima': 'pima_cotton', 'pima cotton': 'pima_cotton', 'supima': 'supima_cotton', 'supima cotton': 'supima_cotton',
  'egyptian cotton': 'egyptian_cotton',
  'linen': 'linen', 'flax': 'linen', 'lin': 'linen', 'hemp': 'hemp', 'ramie': 'ramie',
  'wool': 'wool', 'laine': 'wool', 'wolle': 'wool', 'lana': 'wool', 'merino': 'merino_wool', 'merino wool': 'merino_wool',
  'extra fine merino wool': 'merino_wool', 'extrafine merino wool': 'merino_wool',
  'virgin wool': 'virgin_wool', 'new wool': 'virgin_wool', 'lambswool': 'lambswool', 'lamb wool': 'lambswool', "lamb's wool": 'lambswool',
  'recycled wool': 'recycled_wool',
  'cashmere': 'cashmere', 'recycled cashmere': 'cashmere', 'alpaca': 'alpaca', 'baby alpaca': 'alpaca', 'mohair': 'mohair',
  'camel': 'camel', 'camel hair': 'camel', 'yak': 'yak', 'angora': 'angora', 'silk': 'silk', 'mulberry silk': 'silk', 'seide': 'silk',
  'down': 'down', 'duck down': 'down', 'goose down': 'down', 'feather': 'feather', 'feathers': 'feather',
  'viscose': 'viscose', 'rayon': 'viscose', 'ecovero viscose': 'viscose', 'lenzing ecovero viscose': 'viscose', 'bamboo': 'viscose', 'bamboo viscose': 'viscose', 'viscose from bamboo': 'viscose',
  'modal': 'modal', 'tencel modal': 'modal',
  'lyocell': 'lyocell', 'tencel': 'lyocell', 'tencel lyocell': 'lyocell',
  'cupro': 'cupro', 'bemberg': 'cupro', 'acetate': 'acetate', 'triacetate': 'triacetate',
  'polyester': 'polyester', 'poly': 'polyester', 'recycled polyester': 'recycled_polyester', 'rpet': 'recycled_polyester',
  'nylon': 'polyamide', 'polyamide': 'polyamide', 'recycled polyamide': 'recycled_polyamide', 'recycled nylon': 'recycled_polyamide', 'econyl': 'recycled_polyamide',
  'acrylic': 'acrylic', 'polyacrylic': 'acrylic', 'modacrylic': 'acrylic',
  'polypropylene': 'polypropylene',
  'elastomultiester': 'elastomultiester', 'elasterell-p': 'elastomultiester', 't400': 'elastomultiester',
  'polyurethane': 'polyurethane', 'pu': 'polyurethane',
  'elastane': 'elastane', 'spandex': 'elastane', 'lycra': 'elastane', 'elasthane': 'elastane', 'elastan': 'elastane',
  'leather': 'leather', 'genuine leather': 'leather', 'real leather': 'leather', 'cow leather': 'leather', 'lamb leather': 'leather', 'lambskin': 'leather', 'cowhide': 'leather', 'suede': 'leather', 'nubuck': 'leather', 'sheepskin': 'leather', 'bonded leather': 'leather',
  'faux leather': 'polyurethane', 'vegan leather': 'polyurethane', 'pu leather': 'polyurethane', 'leatherette': 'polyurethane', 'faux suede': 'polyester', 'pvc': 'polyurethane',
  'metallic': 'metallic', 'metallic fibre': 'metallic', 'metallic fiber': 'metallic', 'metallised fibre': 'metallic', 'lurex': 'metallic',
  'other': 'other', 'other fibres': 'other', 'other fibers': 'other', 'other fibre': 'other', 'other fiber': 'other'
};

// Extra notes shown when a particular spelling was typed.
const ALIAS_NOTES = {
  'bamboo': '"Bamboo" fabric is almost always viscose made from bamboo pulp, so it is read here as viscose.',
  'modacrylic': 'Modacrylic is a separate fibre from acrylic but similar in use; it is read here as acrylic.',
  'recycled cotton': 'Recycled cotton is read as cotton. Recycled fibres are often shorter, so it is usually blended with other fibres for strength.',
  'pu': 'PU (polyurethane) on a garment is often a coating, as on faux leather.',
  'faux leather': 'Faux leather is usually a polyurethane (or sometimes PVC) coating on a fabric backing, so it is read here as polyurethane.',
  'vegan leather': '"Vegan leather" is usually a polyurethane (or sometimes PVC) coating on a fabric backing, so it is read here as polyurethane.',
  'pvc': 'PVC is a different plastic from polyurethane but is used in a similar way for faux leather; it is read here as polyurethane.',
  'faux suede': 'Faux suede is usually a brushed polyester fabric.',
  'bonded leather': 'Bonded leather is made from leather scraps and binders, and is much less durable than full-grain leather.',
  'suede': 'Suede is the brushed underside of leather.'
};

// Fibres are also grouped so rules can say 'wool >= 50' for all wools.
const FIBRE_GROUPS = {
  cotton: ['cotton', 'organic_cotton', 'pima_cotton', 'supima_cotton', 'egyptian_cotton'],
  wool: ['wool', 'merino_wool', 'virgin_wool', 'lambswool', 'recycled_wool'],
  luxury_wool: ['cashmere', 'alpaca', 'mohair', 'camel', 'yak', 'angora'],
  linen_hemp: ['linen', 'hemp', 'ramie'],
  viscose_rayon: ['viscose'],
  smooth_regen: ['lyocell', 'modal', 'cupro'],
  any_polyester: ['polyester', 'recycled_polyester'],
  nylon: ['polyamide', 'recycled_polyamide'],
  filling: ['down', 'feather'],
  leathers: ['leather']
};


// --------------------------------------------
// FIBRE RATINGS — general expectations for the fibre itself, on a 1–4
// scale (higher is better; pilling and wrinkle rate RESISTANCE).
// They are editorial rules of thumb, not lab measurements: weave, yarn,
// weight and finishing change real-world results a lot. The app shows
// them only as words (high / moderate / low), never as a score.
// --------------------------------------------
const FIBRE_PROPS = {
  // key:               [breathability, durability, pilling-resist, wrinkle-resist, ease-of-care]
  cotton:              { breathability: 4, durability: 3, pilling: 4, wrinkle: 2, care: 4 },
  organic_cotton:      { breathability: 4, durability: 3, pilling: 4, wrinkle: 2, care: 4 },
  pima_cotton:         { breathability: 4, durability: 4, pilling: 4, wrinkle: 2, care: 4 },
  supima_cotton:       { breathability: 4, durability: 4, pilling: 4, wrinkle: 2, care: 4 },
  egyptian_cotton:     { breathability: 4, durability: 4, pilling: 4, wrinkle: 2, care: 4 },
  linen:               { breathability: 4, durability: 4, pilling: 4, wrinkle: 1, care: 3 },
  hemp:                { breathability: 4, durability: 4, pilling: 4, wrinkle: 1, care: 3 },
  wool:                { breathability: 4, durability: 3, pilling: 3, wrinkle: 4, care: 2 },
  merino_wool:         { breathability: 4, durability: 3, pilling: 3, wrinkle: 4, care: 2 },
  virgin_wool:         { breathability: 4, durability: 3, pilling: 3, wrinkle: 4, care: 2 },
  lambswool:           { breathability: 3, durability: 3, pilling: 3, wrinkle: 4, care: 2 },
  alpaca:              { breathability: 3, durability: 3, pilling: 3, wrinkle: 4, care: 2 },
  cashmere:            { breathability: 3, durability: 2, pilling: 2, wrinkle: 3, care: 1 },
  mohair:              { breathability: 3, durability: 3, pilling: 2, wrinkle: 3, care: 1 },
  silk:                { breathability: 3, durability: 2, pilling: 4, wrinkle: 2, care: 1 },

  lyocell:             { breathability: 4, durability: 3, pilling: 3, wrinkle: 3, care: 3 },
  tencel:              { breathability: 4, durability: 3, pilling: 3, wrinkle: 3, care: 3 },
  modal:               { breathability: 4, durability: 2, pilling: 3, wrinkle: 3, care: 3 },
  cupro:               { breathability: 4, durability: 2, pilling: 3, wrinkle: 2, care: 2 },
  viscose:             { breathability: 3, durability: 1, pilling: 1, wrinkle: 1, care: 1 },
  rayon:               { breathability: 3, durability: 1, pilling: 1, wrinkle: 1, care: 1 },

  elastane:            { breathability: 1, durability: 3, pilling: 4, wrinkle: 4, care: 3 },
  spandex:             { breathability: 1, durability: 3, pilling: 4, wrinkle: 4, care: 3 },
  lycra:               { breathability: 1, durability: 3, pilling: 4, wrinkle: 4, care: 3 },

  polyester:           { breathability: 1, durability: 4, pilling: 2, wrinkle: 4, care: 4 },
  recycled_polyester:  { breathability: 1, durability: 3, pilling: 2, wrinkle: 4, care: 4 },
  nylon:               { breathability: 1, durability: 4, pilling: 3, wrinkle: 3, care: 4 },
  polyamide:           { breathability: 1, durability: 4, pilling: 3, wrinkle: 3, care: 4 },
  recycled_wool:       { breathability: 4, durability: 2, pilling: 2, wrinkle: 4, care: 2 },
  ramie:               { breathability: 4, durability: 4, pilling: 4, wrinkle: 1, care: 3 },
  camel:               { breathability: 3, durability: 3, pilling: 3, wrinkle: 4, care: 2 },
  yak:                 { breathability: 3, durability: 3, pilling: 2, wrinkle: 3, care: 1 },
  angora:              { breathability: 3, durability: 1, pilling: 1, wrinkle: 3, care: 1 },
  acetate:             { breathability: 3, durability: 1, pilling: 3, wrinkle: 2, care: 1 },
  triacetate:          { breathability: 2, durability: 2, pilling: 3, wrinkle: 3, care: 3 },
  recycled_polyamide:  { breathability: 1, durability: 4, pilling: 3, wrinkle: 3, care: 4 },
  polypropylene:       { breathability: 1, durability: 3, pilling: 3, wrinkle: 4, care: 3 },
  elastomultiester:    { breathability: 1, durability: 3, pilling: 3, wrinkle: 4, care: 4 },
  polyurethane:        { breathability: 1, durability: 2, pilling: 4, wrinkle: 4, care: 3 },
  metallic:            { breathability: 1, durability: 2, pilling: 4, wrinkle: 3, care: 1 },
  acrylic:             { breathability: 1, durability: 2, pilling: 1, wrinkle: 4, care: 4 }
};

// Fibre families — used only to pick the plain-English reason shown to the user.

const SCORE_DIMENSIONS = [
  { key: 'breathability', label: 'Breathability' },
  { key: 'durability',    label: 'Durability' },
  { key: 'pilling',       label: 'Pilling resistance' },
  { key: 'wrinkle',       label: 'Wrinkle resistance' },
  { key: 'care',          label: 'Ease of care' }
];

// Reason shown for each quality, chosen by the garment's dominant known fibre.
// These are statements of fact about the fibre, so they explain the rating.

// --------------------------------------------
// A page per fibre. The "at a glance" ratings are pulled live from
// FIBRE_PROPS via `key`, so the encyclopedia can never contradict the
// Check scorecard — one source of truth for every rating.
// ============================================
const FIBRE_ENCYCLOPEDIA = [
  {
    key: 'cotton', name: 'Cotton', type: 'Natural · plant',
    what: "The world's most-used natural fibre — soft and spun from the fluffy bolls of the cotton plant. Long-staple types (Pima, Supima, Egyptian) are stronger, smoother and worth the premium.",
    strengths: ['Breathable and absorbent — wears cool', 'Soft, and softens further with washing', 'Durable everyday fibre; takes dye and ironing well', 'Long-staple grades resist pilling and last longest'],
    watch: ['Creases and usually needs ironing', 'Hot washes shrink and fade it', 'Cheap, low-weight cotton goes thin and see-through'],
    best: 'T-shirts, shirts, everyday knits, denim, summer dresses.',
    care: 'Wash cool (30–40°C), line-dry or tumble low, iron slightly damp.'
  },
  {
    key: 'linen', name: 'Linen', type: 'Natural · plant',
    what: 'A bast fibre from the flax plant, used for thousands of years. Crisp and cool, it softens with every wash.',
    strengths: ['Among the most breathable fibres — ideal in heat', 'Exceptionally strong and long-lasting', 'Resists pilling almost entirely', 'Gets softer and more beautiful with age'],
    watch: ["Creases readily — that's its character, not a flaw", 'Not for looks that must stay crisp', 'Dark linens can rub off colour early on'],
    best: 'Summer trousers, shirts, dresses, unstructured jackets.',
    care: 'Machine wash cool; press while damp if you want it smooth.'
  },
  {
    key: 'hemp', name: 'Hemp', type: 'Natural · plant',
    what: 'A bast fibre like linen, from the hemp plant. Coarser when new, it wears in beautifully — and it can be grown with relatively low inputs, though impact depends on farming and processing.',
    strengths: ['Extremely strong and durable', 'Very breathable', 'Resists pilling', 'Softens considerably with wear and washing'],
    watch: ['Stiff and creased when new', 'Still uncommon on the high street'],
    best: 'Summer trousers and shirts, hard-wearing casuals.',
    care: 'Machine wash cool; it softens fastest with regular washing.'
  },
  {
    key: 'merino_wool', name: 'Wool & Merino', type: 'Natural · animal',
    what: 'The fleece of sheep. Merino is the fine, soft grade that does not itch; virgin and lambswool are the classic everyday grades.',
    strengths: ['Breathes and regulates temperature — warm without overheating', 'Naturally resists wrinkles and drops creases when hung', 'Resists odour, so it needs washing far less often', 'Resilient — springs back to shape'],
    watch: ['Needs gentle, cool washing and flat drying', 'Moths favour dirty wool — store it clean', 'Pills a little in blends; pure wool far less'],
    best: 'Jumpers, tailoring, coats, base layers, scarves.',
    care: 'Wash rarely; wool cycle or hand-wash cool, dry flat, store folded.'
  },
  {
    key: 'cashmere', name: 'Cashmere', type: 'Natural · animal',
    what: 'The downy undercoat of cashmere goats — exceptionally soft and warm for its weight. Two-ply or thicker yarn lasts far better than single-ply.',
    strengths: ['Remarkably soft and light', 'Very warm for its weight', 'Breathable', 'Resists creasing fairly well'],
    watch: ["Delicate — shorter fibres wear faster than sheep's wool", 'Pills at first as short fibres release, then settles', 'Thin, loosely knitted cashmere tends to wear and pill faster'],
    best: 'Fine jumpers, scarves and wraps — an investment knit.',
    care: 'Hand-wash cool with cashmere shampoo, dry flat; de-bobble after the first month.'
  },
  {
    key: 'alpaca', name: 'Alpaca', type: 'Natural · animal',
    what: 'The fleece of the alpaca — soft, silky, and naturally low in lanolin (the grease in sheep\'s wool), so many people find it less itchy.',
    strengths: ['Very warm and light', "Silky, and doesn't itch", 'Breathable', 'Recovers well from creasing'],
    watch: ['Less elastic than wool — heavy knits can stretch and drop', 'Can shed a little when new'],
    best: 'Warm jumpers, wraps, winter accessories.',
    care: 'Hand-wash cool, dry flat; store folded.'
  },
  {
    key: 'silk', name: 'Silk', type: 'Natural · animal',
    what: 'A protein filament spun by silkworms — smooth, lustrous and surprisingly strong for how fine it is.',
    strengths: ['Smooth surface resists pilling well', 'Luxurious drape and sheen', 'Breathable and cool against the skin', 'Strong for such a fine fibre'],
    watch: ['Can weaken with long exposure to sunlight, sweat and rough handling', 'Water spots, perfume and deodorant can mark it', 'Often hand-wash or dry-clean only'],
    best: 'Blouses, slip dresses, scarves, ties, camisoles.',
    care: 'Hand-wash cool with silk or baby shampoo, or dry-clean; iron low on the reverse.'
  },
  {
    key: 'lyocell', name: 'Lyocell & Tencel™', type: 'Regenerated',
    what: 'A cellulosic fibre made from wood pulp using a solvent that is largely recovered and reused in the best-known branded processes (TENCEL™ is the best-known brand). Silk-like drape, but washable.',
    strengths: ['Breathes much like cotton', 'Silk-like drape with easy care', 'Stronger than ordinary viscose, especially when wet', 'Resists pilling reasonably well'],
    watch: ['Can crease; benefits from a cool press', 'Quality varies by blend'],
    best: 'Blouses, dresses, drapey trousers, modern shirts.',
    care: 'Usually machine-washable cool on gentle; low-fuss.'
  },
  {
    key: 'modal', name: 'Modal', type: 'Regenerated',
    what: 'A cellulosic fibre from beech pulp, similar to viscose but stronger and softer — common in premium jersey and underwear.',
    strengths: ['Very breathable and soft', 'Resists shrinking better than viscose', 'Good drape', 'Machine-washable'],
    watch: ['Less durable than lyocell', 'Weaker when wet than cotton'],
    best: 'T-shirts, jersey dresses, underwear, loungewear.',
    care: 'Machine wash cool; low-fuss.'
  },
  {
    key: 'cupro', name: 'Cupro', type: 'Regenerated',
    what: 'A cellulosic fibre made from the cotton linter (the fuzz around cotton seeds). A breathable, silky "vegan silk" often used for linings.',
    strengths: ['Breathable — a far better lining than polyester', 'Silky, and drapes well', 'Anti-static'],
    watch: ['Not very durable', 'Creases and can need careful washing', 'Weakens when wet'],
    best: 'Jacket and coat linings, drapey blouses and dresses.',
    care: 'Hand-wash cool or dry-clean; press low.'
  },
  {
    key: 'viscose', name: 'Viscose & Rayon', type: 'Regenerated',
    what: 'The original manufactured cellulosic, made from wood pulp. Soft and drapey at low cost, but weaker than lyocell or modal, especially when wet.',
    strengths: ['Soft, with a fluid drape', 'Breathes moderately', 'Takes colour vividly', 'Inexpensive'],
    watch: ['Weak, especially when wet — loses shape over time', 'Pills and looks tired quickly', 'Wrinkles easily and can shrink'],
    best: 'Occasional drapey pieces — not for daily-wear staples.',
    care: 'Wash cool and gently, or dry-clean; reshape damp and dry flat.'
  },
  {
    key: 'polyester', name: 'Polyester', type: 'Synthetic',
    what: "The world's most common synthetic — a plastic (PET) fibre. Strong, quick-drying and inexpensive, but it absorbs very little moisture.",
    strengths: ['Very strong and hard-wearing', 'Resists wrinkles — easy-care', 'Quick-drying and inexpensive', 'Holds pleats and shape'],
    watch: ['Absorbs little moisture, so it can feel warm and clammy in heat', 'Tends to hold on to body odour more than natural fibres', 'Sheds microfibres in the wash'],
    best: 'Structured outerwear shells, hard-wearing linings, activewear blends.',
    care: 'Wash cool inside-out; air-dry to avoid pilling; skip fabric softener.'
  },
  {
    key: 'polyamide', name: 'Polyamide (nylon)', type: 'Synthetic',
    what: 'A tough synthetic prized for strength and abrasion resistance. "Polyamide" is the same fibre family under another name.',
    strengths: ['Extremely strong and abrasion-resistant', 'Lightweight and quick-drying', 'Adds durability and stretch-recovery in blends'],
    watch: ['Absorbs little moisture, so it can feel clammy', 'Sheds microfibres in the wash', 'Prone to static'],
    best: 'Hosiery and tights, activewear, outerwear shells, bag linings.',
    care: 'Wash cool; air-dry.'
  },
  {
    key: 'acrylic', name: 'Acrylic', type: 'Synthetic',
    what: 'A synthetic made to imitate wool — soft and cheap, but more prone to pilling than most fibres.',
    strengths: ['Soft, warm and lightweight', 'Cheap, and holds bright colour', 'Resists wrinkles and moths'],
    watch: ['Commonly associated with pilling, especially in soft, loose knits', 'Absorbs little moisture', 'Can look tired as it ages'],
    best: 'Budget knitwear, blankets and accessories. If longevity matters most, compare it with wool or cotton knits.',
    care: 'Wash cool, air-dry; pilling rarely recovers.'
  },
  {
    key: 'elastane', name: 'Elastane (spandex, Lycra®)', type: 'Stretch',
    what: 'A super-stretchy synthetic (Lycra is a brand name) used in small amounts to add give and recovery. Almost never used on its own.',
    strengths: ['Exceptional stretch and recovery', 'A few percent stops jeans and tailoring bagging', 'Adds comfort and a closer fit'],
    watch: ['Gradually loses stretch over time, faster with heat', 'Absorbs little moisture; this matters more at high percentages', 'High heat in dryers can weaken it'],
    best: 'A few percent in jeans, tailoring, activewear and hosiery.',
    care: 'Wash cool; avoid hot tumble drying.'
  },
  {
    key: 'elastomultiester', name: 'Elastomultiester', type: 'Synthetic',
    what: 'A polyester-type fibre made from two chemically different components, giving gentle, built-in stretch. UK and EU labelling rules list it as a separate fibre from elastane.',
    strengths: ['Gentle stretch and good shape recovery', 'Easy care and quick drying', 'Holds its shape in tailoring and trousers'],
    watch: ['Less stretchy than elastane', 'Absorbs little moisture, like polyester'],
    best: 'Stretch trousers, tailoring and shirting blends.',
    care: 'Wash cool; low or no tumble drying.'
  }
];


// ============================================
// CARE-LABEL SYMBOL DECODER
