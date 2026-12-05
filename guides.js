// ============================================
// THE FABRIC COMPANION — Guides content
// Garment buying guides, capsule wardrobe, in-shop and online checks,
// care guide, shopping principles and care-label symbols.
// Edit the text here; app.js only displays it.
// ============================================

// ---------- MATERIAL GUIDES BY GARMENT ----------
const MATERIAL_GUIDES = {
  tshirt: {
    name: 'T-shirts & Basic Tops',
    sub: 'The everyday foundation',
    ideal: [
      '<strong>100% cotton</strong> — particularly Pima, Supima or combed cotton. Holds shape, breathes, wears beautifully.',
      '<strong>Cotton + 3–5% elastane</strong> — for fitted tees that need to hug without bagging at the neck.',
      '<strong>100% linen</strong> — for summer; relaxed elegance, gets softer with washing.',
      '<strong>Modal or Tencel blends</strong> (with cotton) — silky drape, more luxurious than pure cotton.',
      '<strong>Silk</strong> — for elevated camis and shell tops under blazers.'
    ],
    weight_note: 'For longevity, look for tees described as <strong>"heavyweight"</strong> or above <strong>180gsm</strong>. Very light, see-through tees tend to thin out and lose shape sooner. (gsm = grams per square metre; online listings sometimes give it.)',
    avoid: [
      '<strong>Anything over 20% polyester</strong> — traps odour, pills, looks plasticky.',
      '<strong>Viscose or rayon as the main fibre</strong> — drapes nicely off the rack but loses shape and shrinks.',
      '<strong>Acrylic in tops</strong> — almost always feels cheap and pills within weeks.'
    ]
  },
  jeans: {
    name: 'Jeans',
    sub: 'For curvy thighs & legs — stretch matters',
    ideal: [
      '<strong>98% cotton, 2% elastane</strong> — the goldilocks for tighter rigid-looking jeans that still let you sit down.',
      '<strong>92–95% cotton, 4–6% elastane, 1–2% polyester</strong> — for skinny or "shaping" jeans where the small polyester helps recovery (stops them bagging at the knee).',
      '<strong>Cotton + lyocell + elastane</strong> — premium denim, softer hand, less stiff break-in.',
      '<strong>100% cotton rigid denim</strong> — for relaxed/wide-leg cuts only. Will stretch to your body but won\'t recover, so size carefully.'
    ],
    weight_note: 'For curvier figures: denim described as <strong>"power stretch"</strong> or <strong>"sculpting"</strong> usually has a higher elastane plus polyester blend for recovery. As a rough guide, mid-weight denim (around <strong>11–13oz</strong>, if the listing gives it) holds its shape well.',
    avoid: [
      '<strong>Below 2% elastane in skinny styles</strong> — will dig in and feel rigid.',
      '<strong>Above 8% elastane</strong> — feels like jeggings, distorts shape, sags fast.',
      '<strong>"Soft denim" with 30%+ polyester</strong> — usually a sign of cheap construction.'
    ]
  },
  trousers: {
    name: 'Tailored Trousers',
    sub: 'Smart, structured, polished',
    ideal: [
      '<strong>Wool or wool blend (60%+ wool)</strong> — the classic. Drapes beautifully, holds a crease, ages well. Look for "tropical wool" or "Super 100s/110s" for year-round wear.',
      '<strong>Wool + 2–4% elastane</strong> — for fitted tailored cuts.',
      '<strong>Cotton + elastane</strong> (chinos, cigarette pants) — cotton 96–98%, elastane 2–4%.',
      '<strong>Linen or linen-cotton</strong> — for summer trousers; expect creasing as part of the charm.',
      '<strong>Lyocell/Tencel blends</strong> — modern alternative with drape, less wrinkle.'
    ],
    weight_note: 'For trousers that hold shape on curvy figures, structure matters. <strong>Avoid pure stretch jersey "work trousers"</strong> from fast fashion — they look like leggings within months. A small synthetic addition (3–5% polyester) is actually fine and helps tailored trousers keep their line.',
    avoid: [
      '<strong>100% polyester suit trousers</strong> — shiny, sweaty, look cheap.',
      '<strong>Viscose-heavy "smart" trousers</strong> — wrinkle catastrophically, lose shape.',
      '<strong>Anything thin enough to see your hand through</strong> — won\'t skim your shape.'
    ]
  },
  blazer: {
    name: 'Blazers',
    sub: 'The wardrobe workhorse',
    ideal: [
      '<strong>100% wool</strong> or <strong>wool 90%+ blend</strong> — the gold standard. Look for terms like "Italian wool," "Merino," "virgin wool."',
      '<strong>Wool + viscose or cupro (lining)</strong> — fine. Lining should be cupro, viscose or silk, never polyester (sweat-trapping).',
      '<strong>Linen blazers</strong> for summer — expect rumpled elegance.',
      '<strong>Cotton sateen or stretch cotton blazers</strong> — fine for casual settings, won\'t have the structure of wool.',
      '<strong>Wool + 2% elastane</strong> — for fitted, modern shapes.'
    ],
    weight_note: 'A blazer is where to spend most. The <strong>shoulder construction</strong> matters as much as the fabric. Look at the inside — quality blazers have a soft canvas or "half-canvas" construction (you can pinch and feel separate layers near the lapel), not only glued ("fused") stiffening, which can bubble over time.',
    avoid: [
      '<strong>Polyester blazers (above 30%)</strong> — sweaty, plasticky, never look refined.',
      '<strong>Pure viscose blazers</strong> — drape but lose shape entirely.',
      '<strong>Polyester linings</strong> — make the whole blazer feel cheap even if outer is wool.'
    ]
  },
  coat: {
    name: 'Coats & Outerwear',
    sub: 'Investment pieces, decade-long wear',
    ideal: [
      '<strong>100% wool</strong> (for wool/winter coats) — minimum 70% wool for proper warmth and drape.',
      '<strong>Wool + cashmere blend</strong> (90% wool / 10% cashmere typical) — softer hand, slightly warmer, more luxurious.',
      '<strong>100% camel hair</strong> or wool + camel — the iconic Parisian camel coat.',
      '<strong>Cotton gabardine or cotton-blend</strong> — for trench coats. Classic gabardine is often 100% cotton; cotton–polyester blends are also common and the polyester adds water resistance and fewer creases.',
      '<strong>Down + outer shell</strong> (for puffer/insulated) — minimum 600 fill power. Shell can be nylon or polyester (here durability matters more than breathability).'
    ],
    weight_note: 'For a long-life winter coat: minimum <strong>500–700gsm</strong> wool fabric weight. The label may not say this, but you can feel it — the coat should have substantial heft. Length to <strong>mid-thigh or longer</strong> looks more elegant and gives more coverage.',
    avoid: [
      '<strong>"Wool blend" with less than 50% wool</strong> — usually means 30% wool, 50% polyester, 20% acrylic, which pills and feels stiff.',
      '<strong>Pure acrylic "wool look" coats</strong> — they\'re everywhere on high streets, last one season.',
      '<strong>Pure polyester puffers without proper insulation</strong> — cold, sweaty.'
    ]
  },
  jumper: {
    name: 'Jumpers & Knitwear',
    sub: 'Anti-bobble buying',
    ideal: [
      '<strong>100% merino wool</strong> — fine, soft, doesn\'t itch, minimal pilling. The everyday wool.',
      '<strong>100% lambswool</strong> — slightly chunkier feel, very durable, classic.',
      '<strong>100% cashmere</strong> — luxurious but pills more (it\'s the short fibres). Choose 2-ply or thicker; single-ply pills fastest.',
      '<strong>Wool + cashmere (70/30 or 80/20)</strong> — better pilling resistance than pure cashmere, still soft.',
      '<strong>100% cotton</strong> — fine for spring/summer knits; minimal pilling.',
      '<strong>Wool + silk + cashmere blends</strong> — premium, sleek surface, less pilling.'
    ],
    weight_note: 'PILLING RULE: pure natural fibres pill less than blends. <strong>The worst blends are wool + acrylic, or cashmere + acrylic.</strong> The short synthetic fibres tangle with the long wool ones and create bobbles fast. If you see "acrylic" anywhere on a knit, expect pilling. <strong>Ply matters too:</strong> 2-ply or 4-ply (the yarn is twisted from 2 or 4 strands) wears far better than single ply. Look for "2-ply cashmere" specifically.',
    avoid: [
      '<strong>Acrylic-rich blends</strong> — commonly associated with pilling, especially in soft, loosely knitted jumpers. Check the surface carefully.',
      '<strong>Polyester knits</strong> — pill, look cheap, trap odour.',
      '<strong>Very loose, fuzzy yarns ("brushed")</strong> — look gorgeous on the hanger, shed and pill almost immediately.',
      '<strong>Single-ply cashmere from budget brands</strong> — won\'t last a season.'
    ]
  },
  shirt: {
    name: 'Shirts & Blouses',
    sub: 'The polish piece',
    ideal: [
      '<strong>100% cotton</strong> — particularly poplin, oxford, or sea island. Crisp, breathable, takes ironing.',
      '<strong>Cotton + 2–3% elastane</strong> — for fitted shirts.',
      '<strong>100% silk</strong> — for blouses. Hand-wash or dry-clean only; worth it.',
      '<strong>Silk + cotton blends</strong> — easier to care for than pure silk.',
      '<strong>Tencel/lyocell blouses</strong> — gorgeous drape, machine-washable, modern alternative to silk.'
    ],
    weight_note: 'For a white shirt that\'s opaque (not flashing your bra): look for <strong>poplin</strong> or <strong>twill</strong> rather than voile. Two-ply cotton is denser and wears longer than single-ply.',
    avoid: [
      '<strong>Polyester "silk-look" blouses</strong> — sweat patches show immediately, no breathability.',
      '<strong>100% viscose shirts</strong> — wrinkle terribly, shrink unpredictably.',
      '<strong>Cheap shirts with synthetic interfacing</strong> at collars and cuffs — can bubble or pucker after washing.'
    ]
  },
  dress: {
    name: 'Dresses',
    sub: 'Day to evening',
    ideal: [
      '<strong>100% silk</strong> — for slip dresses and elegant evening pieces.',
      '<strong>Wool crepe or wool blends</strong> — for tailored work dresses.',
      '<strong>Cotton sateen or cotton + small elastane</strong> — for structured day dresses.',
      '<strong>Linen or linen-cotton</strong> — for summer dresses.',
      '<strong>Lyocell or modal jersey</strong> — for casual day dresses with drape.'
    ],
    weight_note: 'For dresses that flatter curvier shapes, weight and structure trump everything. A thin clingy fabric magnifies; a substantial fabric with drape skims. <strong>Lined</strong> dresses (with a cupro or viscose lining) sit better.',
    avoid: [
      '<strong>Pure polyester occasion dresses</strong> — common but suffocating; will smell after a single wear.',
      '<strong>Bodycon in polyester/elastane</strong> — exhausting to wear, no breathability.',
      '<strong>Viscose jersey day dresses</strong> — stretch out by lunchtime, look slept-in.'
    ]
  },
  skirt: {
    name: 'Skirts',
    sub: 'A neglected basic',
    ideal: [
      '<strong>Wool or wool blend</strong> — for tailored pencil and A-line skirts.',
      '<strong>Cotton + small elastane</strong> — for fitted skirts.',
      '<strong>Silk or silk-blend</strong> — for slip and bias-cut skirts.',
      '<strong>Linen</strong> — for summer A-line and midi skirts.',
      '<strong>Lyocell</strong> — modern, drapes like rayon but holds shape better.',
      '<strong>Leather or suede</strong> — investment skirts; nothing else has that drape and longevity.'
    ],
    weight_note: 'For pencil skirts on curvy figures: a stable fabric with <strong>1–3% elastane</strong> is ideal — gives without bagging.',
    avoid: [
      '<strong>Pleated polyester midi skirts</strong> — pleats fall out, fabric clings statically.',
      '<strong>Pure viscose skirts</strong> — drape lovely but stretch out at the seat.',
      '<strong>Cheap faux leather (PU)</strong> — peels and cracks within a year.'
    ]
  }
};

// ---------- CAPSULE WARDROBE ----------
const CAPSULE = {
  foundation: {
    intro: 'Your foundation wardrobe — the year-round pieces that anchor every season. Build these first.',
    categories: [
      {
        name: 'Foundation Layers',
        items: [
          { name: 'White cotton t-shirt', essential: true, desc: 'Plain crew or v-neck. Two if budget allows.', spec: '100% cotton or 95% cotton + 5% elastane. Heavyweight (180gsm+).' },
          { name: 'Black cotton t-shirt', essential: true, desc: 'The other half of the duo.', spec: '100% cotton or 95% cotton + 5% elastane.' },
          { name: 'White poplin shirt', essential: true, desc: 'Worn open as a layer, buttoned with trousers, knotted with jeans.', spec: '100% cotton poplin, two-ply if possible.' },
          { name: 'Silk or lyocell camisole', essential: false, desc: 'Under blazers, under knits, with high-waist trousers.', spec: '100% silk or Tencel/lyocell. Cream, black or nude.' },
          { name: 'Striped Breton top', essential: false, desc: 'The Parisian classic. Long-sleeve, weight enough to wear alone.', spec: '100% cotton, mid-weight knit.' }
        ]
      },
      {
        name: 'Foundation Bottoms',
        items: [
          { name: 'Dark indigo straight or slim jeans', essential: true, desc: 'Dress up with a blazer, down with a tee. The most-worn item in the wardrobe.', spec: '98% cotton + 2% elastane (straight) or 92% cotton + 6% elastane + 2% polyester (slim).' },
          { name: 'Black tailored trousers', essential: true, desc: 'Cigarette or wide-leg, your call. Should hit at the ankle.', spec: 'Wool blend (60%+ wool) + elastane, OR cotton + elastane in a structured weave.' },
          { name: 'Cream/ecru trousers', essential: false, desc: 'The Parisian alternative to navy. Wide-leg or cigarette.', spec: 'Wool, cotton-twill, or linen-blend depending on season.' }
        ]
      },
      {
        name: 'Foundation Tailoring',
        items: [
          { name: 'Black or navy blazer', essential: true, desc: 'Single-breasted, slightly oversized or cropped — your shape. The one piece that elevates everything.', spec: 'Wool 90%+ with cupro/viscose lining (NOT polyester lining). Half-canvas construction if possible.' },
          { name: 'Tailored shirtdress', essential: false, desc: 'Belt it, layer over jeans, wear alone. Most versatile dress shape.', spec: 'Cotton poplin or sateen, possibly with small elastane.' }
        ]
      },
      {
        name: 'Foundation Footwear',
        items: [
          { name: 'White leather trainers', essential: true, desc: 'Minimal and low-profile.', spec: 'Full-grain leather upper. Not "leather look" / PU.' },
          { name: 'Black leather ankle boots', essential: true, desc: 'Block heel, pointed or almond toe. Year-round.', spec: 'Full-grain leather upper, leather or rubber sole.' },
          { name: 'Ballet flats or loafers', essential: true, desc: 'For tailored looks, work, summer.', spec: 'Full-grain leather.' },
          { name: 'Leather handbag (medium)', essential: true, desc: 'Structured, dark brown or black. Carries you through everything.', spec: 'Full-grain or top-grain leather. Worth saving for one good one.' }
        ]
      },
      {
        name: 'Foundation Accessories',
        items: [
          { name: 'Slim leather belt (black)', essential: true, desc: 'Plain buckle, dress weight.', spec: 'Full-grain leather.' },
          { name: 'Slim leather belt (brown/tan)', essential: false, desc: 'For warmer outfits.', spec: 'Full-grain leather.' },
          { name: 'Silk scarf', essential: false, desc: 'The Parisian flourish. Worn at the neck, on the bag, in the hair.', spec: '100% silk twill.' },
          { name: 'Gold-tone everyday earrings', essential: false, desc: 'Small hoops or studs. Worn daily.', spec: 'Solid gold-plated or vermeil; not flash-plated.' },
          { name: 'Watch or delicate bracelet', essential: false, desc: 'A small wrist anchor.', spec: 'Metal or leather strap.' }
        ]
      }
    ]
  },

  spring: {
    intro: 'Spring layers over your foundation. Lighter weights, the first colour, transitional outerwear.',
    categories: [
      {
        name: 'Tops & Knits',
        items: [
          { name: 'Lightweight cotton or linen shirt', essential: true, desc: 'In white, blue stripe, or a soft colour. Worn open or buttoned.', spec: '100% cotton, or cotton + linen blend.' },
          { name: 'Fine merino crew jumper', essential: true, desc: 'For cool mornings. Beige, navy, or cream.', spec: '100% merino wool, fine gauge.' },
          { name: 'Lightweight cardigan', essential: false, desc: 'Cropped or longline. The "throw-over."', spec: '100% cotton, merino, or cashmere blend (no acrylic).' }
        ]
      },
      {
        name: 'Bottoms',
        items: [
          { name: 'Cropped or ankle-length jeans', essential: false, desc: 'A lighter wash for spring.', spec: 'As foundation jeans, lighter colour.' },
          { name: 'A-line midi skirt', essential: false, desc: 'Worn with knits and trainers, or shirt and flats.', spec: 'Cotton, linen, or wool-blend.' }
        ]
      },
      {
        name: 'Outerwear',
        items: [
          { name: 'Trench coat', essential: true, desc: 'The non-negotiable spring piece. Knee-length, belted, classic beige or stone.', spec: 'Cotton gabardine, or cotton + polyester blend (for water resistance). 50%+ cotton minimum.' },
          { name: 'Light wool blazer or cropped jacket', essential: false, desc: 'For days when the trench is too much.', spec: 'Tropical wool or cotton-blend.' }
        ]
      },
      {
        name: 'Footwear',
        items: [
          { name: 'Loafers or moccasins', essential: true, desc: 'For when boots are too much, trainers too little.', spec: 'Full-grain leather.' },
          { name: 'Low-block-heel sandals', essential: false, desc: 'For warmer spring days.', spec: 'Leather upper.' }
        ]
      }
    ]
  },

  summer: {
    intro: 'Summer in linen and cotton. Less synthetic, more breath. Lighter colours, simpler shapes.',
    categories: [
      {
        name: 'Tops',
        items: [
          { name: 'Linen or cotton shirt (short or long sleeve)', essential: true, desc: 'White, blue, or pinstripe. Loose enough to be elegant in heat.', spec: '100% linen, or linen + cotton blend.' },
          { name: 'Fitted cotton tee or vest', essential: true, desc: 'For under linen pieces and alone.', spec: '100% cotton, or cotton + small elastane.' },
          { name: 'Silk or lyocell camisole', essential: false, desc: 'With trousers or under unbuttoned shirt.', spec: '100% silk or lyocell.' }
        ]
      },
      {
        name: 'Bottoms',
        items: [
          { name: 'Linen wide-leg trousers', essential: true, desc: 'The summer trouser. Cream, beige, or navy.', spec: '100% linen, or linen + cotton blend.' },
          { name: 'White or cream denim', essential: false, desc: 'For when a polished casual look is needed.', spec: '98% cotton + 2% elastane.' },
          { name: 'Cotton or linen midi skirt', essential: false, desc: 'A-line or bias cut.', spec: '100% cotton, linen, or linen blend.' }
        ]
      },
      {
        name: 'Dresses',
        items: [
          { name: 'Linen midi or maxi dress', essential: true, desc: 'Shirt-dress, bias-cut slip, or A-line. The summer hero.', spec: '100% linen or linen + viscose blend.' },
          { name: 'Cotton sundress', essential: false, desc: 'For lighter days. Strappy or with sleeves.', spec: '100% cotton or cotton-linen.' }
        ]
      },
      {
        name: 'Footwear',
        items: [
          { name: 'Leather sandals (flat or low heel)', essential: true, desc: 'Elegant and simple.', spec: 'Full-grain leather.' },
          { name: 'Espadrilles', essential: false, desc: 'For relaxed summer days.', spec: 'Canvas or linen upper, jute sole.' }
        ]
      },
      {
        name: 'Accessories',
        items: [
          { name: 'Straw or raffia bag', essential: false, desc: 'A summer alternative to leather.', spec: 'Real raffia / straw / woven natural fibres.' },
          { name: 'Sunglasses (classic shape)', essential: true, desc: 'Tortoiseshell or black; round, oval, or aviator.', spec: 'Quality acetate frame; UV400 lenses.' }
        ]
      }
    ]
  },

  autumn: {
    intro: 'Layering season — the most stylish months. Warmer fibres added back over the foundation.',
    categories: [
      {
        name: 'Knitwear',
        items: [
          { name: 'Cashmere or merino crewneck jumper', essential: true, desc: 'In camel, cream, navy, or grey.', spec: '100% cashmere (2-ply), 100% merino, or merino + cashmere blend. NO acrylic.' },
          { name: 'Cable knit or chunky jumper', essential: true, desc: 'For weekends and walks. Oversized fit looks best.', spec: '100% wool, lambswool, or merino + cashmere blend.' },
          { name: 'Roll-neck / turtleneck (fine)', essential: false, desc: 'Layered under blazers and over shirts.', spec: '100% merino wool, fine gauge.' },
          { name: 'Long cardigan', essential: false, desc: 'Worn instead of a jacket on milder days.', spec: 'Wool, cotton, or wool-blend (no acrylic).' }
        ]
      },
      {
        name: 'Tops',
        items: [
          { name: 'Long-sleeve cotton or silk top', essential: false, desc: 'For under jumpers and alone with trousers.', spec: '100% cotton or silk.' }
        ]
      },
      {
        name: 'Bottoms',
        items: [
          { name: 'Wool tailored trousers', essential: true, desc: 'Heavier weight than summer. Charcoal, brown, or burgundy in addition to black.', spec: 'Wool 70%+ with elastane, or pure wool flannel.' },
          { name: 'Corduroy trousers', essential: false, desc: 'Autumnal alternative. Wide-leg works best.', spec: 'Cotton corduroy + small elastane.' }
        ]
      },
      {
        name: 'Outerwear',
        items: [
          { name: 'Trench (worn again)', essential: false, desc: 'Layered over knits.', spec: 'See spring spec.' },
          { name: 'Wool overcoat or short wool jacket', essential: true, desc: 'Bridge between trench and winter coat. Camel, brown, or grey.', spec: 'Wool 70%+, ideally 100% wool or wool + cashmere blend.' },
          { name: 'Leather jacket (biker or blouson)', essential: false, desc: 'For the everyday-cool element.', spec: 'Full-grain leather. NOT PU/faux leather.' }
        ]
      },
      {
        name: 'Footwear',
        items: [
          { name: 'Knee-high or mid-calf leather boots', essential: true, desc: 'Block heel or flat. Riding-boot or sleek shaft.', spec: 'Full-grain leather upper, leather sole or proper rubber.' },
          { name: 'Suede ankle boots', essential: false, desc: 'A warmer texture for autumn.', spec: 'Real suede, not "suedette."' }
        ]
      }
    ]
  },

  winter: {
    intro: 'Winter is when material quality shows most. The wrong coat is misery; the right one lasts a decade.',
    categories: [
      {
        name: 'Heavy Knitwear',
        items: [
          { name: 'Chunky polo-neck or roll-neck jumper', essential: true, desc: 'Cream or black is most useful. Worn with everything.', spec: '100% wool, lambswool, or wool + cashmere. Min 2-ply.' },
          { name: 'Heavy cardigan or knit blazer', essential: false, desc: 'For warmth at home or layering out.', spec: 'Wool or wool + cashmere; no acrylic.' }
        ]
      },
      {
        name: 'Layers',
        items: [
          { name: 'Thermal long-sleeve base layer', essential: true, desc: 'Worn invisibly under shirts and knits. Game-changing for warmth without bulk.', spec: '100% merino wool, or a synthetic thermal fabric, which is also effective.' },
          { name: 'Silk or merino tights/leggings', essential: false, desc: 'Under trousers in deep cold.', spec: 'Merino wool, or wool blend.' }
        ]
      },
      {
        name: 'Outerwear (the investments)',
        items: [
          { name: 'Long wool overcoat', essential: true, desc: 'Mid-thigh to mid-calf length. Camel, black, navy, or grey. The single most-worn winter item.', spec: 'Minimum 70% wool — ideally 100% wool or wool + cashmere. 500gsm+ fabric weight. Inner lining cupro or viscose (NOT polyester).' },
          { name: 'Quilted or down puffer (optional)', essential: false, desc: 'For extreme cold or sportier days.', spec: 'Real goose down (600+ fill power) or properly insulated. Outer can be nylon/poly (here it\'s functional).' }
        ]
      },
      {
        name: 'Bottoms',
        items: [
          { name: 'Heavier wool or flannel trousers', essential: true, desc: 'A winter version of your tailored trousers.', spec: 'Wool flannel, or wool 70%+ blend.' },
          { name: 'Dark winter jeans', essential: true, desc: 'Heavier weight denim than summer.', spec: '98% cotton + 2% elastane; 12oz+ weight if available.' }
        ]
      },
      {
        name: 'Footwear',
        items: [
          { name: 'Leather knee boots (winter weight)', essential: true, desc: 'Lined, weather-resistant.', spec: 'Full-grain leather, rubber sole for grip.' },
          { name: 'Chelsea or Chunky-sole boots', essential: false, desc: 'For weekends and pavement weather.', spec: 'Full-grain leather, lugged rubber sole.' }
        ]
      },
      {
        name: 'Accessories',
        items: [
          { name: 'Cashmere or wool scarf (oversized)', essential: true, desc: 'The single accessory that does most of the work.', spec: '100% cashmere or 100% wool. Avoid acrylic blends.' },
          { name: 'Leather gloves (lined)', essential: true, desc: 'Cashmere or wool lined.', spec: 'Full-grain leather upper, cashmere or wool lining.' },
          { name: 'Wool beret or beanie', essential: false, desc: 'Beret for elegance, beanie for the weekend.', spec: '100% wool or wool + cashmere.' }
        ]
      }
    ]
  }
};

// ---------- HAND-FEEL TESTS (in-store physical checks) ----------
const HAND_FEEL_TESTS = [
  {
    name: 'The Scrunch Test',
    icon: '✋',
    when: 'Trousers, blazers, dresses, anything you want to look pressed.',
    how: 'Grab a fistful of the fabric, squeeze hard for five seconds, let go.',
    pass: 'Wrinkles fall out within a minute — good recovery, will wear sharp.',
    fail: 'Stays creased and bunched — will look slept-in by lunchtime.',
    note: 'Linen always fails this test — but that\'s linen\'s charm. Apply it to wool, cotton, and "smart" fabrics where crispness matters.',
    online: 'Look at model photos for creasing at elbows, lap and waist, and search reviews for "creases". When it arrives, do the scrunch test before removing the tags.'
  },
  {
    name: 'The Light-Through Test',
    icon: '☀',
    when: 'T-shirts, white shirts, anything that needs to not be see-through.',
    how: 'Hold the garment up to a window or shop light. Check if you can see your hand or the light through it.',
    pass: 'Substantial, opaque — you can\'t see your hand clearly through it.',
    fail: 'You can read text through it. Will be sheer when worn and is likely to thin with washing.',
    note: 'Particularly important for white tees and shirts where seeing your bra is the giveaway of poor fabric weight.',
    online: 'Look for a fabric weight (gsm) in the description, check photos for sheerness against light backgrounds, and search reviews for "see-through" or "sheer".'
  },
  {
    name: 'The Fingernail Scrape',
    icon: '✦',
    when: 'Knitwear, jumpers, soft sweatshirts, anything fuzzy.',
    how: 'Scrape the surface lightly with your fingernail in one direction, then check what comes up.',
    pass: 'Nothing or very little lifts. Tight fibres, won\'t pill quickly.',
    fail: 'Loose fibres lift up immediately or you see fluff under your nail. This is what will become bobbles within weeks.',
    note: 'The single most predictive test for pilling. A useful early warning sign, though not a guarantee either way.',
    online: 'Search reviews for "pilling" or "bobbles" and look for close-up photos of the surface. Try the scrape at home before removing the tags.'
  },
  {
    name: 'The Stretch & Release',
    icon: '↔',
    when: 'Jeans, fitted trousers, knit dresses, anything with stretch.',
    how: 'Pull a section of fabric horizontally between your hands. Hold for five seconds. Release.',
    pass: 'Snaps back to original shape immediately. Good recovery, won\'t bag.',
    fail: 'Stays stretched, looks distorted, or feels limp. Will sag at the knees, seat, or elbows within hours of wearing.',
    note: 'Crucial for skinny jeans on curvier figures — poor recovery means knee-bags by midday.',
    online: 'Check the elastane percentage, look for words like "recovery" or "holds its shape", and search reviews for "bagged out" or "stretched".'
  },
  {
    name: 'The Weight Test',
    icon: '⚖',
    when: 'Coats, blazers, trousers, any "structured" piece.',
    how: 'Lift the garment off the hanger. Feel its weight in your hands.',
    pass: 'Substantial, has heft. A wool coat should feel like a coat. Tailored trousers should drape rather than float.',
    fail: 'Feels flimsy or paper-light. Means thin fabric, no insulation (in coats), no drape (in trousers).',
    note: 'For a winter coat: it should feel heavy enough that you notice when you put it down.',
    online: 'Look for fabric weight (gsm, or oz for denim) or words like "heavyweight" and "mid-weight". Reviews that say "thin" or "flimsy" are a warning sign.'
  },
  {
    name: 'The Seam Pull',
    icon: '✕',
    when: 'Any garment — checks construction, not just fabric.',
    how: 'Find a seam. Gently pull on either side of it. Look at the stitching.',
    pass: 'Tight, even, no gaps appear between stitches. Stitches run straight.',
    fail: 'Gaps open up between stitches, or you can see the fabric through the seam. Wonky stitching, loose threads.',
    note: 'A great fabric ruined by cheap construction will fail at the seams long before the fabric wears out.',
    online: 'Zoom in on seams, hems and pattern matching in the photos. Look for construction details such as "fully lined", "French seams" or "half-canvas", and search reviews for "came apart" or "loose threads".'
  },
  {
    name: 'The Drape Test',
    icon: '〰',
    when: 'Dresses, skirts, trousers, blouses.',
    how: 'Hold the garment up by its shoulders or waistband. Let it hang naturally for ten seconds.',
    pass: 'Falls in smooth, natural lines. Skirts hang straight. Trouser legs hang neat.',
    fail: 'Sticks out stiffly, clings statically, or twists out of shape. Means cheap synthetic or poor cut.',
    note: 'Particularly important for skirts and trousers on curvier figures — drape skims, stiffness emphasises.',
    online: 'Watch the product video if there is one, look at how it hangs from the side and back, and search reviews for "stiff" or "clingy".'
  }
];

// ---------- CARE GUIDE (per-fibre care to extend life) ----------
const CARE_GUIDE = [
  {
    fibre: 'Wool & Merino',
    icon: '🐏',
    summary: 'The fibre that needs the least washing. Wool tends to hold on to odours less than many fibres, so airing between wears is often enough.',
    wash: [
      'Wash only when actually dirty — every 5–10 wears at most.',
      'Hand-wash in cool water with a wool detergent OR use the wool cycle (max 30°C, slow spin).',
      'Avoid "biological" detergents — their enzymes can damage wool.',
      'Never use fabric softener — coats the fibres and reduces breathability.'
    ],
    dry: [
      'Lay flat on a clean towel; reshape gently before drying.',
      'Never hang wet — gravity stretches the shoulders and waist permanently.',
      'Never tumble dry — shrinks, felts, ruins.',
      'Keep away from radiators and direct sun.'
    ],
    store: [
      'Fold, never hang. Hangers create permanent shoulder dimples.',
      'Store with cedar blocks or lavender to deter moths (NOT mothballs — they reek).',
      'In summer, store in breathable cotton bags, not plastic.'
    ],
    revive: 'Pilling? Use a fabric comb or proper de-bobbler — it works well. Smell? Hang in a steamy bathroom overnight; steam and fresh air help release odours.'
  },
  {
    fibre: 'Cashmere',
    icon: '✨',
    summary: 'Treated as delicate, but durable if handled gently. Some early pilling is normal and often reduces after the first few wears.',
    wash: [
      'Hand-wash in cool water with cashmere shampoo (or baby shampoo at a push).',
      'Squeeze gently — never wring or twist.',
      'Rinse twice, very gently.',
      'Machine wool cycle is acceptable in a mesh bag for sturdier pieces — never for fine knits.'
    ],
    dry: [
      'Roll in a clean towel to remove excess water.',
      'Lay flat to dry, reshape carefully.',
      'NEVER hang — cashmere stretches permanently within hours.',
      'Away from heat and sun.'
    ],
    store: [
      'Fold flat in a drawer or shelf, not on hangers.',
      'Cedar or lavender essential.',
      'In summer, washed clean (moths eat dirty cashmere preferentially) and stored in breathable bags.'
    ],
    revive: 'De-bobble after the first month — early pilling is common and often reduces over time. Gentle hand-washing keeps it soft. A reputable steamer (not iron) removes wrinkles without damage.'
  },
  {
    fibre: 'Cotton',
    icon: '🌱',
    summary: 'Forgiving, but small care steps significantly extend life and prevent shrinkage.',
    wash: [
      'Cool to warm wash (30–40°C) — hot wash shrinks, fades, weakens fibres.',
      'Turn dark cottons inside-out to preserve colour.',
      'Wash whites separately with oxygen-based whitener (not bleach — bleach weakens fibres).',
      'Mild liquid detergent rather than powder, which can leave residue.'
    ],
    dry: [
      'Line-dry where possible — sunlight naturally brightens whites.',
      'Tumble dry on low only when needed; high heat is what causes most cotton shrinkage.',
      'Remove from dryer slightly damp and hang/fold — prevents heat-set wrinkles.'
    ],
    store: [
      'Fold knitted cotton (tees, polos) — hangers stretch the neckline.',
      'Hang woven cotton (shirts, dresses) on proper hangers.',
      'Iron when slightly damp for crisp results.'
    ],
    revive: 'Dingy whites? Soak overnight in an oxygen-based whitener, then wash. Faded blacks? A black fabric dye can restore colour.'
  },
  {
    fibre: 'Linen',
    icon: '🌾',
    summary: 'The most durable everyday fibre. Gets softer and more beautiful with every wash. Embrace the wrinkles.',
    wash: [
      'Machine wash on gentle, cool to warm (30°C).',
      'Mild detergent — linen tolerates more than wool but no aggressive cleaners.',
      'Wash dark linens separately for the first few washes (they release colour).'
    ],
    dry: [
      'Air-dry — linen tolerates the sun.',
      'Remove slightly damp if you want to iron; iron damp linen on the wool/cotton setting.',
      'Tumble dry on low if pressed for time — won\'t damage but will increase wrinkles.'
    ],
    store: [
      'Hang or fold; linen is shape-stable either way.',
      'Stored linen creases — give it a steam or wear-and-walk-around to drop the creases.'
    ],
    revive: 'Linen rejuvenates itself — a fresh wash and air-dry restores it. Yellowing whites respond to oxygen whitener and sunlight.'
  },
  {
    fibre: 'Silk',
    icon: '✦',
    summary: 'High maintenance but lifelong if cared for. Many silks survive hand-washing despite the dry-clean label.',
    wash: [
      'Check the label first — some silk is genuinely dry-clean only (especially structured pieces and bright dyes).',
      'For washable silks: hand-wash in cool water with silk shampoo, baby shampoo, or wool detergent.',
      'No rubbing, no wringing — gentle squeezing only.',
      'Rinse with a teaspoon of white vinegar in cool water — restores natural sheen.'
    ],
    dry: [
      'Roll in a clean towel to absorb water.',
      'Hang on a padded hanger, not in direct sun.',
      'Iron on lowest "silk" setting, on the inside, while still slightly damp.'
    ],
    store: [
      'Hang on padded hangers.',
      'Keep away from direct sunlight — silk yellows in light over time.',
      'No deodorant or perfume contact — both can mark or weaken silk.'
    ],
    revive: 'Sweat stains on silk? Don\'t panic — sponge with cool water and a touch of white vinegar, then proper hand-wash. For dry-clean-only pieces, see a specialist quickly; old sweat stains are nearly impossible to remove.'
  },
  {
    fibre: 'Denim',
    icon: '👖',
    summary: 'Wash far less than you think. Most denim improves with rare washing and develops better fade and fit.',
    wash: [
      'Every 10 wears or so — not every wear.',
      'Inside out, cold wash (30°C max), gentle cycle.',
      'Mild liquid detergent.',
      'No fabric softener — breaks down the stretch and recovery.',
      'For dark indigo: separate or with darks only.'
    ],
    dry: [
      'Hang to dry — extends life massively.',
      'Avoid hot tumble drying for stretch jeans — heat can weaken the elastane.',
      'Reshape damp jeans by stretching gently before hanging.'
    ],
    store: [
      'Fold or hang — either works.',
      'Hang by the waistband (not over the bar, which creates a crease).'
    ],
    revive: 'Knee bags? Wash inside out, hang dry, and they often shrink back. Smell-only refresh? Airing outside for a day reduces odour. (Freezing jeans is often suggested, but microbiologists say it does not reliably kill bacteria — washing does.)'
  },
  {
    fibre: 'Leather (bags, shoes, jackets)',
    icon: '🐂',
    summary: 'The longest-lived material in your wardrobe IF you care for it. Decades, not seasons.',
    wash: [
      'Never machine wash anything leather.',
      'Spot-clean with a damp cloth and saddle soap or specific leather cleaner.',
      'For salt stains on boots: mix one part white vinegar to one part water, sponge gently, let dry naturally.'
    ],
    dry: [
      'Air-dry naturally, away from heat — heat cracks leather.',
      'For wet leather shoes: stuff with newspaper and let dry slowly over 24–48 hours.',
      'Never use a hairdryer.'
    ],
    store: [
      'Use shoe trees for boots and shoes (cedar absorbs moisture).',
      'Stuff bags with tissue paper when not in use to hold shape.',
      'Store in dust bags away from sunlight (which fades).',
      'Don\'t store in plastic — leather needs to breathe.'
    ],
    revive: 'Polish shoes monthly with cream polish in the matching colour, then buff. Condition bags every 3–6 months with a leather conditioner. Scuffs on leather often respond to colour-matched cream polish; deeper scratches need a specialist.'
  },
  {
    fibre: 'Synthetics (Polyester, Acrylic, Nylon)',
    icon: '◇',
    summary: 'Many synthetics are strong and easy to care for. A few habits keep them looking good and limit microfibre shedding.',
    wash: [
      'Cool wash only — heat warps and pills synthetics fast.',
      'Inside out always.',
      'Wash fuller loads at cooler temperatures; a microfibre-catching wash bag may reduce shedding (evidence is still mixed).',
      'Avoid fabric softener — coats synthetics and reduces breathability further.'
    ],
    dry: [
      'Air dry only — tumble drying melts and pills synthetics.',
      'Direct sun is fine for synthetics.'
    ],
    store: [
      'Fold or hang as appropriate to garment type.',
      'Synthetic knitwear should always be folded — hangers permanently stretch the shoulders.'
    ],
    revive: 'Synthetic pills tend to stay attached because the fibres are strong; a fabric shaver removes them. Wear and wash gently to slow new pilling.'
  }
];

// ---------- SHOPPING RULES ----------
const RULES = [
  {
    num: 'I',
    title: 'Read the label before you read the price tag.',
    body: '<strong>Always check composition first.</strong> If a "wool blazer" is 30% wool and 70% polyester, you\'re paying wool prices for a synthetic jacket. The composition is the truth; everything else is marketing.'
  },
  {
    num: 'II',
    title: 'Buy in this order: cost-per-wear, not price.',
    body: 'A £200 wool coat worn 100 days a year for five years = <strong>£0.40 per wear</strong>. A £40 acrylic coat worn 30 days before pilling = <strong>£1.33 per wear</strong>. The "expensive" coat is the cheaper coat.'
  },
  {
    num: 'III',
    title: 'Spend most on the things you wear most.',
    body: '<strong>Coats, blazers, boots, jeans, leather handbag.</strong> These are seen in every outfit and worn hundreds of times. Skimp on novelty — the trend tee, the seasonal-colour skirt — not on the foundation.'
  },
  {
    num: 'IV',
    title: 'Judge the garment, not the brand.',
    body: 'Quality varies within every brand and between seasons. <strong>Compare the label, the fabric and the stitching</strong> rather than relying on a name or a price. End-of-season sales are a good time to buy pieces you had already planned for.'
  },
  {
    num: 'V',
    title: 'Try the fingernail test.',
    body: 'In the shop: <strong>scrape the surface lightly with your fingernail.</strong> If little fibres come up easily, expect pilling. <strong>Pinch the fabric and let go.</strong> If it doesn\'t spring back, it will bag and stretch. <strong>Hold it up to the light.</strong> If you can see through a t-shirt, it\'s underweight.'
  },
  {
    num: 'VI',
    title: 'Three colours only.',
    body: 'Pick a <strong>neutral base</strong> (black, navy, or camel), a <strong>second neutral</strong> (cream, white, beige), and <strong>one accent</strong> (burgundy, forest, soft pink — your choice). Every new buy must work in this palette. This is the secret to mix-and-match: it requires fewer pieces.'
  },
  {
    num: 'VII',
    title: 'One in, one out.',
    body: 'Buying a new white tee? <strong>The worn-out one leaves.</strong> Buying a new blazer? An old one goes to consignment or donation. This prevents creeping back to the cluttered wardrobe.'
  },
  {
    num: 'VIII',
    title: 'Wait 72 hours on anything over £100.',
    body: 'If you still want it three days later, buy it. <strong>Most impulse buys fail this test.</strong> The impulse fades; the genuinely needed item doesn\'t.'
  },
  {
    num: 'IX',
    title: 'Care extends life by years.',
    body: '<strong>Wash less, wash cold, hang dry.</strong> Knits especially: hand-wash or wool cycle, lay flat to dry, store folded (never hung — they stretch). Steam rather than iron. Polish leather shoes monthly. <strong>Good care can add years to a garment.</strong>'
  },
  {
    num: 'X',
    title: 'The capsule is finished when…',
    body: 'You can dress for any situation — work, weekend, dinner, weather — using only items from your wardrobe, with confidence. <strong>You stop browsing; you stop wanting.</strong> That\'s the goal. Not minimalism for its own sake — relief from decision fatigue and the freedom to wear what you genuinely love every day.'
  }
];

// ============================================
// MOVED FROM app.js — garment list, scorecard ratings,
// fibre encyclopedia and care-label symbols. app.js now
// holds only logic; every piece of content is in this file.
// ============================================

// ============================================
// GARMENT CATALOGUE + GENDER FILTER

// --------------------------------------------
// The standard GINETEX/ISO laundry symbols, drawn as monochrome SVG so
// they sit in the black-and-white theme. A crossed symbol always = "don't".
// ============================================
const SY = {
  open: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">',
  close: '</svg>',
  tub: '<path d="M5 14 C10 9 14 18 20 14 C26 10 30 18 35 14 L33 31 a3 3 0 0 1 -3 2.5 H10 a3 3 0 0 1 -3 -2.5 Z"/>',
  tri: '<path d="M20 7 L34 32 H6 Z"/>',
  sq: '<rect x="6" y="9" width="28" height="25" rx="3"/>',
  circle: '<circle cx="20" cy="20" r="14"/>',
  iron: '<path d="M5 28 L9 20 Q10 17 13 17 H33 L34 28 Z"/><line x1="4" y1="28" x2="36" y2="28"/>',
  cross: '<path d="M8 8 L32 32 M32 8 L8 32"/>',
  hand: '<path d="M13 26 v-4 M16 26 v-6 M19 26 v-6 M22 26 v-4 M13 22 h9"/>',
  bar: '<line x1="11" y1="36.5" x2="29" y2="36.5"/>',
  dot: (x) => `<circle cx="${x}" cy="23" r="1.6" fill="currentColor" stroke="none"/>`,
  txt: (t, y) => `<text x="20" y="${y}" text-anchor="middle" font-size="10.5" fill="currentColor" stroke="none" font-family="Inter, system-ui, sans-serif">${t}</text>`
};
function sym(inner) { return SY.open + inner + SY.close; }

const CARE_SYMBOLS = [
  { group: 'Washing', items: [
    { svg: sym(SY.tub + SY.txt('30', 27)), name: 'Machine wash cool', meaning: 'Machine wash at the shown temperature (e.g. 30°C) or below. Cooler is gentler on colour and fibres.' },
    { svg: sym(SY.tub + SY.hand), name: 'Hand wash only', meaning: 'Hand wash in cool water — no machine.' },
    { svg: sym(SY.tub + SY.bar), name: 'Gentle / delicate cycle', meaning: 'One bar under the tub means a mild cycle; two bars mean a very mild (wool) cycle.' },
    { svg: sym(SY.tub + SY.cross), name: 'Do not wash', meaning: 'Do not wash in water — almost always means dry-clean only.' }
  ]},
  { group: 'Bleaching', items: [
    { svg: sym(SY.tri + '<path d="M13 27 L21 13 M19 29 L27 15"/>'), name: 'Non-chlorine bleach only', meaning: 'Only oxygen (colour-safe) bleach — no chlorine.' },
    { svg: sym(SY.tri + SY.cross), name: 'Do not bleach', meaning: 'No bleach of any kind.' }
  ]},
  { group: 'Drying', items: [
    { svg: sym(SY.sq + '<circle cx="20" cy="21.5" r="7"/>' + SY.dot(20)), name: 'Tumble dry, low heat', meaning: 'Tumble dry gently. Dots show heat — one is low, two is normal.' },
    { svg: sym(SY.sq + '<circle cx="20" cy="21.5" r="7"/>' + SY.cross), name: 'Do not tumble dry', meaning: 'Keep it out of the dryer — air-dry instead.' },
    { svg: sym(SY.sq + '<line x1="20" y1="12" x2="20" y2="31"/>'), name: 'Line dry', meaning: 'Hang to dry.' },
    { svg: sym(SY.sq + '<line x1="10" y1="21.5" x2="30" y2="21.5"/>'), name: 'Dry flat', meaning: 'Lay flat to dry — essential for knits, which stretch out of shape on a hanger.' }
  ]},
  { group: 'Ironing', items: [
    { svg: sym(SY.iron + SY.dot(20)), name: 'Iron low', meaning: 'One dot = low heat, up to about 110°C. Often used for delicate fibres and many synthetics.' },
    { svg: sym(SY.iron + SY.dot(15) + SY.dot(20) + SY.dot(25)), name: 'Iron medium to high', meaning: 'Two dots = medium, up to about 150°C. Three dots = high, up to about 200°C (often cotton and linen).' },
    { svg: sym(SY.iron + SY.cross), name: 'Do not iron', meaning: 'No ironing — heat will scorch or melt the fibres.' }
  ]},
  { group: 'Dry cleaning', items: [
    { svg: sym(SY.circle + SY.txt('P', 24)), name: 'Dry-clean', meaning: 'Professional cleaning. The letter tells the cleaner which process to use (P and F are dry-cleaning solvents; W is professional wet cleaning).' },
    { svg: sym(SY.circle + SY.cross), name: 'Do not dry-clean', meaning: 'Do not dry-clean.' }
  ]}
];

// ---------- BUYING ONLINE ----------
// What to do when you can't touch the garment. General guidance, not facts
// about any particular retailer.
const ONLINE_GUIDE = [
  { title: 'Find the composition first',
    body: 'It is usually under "Details", "Composition" or "Materials & care". Copy it into the Check. UK textile labelling rules say the fibre composition must be clearly visible before you buy, including online, so a listing without it is worth questioning.' },
  { title: 'Look for weight and construction words',
    body: 'Fabric weight (gsm, or oz for denim), "fully lined", "French seams", "half-canvas", "fully fashioned" and "2-ply" are useful signs. Vague words such as "premium feel" tell you nothing.' },
  { title: 'Zoom in on the photos',
    body: 'Check seams, hems, buttonholes and whether stripes or checks line up at the seams. Look for sheerness, and at how the fabric hangs on the model from the side and back.' },
  { title: 'Read reviews for specific words',
    body: 'Search reviews for "pilling", "bobbles", "shrank", "see-through", "thin" and "lost shape". Reviews written after a few weeks of wear, or with photos, are the most useful.' },
  { title: 'Check the returns policy, then test at home',
    body: 'Before buying, check how long you have and whether returns are free. When it arrives, do the in-shop checks at home (light, scrunch, seams, stretch) before removing any tags.' },
  { title: 'Know the vague names',
    body: '"Satin" and "jersey" describe how a fabric is made, not what it is made from. "Bamboo" fabric is usually viscose made from bamboo. "Vegan leather" is usually a plastic such as polyurethane. "Wool blend" can mean very little wool — check the percentage.' }
];
