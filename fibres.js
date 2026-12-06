// ============================================
// THE FABRIC COMPANION — Fibre data
// --------------------------------------------
// FIBRES: every fibre the Check recognises.
//   family: plant | animal | regenerated | synthetic | stretch | other
//   (fibre names and families follow the UK/EU textile labelling list,
//    Regulation 1007/2011 Annex I)
//   role:   one line on why this fibre is used, shown in results.
// To add a fibre: add it here, add its label spellings to FIBRE_ALIASES,
// and make sure knowledge.js has an entry whose keys include it.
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
  cotton:             { name: 'Cotton', family: 'plant', role: 'Soft and absorbent: the everyday base fibre.' },
  organic_cotton:     { name: 'Organic cotton', family: 'plant', role: 'Cotton grown to organic standards; it wears like ordinary cotton.' },
  pima_cotton:        { name: 'Pima cotton', family: 'plant', role: 'A long-fibre cotton, usually smoother and stronger than standard cotton.' },
  supima_cotton:      { name: 'Supima cotton', family: 'plant', role: 'A trademarked US Pima cotton: long fibres, smooth and strong.' },
  egyptian_cotton:    { name: 'Egyptian cotton', family: 'plant', role: 'Cotton grown in Egypt. Often long-fibre, but the name alone does not guarantee it.' },
  linen:              { name: 'Linen', family: 'plant', role: 'Crisp and cool to wear; creases easily.' },
  hemp:               { name: 'Hemp', family: 'plant', role: 'Similar to linen: crisp, and creases easily.' },
  ramie:              { name: 'Ramie', family: 'plant', role: 'A crisp, strong plant fibre similar to linen; creases easily.' },
  wool:               { name: 'Wool', family: 'animal', role: 'Absorbs moisture well and recovers from creasing.' },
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
  viscose:            { name: 'Viscose', family: 'regenerated', role: 'Soft drape and rich colour at low cost; loses about half its strength while wet.' },
  modal:              { name: 'Modal', family: 'regenerated', role: 'Soft and drapey; makers describe it as stronger than standard viscose.' },
  lyocell:            { name: 'Lyocell', family: 'regenerated', role: 'Smooth drape; makers describe it as stronger than viscose, including when wet.' },
  cupro:              { name: 'Cupro', family: 'regenerated', role: 'A smooth, silky fibre, often used for linings.' },
  acetate:            { name: 'Acetate', family: 'regenerated', role: 'Sheen and drape for linings and occasionwear; delicate.' },
  triacetate:         { name: 'Triacetate', family: 'regenerated', role: 'Drape and sheen, with better crease resistance than acetate.' },
  polyester:          { name: 'Polyester', family: 'synthetic', role: 'Strength, shape retention and quick drying; absorbs little moisture.' },
  recycled_polyester: { name: 'Recycled polyester', family: 'synthetic', role: 'Polyester made from recycled material; it performs like polyester.' },
  polyamide:          { name: 'Polyamide (nylon)', family: 'synthetic', role: 'Strong and resists rubbing. Used on its own for shells, swimwear and hosiery, and blended into wool and socks to help them last.' },
  recycled_polyamide: { name: 'Recycled polyamide', family: 'synthetic', role: 'Polyamide made from recycled material; it performs like polyamide.' },
  acrylic:            { name: 'Acrylic', family: 'synthetic', role: 'Wool-like softness at low cost; absorbs little moisture.' },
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
  // Other languages and common misspellings / trade names
  'polyamid': 'polyamide', 'poliamida': 'polyamide', 'poliammide': 'polyamide', 'cordura': 'polyamide',
  'poliéster': 'polyester', 'poliester': 'polyester', 'polyster': 'polyester', 'polyesther': 'polyester', 'coolmax': 'polyester',
  'élasthanne': 'elastane', 'elasthanne': 'elastane', 'elastano': 'elastane', 'elasthan': 'elastane', 'elastam': 'elastane',
  'viscosa': 'viscose', 'viskose': 'viscose', 'lino': 'linen', 'leinen': 'linen',
  'seda': 'silk', 'soie': 'silk', 'seta': 'silk', 'cachemire': 'cashmere', 'kaschmir': 'cashmere', 'cachemira': 'cashmere',
  'laine vierge': 'virgin_wool', 'schurwolle': 'virgin_wool', 'lana virgen': 'virgin_wool', 'merinowolle': 'merino_wool',
  'acrílico': 'acrylic', 'acrilico': 'acrylic', 'acrylique': 'acrylic', 'polyacryl': 'acrylic',
  'cotone': 'cotton', 'katoen': 'cotton', 'polyamide nylon': 'polyamide',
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

