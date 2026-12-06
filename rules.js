// ============================================
// THE FABRIC COMPANION — Fabric Check rules
// --------------------------------------------
// GARMENTS: the garment list in the Check. "analysis" picks which rule
// set and checklist below is used.
//
// SUITABILITY_RULES: for each analysis type, rules are checked top to
// bottom and the FIRST rule whose conditions are all true is used.
// The last rule has no conditions, so it is the fallback.
//
// Results describe how well a composition suits the garment's purpose.
// They are NOT quality scores: fibre content alone can't show how well a
// garment is made, how safe its chemicals are or how ethically it was made.
//
//   verdict: 'well'      -> "Promising composition"
//            'tradeoffs' -> "Suitable with considerations"
//            'poor'      -> "Potential performance limitations"
//   id:      stable rule reference, e.g. 'TSH-01'. Never reuse an id; if a
//            rule is removed, retire its id (see docs/rules-register.md).
//   level:   evidence level from knowledge.js EVIDENCE_LEVELS
//            (established / context / industry / practical / research)
//   src:     source ids from knowledge.js SOURCES that support the rule.
//            Leave [] rather than citing something that doesn't support it.
//   title:   the short answer shown first (keep it under ~8 words)
//   plus:    the main strength, one short line
//   watch:   the main thing to watch for, one short line
//   reasons: fuller explanation, shown under "More detail"
//
// How to write a condition (a short sentence in quotes):
//   'natural >= 90'      plant + animal fibres, as a % of the main fabric
//   'plant >= 50'        plant fibres only (cotton, linen, hemp, ramie)
//   'animal >= 50'       animal fibres only (wool, cashmere, silk...)
//   'regen >= 50'        regenerated fibres (viscose, modal, lyocell...)
//   'synthetic <= 20'    polyester, polyamide, acrylic, polypropylene...
//   'stretch = 0'        elastane
//   'wool >= 70'         % of a fibre or a group from FIBRE_GROUPS
//   'wool|luxury_wool >= 70'   combined % of several
//   'has acrylic'        any amount at all
//   'lacks acrylic'      none at all
//   (comparisons: >=  >  <=  <  =)
//   when: [...]            every condition must be true
//   any:  [[...], [...]]   at least one of these lists must also be true
//
// In text, {natural} {plant} {animal} {regen} {synthetic} {stretch}
// are replaced with the garment's percentages.
// ============================================

// The answer is shown on a three-step scale. "step" is how many of the
// three bars fill; the nudge is one plain line under the scale.
const VERDICTS = {
  well:      { label: 'Promising composition', short: 'Promising', step: 3, nudge: 'The fibres suit how this garment is usually worn. Construction still matters.' },
  tradeoffs: { label: 'Suitable with considerations', short: 'With considerations', step: 2, nudge: 'A reasonable choice, with trade-offs worth reading before you buy.' },
  poor:      { label: 'Potential performance limitations', short: 'Limitations', step: 1, nudge: 'The fibres may not suit how this garment is usually worn.' },
  unclear:   { label: 'Not enough information to assess', short: 'Not enough information', step: 0, nudge: '' }
};

const GARMENTS = [
  { group: 'Tops', items: [
    { value: 'tshirt', labels: { men: 'T-shirt', women: 'T-shirt / top' }, label: 'T-shirt / top', analysis: 'tshirt' },
    { value: 'bodysuit', for: 'women', label: 'Bodysuit', analysis: 'tshirt' },
    { value: 'vest', for: 'men', label: 'Vest / undershirt', analysis: 'tshirt' },
    { value: 'longsleeve', label: 'Long-sleeve top', analysis: 'tshirt' },
    { value: 'shirt', labels: { men: 'Shirt', women: 'Shirt / blouse' }, label: 'Shirt / blouse', analysis: 'shirt' },
    { value: 'overshirt', label: 'Overshirt / shacket', analysis: 'overshirt', checks: 'shirt' },
    { value: 'camisole', for: 'women', label: 'Camisole / vest top', analysis: 'shirt' },
    { value: 'polo', label: 'Polo shirt', analysis: 'tshirt', checks: 'polo' },
    { value: 'sweatshirt', label: 'Sweatshirt / hoodie', analysis: 'tshirt' }
  ]},
  { group: 'Knitwear', items: [
    { value: 'jumper', label: 'Jumper', analysis: 'jumper' },
    { value: 'cardigan', label: 'Cardigan', analysis: 'jumper' },
    { value: 'knittop', label: 'Knitted top / knitted vest / knitted polo', analysis: 'jumper', checks: 'knittop' },
    { value: 'knitdress', for: 'women', label: 'Knitted dress', analysis: 'jumper', checks: 'knitdress' }
  ]},
  { group: 'Bottoms', items: [
    { value: 'jeans', label: 'Jeans', analysis: 'jeans' },
    { value: 'trousers', label: 'Tailored trousers', analysis: 'trousers' },
    { value: 'chinos', label: 'Chinos / casual trousers', analysis: 'trousers' },
    { value: 'shorts', label: 'Shorts', analysis: 'trousers' },
    { value: 'leggings', for: 'women', label: 'Leggings', analysis: 'activewear' }
  ]},
  { group: 'Dresses & skirts', items: [
    { value: 'dress', for: 'women', label: 'Dress', analysis: 'dress' },
    { value: 'skirt', for: 'women', label: 'Skirt', analysis: 'dress' },
    { value: 'jumpsuit', for: 'women', label: 'Jumpsuit', analysis: 'dress' }
  ]},
  { group: 'Tailoring & outerwear', items: [
    { value: 'blazer', label: 'Blazer / suit jacket', analysis: 'blazer' },
    { value: 'coat', label: 'Coat / overcoat', analysis: 'coat' },
    { value: 'jacket', label: 'Casual or rain jacket', analysis: 'coat' },
    { value: 'puffer', label: 'Puffer / down jacket', analysis: 'puffer' },
    { value: 'gilet', label: 'Gilet / padded vest', analysis: 'puffer' },
    { value: 'waistcoat', label: 'Waistcoat (tailored)', analysis: 'blazer', checks: 'waistcoat' }
  ]},
  { group: 'Everyday & accessories', items: [
    { value: 'activewear', label: 'Activewear / sportswear', analysis: 'activewear' },
    { value: 'baselayer', label: 'Thermal / base layer', analysis: 'activewear' },
    { value: 'loungewear', label: 'Loungewear / pyjamas', analysis: 'tshirt' },
    { value: 'socks', label: 'Socks', analysis: 'hosiery' },
    { value: 'underwear', labels: { men: 'Underwear (boxers / briefs)', women: 'Underwear (knickers / briefs)' }, label: 'Underwear', analysis: 'hosiery' },
    { value: 'bra', for: 'women', label: 'Bra', analysis: 'bra' },
    { value: 'swimwear', labels: { men: 'Swim shorts / trunks', women: 'Swimsuit / bikini' }, label: 'Swimwear', analysis: 'swim' },
    { value: 'tights', for: 'women', label: 'Tights', analysis: 'tights' },
    { value: 'scarf', label: 'Scarf', analysis: 'jumper' },
    { value: 'hat', label: 'Hat / beanie', analysis: 'jumper' },
    { value: 'gloves', label: 'Gloves', analysis: 'jumper' },
    { value: 'tie', for: 'men', label: 'Tie', analysis: 'tie' }
  ]}
];

// Checked before the garment's own rules, whatever the garment is.
const GLOBAL_RULES = [
  { id: 'GLB-01', level: 'industry', src: ['S03'], when: ['leather >= 50'],
    verdict: 'tradeoffs', title: 'Leather: check the type',
    plus: 'Can last many years with care',
    watch: 'Quality varies widely between leathers',
    reasons: ['Leather is not a textile fibre, so fibre-based guidance does not apply.',
      'Full-grain leather is generally considered the most durable. "Bonded leather" is made from leather scraps and binders; it only has to contain 50% leather fibre.'] },
  { id: 'GLB-02', level: 'research', src: [], when: ['polyurethane >= 50'],
    verdict: 'tradeoffs', title: 'Faux leather: check the surface',
    plus: 'Leather look at a lower price; no animal hide',
    watch: 'Coatings can crack or peel with wear',
    reasons: ['Most faux or "vegan" leather is a plastic coating, usually polyurethane, on a fabric backing. It is easy to wipe clean but does not breathe.',
      'Thicker coatings on a sturdy backing generally last longer; check fold lines and edges for cracking.'] }
];

const SUITABILITY_RULES = {
  tshirt: [
    { id: 'TSH-01', level: 'context', src: ['S10', 'S07'], when: ['cotton|linen_hemp >= 90'],
      verdict: 'well', title: 'A dependable everyday choice',
      plus: 'Absorbent, comfortable and easy to wash',
      watch: 'Thin cotton loses shape sooner',
      reasons: ['Cotton absorbs moisture and softens with washing, which suits a garment worn next to the skin.',
        { when: ['stretch > 0'], text: 'The {stretch}% elastane adds give for a closer fit.' }] },
    { id: 'TSH-02', level: 'practical', src: [], when: ['natural|regen >= 85', 'regen >= 10'],
      verdict: 'well', title: 'Soft and absorbent',
      plus: 'Comfortable next to the skin',
      watch: 'Regenerated fibres need gentler washing',
      reasons: ['A mix of natural and regenerated fibres (such as modal or lyocell) is soft and drapey and absorbs moisture well.'] },
    { id: 'TSH-03', level: 'context', src: ['S10', 'S09', 'S13'], when: ['acrylic >= 30'],
      verdict: 'tradeoffs', title: 'Soft and light; absorbs little sweat',
      plus: 'Soft, light and inexpensive',
      watch: 'Absorbs little moisture; may pill',
      reasons: ['Acrylic absorbs little moisture, so a close-fitting top can feel clammy in heat.', 'Pilling depends on the knit as much as the fibre, so check the surface.'] },
    { id: 'TSH-04', level: 'context', src: ['S10', 'S07'], when: ['synthetic >= 50'],
      verdict: 'tradeoffs', title: 'Quick-drying, absorbs little sweat',
      plus: 'Strong, quick-drying and holds its shape',
      watch: 'Can feel warm and hold on to odour',
      reasons: ['{synthetic}% synthetic suits sport and travel, where quick drying matters.',
        'Synthetics absorb little moisture, so in warm weather many people find them less comfortable than cotton. One study found polyester shirts held more odour after exercise.'] },
    { id: 'TSH-05', level: 'context', src: ['S08', 'S10'], verdict: 'tradeoffs', title: 'A practical blend',
      plus: 'Mixes comfort with easy care',
      watch: 'Synthetic content may pill where it rubs',
      reasons: ['Blending polyester into cotton adds strength, quicker drying and fewer creases, but it absorbs less moisture. Blends like this are common in tees and sweatshirts.'] }
  ],

  shirt: [
    { id: 'SHI-01', level: 'established', src: ['S10'], when: ['cotton|linen_hemp >= 90'],
      verdict: 'well', title: 'A classic shirting fibre',
      plus: 'Absorbent and takes pressing well',
      watch: 'Creases; needs ironing or steaming',
      reasons: ['Cotton and linen are the standard shirting fibres: absorbent and easy to wash.'] },
    { id: 'SHI-02', level: 'practical', src: [], when: ['silk >= 80'],
      verdict: 'well', title: 'Beautiful drape, needs care',
      plus: 'Smooth, light and lustrous',
      watch: 'Often hand-wash or dry-clean only',
      reasons: ['Silk feels smooth and drapes beautifully. It marks with water, sweat and perfume, so check the care label before buying.'] },
    { id: 'SHI-03', level: 'research', src: [], when: ['smooth_regen >= 50'],
      verdict: 'well', title: 'Soft drape, easier care than silk',
      plus: 'Fluid drape, usually machine-washable',
      watch: 'Can crease; check the care label',
      reasons: ['Lyocell, modal and cupro give a smooth, silky drape. Makers describe lyocell and modal as stronger than standard viscose.'] },
    { id: 'SHI-04', level: 'context', src: ['S11'], when: ['viscose >= 50'],
      verdict: 'tradeoffs', title: 'Lovely drape, gentle care',
      plus: 'Soft, fluid and absorbent',
      watch: 'Can shrink or lose shape if washed warm',
      reasons: ['Viscose drapes well and absorbs moisture, but it loses about half its strength while wet. Wash cool and dry flat or on a hanger.'] },
    { id: 'SHI-05', level: 'established', src: ['S10'], when: ['synthetic >= 50'],
      verdict: 'tradeoffs', title: 'Easy-care, absorbs little sweat',
      plus: 'Resists creasing and dries fast',
      watch: 'Can feel warm; may show sweat marks',
      reasons: ['{synthetic}% synthetic makes a shirt easy to wash and wear without ironing, but it absorbs little moisture.'] },
    { id: 'SHI-06', level: 'context', src: ['S08', 'S10'], verdict: 'tradeoffs', title: 'An easy-care blend',
      plus: 'Fewer creases than pure cotton',
      watch: 'Absorbs a little less moisture than pure cotton',
      reasons: ['Cotton blended with polyester or other fibres is easier to care for than pure cotton, but absorbs a little less moisture.'] }
  ],

  jumper: [
    { id: 'KNT-01', level: 'context', src: ['S10', 'S09', 'S13'], when: ['acrylic >= 50'],
      verdict: 'tradeoffs', title: 'Light and easy-care; check the knit',
      plus: 'Soft, light, inexpensive and easy to wash',
      watch: 'Absorbs little moisture; loose knits may pill',
      reasons: ['Acrylic absorbs far less moisture than wool, so it can feel clammy if you get warm.',
        'Research on pilling is mixed: acrylic knits do pill, but acrylic pilled least of six woven fabrics in one test. A tight, even knit matters more than the label.'] },
    { id: 'KNT-02', level: 'context', src: ['S09', 'S13'], when: ['has acrylic', 'acrylic >= 10'],
      verdict: 'tradeoffs', title: 'A lower-cost wool blend',
      plus: 'Softness and easier care at a lower price',
      watch: 'Less moisture absorption; check for pilling',
      reasons: ['Blending acrylic into wool lowers the price and makes washing easier, but it absorbs less moisture than pure wool. Check the surface with the fingernail test.'] },
    { id: 'KNT-03', level: 'established', src: ['S10', 'S12', 'S05'], when: ['wool|luxury_wool >= 90'],
      verdict: 'well', title: 'A classic knitwear fibre',
      plus: 'Absorbs moisture well and recovers its shape',
      watch: 'Wash cool and gently: wool can felt',
      reasons: ['Wool absorbs more moisture than other common fibres and springs back from creasing. Warmth comes mostly from how thick the knit is.',
        { when: ['has cashmere'], text: 'Cashmere is very soft but more delicate; thicker, tighter knits wear better than thin, loose ones.' }] },
    { id: 'KNT-04', level: 'practical', src: [], when: ['wool|luxury_wool >= 50', 'lacks acrylic'],
      verdict: 'well', title: 'A sturdy wool blend',
      plus: 'Warmth with added strength',
      watch: 'Absorbs a little less moisture than pure wool',
      reasons: [{ when: ['has nylon'], text: 'Polyamide (nylon) is often added to wool to make it more hard-wearing, especially at elbows and cuffs.',
        otherwise: 'Mostly animal fibre, so it keeps most of wool\'s moisture absorption and resilience.' }] },
    { id: 'KNT-05', level: 'practical', src: [], when: ['cotton|linen_hemp >= 90'],
      verdict: 'well', title: 'An easy, washable knit',
      plus: 'Cool, washable and rarely itchy',
      watch: 'Less warm; heavy knits can stretch',
      reasons: ['Cotton knits suit spring and autumn. They are less warm than wool and can stretch if hung wet.'] },
    { id: 'KNT-06', level: 'practical', src: [], when: ['silk >= 70'],
      verdict: 'well', title: 'Smooth, light and luxurious',
      plus: 'Soft, light and gently warm',
      watch: 'Delicate; snags and needs gentle care',
      reasons: ['Silk is smooth and light with a natural sheen. It is gentle on skin and good for scarves and fine knits, but snags easily and is weaker when wet.'] },
    { id: 'KNT-07', level: 'practical', src: [], when: ['natural >= 70'],
      verdict: 'well', title: 'A mostly plant or animal-fibre knit',
      plus: 'Absorbs moisture well',
      watch: 'Check the care label',
      reasons: ['Mostly plant or animal fibres, which absorb moisture well. How dense the knit is matters as much as the fibres.'] },
    { id: 'KNT-08', level: 'context', src: ['S05', 'S10', 'S13'], when: ['synthetic >= 50'],
      verdict: 'tradeoffs', title: 'Light and easy-care',
      plus: 'Easy to wash and quick to dry',
      watch: 'Absorbs little moisture; pills may stay attached',
      reasons: ['{synthetic}% synthetic makes a knit easy to care for, but it absorbs little moisture. Strong synthetic fibres can keep pills attached. Warmth depends mostly on how thick the knit is.'] },
    { id: 'KNT-09', level: 'practical', src: [], verdict: 'tradeoffs', title: 'A mixed blend',
      plus: 'Combines properties of each fibre',
      watch: 'Check the surface for loose fibres',
      reasons: ['Mixed knits vary a lot. The knit density and yarn matter as much as the fibres: look for a tight, even knit.'] }
  ],

  jeans: [
    { id: 'JEA-01', level: 'practical', src: [], when: ['cotton >= 95', 'stretch = 0'],
      verdict: 'well', title: 'Classic rigid denim',
      plus: 'Hard-wearing; moulds to you over time',
      watch: 'No stretch: fit it snugly',
      reasons: ['100% cotton denim softens and shapes to your body with wear, but it does not spring back. It suits straight and relaxed cuts best.'] },
    { id: 'JEA-02', level: 'practical', src: [], when: ['cotton >= 90', 'stretch >= 1', 'stretch <= 3'],
      verdict: 'well', title: 'A balanced everyday denim',
      plus: 'Cotton structure with a little give',
      watch: 'Avoid hot drying to keep the stretch',
      reasons: ['A small amount of elastane ({stretch}%) adds comfort for sitting and bending while the cotton keeps the classic denim look.'] },
    { id: 'JEA-03', level: 'practical', src: [], when: ['stretch > 3', 'stretch <= 6'],
      verdict: 'tradeoffs', title: 'Comfortable stretch, may bag',
      plus: 'Close fit with plenty of give',
      watch: 'Can bag at the knee over time',
      reasons: ['{stretch}% elastane suits skinny and close-fitting cuts. Elastane gradually loses recovery, faster with heat, so these may loosen sooner than low-stretch denim.',
        { when: ['synthetic > 0', 'synthetic <= 5'], text: 'The small polyester content can help the fabric recover its shape.' }] },
    { id: 'JEA-04', level: 'practical', src: [], when: ['stretch > 6'],
      verdict: 'tradeoffs', title: 'Very stretchy: comfort over structure',
      plus: 'Very comfortable, moves with you',
      watch: 'Likely to lose shape sooner',
      reasons: ['Above about 6% elastane, denim behaves more like a stretch fabric than classic denim. Comfortable, but it may sag and wear differently.'] },
    { id: 'JEA-05', level: 'practical', src: [], verdict: 'tradeoffs', title: 'A mixed denim blend',
      plus: 'Often softer and lighter',
      watch: 'Less like classic cotton denim',
      reasons: ['Blending in polyester, viscose or lyocell changes how denim feels, fades and ages. Check the weight, and whether it springs back after stretching.'] }
  ],

  trousers: [
    { id: 'TRO-01', level: 'practical', src: [], when: ['wool|luxury_wool >= 85'],
      verdict: 'well', title: 'Classic tailoring cloth',
      plus: 'Drapes well and drops creases',
      watch: 'Usually dry-clean or gentle wash',
      reasons: ['Wool drapes, holds a pressed crease and recovers from wrinkles, which is why it is the traditional trouser cloth.'] },
    { id: 'TRO-02', level: 'practical', src: [], when: ['wool|luxury_wool >= 40'],
      verdict: 'well', title: 'A practical wool blend',
      plus: 'Wool drape with extra durability',
      watch: 'Absorbs a little less moisture than pure wool',
      reasons: ['Wool blended with polyester or polyamide is common in suiting: it keeps much of wool\'s drape and adds strength and crease resistance.'] },
    { id: 'TRO-03', level: 'practical', src: [], when: ['cotton >= 90'],
      verdict: 'well', title: 'Good casual trousers',
      plus: 'Sturdy and absorbent',
      watch: 'Creases; may need pressing',
      reasons: ['Cotton twill and chino cloth are sturdy and absorbent.', { when: ['stretch > 0'], text: 'The {stretch}% elastane adds comfort and helps the fit.' }] },
    { id: 'TRO-04', level: 'practical', src: [], when: ['linen_hemp >= 50'],
      verdict: 'well', title: 'Cool summer trousers',
      plus: 'Crisp and comfortable in heat',
      watch: 'Creases quickly: part of the look',
      reasons: ['Linen is a popular hot-weather choice: the crisp fabric sits away from the skin. It creases easily, which many people accept as its character.'] },
    { id: 'TRO-05', level: 'context', src: ['S11'], when: ['regen >= 50'],
      verdict: 'tradeoffs', title: 'Fluid drape, gentler care',
      plus: 'Soft drape and comfortable',
      watch: 'May lose shape at seat and knees',
      reasons: [{ when: ['viscose >= 50'], text: 'Viscose drapes beautifully but loses about half its strength while wet, and can stretch at the seat and knees.',
        otherwise: 'Lyocell and modal drape well and are stronger than viscose.' }] },
    { id: 'TRO-06', level: 'established', src: ['S10'], when: ['synthetic >= 70'],
      verdict: 'tradeoffs', title: 'Easy-care, absorbs little moisture',
      plus: 'Resists creasing; washes easily',
      watch: 'Can feel warm; may develop shine',
      reasons: ['{synthetic}% synthetic trousers keep their shape and wash easily, but absorb little moisture.'] },
    { id: 'TRO-07', level: 'practical', src: [], verdict: 'tradeoffs', title: 'A mixed blend',
      plus: 'Combines properties of each fibre',
      watch: 'Check weight and recovery in hand',
      reasons: ['Mixed trouser fabrics vary widely. The weave and weight matter as much as the fibres.'] }
  ],

  blazer: [
    { id: 'TAI-01', level: 'practical', src: [], when: ['wool|luxury_wool >= 85'],
      verdict: 'well', title: 'Classic tailoring cloth',
      plus: 'Holds shape and drops creases',
      watch: 'Construction matters as much as fabric',
      reasons: ['Wool is the traditional jacket cloth: it shapes well, absorbs moisture and recovers from creasing.',
        'Fibre is only half the story. Check the lining and how the front is built (canvassed or fused).'] },
    { id: 'TAI-02', level: 'practical', src: [], when: ['wool|luxury_wool >= 40'],
      verdict: 'well', title: 'A practical wool blend',
      plus: 'Wool look with extra durability',
      watch: 'Check the lining fibre too',
      reasons: ['Wool blends are common in tailoring and add strength and crease resistance.'] },
    { id: 'TAI-03', level: 'practical', src: [], when: ['cotton|linen_hemp >= 70'],
      verdict: 'well', title: 'A relaxed, casual jacket',
      plus: 'Absorbent and easy to wear',
      watch: 'Softer structure; creases more',
      reasons: ['Cotton and linen jackets are less structured than wool but cooler and more casual.'] },
    { id: 'TAI-04', level: 'context', src: ['S11'], when: ['regen >= 50'],
      verdict: 'tradeoffs', title: 'Drapes well, less structured',
      plus: 'Soft drape',
      watch: 'May lose shape over time',
      reasons: ['Regenerated fibres such as viscose drape softly but hold structure less well than wool.'] },
    { id: 'TAI-05', level: 'established', src: ['S10'], when: ['synthetic >= 70'],
      verdict: 'tradeoffs', title: 'Holds shape, absorbs little moisture',
      plus: 'Crease-resistant and easy-care',
      watch: 'Can feel warm; may look shiny',
      reasons: ['{synthetic}% synthetic jackets keep their shape and resist creasing but absorb little moisture.'] },
    { id: 'TAI-06', level: 'practical', src: [], verdict: 'tradeoffs', title: 'A mixed blend',
      plus: 'Combines properties of each fibre',
      watch: 'Check construction and lining',
      reasons: ['For jackets, how it is made usually matters more than small differences in fibre mix.'] }
  ],

  coat: [
    { id: 'COA-01', level: 'context', src: ['S05', 'S10'], when: ['wool|luxury_wool >= 70'],
      verdict: 'well', title: 'A warm wool coat',
      plus: 'Absorbs moisture well and recovers its shape',
      watch: 'Warmth depends mostly on fabric weight',
      reasons: ['Wool absorbs a lot of moisture and recovers well from creasing. Warmth comes mostly from how thick the cloth is, so lift it and feel the weight.',
        { when: ['has luxury_wool'], text: 'The cashmere, alpaca or camel adds softness.' }] },
    { id: 'COA-02', level: 'industry', src: ['S04', 'S05'], when: ['has wool|luxury_wool', 'wool|luxury_wool < 50', 'synthetic >= 50'],
      verdict: 'tradeoffs', title: 'A wool-look coat',
      plus: 'Wool appearance at a lower price',
      watch: 'Only {animal}% animal fibre',
      reasons: ['Coats described as "wool blend" can contain little wool (the Woolmark Wool Blend logo needs at least 30% new wool). With {synthetic}% synthetic, warmth depends mostly on the fabric\'s thickness rather than the wool.',
        { when: ['has acrylic'], text: 'Acrylic can pill where bags and arms rub; check the surface.' }] },
    { id: 'COA-03', level: 'practical', src: [], when: ['wool|luxury_wool >= 50'],
      verdict: 'tradeoffs', title: 'Warm wool blend, with trade-offs',
      plus: 'Wool warmth with added strength',
      watch: 'May pill where it rubs',
      reasons: ['Half or more wool gives a coat much of wool\'s warmth. Added polyamide or polyester can make it more hard-wearing.'] },
    { id: 'COA-04', level: 'practical', src: [], when: ['cotton >= 50'],
      verdict: 'well', title: 'A good trench or light coat',
      plus: 'Absorbent and durable',
      watch: 'Not warm on its own in winter',
      reasons: ['Cotton gabardine is the classic trench fabric.', { when: ['synthetic > 0'], text: 'The synthetic content adds water resistance and reduces creasing.' }] },
    { id: 'COA-05', level: 'context', src: ['S05'], when: ['synthetic >= 50'],
      verdict: 'tradeoffs', title: 'Weather-resistant, check the warmth',
      plus: 'Light, tough and sheds rain',
      watch: 'Warmth depends on padding or lining',
      reasons: ['Synthetic shells suit rain jackets and padded coats: they are strong, light and dry quickly. For warmth, check what is inside (filling and lining).'] },
    { id: 'COA-06', level: 'practical', src: [], verdict: 'tradeoffs', title: 'A mixed blend',
      plus: 'Combines properties of each fibre',
      watch: 'Check weight, lining and seams',
      reasons: ['For coats, weight, lining and construction matter as much as the fibre mix.'] }
  ],

  dress: [
    { id: 'DRE-01', level: 'practical', src: [], when: ['silk >= 80'],
      verdict: 'well', title: 'Beautiful drape, needs care',
      plus: 'Light, smooth and lustrous',
      watch: 'Often hand-wash or dry-clean only',
      reasons: ['Silk drapes and moves beautifully but marks easily with water and perfume.'] },
    { id: 'DRE-02', level: 'practical', src: [], when: ['wool|luxury_wool >= 70'],
      verdict: 'well', title: 'Structured and warm',
      plus: 'Holds shape and resists creasing',
      watch: 'Usually gentle or professional cleaning',
      reasons: ['Wool crepe and wool jersey hold their shape well and suit colder months.'] },
    { id: 'DRE-03', level: 'established', src: ['S10'], when: ['cotton|linen_hemp >= 80'],
      verdict: 'well', title: 'An easy everyday choice',
      plus: 'Cool, washable and comfortable',
      watch: 'Creases, especially linen',
      reasons: ['Cotton and linen are cool and easy to wash, which suits day dresses and skirts.'] },
    { id: 'DRE-04', level: 'research', src: [], when: ['smooth_regen >= 50'],
      verdict: 'well', title: 'Fluid and soft',
      plus: 'Drapes well and absorbs moisture',
      watch: 'Check the care label',
      reasons: ['Lyocell, modal and cupro drape like viscose. Makers describe lyocell and modal as stronger than standard viscose.'] },
    { id: 'DRE-05', level: 'context', src: ['S11'], when: ['viscose >= 50'],
      verdict: 'tradeoffs', title: 'Lovely drape, gentle care',
      plus: 'Soft, fluid and cool',
      watch: 'Can shrink or stretch out',
      reasons: ['Viscose loses about half its strength while wet and can lose shape, especially in jersey. Wash cool and dry carefully.'] },
    { id: 'DRE-06', level: 'established', src: ['S10'], when: ['synthetic >= 50'],
      verdict: 'tradeoffs', title: 'Easy-care, warmer to wear',
      plus: 'Resists creasing; packs well',
      watch: 'Absorbs little moisture',
      reasons: ['{synthetic}% synthetic keeps a dress crease-free and easy to wash, but it absorbs little moisture, so it can feel warm.'] },
    { id: 'DRE-07', level: 'practical', src: [], verdict: 'tradeoffs', title: 'A mixed blend',
      plus: 'Combines properties of each fibre',
      watch: 'Check drape and lining',
      reasons: ['How a dress or skirt is cut, lined and finished matters as much as the fibre mix.'] }
  ],

  activewear: [
    { id: 'ACT-01', level: 'context', src: ['S10', 'S07'], when: ['synthetic >= 40', 'stretch >= 3'],
      verdict: 'well', title: 'Built for movement',
      plus: 'Stretchy, quick-drying and strong',
      watch: 'Can hold on to odour; wash promptly',
      reasons: ['Synthetic fibres with elastane dry fast and move with you, which suits sportswear. One study found polyester shirts held more odour after exercise than cotton.'] },
    { id: 'ACT-02', level: 'established', src: ['S10'], when: ['wool >= 50'],
      verdict: 'well', title: 'A wool performance layer',
      plus: 'Absorbs a lot of moisture',
      watch: 'Needs gentle washing; dries slower than synthetics',
      reasons: ['Merino wool is widely used in base layers. It absorbs more moisture than any other common fibre. Claims that it holds less odour are common, but we have not yet found a study to cite.'] },
    { id: 'ACT-03', level: 'context', src: ['S10', 'S07'], when: ['synthetic >= 40'],
      verdict: 'well', title: 'Quick-drying performance fabric',
      plus: 'Dries fast and wears well',
      watch: 'Little stretch without elastane',
      reasons: ['Polyester and polyamide absorb little moisture, so they dry quickly. A few per cent elastane would add stretch.'] },
    { id: 'ACT-04', level: 'established', src: ['S10'], when: ['cotton >= 70'],
      verdict: 'tradeoffs', title: 'Fine for light activity',
      plus: 'Soft and comfortable',
      watch: 'Stays damp once sweaty',
      reasons: ['Cotton absorbs sweat and dries slowly: comfortable for yoga, walking or lounging, less so for hard exercise.'] },
    { id: 'ACT-05', level: 'practical', src: [], verdict: 'tradeoffs', title: 'A mixed blend',
      plus: 'Combines properties of each fibre',
      watch: 'Check stretch and recovery',
      reasons: [] }
  ],

  hosiery: [
    { id: 'HOS-01', level: 'practical', src: [], when: ['natural|regen >= 55'], any: [['stretch > 0'], ['has nylon']],
      verdict: 'well', title: 'The right kind of blend',
      plus: 'Absorbent, with stretch and strength',
      watch: 'Wash cool to keep the stretch',
      reasons: ['A natural or regenerated base for comfort, with elastane or polyamide so it keeps its shape and lasts.'] },
    { id: 'HOS-02', level: 'practical', src: [], when: ['natural|regen >= 55'],
      verdict: 'well', title: 'Soft and absorbent',
      plus: 'Kind to skin',
      watch: 'May lose shape without stretch',
      reasons: ['Mostly natural or regenerated fibre: soft and absorbent. A little stretch would help it hold shape.'] },
    { id: 'HOS-03', level: 'established', src: ['S10'], when: ['synthetic >= 70'],
      verdict: 'tradeoffs', title: 'Hard-wearing and quick-drying',
      plus: 'Durable and quick-drying',
      watch: 'Absorbs little moisture',
      reasons: ['Mostly synthetic: strong and quick-drying, but it absorbs little sweat, which some people notice in socks.'] },
    { id: 'HOS-04', level: 'practical', src: [], verdict: 'tradeoffs', title: 'A mixed blend', plus: 'Combines properties of each fibre', watch: 'Check stretch and recovery', reasons: [] }
  ],

  tights: [
    { id: 'TIG-01', level: 'practical', src: [], when: ['nylon >= 50', 'stretch > 0'],
      verdict: 'well', title: 'The standard tights blend',
      plus: 'Sheer, stretchy and fairly strong',
      watch: 'Fine denier ladders easily',
      reasons: ['Polyamide with elastane is the usual tights blend. Durability depends mostly on thickness (denier), which is usually on the packet.'] },
    { id: 'TIG-02', level: 'established', src: ['S05'], when: ['wool|cotton >= 40'],
      verdict: 'well', title: 'Thicker and warmer',
      plus: 'Warmer than sheer tights',
      watch: 'Bulkier than nylon tights',
      reasons: ['Wool or cotton tights are usually thicker than sheer nylon, and thickness is what mainly makes them warmer.'] },
    { id: 'TIG-03', level: 'practical', src: [], verdict: 'tradeoffs', title: 'A mixed blend', plus: 'Combines properties of each fibre', watch: 'Check the denier', reasons: [] }
  ],

  tie: [
    { id: 'TIE-01', level: 'practical', src: [], when: ['silk >= 85'],
      verdict: 'well', title: 'The classic tie',
      plus: 'Rich sheen and a neat knot',
      watch: 'Marks with water; spot-clean only',
      reasons: ['Silk is the traditional tie fibre for its sheen and how it knots.'] },
    { id: 'TIE-02', level: 'practical', src: [], when: ['wool|linen_hemp >= 70'],
      verdict: 'well', title: 'A textured, seasonal tie',
      plus: 'Soft texture, knots neatly',
      watch: 'More casual than silk',
      reasons: ['Wool suits autumn and winter; linen suits summer.'] },
    { id: 'TIE-03', level: 'practical', src: [], when: ['synthetic >= 50'],
      verdict: 'tradeoffs', title: 'Durable, shinier finish',
      plus: 'Hard-wearing and inexpensive',
      watch: 'Can look shiny; knot may be springy',
      reasons: ['Polyester ties are durable and resist stains, but tend to have a brighter sheen and a springier knot.'] },
    { id: 'TIE-04', level: 'practical', src: [], verdict: 'tradeoffs', title: 'A mixed blend', plus: 'Combines properties of each fibre', watch: 'Check the lining and shape', reasons: [] }
  ],

  // Puffers and gilets: the shell is the main fabric; the filling decides warmth.
  // 'fill:...' conditions read the "Filling:" part of the label.
  puffer: [
    { id: 'PUF-01', level: 'context', src: ['S06', 'S05'], when: ['fill:down >= 70'],
      verdict: 'well', title: 'Warm, light down filling',
      plus: 'Very warm for its weight; packs small',
      watch: 'Loses warmth when soaked through',
      reasons: ['Down traps a lot of warm air for its weight. Warmth depends on how much there is and its fill power (higher means loftier, warmer down), which good listings state.',
        'Down clumps when wet, so it suits cold, dry days best unless the shell is water-resistant.',
        'For animal welfare, look for the Responsible Down Standard (RDS) or similar certification.'] },
    { id: 'PUF-02', level: 'practical', src: [], when: ['fill:down|feather >= 50'],
      verdict: 'tradeoffs', title: 'Feather-heavy filling',
      plus: 'Natural filling at a lower price',
      watch: 'Heavier and less warm than down',
      reasons: ['Feathers are heavier and insulate less than down clusters, so a filling with lots of feather is bulkier for the same warmth.'] },
    { id: 'PUF-03', level: 'context', src: ['S06'], when: ['fill:synthetic >= 50'],
      verdict: 'well', title: 'Synthetic insulation',
      plus: 'Stays warm when damp; easy to wash',
      watch: 'Bulkier than down for the same warmth',
      reasons: ['Synthetic fillings keep much of their warmth when damp and are usually machine-washable. They are typically heavier and less compressible than good down.'] },
    { id: 'PUF-04', level: 'practical', src: [], when: ['fill:any = 0', 'synthetic >= 50'],
      verdict: 'tradeoffs', title: 'Check what the filling is',
      plus: 'A typical tough, light shell',
      watch: 'Warmth depends on the filling',
      reasons: ['The shell fabric looks typical for a padded jacket, but the filling decides how warm it is. Add the filling to the label you enter, e.g. "Filling: 90% down, 10% feather".'] },
    { id: 'PUF-05', level: 'practical', src: [], verdict: 'tradeoffs', title: 'Check the filling and shell',
      plus: 'Combines properties of each fibre',
      watch: 'Warmth depends on the filling',
      reasons: ['Most padded jackets have a synthetic shell (polyamide or polyester) because it is light, strong and sheds rain. Add the filling to the label for a fuller answer.'] }
  ],

  swim: [
    { id: 'SWM-01', level: 'established', src: ['S10'], when: ['cotton|linen_hemp >= 50'],
      verdict: 'poor', title: 'Not made for swimming',
      plus: 'Fine for lounging on the beach',
      watch: 'Absorbs water, gets heavy and sags',
      reasons: ['Cotton soaks up water and dries slowly, so it sags and stays heavy when wet.'] },
    { id: 'SWM-02', level: 'practical', src: [], when: ['synthetic >= 60', 'stretch >= 10'],
      verdict: 'well', title: 'A standard swim fabric',
      plus: 'Stretchy, quick-drying and supportive',
      watch: 'Rinse after swimming to help the elastane last',
      reasons: ['Polyamide or polyester with 10–25% elastane is the usual swimwear mix.',
        'Rinsing in cool fresh water after swimming and drying out of direct sun helps the stretch last longer.'] },
    { id: 'SWM-03', level: 'research', src: [], when: ['any_polyester >= 50', 'stretch < 10'],
      verdict: 'tradeoffs', title: 'Firm, quick-drying swim fabric',
      plus: 'Firm and quick-drying',
      watch: 'Less stretchy; check the fit',
      reasons: ['Swimwear with more polyester and less elastane is often sold as "chlorine-resistant". We have not yet found an independent test to confirm how much longer it lasts, so look for the claim on the label. It feels firmer and stretches less.'] },
    { id: 'SWM-04', level: 'practical', src: [], verdict: 'tradeoffs', title: 'A mixed swim fabric',
      plus: 'Combines properties of each fibre',
      watch: 'Check opacity and stretch',
      reasons: ['Check the stretch and recovery, and whether it is lined.'] }
  ],

  bra: [
    { id: 'BRA-01', level: 'practical', src: [], when: ['synthetic >= 50', 'stretch > 0'],
      verdict: 'well', title: 'Typical supportive bra fabric',
      plus: 'Stretch and recovery for support',
      watch: 'Heat and wear slowly weaken the elastic',
      reasons: ['Polyamide or polyester with elastane is the usual mix for bras: smooth, supportive and quick-drying.',
        'Hand-washing, or a wash bag on a cool cycle, and air-drying help the elastic last.'] },
    { id: 'BRA-02', level: 'practical', src: [], when: ['cotton|smooth_regen|viscose >= 50'],
      verdict: 'well', title: 'Soft and absorbent',
      plus: 'Comfortable next to the skin',
      watch: 'Gives less support than firmer fabrics',
      reasons: ['Cotton, modal and similar fibres are soft and absorbent, which suits soft-cup and everyday bras.',
        { when: ['stretch = 0'], text: 'Without elastane it will have little stretch or recovery.' }] },
    { id: 'BRA-03', level: 'practical', src: [], verdict: 'tradeoffs', title: 'A mixed blend',
      plus: 'Combines properties of each fibre',
      watch: 'Fit matters more than fibre',
      reasons: ['For bras, fit and construction (band, straps, cups) matter far more than the fibre mix.'] }
  ],

  overshirt: [
    { id: 'OVS-01', level: 'practical', src: [], when: ['wool|luxury_wool >= 50'],
      verdict: 'well', title: 'A warm wool overshirt',
      plus: 'Holds its shape and recovers from creasing',
      watch: 'Usually needs a gentle wash or dry clean',
      reasons: ['Wool recovers from creasing and absorbs moisture well. Heavier wool cloth gives more warmth, so it works as a light jacket.'] },
    { id: 'OVS-02', level: 'practical', src: [], when: ['cotton|linen_hemp >= 70'],
      verdict: 'well', title: 'A sturdy cotton overshirt',
      plus: 'Absorbent, tough and easy to wash',
      watch: 'Less warm than wool; can crease',
      reasons: ['Cotton twill, canvas and corduroy are hard-wearing and soften with washing. Heavier fabric works better as a jacket layer.'] },
    { id: 'OVS-03', level: 'established', src: ['S10'], when: ['synthetic >= 50'],
      verdict: 'tradeoffs', title: 'Easy-care, absorbs little moisture',
      plus: 'Holds its shape and dries fast',
      watch: 'Can feel warm and may pill',
      reasons: ['A mostly synthetic overshirt is easy to care for but absorbs less moisture than cotton or wool.'] },
    { id: 'OVS-04', level: 'practical', src: [], verdict: 'tradeoffs', title: 'A mixed blend',
      plus: 'Combines properties of each fibre',
      watch: 'Check the weight and stitching',
      reasons: ['Mixed blends vary a lot. For an overshirt, a heavier, tightly woven fabric usually lasts longer.'] }
  ],
  default: [
    { id: 'DEF-01', level: 'practical', src: [], when: ['natural|regen >= 80'], verdict: 'tradeoffs', title: 'Mostly plant, animal or regenerated fibre', plus: 'Absorbs moisture well', watch: 'Check the care label', reasons: [] },
    { id: 'DEF-02', level: 'practical', src: [], when: ['synthetic >= 50'], verdict: 'tradeoffs', title: 'Mostly synthetic', plus: 'Usually strong and easy-care', watch: 'Absorbs little moisture', reasons: [] },
    { id: 'DEF-03', level: 'practical', src: [], verdict: 'tradeoffs', title: 'A mixed blend', plus: 'Combines properties of each fibre', watch: 'Check construction', reasons: [] }
  ]
};

// ---------- WHAT TO CHECK, BY GARMENT ----------
// shop:   physical checks in a shop
// online: what to look for in a listing (photos, description, reviews)
// cant:   what this garment's label can't tell you
// The first item in each list is the one shown in the quick answer.
const GARMENT_CHECKS = {
  tshirt: {
    shop: ['Hold it up to the light: if you can see your hand clearly, it is thin', 'Stretch the neckline gently: it should spring back', 'Check side seams run straight, not twisting round'],
    online: ['Look for a fabric weight (gsm) or the word "heavyweight"', 'Search reviews for "see-through", "shrank" and "neck stretched"', 'Zoom in on the neckline and hem stitching'],
    cant: ['Fabric weight and thickness', 'Yarn quality (e.g. combed cotton)', 'Whether it will twist after washing']
  },
  polo: {
    shop: ['Check the collar lies flat and feels firm, not floppy', 'Look at the button placket: neat stitching, buttons sewn on securely', 'Hold it to the light: a firm piqué knit is denser'],
    online: ['Search reviews for "collar curls", "shrank" and "faded"', 'Zoom in on the collar and placket', 'Look for the knit name, such as piqué'],
    cant: ['Knit density and weight', 'Whether the collar will curl', 'Dye quality']
  },
  knittop: {
    shop: ['Hold it to the light: fine knits can be sheer', 'Stretch the hem and armholes gently: they should spring back', 'Scrape the surface with a fingernail: loose fluff warns of pilling'],
    online: ['Search reviews for "see-through", "pilling" and "stretched"', 'Zoom in on the knit, neckline and edges', 'Check whether it is described as fine-gauge or lined'],
    cant: ['How fine and tight the knit is', 'Whether it will stretch with wear', 'Yarn quality']
  },
  knitdress: {
    shop: ['Hold it to the light, stretched slightly: knit dresses can turn sheer', 'Let it hang: heavy knits can drop longer over time', 'Check seams at the hips and seat for gaps when stretched'],
    online: ['Search reviews for "see-through", "clingy", "bagged" and "pilling"', 'Look at photos from the side and back', 'Check whether it is lined'],
    cant: ['Knit density and weight', 'Whether it will drop or bag with wear', 'Lining (unless listed)']
  },
  waistcoat: {
    shop: ['Check the back panel fibre on the inside label (often a lining fabric)', 'Look at the buttonholes and the points at the front hem', 'Check it lies flat without pulling at the buttons'],
    online: ['Check the back and lining fibres are listed', 'Zoom in on buttons and front edges', 'Check the size guide (chest measurement)'],
    cant: ['Interfacing and construction', 'How well it is sewn', 'Lining quality (unless listed)']
  },
  puffer: {
    shop: ['Check the inside label for the filling (and fill power if given)', 'Squeeze it and let go: good filling springs back fast', 'Check for even baffles and no feathers poking through the seams'],
    online: ['Look for the filling, fill power and fill weight in the description', 'Look for "water-resistant" or "DWR" if you need rain protection', 'Search reviews for "warm", "feathers coming out" and "cold spots"'],
    cant: ['How much filling there is (unless fill weight is given)', 'Fill power (unless given)', 'How well the seams stop leaks']
  },
  swim: {
    shop: ['Stretch the fabric over your hand: thin swim fabric can turn see-through', 'Check the front is lined', 'Stretch and release: it should snap back'],
    online: ['Search reviews for "see-through when wet" and "lost shape"', 'Look for "chlorine-resistant" if you swim in pools, and "lined"', 'Check the returns policy, as some retailers limit swimwear returns'],
    cant: ['How it behaves when wet', 'Chlorine resistance (unless stated)', 'Sun protection rating (unless a UPF is given)']
  },
  bra: {
    shop: ['Stretch the band and let go: it should spring back firmly', 'Check hooks, straps and wire channels are neatly finished', 'Feel the inside for scratchy seams or labels'],
    online: ['Check the size guide and the returns policy (some retailers limit lingerie returns)', 'Search reviews for "runs small", "wire digging" and "lost shape"', 'Zoom in on the band, straps and lace edges'],
    cant: ['How well it fits and supports you', 'Elastic quality', 'Wire and strap construction']
  },
  shirt: {
    shop: ['Check the buttonholes are dense and neat', 'Look for stripes or checks matching at seams', 'Hold it to the light to check opacity'],
    online: ['Zoom in on buttonholes, collar and cuffs', 'Look for weave names: poplin, oxford, twill', 'Search reviews for "see-through" and "creases"'],
    cant: ['The weave and thread count', 'Collar and cuff interfacing', 'Seam quality']
  },
  jumper: {
    shop: ['Scrape the surface with a fingernail: loose fluff is a pilling warning', 'Stretch the cuff: it should spring back', 'Look for a tight, even knit'],
    online: ['Search reviews for "pilling" and "bobbles"', 'Look for "fully fashioned" or yarn ply in the description', 'Zoom in on the knit and the cuffs'],
    cant: ['Yarn thickness and ply', 'How tightly it is knitted', 'Fibre length (longer fibres pill less)']
  },
  jeans: {
    shop: ['Stretch and release a section: it should snap back', 'Check the denim weight in your hands', 'Look for neat, dense stitching at stress points'],
    online: ['Look for denim weight in oz (around 11–14oz is mid-weight)', 'Search reviews for "bagged out" and "stretched"', 'Check the size guide and the return window'],
    cant: ['Denim weight', 'How well the elastane recovers', 'Dye and finishing quality']
  },
  trousers: {
    shop: ['Scrunch the fabric for 5 seconds: creases should fall out', 'Feel the weight: it should drape, not float', 'Check the waistband and seat seams'],
    online: ['Look at model photos from the side and back', 'Search reviews for "creases", "shiny" and "thin"', 'Check whether they are lined'],
    cant: ['Fabric weight and weave', 'Whether it is lined', 'Seam allowance for alterations']
  },
  blazer: {
    shop: ['Pinch the lapel: separate layers suggest canvassing', 'Check the lining fibre on the inside label', 'Look at shoulder seams and buttonholes'],
    online: ['Look for "half-canvas" or "fully canvassed" in the description', 'Check the lining composition is listed', 'Zoom in on shoulders and lapels'],
    cant: ['Whether the front is canvassed or fused', 'Lining quality (unless listed)', 'How well it is sewn']
  },
  coat: {
    shop: ['Lift it: a warm coat has real weight', 'Check the lining and any filling on the inside label', 'Look at seams, buttons and pockets'],
    online: ['Check the description lists the lining and any filling', 'Look for fabric weight or the word "heavyweight"', 'Search reviews for "warm", "thin" and "pilling"'],
    cant: ['Fabric weight and density', 'Warmth of any filling (unless fill power is given)', 'Construction quality']
  },
  dress: {
    shop: ['Hold it up and let it hang: it should fall smoothly', 'Hold it to the light to check if it needs a lining', 'Check zips, seams and hems'],
    online: ['Look at photos from the side and back to see how it hangs', 'Check whether it is lined and what the lining is', 'Search reviews for "see-through", "clingy" and "creases"'],
    cant: ['Fabric weight and weave', 'Lining (unless listed)', 'Seam and hem finishing']
  },
  activewear: {
    shop: ['Stretch and release: it should snap back', 'Hold it to the light: squat-proof fabric is opaque', 'Check flat seams that will not rub'],
    online: ['Search reviews for "see-through" and "squat-proof"', 'Look for "flatlock seams" in the description', 'Check the size guide and returns'],
    cant: ['Opacity when stretched', 'Fabric weight', 'Seam construction']
  },
  hosiery: {
    shop: ['Stretch the cuff or waistband: it should spring back', 'Look for reinforced heels and toes', 'Check seams are flat'],
    online: ['Look for "reinforced heel and toe"', 'Search reviews for "holes" and "lost shape"', 'Check sizing'],
    cant: ['Knit density', 'Reinforcement', 'Elastic quality']
  },
  tights: {
    shop: ['Check the denier on the packet (higher is thicker and stronger)', 'Look for a reinforced toe and gusset', 'Check the waistband width'],
    online: ['Check the denier is listed', 'Search reviews for "ladders" and "sizing"', 'Look for a reinforced toe'],
    cant: ['Thickness (denier, unless on the packet)', 'Reinforcement']
  },
  tie: {
    shop: ['Check the tie hangs straight without twisting', 'Feel for an inner lining that springs back', 'Look at the hand-finished slip stitch on the back'],
    online: ['Zoom in on the back and tip', 'Look for lining details', 'Check the width'],
    cant: ['Lining quality', 'How it is cut']
  },
  default: {
    shop: ['Check seams and stitching', 'Feel the weight and thickness', 'Hold it to the light'],
    online: ['Zoom in on seams and stitching', 'Search reviews for quality problems', 'Check the returns policy'],
    cant: ['Fabric weight', 'Construction quality']
  }
};

// Shown in every result under "What the label can't tell you".
const LABEL_LIMITS = [
  'How well the garment is sewn and finished',
  'Which chemicals or finishes were used',
  'Where and how ethically it was made',
  'Exactly how long it will last'
];

// Environmental notes by fibre family. General expectations only:
// real impact depends on farming, factories and how long it is worn.
const ENV_NOTES = {
  plant: 'Plant fibres are biodegradable, but impact depends heavily on farming (water and pesticide use). Certified organic fibres address some of this.',
  animal: 'Animal fibres are biodegradable; impact depends on farming, land use and animal welfare. Look for welfare certifications such as the Responsible Wool Standard.',
  regenerated: 'Regenerated fibres come from wood pulp; impact depends on where the wood comes from and how the maker handles its chemicals.',
  synthetic: 'Synthetics are mostly made from oil. Washing can release microfibres, though amounts vary widely between fabrics. Recycled versions reduce new raw material but can still shed.',
  stretch: 'Elastane is a synthetic; a small amount makes a garment harder to recycle.',
  blend: 'Blends of different fibre types are harder to recycle than single-fibre fabrics.',
  always: 'Whatever the fibre, wearing a garment for longer is usually the biggest way to reduce its impact.'
};
