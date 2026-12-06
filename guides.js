// ============================================
// THE FABRIC COMPANION — Guides content
// Garment buying guides, capsule wardrobe, in-shop and online checks,
// care guide, shopping principles and care-label symbols.
// Edit the text here; app.js only displays it.
// ============================================

// ---------- MATERIAL GUIDES BY GARMENT ----------
// Every claim here is a general expectation, not a guarantee. Keep the tone
// even-handed: say what a fibre does well and what to watch for, rather than
// calling any fibre good or bad.
const MATERIAL_GUIDES = {
  tshirt: {
    name: 'T-shirts, tops & polos',
    sub: 'The everyday foundation',
    ideal: [
      '<strong>100% cotton</strong>: breathable, absorbent and easy to wash. Longer-staple cottons (such as Pima or Supima, or "combed" cotton) tend to feel smoother and pill less.',
      '<strong>Cotton + 3–5% elastane</strong>: for fitted tees that need to hug and recover.',
      '<strong>Cotton with modal or lyocell</strong>: a softer, drapier feel.',
      '<strong>Cotton–polyester blends</strong>: dry faster and crease less; common in polos and sportier tees.',
      '<strong>Linen</strong>: for summer; creases easily and softens with washing.'
    ],
    weight_note: 'Heavier jersey usually lasts longer and is less see-through. Some listings give the weight in gsm (grams per square metre): roughly 180gsm and above is a heavier tee. For polos, a firm, flat collar and neat placket are good signs.',
    avoid: [
      '<strong>High polyester content</strong>: dries fast and holds shape, but absorbs little moisture.',
      '<strong>Viscose as the main fibre</strong>: drapes well but can shrink or lose shape if washed warm.',
      '<strong>Very thin, see-through jersey</strong>: tends to twist and lose shape sooner.'
    ]
  },
  jeans: {
    name: 'Jeans',
    sub: 'Stretch and recovery matter',
    ideal: [
      '<strong>98–99% cotton, 1–2% elastane</strong>: looks like classic denim with a little give.',
      '<strong>92–95% cotton, 4–6% elastane, plus some polyester</strong>: for skinny or close-fitting styles; the polyester can help the stretch recover.',
      '<strong>Cotton + lyocell (± elastane)</strong>: softer and drapier than all-cotton denim.',
      '<strong>100% cotton rigid denim</strong>: very durable; gives a little with wear but does not spring back, so size carefully.'
    ],
    weight_note: 'If the listing gives a weight, around <strong>11–14oz</strong> is mid-weight denim and generally holds its shape well. Lighter denim is cooler but wears through sooner.',
    avoid: [
      '<strong>A lot of elastane (roughly 6% and up)</strong>: very comfortable, but the stretch can wear out and bag at the knees.',
      '<strong>No recovery</strong>: if stretched fabric doesn\'t spring back in the shop, it is likely to bag.',
      '<strong>Very light, thin denim</strong>: can wear through at the thighs sooner.'
    ]
  },
  trousers: {
    name: 'Trousers',
    sub: 'Tailored and casual',
    ideal: [
      '<strong>Wool or wool-rich blends</strong>: drape well, hold a crease and recover from creasing.',
      '<strong>Wool–polyester blends</strong>: easier care and more crease resistance; very common in suiting.',
      '<strong>Cotton + 2–4% elastane</strong>: for chinos and casual trousers.',
      '<strong>Linen or linen–cotton</strong>: cool for summer; expect creasing.',
      '<strong>Lyocell blends</strong>: soft drape with fewer creases than viscose.'
    ],
    weight_note: 'Hold the fabric up to the light: trousers you can see your hand through will usually lose shape sooner. Check the seat and inner thigh seams, where trousers wear first.',
    avoid: [
      '<strong>All-polyester tailoring</strong>: durable and easy to wash, but can feel warm and look shiny over time.',
      '<strong>Viscose-rich trousers</strong>: lovely drape, but crease easily and can bag at the knee.',
      '<strong>Very thin stretch jersey sold as tailoring</strong>: comfortable, but tends to lose its sharp line.'
    ]
  },
  blazer: {
    name: 'Blazers, suits & waistcoats',
    sub: 'Structure matters as much as fibre',
    ideal: [
      '<strong>Wool or wool-rich blends</strong>: the classic suiting fibre; drapes, absorbs moisture and recovers from creasing.',
      '<strong>Wool + a little elastane</strong>: for a closer, more flexible fit.',
      '<strong>Wool–polyester blends</strong>: more crease resistant and lower cost.',
      '<strong>Linen or cotton</strong>: lighter, more casual summer tailoring.',
      '<strong>Linings in cupro or viscose</strong>: absorb more moisture than polyester linings; polyester linings are hard-wearing and slippery.'
    ],
    weight_note: 'Look inside if you can. Better jackets often have a "canvas" or "half-canvas" front (pinch near the lapel: you can feel a separate layer) rather than only glued ("fused") stiffening, which can bubble over time. Even, secure stitching at the shoulders and buttons is a good sign.',
    avoid: [
      '<strong>Mostly polyester</strong>: hard-wearing and easy care, but absorbs little moisture and can look shiny.',
      '<strong>Viscose-rich suiting</strong>: soft drape, but creases and can lose shape.',
      '<strong>Puckered seams or bubbling fronts</strong>: signs of weaker construction, whatever the fibre.'
    ]
  },
  coat: {
    name: 'Coats',
    sub: 'Pieces to keep for years',
    ideal: [
      '<strong>Wool-rich coats</strong> (around 70% wool or more): drape well; warmth depends on the weight of the cloth. Polyamide is often added for strength.',
      '<strong>Wool with cashmere or alpaca</strong>: softer and warm, usually at a higher price.',
      '<strong>Cotton gabardine or cotton–polyester</strong>: for trench and rain coats; polyester adds crease resistance and quick drying.',
      '<strong>Polyester or polyamide shells</strong>: for rain jackets, where windproofing and water resistance matter more than breathability.'
    ],
    weight_note: 'You can\'t usually see fabric weight on the label, but in the shop a warm wool coat feels substantial. Online, look for "heavyweight" or "melton", and check reviews for warmth.',
    avoid: [
      '<strong>"Wool blend" with little wool</strong>: check the percentage; a low wool share with acrylic can pill and be less warm.',
      '<strong>Acrylic-rich coats</strong>: affordable and light, but tend to pill where bags and arms rub.',
      '<strong>Waterproof claims without detail</strong>: look for taped seams and a stated rating if you need real rain protection.'
    ]
  },
  puffer: {
    name: 'Puffers & gilets',
    sub: 'The filling decides the warmth',
    ideal: [
      '<strong>Down filling</strong> (often written as e.g. "90% down, 10% feather"): very warm for its weight and packs small.',
      '<strong>Synthetic filling</strong> (usually polyester): stays warmer when damp and is easy to wash, but is usually heavier for the same warmth.',
      '<strong>Polyamide or polyester shells</strong>: light and wind resistant; a water-repellent finish helps protect the filling.'
    ],
    weight_note: 'For down, listings may give <strong>fill power</strong> (higher means loftier, warmer down for its weight) and <strong>fill weight</strong> (how much there is). Both matter: a high fill power with very little filling is not very warm. Responsible Down Standard (RDS) or similar certification covers animal welfare.',
    avoid: [
      '<strong>No filling listed</strong>: you can\'t judge warmth; check the inside label or ask.',
      '<strong>A high feather share</strong>: feathers are heavier and less warm than down.',
      '<strong>Feathers poking through, or uneven baffles</strong>: filling may leak or shift.'
    ]
  },
  jumper: {
    name: 'Jumpers & knitwear',
    sub: 'Including knitted tops and dresses',
    ideal: [
      '<strong>Merino or lambswool</strong>: absorbent and resilient.',
      '<strong>Cashmere</strong>: very soft and warm; tends to pill, especially at first. Denser knits generally wear better.',
      '<strong>Wool + a little polyamide</strong>: the polyamide adds strength, often used in knits that get more wear.',
      '<strong>Cotton</strong>: for spring and summer knits; less warm and can stretch when wet.',
      '<strong>Wool–acrylic or all-acrylic</strong>: affordable and easy to wash; more likely to pill.'
    ],
    weight_note: 'Pilling depends on fibre, yarn and knit. Short, loosely twisted fibres and loose knits pill more. Tightly knitted, smooth yarns usually pill less. "2-ply" means the yarn is twisted from two strands and generally wears better than single-ply. Knitted dresses can stretch with their own weight, so check they spring back.',
    avoid: [
      '<strong>Fluffy, brushed or loosely knitted yarns</strong>: lovely feel, but tend to shed and pill.',
      '<strong>Acrylic-rich blends</strong>: commonly associated with pilling; check the surface.',
      '<strong>Fine knits you can see through</strong>: may need a layer underneath.'
    ]
  },
  shirt: {
    name: 'Shirts & blouses',
    sub: 'Crisp or drapey',
    ideal: [
      '<strong>100% cotton</strong>: poplin, oxford or twill. Crisp, absorbent and easy to iron.',
      '<strong>Cotton + 2–3% elastane</strong>: for fitted shirts.',
      '<strong>Silk</strong>: for blouses; beautiful drape but needs gentle care.',
      '<strong>Lyocell or modal</strong>: soft drape, often easier to care for than silk.',
      '<strong>Cotton–polyester</strong>: crease resistant and quick drying; absorbs less moisture.'
    ],
    weight_note: 'For a white shirt that isn\'t see-through, look for poplin or twill rather than voile. "Two-ply" cotton is denser and generally wears longer.',
    avoid: [
      '<strong>Mostly polyester</strong>: easy care, but sweat shows more and it absorbs less moisture.',
      '<strong>All-viscose shirts</strong>: soft drape, but crease easily and can shrink if washed warm.',
      '<strong>Puckered collars and cuffs</strong>: a sign of weaker construction.'
    ]
  },
  dress: {
    name: 'Dresses & skirts',
    sub: 'Day to evening',
    ideal: [
      '<strong>Cotton or cotton + a little elastane</strong>: for structured day wear.',
      '<strong>Linen or linen–cotton</strong>: cool for summer; creases easily.',
      '<strong>Lyocell, modal or viscose</strong>: soft drape; viscose needs gentler care.',
      '<strong>Wool crepe or wool blends</strong>: for tailored work dresses and skirts.',
      '<strong>Silk</strong>: for slip dresses and evening wear.',
      '<strong>Polyester</strong>: holds pleats and prints well and resists creasing; absorbs less moisture.'
    ],
    weight_note: 'Heavier fabrics with some body usually hang better and are less see-through. A lining (often cupro, viscose or polyester) helps a dress or skirt sit well.',
    avoid: [
      '<strong>All-polyester in hot weather</strong>: can feel warm and clammy.',
      '<strong>Thin viscose jersey</strong>: comfortable, but can stretch out and lose shape.',
      '<strong>Faux leather (PU)</strong>: the coating can crack or peel; check fold lines.'
    ]
  },
  activewear: {
    name: 'Activewear & leggings',
    sub: 'Stretch, sweat and recovery',
    ideal: [
      '<strong>Polyester or polyamide + elastane</strong>: the usual mix; quick-drying and stretchy.',
      '<strong>Merino</strong>: for base layers; absorbs more moisture than other common fibres before it feels wet.',
      '<strong>Cotton + elastane</strong>: comfortable for yoga and lounging; holds sweat and dries slowly.'
    ],
    weight_note: 'For leggings, do a squat test in the changing room or at home: thin fabric can turn see-through when stretched. Flat seams help prevent rubbing.',
    avoid: [
      '<strong>Very thin, shiny fabric</strong>: can go see-through when stretched.',
      '<strong>Hot washes and tumble drying</strong>: wear out elastane faster.',
      '<strong>Fabric that doesn\'t spring back</strong>: will bag at the knees.'
    ]
  },
  swim: {
    name: 'Swimwear',
    sub: 'Built for water',
    ideal: [
      '<strong>Polyamide + elastane</strong> (often 10–25% elastane): soft and very stretchy; the most common mix.',
      '<strong>Polyester + elastane</strong>: often sold as chlorine-resistant; look for that claim on the label.',
      '<strong>Fabrics sold as "chlorine resistant"</strong>: worth it for regular pool swimming.'
    ],
    weight_note: 'Chlorine, sun cream, salt and heat all wear out elastane. Rinsing in cool fresh water after swimming and drying in the shade helps it last. A lined front helps prevent see-through when wet.',
    avoid: [
      '<strong>Cotton swimwear</strong>: soaks up water, sags and dries slowly.',
      '<strong>Thin, unlined fabric</strong>: can turn see-through when wet or stretched.',
      '<strong>Leaving it damp or wrapped up</strong>: shortens its life.'
    ]
  },
  leather: {
    name: 'Shoes, bags & belts',
    sub: 'Leather grades and good alternatives',
    idealTitle: 'Good choices',
    ideal: [
      '<strong>Full-grain leather</strong>: for formal shoes, boots, belts and everyday bags you plan to keep for years. Usually the most durable choice, and it can be polished and repaired.',
      '<strong>Top-grain leather</strong>: smoother and more even, often a little cheaper. Durable, but usually less so than full-grain.',
      '<strong>Canvas, mesh or knit</strong>: for trainers, summer shoes and casual bags. Lighter, cooler and often machine-washable.',
      '<strong>Rubber soles and technical fabrics</strong>: for wet weather, walking and sport. Grip and waterproofing matter more than looks here.',
      '<strong>Non-leather options</strong>: for vegan or lower-budget shoppers, look for a thick, flexible coating on a sturdy backing, or canvas, cork or recycled fabrics. Stitched soles and strong seams matter more than the material name.'
    ],
    weight_note: 'Leather is often the longest-lasting choice for formal shoes, belts and bags, but it is not always the best one. A good canvas trainer or a well-made non-leather bag can beat poor-quality leather. Judge the stitching, sole and hardware as well as the material.',
    extra: `
      <h2 class="mini">Leather words, in plain English</h2>
      <ul class="plain">
        <li><strong>Full-grain</strong>: the hide's outer surface left whole, with natural marks. The strongest and longest-lasting, and it softens and darkens with age. <span class="tag t-exp">General expectation</span></li>
        <li><strong>Top-grain or corrected grain</strong>: the surface is sanded to even it out, then usually finished or coated. Neater and more stain-resistant, usually less durable. <span class="tag t-exp">General expectation</span></li>
        <li><strong>Split and suede</strong>: the lower layers of the hide. Suede is soft but marks and stains more easily. <span class="tag t-exp">General expectation</span></li>
        <li><strong>"Genuine leather"</strong>: means it is real leather, not that it is good leather. It is often used for lower grades, so look for a grade or ask. <span class="tag t-exp">General expectation</span></li>
        <li><strong>Bonded leather</strong>: leather scraps mixed with binders and spread onto a backing. Under the European leather terminology standard, it must contain at least 50% leather fibre by weight. It is much less durable and can peel. <span class="tag t-fact">Standard</span></li>
        <li><strong>Faux or "vegan" leather</strong>: usually a polyurethane (PU) or PVC coating on fabric. It is easy to wipe clean, but the coating can crack. <span class="tag t-exp">General expectation</span></li>
      </ul>
      <h2 class="mini">Reading a shoe label</h2>
      <p>In the UK, shoes must show the main material (at least 80%) of the <strong>upper</strong>, the <strong>lining and sock</strong> and the <strong>outer sole</strong>, in words or small symbols. The four symbols mean leather, coated leather, textile and other. Shops must explain the symbols, and online sellers must too if they use them. <span class="tag t-fact">UK law</span></p>
      <p class="small-note">Bags and belts have no equivalent rule, so check the product description or ask. "Coated leather" on a shoe means leather with a surface coating, which is common and fine, but it creases differently to uncoated leather.</p>
      <p class="small-note">Sources: <a href="https://www.businesscompanion.info/node/459/printable/print" target="_blank" rel="noopener">Business Companion: footwear labelling</a> · <a href="https://www.legislation.gov.uk/uksi/1995/2489/made" target="_blank" rel="noopener">Footwear (Indication of Composition) Labelling Regulations 1995</a> · <a href="https://satra.com/spotlight/article.php?id=512" target="_blank" rel="noopener">SATRA: leather terminology (EN 15987)</a> · <a href="https://en.wikipedia.org/wiki/Bonded_leather" target="_blank" rel="noopener">Bonded leather</a> · <a href="https://www.heddels.com/?p=27353" target="_blank" rel="noopener">Heddels: leather grades</a>. Grade names like "full-grain" and "top-grain" are trade terms, not legal definitions, so their use varies between brands.</p>`,
    avoid: [
      '<strong>"Genuine leather" with no other detail</strong>: often a lower grade; check the price and feel.',
      '<strong>Bonded leather</strong>: cheaper, but can peel within a few years.',
      '<strong>Glued-only soles on expensive shoes</strong>: a stitched sole (such as Goodyear-welted or Blake-stitched) can usually be replaced.',
      '<strong>Thin coatings that crease sharply when bent</strong>: likely to crack, whether leather or faux.'
    ]
  }
};

// ---------- CAPSULE WARDROBE ----------
// Pieces are for everyone unless marked for: 'women' or for: 'men'.
// The Wardrobe lets people show everything, or only the pieces for them.
// Shoes, bags and belts are included with balanced notes on leather and alternatives.
const CAPSULE = {
  foundation: {
    intro: 'Year-round pieces that work in every season. Build these first, then add seasonal layers.',
    categories: [
      {
        name: 'Tops',
        items: [
          { name: 'White cotton t-shirt', essential: true, desc: 'Plain crew or v-neck. Two if budget allows.', spec: '100% cotton, or cotton with a little elastane. Heavier jersey (around 180gsm+) lasts longer.' },
          { name: 'Dark cotton t-shirt', essential: true, desc: 'Black, navy or grey: the other half of the pair.', spec: '100% cotton, or cotton with a little elastane.' },
          { name: 'White or pale blue cotton shirt', essential: true, desc: 'Worn open as a layer or buttoned under a jacket.', spec: '100% cotton poplin or oxford. Two-ply if possible.' },
          { name: 'Polo shirt', essential: false, desc: 'Smarter than a tee, easier than a shirt.', spec: 'Cotton piqué, or cotton with some polyester for easier care.' },
          { name: 'Striped long-sleeve top', essential: false, desc: 'Heavy enough to wear on its own.', spec: '100% cotton, mid-weight jersey.' },
          { name: 'Blouse', essential: false, for: 'women', desc: 'A soft, drapey top for work or evenings.', spec: 'Silk, viscose, lyocell or a cotton voile. Polyester is easier to care for but absorbs less moisture.' },
          { name: 'Silk or lyocell camisole', essential: false, for: 'women', desc: 'Under jackets and knits, or alone with trousers.', spec: '100% silk, or lyocell for easier care.' }
        ]
      },
      {
        name: 'Bottoms',
        items: [
          { name: 'Dark indigo jeans', essential: true, desc: 'Straight or slim. Dress them up with a jacket or down with a tee.', spec: '98–99% cotton with 1–2% elastane, or 100% cotton for a classic rigid feel.' },
          { name: 'Tailored trousers', essential: true, desc: 'Black, navy or grey. The smart option for work and occasions.', spec: 'Wool or wool-rich blend, or cotton with a little elastane in a firm weave.' },
          { name: 'Chinos or casual trousers', essential: false, desc: 'Stone, khaki or navy. Between jeans and tailoring.', spec: 'Cotton twill, with up to about 3% elastane for comfort.' }
        ]
      },
      {
        name: 'Tailoring',
        items: [
          { name: 'Navy or dark blazer', essential: true, desc: 'Single-breasted. Lifts jeans, chinos or tailored trousers.', spec: 'Wool or a wool-rich blend. A cupro or viscose lining absorbs more moisture than polyester. Half-canvas construction if possible.' },
          { name: 'Suit', essential: false, desc: 'For interviews, weddings and formal work. The jacket can double as a blazer.', spec: 'Wool or wool-rich blend; a mid-weight wool works across most seasons.' },
          { name: 'Tie', essential: false, for: 'men', desc: 'One plain or subtly patterned tie for interviews and formal events.', spec: 'Silk or wool, with an interlining that lets it spring back after knotting.' }
        ]
      },
      {
        name: 'Dresses',
        items: [
          { name: 'Shirt dress', essential: false, for: 'women', desc: 'Belted, layered over jeans or worn alone.', spec: 'Cotton poplin or sateen, possibly with a little elastane.' }
        ]
      },
      {
        name: 'Underwear & basics',
        items: [
          { name: 'Boxers or briefs', essential: true, for: 'men', desc: 'Comfortable, absorbent basics you replace regularly.', spec: 'Mostly cotton, or modal/lyocell with a little elastane for softness and stretch. A soft, covered waistband lasts longer.' },
          { name: 'Knickers or briefs', essential: true, for: 'women', desc: 'Comfortable, absorbent basics you replace regularly.', spec: 'A cotton gusset is usual; the rest cotton, or modal/lyocell with a little elastane.' },
          { name: 'Vest or undershirt', essential: false, for: 'men', desc: 'Worn under shirts to absorb sweat and keep shirts cleaner.', spec: 'Cotton or merino. Fine cotton rib is common.' },
          { name: 'Everyday socks', essential: true, desc: 'A small set in one or two colours, so they pair easily.', spec: 'Cotton or wool with some polyamide for strength, plus a little elastane.' },
          { name: 'Everyday bra', essential: false, for: 'women', desc: 'A smooth one that works under t-shirts.', spec: 'Polyamide or polyester with elastane for support, or cotton for softness.' }
        ]
      },
      {
        name: 'Shoes',
        items: [
          { name: 'Everyday trainers', essential: true, desc: 'Clean, simple and comfortable for daily wear.', spec: 'Leather uppers usually last longer and are easy to wipe clean; canvas or knit uppers are lighter and cooler. Check the sole is stitched or firmly bonded.' },
          { name: 'Derby, Oxford or loafer shoes', essential: true, for: 'men', desc: 'For work, interviews and occasions. Black or dark brown goes with most suits.', spec: 'Full-grain leather lasts longest and can be polished and resoled. Look for a stitched sole if your budget allows. Good non-leather versions exist for vegan shoppers.' },
          { name: 'Smart shoes', essential: true, for: 'women', desc: 'Loafers, low heels or smart flats for work and occasions.', spec: 'Full-grain leather lasts longest and can be repaired. Check heel tips and soles can be replaced. Good non-leather versions exist for vegan shoppers.' },
          { name: 'Ankle boots', essential: false, desc: 'Chelsea, desert or lace-up. Work with jeans and trousers.', spec: 'Full-grain leather or suede (suede marks more easily). Rubber soles grip better in the wet than leather soles.' },
          { name: 'Ballet flats', essential: false, for: 'women', desc: 'For tailored looks and warmer days.', spec: 'Soft leather, or a well-made non-leather alternative. Check the sole is not paper-thin.' }
        ]
      },
      {
        name: 'Bags & accessories',
        items: [
          { name: 'Everyday bag', essential: true, desc: 'A backpack, tote, crossbody or messenger you use most days.', spec: 'Full- or top-grain leather lasts longest for a structured bag. Waxed canvas, heavy canvas or nylon is lighter and better in the rain. Check the stitching and strap fixings.' },
          { name: 'Belt', essential: true, desc: 'A plain belt in black or brown to match your shoes.', spec: 'Full-grain leather lasts longest; avoid bonded leather, which can peel at the edges. Canvas or webbing belts suit casual wear.' },
          { name: 'Small wallet or card holder', essential: false, desc: 'Slim enough for a pocket.', spec: 'Full-grain leather lasts longest and can be resoled or repaired. Canvas or other non-leather options suit casual wear, vegan shoppers or a lower budget.' }
        ]
      }
    ]
  },

  spring: {
    intro: 'Lighter layers over your foundation pieces, and a jacket for changeable weather.',
    categories: [
      {
        name: 'Tops & knits',
        items: [
          { name: 'Light cotton or linen shirt', essential: true, desc: 'White, blue or a soft stripe. Open or buttoned.', spec: '100% cotton, or a cotton–linen blend.' },
          { name: 'Fine merino crew jumper', essential: true, desc: 'For cool mornings. Navy, grey or cream.', spec: '100% merino wool, fine knit.' },
          { name: 'Light cardigan or knitted polo', essential: false, desc: 'An easy layer to throw on.', spec: 'Cotton, merino or a wool-rich blend.' }
        ]
      },
      {
        name: 'Bottoms',
        items: [
          { name: 'Lighter-wash jeans or chinos', essential: false, desc: 'A lighter colour for spring.', spec: 'As your foundation jeans or chinos.' },
          { name: 'Midi skirt', essential: false, for: 'women', desc: 'With knits, or with a shirt.', spec: 'Cotton, linen or a wool blend.' }
        ]
      },
      {
        name: 'Outerwear',
        items: [
          { name: 'Trench coat or mac', essential: true, desc: 'Knee or mid-thigh length, in stone, beige or navy.', spec: 'Cotton gabardine, or cotton–polyester for water resistance and fewer creases.' },
          { name: 'Light jacket', essential: false, desc: 'Chore jacket, denim jacket or light blazer for days a coat is too much.', spec: 'Cotton twill or canvas, light wool, or a cotton blend.' },
          { name: 'Overshirt', essential: false, for: 'men', desc: 'A heavier shirt worn open over a tee or buttoned as a light jacket.', spec: 'Cotton twill, corduroy, wool or a wool blend.' }
        ]
      }
    ]
  },

  summer: {
    intro: 'Breathable fibres such as linen and cotton, lighter colours and simple shapes.',
    categories: [
      {
        name: 'Tops',
        items: [
          { name: 'Linen or cotton shirt', essential: true, desc: 'Short or long sleeve. Loose enough to stay cool.', spec: '100% linen, or a linen–cotton blend.' },
          { name: 'Light cotton t-shirt or vest', essential: true, desc: 'On its own or under linen.', spec: '100% cotton, or cotton with a little elastane.' },
          { name: 'Short-sleeve shirt', essential: false, for: 'men', desc: 'Camp-collar or button-down, worn untucked in hot weather.', spec: 'Linen, cotton or a linen–cotton blend.' },
          { name: 'Silk or lyocell top', essential: false, for: 'women', desc: 'With trousers or under an open shirt.', spec: '100% silk or lyocell.' }
        ]
      },
      {
        name: 'Bottoms',
        items: [
          { name: 'Linen trousers', essential: true, desc: 'The summer trouser. Cream, beige or navy.', spec: '100% linen, or a linen–cotton blend.' },
          { name: 'Shorts', essential: true, desc: 'Tailored or chino style, mid-thigh to knee length.', spec: 'Cotton twill, linen, or a cotton–linen blend.' }
        ]
      },
      {
        name: 'Dresses',
        items: [
          { name: 'Linen or cotton dress', essential: false, for: 'women', desc: 'Shirt dress, slip or A-line.', spec: '100% linen, cotton, or a linen–viscose blend.' }
        ]
      },
      {
        name: 'Swimwear',
        items: [
          { name: 'Swim shorts', essential: false, for: 'men', desc: 'Quick-drying shorts for the pool, beach or holiday.', spec: 'Usually 100% polyester or polyamide, sometimes with a little elastane. A mesh lining and a drawstring waist are common.' },
          { name: 'Swimsuit or bikini', essential: false, for: 'women', desc: 'For swimming and holidays.', spec: 'Polyamide or polyester with elastane (often 10–25%). Polyester-rich fabrics are often sold as chlorine-resistant. A lined front helps stop it turning see-through when wet.' }
        ]
      },
      {
        name: 'Shoes & bags',
        items: [
          { name: 'Sandals', essential: false, desc: 'Leather sandals, slides or sports sandals.', spec: 'Leather straps soften and mould with wear; rubber or synthetic straps suit water and the beach.' },
          { name: 'Canvas shoes or espadrilles', essential: false, desc: 'Light and breathable for hot days.', spec: 'Cotton canvas or linen uppers. Jute soles wear quickly and dislike getting wet.' },
          { name: 'Tote or beach bag', essential: false, desc: 'For shopping, the beach and travel.', spec: 'Heavy cotton canvas, straw or raffia. Leather is not needed here.' }
        ]
      }
    ]
  },

  autumn: {
    intro: 'Layering season. Warmer fibres come back over your foundation pieces.',
    categories: [
      {
        name: 'Knitwear',
        items: [
          { name: 'Merino or cashmere crew jumper', essential: true, desc: 'Camel, navy, grey or cream.', spec: '100% merino, cashmere, or a wool–cashmere blend.' },
          { name: 'Chunky or cable-knit jumper', essential: true, desc: 'For weekends and walks.', spec: 'Wool or lambswool. A little polyamide adds strength.' },
          { name: 'Fine roll-neck', essential: false, desc: 'Under a blazer or coat.', spec: '100% merino wool, fine knit.' },
          { name: 'Cardigan', essential: false, desc: 'Instead of a jacket on milder days.', spec: 'Wool, cotton or a wool-rich blend.' },
          { name: 'Quarter-zip or knitted polo', essential: false, for: 'men', desc: 'Smart-casual over a shirt or tee.', spec: 'Merino, lambswool or cotton.' },
          { name: 'Knitted dress', essential: false, for: 'women', desc: 'With boots and tights in the colder months.', spec: 'Wool-rich or merino. Check it springs back after stretching, as heavy knits can drop.' }
        ]
      },
      {
        name: 'Bottoms',
        items: [
          { name: 'Wool or flannel trousers', essential: true, desc: 'Warmer than summer tailoring. Charcoal, brown or navy.', spec: 'Wool flannel, or a wool-rich blend.' },
          { name: 'Corduroy trousers', essential: false, desc: 'A softer, warmer alternative to chinos.', spec: 'Cotton corduroy, possibly with a little elastane.' }
        ]
      },
      {
        name: 'Outerwear',
        items: [
          { name: 'Wool jacket or short coat', essential: true, desc: 'Between a trench and a winter coat. Camel, brown or grey.', spec: 'Wool-rich (around 70%+), ideally with polyamide or cashmere.' },
          { name: 'Leather or suede jacket', essential: false, desc: 'Biker, bomber or overshirt style.', spec: 'Full-grain leather generally lasts longest. Faux leather is cheaper but its coating can crack with wear.' },
          { name: 'Trench or mac (again)', essential: false, desc: 'Layered over knits.', spec: 'See spring.' }
        ]
      }
    ]
  },

  winter: {
    intro: 'Material quality shows most in winter. A good coat can last many years.',
    categories: [
      {
        name: 'Knitwear & layers',
        items: [
          { name: 'Heavy roll-neck or crew jumper', essential: true, desc: 'Cream, navy, grey or black.', spec: 'Wool, lambswool or wool–cashmere. Denser, 2-ply knits wear better.' },
          { name: 'Flannel or brushed-cotton shirt', essential: false, desc: 'A warm shirt on its own or under a jumper.', spec: '100% cotton flannel, or a wool blend.' },
          { name: 'Thermal base layer', essential: true, desc: 'Worn under shirts and knits for warmth without bulk.', spec: '100% merino wool, or a synthetic thermal fabric.' },
          { name: 'Wool tights or leggings', essential: false, for: 'women', desc: 'Under skirts, dresses or trousers in deep cold.', spec: 'Merino or a wool blend with some polyamide and elastane.' }
        ]
      },
      {
        name: 'Outerwear',
        items: [
          { name: 'Wool overcoat', essential: true, desc: 'Mid-thigh to knee length or longer. Navy, charcoal, camel or black.', spec: 'Around 70% wool or more; 100% wool or wool–cashmere is warmest. A heavy, dense cloth is a good sign. A cupro or viscose lining absorbs more moisture than polyester.' },
          { name: 'Puffer or padded jacket', essential: false, desc: 'For very cold or wet days and weekends.', spec: 'Down for warmth for its weight, or synthetic filling for damp weather and easy washing. Check the filling, fill power and fill weight.' },
          { name: 'Gilet', essential: false, desc: 'Extra warmth under a coat or over a knit.', spec: 'Down or synthetic filling in a polyamide or polyester shell.' }
        ]
      },
      {
        name: 'Bottoms',
        items: [
          { name: 'Heavier wool trousers', essential: true, desc: 'A winter version of your tailored trousers.', spec: 'Wool flannel, or a wool-rich blend.' },
          { name: 'Heavier jeans', essential: false, desc: 'Heavier denim than summer.', spec: 'Mostly cotton; 12oz or more if the weight is given.' }
        ]
      },
      {
        name: 'Hats, scarves & gloves',
        items: [
          { name: 'Wool or cashmere scarf', essential: true, desc: 'Does a lot of the work in keeping you warm.', spec: '100% wool or cashmere. Acrylic blends are cheaper but more likely to pill.' },
          { name: 'Gloves', essential: true, desc: 'Lined for warmth.', spec: 'Wool or leather, with a wool or cashmere lining.' },
          { name: 'Beanie or hat', essential: false, desc: 'Plain and warm.', spec: 'Wool, or wool with a little cashmere or polyamide.' }
        ]
      },
      {
        name: 'Shoes & bags',
        items: [
          { name: 'Weatherproof boots', essential: true, desc: 'For rain, slush and cold pavements.', spec: 'Waterproof leather or a technical waterproof upper, with a grippy rubber sole. Look for sealed seams or a waterproof lining.' },
          { name: 'Gym or sports bag', essential: false, desc: 'For the gym, swimming and travel.', spec: 'Polyester or nylon: light, easy to wipe and quick to dry. Leather is not a good choice for damp kit.' }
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
    summary: 'The fibre that needs the least washing. Many people find airing between wears is often enough.',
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
      'Store with cedar blocks or lavender to deter moths (mothballs work but leave a strong smell).',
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
