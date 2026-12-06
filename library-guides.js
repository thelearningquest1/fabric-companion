// ============================================
// THE FABRIC COMPANION — Library guides
// Certifications, finishes & treatments, sustainability, fabric
// construction & quality, and what the law says a label must show.
//
// HOW THE CONTENT IS ORGANISED
// Every card keeps three kinds of statement apart, shown as tags:
//   fact   = Established: what a scheme or rule officially says (sourced).
//   expect = General expectation: usually true, but not guaranteed.
//   cant   = What it can't tell you: limits of the label or claim.
// Optional: tip (what to do), unverified (things we could not confirm),
// sources (keys from GUIDE_SOURCES, shown as links under the card).
//
// RULES FOR EDITING
// - Never present a fibre or a scheme as simply good or bad.
// - Only add a "fact" if a source below supports it. Otherwise make it
//   an "expect", or leave it out.
// - Keep examples relevant to everyone (menswear and womenswear).
// - Text is written by us, so it may contain simple HTML (<strong>).
//
// This file adds its own "Guides" chip to the Library. It needs app.js
// to load first (it uses showSub and esc from there).
// Sources checked December 2026.
// ============================================

const GUIDE_SOURCES = {
  oekoS100: { label: 'OEKO-TEX: STANDARD 100', url: 'https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100/' },
  oekoMIG: { label: 'OEKO-TEX: MADE IN GREEN', url: 'https://www.oeko-tex.com/en/our-standards/oeko-tex-made-in-green/' },
  oekoCheck: { label: 'OEKO-TEX Label Check', url: 'https://www.oeko-tex.com/en/label-check/' },
  gots: { label: 'GOTS: label grades', url: 'https://global-standards.org/resources/labelling' },
  teStandards: { label: 'Textile Exchange: our standards', url: 'https://textileexchange.org/Standards/' },
  teRecycled: { label: 'Textile Exchange: RCS and GRS', url: 'https://textileexchange.org/standards/recycled-claim-standard-global-recycled-standard/' },
  teRWS: { label: 'Textile Exchange: RWS quick guide', url: 'https://textileexchange.org/app/uploads/2021/07/2019-RWS-Quick_Guide.pdf' },
  teRDS: { label: 'Textile Exchange: Responsible Down Standard', url: 'https://textileexchange.org/glossary/responsible-down-standard-rds' },
  teMarket: { label: 'Textile Exchange: Materials Market Report 2025', url: 'https://www.textileexchange.org/resources/materials-market-report-2025/' },
  bluesign: { label: 'bluesign: FAQ', url: 'https://bluesign.com/en/faq' },
  fairtrade: { label: 'Fairtrade: guide to Fairtrade labelling', url: 'https://www.fairtrade.net/us-en/news/your-guide-to-fairtrade-labeling.html' },
  ethicalLabels: { label: 'Ethical Consumer: clothing labels', url: 'https://www.ethicalconsumer.org/fashion-clothing/labelling' },
  betterCotton: { label: 'Better Cotton: mass balance', url: 'https://bettercotton.org/massbalance' },
  fsc: { label: 'FSC UK: forest-friendly fashion', url: 'https://uk.fsc.org/newsfeed/forest-friendly-fashion-are-mmcfs-sustainable' },
  euEcolabel: { label: 'European Commission: EU Ecolabel, clothing and textiles', url: 'https://environment.ec.europa.eu/topics/circular-economy-topics/eu-ecolabel/product-groups-and-criteria/clothing-and-textiles_en' },
  gao: { label: 'US GAO: Formaldehyde in Textiles (2010)', url: 'https://www.gao.gov/products/GAO-10-875' },
  pfhxa: { label: 'LGFL: what REACH already bans on PFAS', url: 'https://lgfashionlabs.com/pfas-fashion-reach-restriction' },
  rei: { label: 'REI: caring for water-repellent (DWR) finishes', url: 'https://www.rei.com/learn/expert-advice/rainwear-dwr.html' },
  silver: { label: 'Phys.org: anti-odour clothing study (2016)', url: 'https://phys.org/news/2016-03-impact-anti-odor-environment.html' },
  nightwear: { label: 'Business Companion: new nightwear', url: 'https://businesscompanion.info/en/quick-guides/product-safety/new-nightwear' },
  woolmark: { label: 'Woolmark: machine-washable wool', url: 'https://www.woolmark.com/industry/product-development/processing-innovations/machine-washable-wool/' },
  sanforized: { label: 'Wikipedia: Sanforization', url: 'https://en.wikipedia.org/wiki/Sanforization' },
  mercerised: { label: 'Wikipedia: Mercerisation', url: 'https://en.wikipedia.org/wiki/Mercerisation' },
  azo: { label: 'legislation.gov.uk: REACH Annex XVII, azocolourants test methods', url: 'https://legislation.gov.uk/eur/2006/1907/annex/XVII/appendix/10/2020-01-31?view=plain' },
  wrap: { label: 'University of Essex: Love Your Clothes (citing WRAP)', url: 'https://www.essex.ac.uk/blog/posts/2022/10/04/love-your-clothes-sustainable-fashion' },
  emf: { label: 'Ellen MacArthur Foundation: fashion', url: 'https://www.ellenmacarthurfoundation.org/topics/fashion/action' },
  kcl: { label: "King's College London: natural fibres shed too", url: 'https://www.kcl.ac.uk/news/laundry-cycle-demo-reveals-extensive-textile-fibre-shedding' },
  conversation: { label: 'The Conversation: UK laundry and microfibres', url: 'https://theconversation.com/uk-laundry-releases-microfibres-weighing-the-equivalent-of-1-500-buses-each-year-199712' },
  cma: { label: 'UK CMA: green claims guide for fashion', url: 'https://greenclaims.campaign.gov.uk/fashion-guide/' },
  empco: { label: 'Mayer Brown: EU Empowering Consumers Directive', url: 'https://www.mayerbrown.com/en/insights/publications/2026/10/the-eu-directive-on-empowering-consumers-for-the-green-transition-two-years-on-what-it-requires-and-where-the-member-states-stand' },
  govLabel: { label: 'GOV.UK: textile labelling', url: 'https://www.gov.uk/guidance/textile-labelling' },
  bizLabel: { label: 'Business Companion: labelling of textiles', url: 'https://www.businesscompanion.info/en/quick-guides/goods/labelling-of-textiles' },
  ukft: { label: 'UKFT: labelling', url: 'https://ukft.org/resources/labelling/' },
  britannica: { label: 'Britannica: production of fabric', url: 'https://www.britannica.com/topic/textile/Production-of-fabric' },
  twill: { label: 'Wikipedia: Twill', url: 'https://en.wikipedia.org/wiki/Twill' }
};

const LIBRARY_GUIDES = [
  // =====================================================
  {
    id: 'certs',
    title: 'Certifications & labels',
    intro: 'A certification tells you that someone independent checked one specific thing. Each scheme checks something different, so knowing which one you are looking at matters more than how many logos a garment has.',
    cards: [
      {
        title: 'How to read any certification',
        sub: 'Four questions that work for every logo',
        fact: [
          'Most schemes certify <strong>one thing</strong>: harmful substances, organic content, recycled content, animal welfare or working conditions. Very few cover all of them.',
          'Some marks certify a <strong>product</strong>; others certify a <strong>company</strong> and its efforts (for example Fair Wear and the WFTO mark). A company mark does not mean that this garment was checked.',
          'Some schemes use <strong>mass balance</strong>: the brand buys an equivalent volume of certified material, but that material may not be physically in your garment.'
        ],
        expect: [
          'Genuine schemes have a name, a certificate or licence number, and a public way to check it.'
        ],
        cant: [
          'A word such as "organic", "responsible" or "fair" on its own, without a named scheme, tells you nothing that has been independently checked.',
          'No certification tells you how well the garment is sewn or how long it will last.'
        ],
        tip: 'Ask four things: <strong>Which scheme? What does it check? Does it cover the whole garment or one part? Can I look up the number?</strong>',
        sources: ['ethicalLabels', 'betterCotton', 'cma']
      },
      {
        title: 'OEKO-TEX STANDARD 100',
        sub: 'Tested for harmful substances',
        fact: [
          'The product has been tested for harmful substances. OEKO-TEX says every thread, button and accessory is tested.',
          'Limits are stricter the closer the item is to skin, with four product classes: babies (strictest), items worn next to skin, items not worn next to skin (such as jackets), and home textiles.',
          'You can check a label by scanning its QR code or entering the certificate number in the OEKO-TEX Label Check.'
        ],
        expect: [
          'Useful if you have sensitive skin, or for anything worn next to skin such as underwear, shirts, T-shirts and baby clothes.'
        ],
        cant: [
          'It is not an organic, environmental or working-conditions label. It is about what is left in the finished product, not how it was made.'
        ],
        sources: ['oekoS100', 'oekoCheck']
      },
      {
        title: 'OEKO-TEX MADE IN GREEN',
        sub: 'Product safety plus how and where it was made',
        fact: [
          'Covers four areas: the product is tested for harmful substances; chemical management and wastewater are checked; social responsibility (pay, reasonable hours, workplace safety) is checked; and a product ID or QR code shows the facilities and countries involved.'
        ],
        expect: [
          'Gives a broader picture than STANDARD 100 alone, because it adds the factories.'
        ],
        cant: [
          'It does not say the fibre is organic or recycled.'
        ],
        tip: 'Scan the label: it should show where the garment was made.',
        sources: ['oekoMIG', 'oekoCheck']
      },
      {
        title: 'GOTS (Global Organic Textile Standard)',
        sub: 'Organic fibre, plus chemicals and social rules',
        fact: [
          '<strong>"Organic"</strong> label: at least 95% certified organic fibre.',
          '<strong>"Made with x% organic materials"</strong>: 70–94% certified organic fibre.',
          'GOTS also sets criteria for chemical inputs in processing, and human-rights and social requirements.'
        ],
        expect: [
          'One of the more comprehensive labels you are likely to see on cotton basics, from T-shirts and shirts to underwear and nightwear.'
        ],
        cant: [
          'Organic describes how the fibre was grown. It does not by itself make a garment softer, stronger or longer-lasting.',
          '"Made with organic" can mean up to 30% of the fibre is not organic: read the percentage.'
        ],
        sources: ['gots', 'ethicalLabels']
      },
      {
        title: 'OCS (Organic Content Standard)',
        sub: 'Tracks organic fibre, and only that',
        fact: [
          'A Textile Exchange standard aimed at increasing organic agricultural production. Like the other Textile Exchange standards, it builds on a system for verifying that certified raw material is in the final product.'
        ],
        cant: [
          'Unlike GOTS, it is not presented as covering processing chemicals or working conditions.',
          'It may cover only part of a blend: check how much of the fibre is organic.'
        ],
        unverified: 'Textile Exchange is replacing its standards with a single Materials Matter Standard (effective 31 December 2026, mandatory from 31 December 2027). Existing labels can still be used until then. We have not yet seen how the new label will look on garments.',
        sources: ['teStandards']
      },
      {
        title: 'GRS and RCS (recycled content)',
        sub: 'Global Recycled Standard and Recycled Claim Standard',
        fact: [
          'Both verify recycled material and track it through the supply chain.',
          'GRS adds requirements for social and environmental processing, and chemical restrictions. RCS covers the recycled content only.'
        ],
        expect: [
          'Most often seen on recycled polyester and polyamide (nylon), in everything from fleeces and puffer jackets to swimwear, activewear and linings.'
        ],
        cant: [
          '"Recycled" does not say what it was recycled from. Most recycled polyester is made from plastic bottles, not old clothes (see Sustainability).',
          'It does not say how much of the garment is recycled unless the label states a percentage.'
        ],
        unverified: 'We could not confirm the minimum recycled percentage each standard requires from the official pages, so we do not quote one here.',
        sources: ['teRecycled', 'teStandards', 'teMarket']
      },
      {
        title: 'RWS and RDS (wool and down)',
        sub: 'Animal welfare standards',
        fact: [
          '<strong>Responsible Wool Standard</strong>: farms are assessed on animal welfare, land management and social requirements. Mulesing is prohibited. Only products with 100% certified wool may carry the RWS logo.',
          '<strong>Responsible Down Standard</strong>: prohibits force-feeding and live-plucking of ducks and geese.',
          'Sister standards exist for mohair (RMS) and alpaca (RAS).'
        ],
        expect: [
          'Relevant for knitwear, suits and coats (wool) and padded jackets and duvets (down).'
        ],
        cant: [
          'Welfare standards do not tell you about the quality, warmth or durability of the wool or down.',
          'Some people object to any use of animal fibres; a welfare standard is not the same as "cruelty-free".'
        ],
        sources: ['teRWS', 'teRDS', 'teStandards']
      },
      {
        title: 'bluesign',
        sub: 'Chemicals and resources in production',
        fact: [
          'Means the product was made through processes assessed against bluesign criteria: chemicals are assessed before use, there are criteria for water, energy and chemical use, and production sites are visited at least every three years.',
          'bluesign does not make "free of" claims. Only a defined share of a product\'s textiles and accessories must be certified.'
        ],
        expect: [
          'Common on outdoor and sports clothing for men and women.'
        ],
        cant: [
          'It does not mean the garment is free of any particular substance, such as PFAS.',
          'It does not cover the fibre\'s origin (organic, recycled) or animal welfare.'
        ],
        tip: 'Each label carries a QR code linking to verification details.',
        sources: ['bluesign']
      },
      {
        title: 'Fairtrade cotton',
        sub: 'Farmers paid on Fairtrade terms',
        fact: [
          'The Fairtrade Cotton Mark means the raw cotton was fairly produced, traded and traceable through production. Blends can only carry it if all of their cotton is Fairtrade.',
          'Farmers benefit from the Fairtrade Minimum Price and Fairtrade Premium.',
          'A Fairtrade mark with an <strong>arrow</strong> means the company sourced Fairtrade cotton through mass balance: it may not be physically in this garment.',
          'A separate Fairtrade Textile Production mark covers factories and mills.'
        ],
        cant: [
          'The cotton mark on its own is about farmers. It does not certify the factory that sewed the garment.'
        ],
        sources: ['fairtrade', 'ethicalLabels']
      },
      {
        title: 'Better Cotton',
        sub: 'Supports farmers, but uses mass balance',
        fact: [
          'The logo does <strong>not</strong> mean the product is made of physically traceable Better Cotton. Under mass balance, Better Cotton can be mixed with conventional cotton, as long as the brand sources an equivalent volume.',
          'Brands start by sourcing at least 10% of their cotton as Better Cotton, with a plan to reach at least 50% within five years.'
        ],
        cant: [
          'You cannot tell from the logo how much, if any, Better Cotton is in this garment.'
        ],
        sources: ['betterCotton']
      },
      {
        title: 'FSC on viscose, modal and lyocell',
        sub: 'Where the wood came from',
        fact: [
          'Viscose, modal and lyocell are made from wood pulp. An FSC label means the wood came from forests managed to FSC social and environmental standards, aimed at preventing deforestation.'
        ],
        cant: [
          'It is about the forest. It does not tell you how the pulp was turned into fibre: viscose and lyocell use very different chemical processes.'
        ],
        unverified: 'The FSC page does not say whether processing chemicals are covered, so we treat them as not covered.',
        sources: ['fsc']
      },
      {
        title: 'EU Ecolabel',
        sub: 'The EU\'s official environmental label',
        fact: [
          'The European Commission says the textile Ecolabel stands for more sustainable fibre production, a durable product, a less polluting production process and strict restrictions on hazardous substances.'
        ],
        expect: [
          'One of the few labels that includes durability. It is less common on clothing than the labels above.'
        ],
        cant: [
          'It does not cover animal welfare or, on its own, tell you where the garment was made.'
        ],
        sources: ['euEcolabel']
      }
    ]
  },

  // =====================================================
  {
    id: 'finishes',
    title: 'Finishes & treatments',
    intro: 'Most fabrics are treated after they are woven or knitted, to change how they look, feel or behave. Finishes are rarely listed on the label, so it helps to know the words that hint at them.',
    cards: [
      {
        title: 'Easy-iron, non-iron and wrinkle-free',
        sub: 'Common on cotton shirts, chinos and blouses',
        fact: [
          'Manufacturers can use formaldehyde-based finishes to make textiles, most often cotton, resist creasing.',
          'A 2010 US government (GAO) study of 180 textile items found formaldehyde levels generally appeared low, but noted that allergic contact dermatitis from formaldehyde is a health issue for some people.'
        ],
        expect: [
          'Easier care and a smarter look straight from the wash. The finish can make cotton feel a little stiffer and less absorbent.',
          'Washing new clothes before wearing is a sensible, low-effort habit, especially for anything worn next to skin.'
        ],
        cant: [
          'Labels do not have to say which chemicals were used for an easy-care finish.'
        ],
        tip: 'If you have sensitive skin, look for an OEKO-TEX STANDARD 100 label on non-iron shirts and blouses.',
        sources: ['gao', 'oekoS100']
      },
      {
        title: 'Water-repellent (DWR) finishes and PFAS',
        sub: 'Rain jackets, trench coats, ski wear, outdoor trousers',
        fact: [
          'A durable water-repellent (DWR) finish makes water bead and roll off. It wears down with dirt, body oils and rubbing, first at cuffs and collars.',
          'Some water repellents have used PFAS ("forever chemicals"). In the EU, a restriction on PFHxA and related substances applies to clothing for the general public from <strong>10 October 2026</strong>. Stock already on the market before then does not have to be withdrawn.',
          'A wider EU restriction on all PFAS is still being assessed and is not yet law.'
        ],
        expect: [
          '"PFC-free" or "PFAS-free" repellents are now widely used. They are generally good at repelling water, but may wear off sooner and need refreshing more often.'
        ],
        cant: [
          '"Water-repellent" is not the same as "waterproof". A label rarely tells you which chemistry was used.'
        ],
        tip: 'Wash with a technical cleaner, then tumble dry low to medium for about 20 minutes to reactivate the finish (if the care label allows). If water still soaks in, use a wash-in or spray-on reproofer.',
        unverified: 'The EU dates come from a specialist summary of Regulation (EU) 2024/2462, not the regulation text itself.',
        sources: ['pfhxa', 'rei']
      },
      {
        title: 'Anti-odour and antibacterial',
        sub: 'Sports tops, socks, base layers, gym leggings',
        fact: [
          'A 2016 study (Environmental Science & Technology) found silver from anti-odour athletic shirts washes out in small amounts, and the shirts kept working with little silver left. Silver left in the fabric can leach out over time in landfill.'
        ],
        expect: [
          'Can reduce smell between washes. Wool, especially merino, is often chosen for the same reason without an added finish.'
        ],
        cant: [
          'The label rarely names the treatment (silver, other biocides) or the amount used.'
        ],
        sources: ['silver']
      },
      {
        title: 'Flame retardants and nightwear',
        sub: 'Mostly about children\'s nightwear',
        fact: [
          'In the UK, children\'s nightwear (under 13) must meet flammability rules (BS 5722). Pyjamas, cotton terry bathrobes and very small baby garments are exempt from the test but must be labelled.',
          'Adult nightwear must carry either a red "KEEP AWAY FROM FIRE" label or a "LOW FLAMMABILITY TO BS 5722" label.',
          'Flame-retardant treated nightwear must say "DO NOT WASH AT MORE THAN 50°C. CHECK SUITABILITY OF WASHING AGENT".'
        ],
        cant: [
          'A "KEEP AWAY FROM FIRE" label does not mean a garment is dangerous; it means it has not been shown to meet the low-flammability test.'
        ],
        sources: ['nightwear']
      },
      {
        title: 'Machine-washable wool ("superwash")',
        sub: 'Knitwear, base layers, socks',
        fact: [
          'Wool naturally felts and shrinks because of tiny scales on each fibre. Shrink-resist treatments smooth or coat those scales. A common method (Hercosett) uses a chlorine treatment followed by a thin polymer resin coating. Chlorine-free alternatives are being developed.'
        ],
        expect: [
          'Much easier to wash. Some people find treated wool feels slightly smoother or less "woolly".'
        ],
        cant: [
          'Labels usually say "machine washable" but not which treatment was used.'
        ],
        tip: 'Machine-washable still means the wool cycle and a wool detergent. See Care.',
        sources: ['woolmark']
      },
      {
        title: 'Pre-shrunk and "sanforised"',
        sub: 'Denim, chinos, shirting, workwear',
        fact: [
          'Sanforising pre-shrinks woven fabric before it is cut, by moistening it and compressing it through a machine, so the garment shrinks less after washing. Treated cloth may be labelled with a shrinkage figure, for example under 1%.'
        ],
        expect: [
          'Fewer surprises after the first wash. "Raw" or "unsanforised" denim is the opposite: expect it to shrink, and size for that.'
        ],
        sources: ['sanforized']
      },
      {
        title: 'Mercerised cotton',
        sub: 'Polos, shirts, fine knits, socks',
        fact: [
          'A treatment that gives cotton a silk-like lustre, increases its strength and helps it take up dye.'
        ],
        expect: [
          'A slightly shiny, smooth cotton whose colour tends to look richer.'
        ],
        sources: ['mercerised']
      },
      {
        title: 'Dyes',
        sub: 'Colour, fading and skin contact',
        fact: [
          'EU and UK chemical law (REACH, Annex XVII entry 43) restricts azo colourants that can release certain harmful aromatic amines, with official test methods for textiles.'
        ],
        expect: [
          '"Yarn-dyed" (threads dyed before weaving, common in checked shirts and striped tops) tends to hold colour well and keeps patterns crisp.',
          'Very dark or bright colours may bleed in the first washes. Wash them separately at first.'
        ],
        cant: [
          'Labels do not list the dyes used.'
        ],
        sources: ['azo']
      },
      {
        title: 'Other finish words you will see',
        sub: 'Brushed, peached, washed, coated',
        expect: [
          '<strong>Brushed / peached / sueded</strong>: the surface is lightly abraded for a soft, fuzzy feel (flannel shirts, peached cotton). Lovely to touch; may pill or wear a little sooner.',
          '<strong>Garment-dyed / washed / stonewashed</strong>: washed or dyed after sewing for a softer, lived-in look. Usually less shrinkage later.',
          '<strong>Coated / waxed / laminated</strong>: a layer added for water or wind resistance. Often needs special care and cannot be washed hot.',
          '<strong>Stain-resistant</strong>: a repellent finish similar to DWR. Check how it should be refreshed.'
        ],
        cant: [
          'These are marketing and trade terms, not regulated labels. They describe a look or feel, not a chemistry.'
        ]
      }
    ]
  },

  // =====================================================
  {
    id: 'sustain',
    title: 'Sustainability',
    intro: 'There is no simply "green" fibre. Every material has an impact somewhere: farming, chemistry, energy, water or what happens at the end. What you buy matters, but how long you keep it matters at least as much.',
    cards: [
      {
        title: 'The biggest lever: wear it longer',
        sub: 'What the research says',
        fact: [
          'UK research by WRAP found that keeping all clothing in active use for nine months longer would cut the annual carbon, water and waste footprints of UK clothing by around 20–30%.'
        ],
        expect: [
          'A garment you wear 100 times usually has a far lower impact per wear than one worn a handful of times, whatever it is made from.',
          'Buying fewer, better-suited pieces, caring for them, and repairing them is the most reliable way to reduce your footprint.'
        ],
        sources: ['wrap']
      },
      {
        title: 'Natural vs synthetic: it is a trade-off',
        sub: 'Neither group is automatically better',
        fact: [
          'Polyester made up about 59% of global fibre production in 2024.',
          'Natural fibres also shed fibres when washed; researchers at King\'s College London say garments made from natural fibres can shed a lot too.'
        ],
        expect: [
          '<strong>Natural plant fibres</strong> (cotton, linen, hemp) come from farming, which uses land and, for some crops, a lot of water and pesticides. They are renewable and biodegrade more readily.',
          '<strong>Animal fibres</strong> (wool, cashmere, silk) raise animal welfare and land-use questions. Wool is durable, needs less washing and lasts for years with care.',
          '<strong>Regenerated fibres</strong> (viscose, modal, lyocell) come from wood. The impact depends heavily on the forest and the factory process.',
          '<strong>Synthetics</strong> (polyester, polyamide, acrylic, elastane) are made from fossil fuels and shed microplastics, but are often hard-wearing, light, quick-drying and need less energy to wash and dry.',
          'A long-lasting synthetic coat can have a lower impact per wear than a natural-fibre one that is discarded after a season.'
        ],
        cant: [
          'Fibre content tells you nothing about the farm, the factory, the dyes, the energy used or the transport.'
        ],
        sources: ['teMarket', 'kcl']
      },
      {
        title: 'Recycled polyester',
        sub: 'Better than it sounds, or not?',
        fact: [
          'About 12% of polyester was recycled in 2024. About 98% of recycled polyester is made from plastic bottles, not old clothes. Textile-to-textile recycling is only about 2% of recycled polyester.'
        ],
        expect: [
          'It uses waste instead of new oil, which is a real benefit.',
          'It behaves like new polyester: same strengths (durability, quick drying) and same downsides (microplastic shedding, less breathable).'
        ],
        cant: [
          'A "recycled" claim does not tell you what it was recycled from, or how much of the garment is recycled. Look for a percentage and a GRS or RCS certificate.'
        ],
        sources: ['teMarket', 'teRecycled']
      },
      {
        title: 'What happens to clothes at the end',
        sub: 'Why "recyclable" is not the whole answer',
        fact: [
          'According to the Ellen MacArthur Foundation, textile-to-textile recycling remains below 1%.'
        ],
        expect: [
          'Wearing, repairing, reselling, swapping and donating wearable clothes usually do more good than recycling.',
          'Single-fibre garments are generally easier to recycle than blends, though blends can make a garment last longer (for example, polyamide in wool socks).'
        ],
        sources: ['emf']
      },
      {
        title: 'Microfibres: shedding in the wash',
        sub: 'Every fabric sheds',
        fact: [
          'Synthetic and natural fibres are both released during washing. Natural fibres can carry dyes and finishing chemicals with them.',
          'Research reported in The Conversation found less agitation cut fibre release by over 50%, fuller loads (about two-thirds of the drum) helped, and tightly woven fabrics released less than open knits.'
        ],
        expect: [
          'Washing less often, using full loads and gentler cycles reduces shedding and makes clothes last longer too.'
        ],
        cant: [
          'You cannot tell from the label how much a garment will shed.'
        ],
        unverified: 'The same study found hotter washes released fewer fibres, but hot washes use more energy and are harder on many fabrics. We do not recommend washing hotter for this reason.',
        sources: ['conversation', 'kcl']
      },
      {
        title: 'Spotting greenwashing',
        sub: 'Vague words to question',
        fact: [
          'The UK Competition and Markets Authority (CMA) warns fashion brands against vague terms such as "green", "sustainable" and "eco-friendly", unexplained leaf or planet imagery, comparisons with no basis ("better materials"), and claims that overstate content (for example an "organic" cardigan that is only 50% organic cotton).',
          'In the EU, from <strong>27 September 2026</strong>, generic claims such as "eco" or "environmentally friendly" are banned unless the trader can prove recognised excellent environmental performance, and sustainability labels must be based on a certification scheme or set up by a public authority.'
        ],
        expect: [
          'Good claims are specific: a percentage, a named and checkable certification, and what part of the garment or its life the claim covers.'
        ],
        tip: 'When you see "conscious", "responsible" or "sustainable", look for the number and the certificate behind it. If there is none, judge the garment on its own merits.',
        unverified: 'Not every EU country had brought the EU rules into national law by the deadline, so enforcement may vary.',
        sources: ['cma', 'empco']
      }
    ]
  },

  // =====================================================
  {
    id: 'construction',
    title: 'Fabric construction & quality',
    intro: 'Two garments with the same fibre label can feel and last very differently. How the yarn is made, how the fabric is built and how the garment is sewn matter as much as the fibre.',
    cards: [
      {
        title: 'Woven or knitted?',
        sub: 'The first thing to know about any fabric',
        fact: [
          '<strong>Woven</strong> fabrics have two sets of threads crossing at right angles. <strong>Knitted</strong> fabrics are made from one set of yarn, looped together.'
        ],
        expect: [
          '<strong>Woven</strong> (shirts, chinos, suits, denim, trench coats): firm, holds a crease and shape, little natural stretch unless elastane is added.',
          '<strong>Knitted</strong> (T-shirts, polos, jumpers, leggings, jersey dresses): stretchy and comfortable; can lose shape or twist if thin.'
        ],
        tip: 'Pull gently across the fabric. If it stretches easily without elastane on the label, it is probably a knit.',
        sources: ['britannica']
      },
      {
        title: 'Common weaves',
        sub: 'Plain, twill and satin',
        fact: [
          'Plain, twill and satin are the three basic weaves. Twill makes diagonal lines on the surface; denim, gabardine and chino cloth are twills.'
        ],
        expect: [
          '<strong>Plain weave</strong> (poplin, oxford, linen, chiffon): crisp and breathable.',
          '<strong>Twill</strong> (denim, chino, gabardine, many suitings): hard-wearing, drapes well, hides marks.',
          '<strong>Satin weave</strong> (satin, sateen): smooth and shiny, but long surface threads can snag.'
        ],
        cant: [
          '"Satin" describes the weave, not the fibre. Satin can be silk, polyester, viscose or acetate.'
        ],
        sources: ['britannica', 'twill']
      },
      {
        title: 'Common knits',
        sub: 'Jersey, rib, interlock, ponte',
        expect: [
          '<strong>Single jersey</strong> (most T-shirts): light and smooth on one side; edges can curl and thin jersey can twist.',
          '<strong>Rib</strong> (cuffs, fitted tops, vests): very stretchy with good recovery.',
          '<strong>Interlock / double knit / ponte</strong> (polos, smart trousers, structured dresses): thicker and more stable; holds shape better.',
          '<strong>Fully fashioned</strong> knitwear is shaped while knitting rather than cut from a sheet, usually a sign of more careful making.'
        ]
      },
      {
        title: 'Words on labels and listings',
        sub: 'What useful product details mean',
        expect: [
          '<strong>gsm</strong> (grams per square metre) or <strong>oz</strong> (denim): fabric weight. Heavier usually means more opaque and durable, but warmer.',
          '<strong>Combed</strong> or <strong>long-staple</strong> cotton (Pima, Supima, Egyptian): smoother, stronger yarns that tend to pill less.',
          '<strong>2-ply</strong>: two yarns twisted together, often used for shirting and knitwear; usually stronger.',
          '<strong>Yarn-dyed</strong>: dyed before weaving; patterns line up and colour lasts.',
          '<strong>Fully lined / half-lined</strong>: a lining helps a garment hang well and protects the outer fabric.',
          '<strong>Canvassed / half-canvas</strong> (tailoring): an inner layer gives shape and usually lasts longer than glued (fused) fronts.'
        ],
        cant: [
          'None of these are regulated terms; brands use them differently. "Egyptian cotton", for example, says where it was grown, not its quality.'
        ]
      },
      {
        title: 'Signs of good making',
        sub: 'Look at the seams, not the price tag',
        expect: [
          'Small, even, straight stitches with no loose threads or puckering.',
          'Generous seam allowances and neatly finished inside edges (French, bound or flat-felled seams on shirts, jeans and unlined jackets).',
          'Stripes and checks that line up at the seams, pockets and collar.',
          'Buttonholes that are dense and clean, buttons sewn on firmly, and a spare button.',
          'Reinforced stress points: bar-tacks at pocket corners, flies and belt loops.',
          'Even hems with enough fabric to let down or alter.',
          'Zips that run smoothly and lie flat.'
        ],
        cant: [
          'These are general signs, not guarantees. A well-made garment in a delicate fabric still needs gentle care.'
        ],
        tip: 'Buying Guide → Hands-on checks has quick tests you can do in seconds in a shop or at home.'
      }
    ]
  },

  // =====================================================
  {
    id: 'law',
    title: 'What a label must tell you',
    intro: 'Some information on a clothing label is required by law; much of it is voluntary. Knowing which is which helps you spot what is missing. This section describes UK rules.',
    cards: [
      {
        title: 'What the law requires (UK)',
        sub: 'Fibre content is the key requirement',
        fact: [
          'The label must show the fibre content, including fur and other animal parts. If parts of a garment have different fibre contents (for example shell and lining), each must be shown.',
          'Non-textile parts of animal origin (such as leather trims) must be marked "contains non-textile parts of animal origin".',
          '"Pure" may only be used when the garment is made of one fibre.',
          'Decorative parts making up 7% or less of the product can be left out of the fibre content.',
          'If you can order from an advert, including online, the advert must show the fibre content.'
        ],
        cant: [
          'The law does not require the label to tell you about quality, durability, finishes, chemicals or working conditions.'
        ],
        sources: ['govLabel', 'bizLabel']
      },
      {
        title: 'Care labels and country of origin',
        sub: 'Common, but not the same as fibre content',
        fact: [
          'Care symbols are widely used through the international GINETEX system.',
          'Country of origin is a legal requirement in some markets.'
        ],
        expect: [
          'Almost all mainstream clothing sold in the UK has care symbols. See Care symbols in this Library.'
        ],
        cant: [
          '"Made in" tells you where the last major step happened, not where the fibre was grown or the fabric was made, nor the conditions in the factory.'
        ],
        unverified: 'We could not confirm from official UK guidance whether care labels or country of origin are legally required on clothing sold in the UK. If a garment has no care label, ask the retailer.',
        sources: ['ukft', 'bizLabel']
      }
    ]
  }
];

// ============================================
// RENDER: adds a "Guides" chip to the Library
// ============================================
function renderLibraryGuides() {
  const view = document.getElementById('v-library');
  if (!view) return;
  const chipGroup = view.querySelector('.chips');
  const fibres = document.getElementById('lib-fibres');

  // The "Coming soon" line is no longer true.
  const soon = view.querySelector('.soon');
  if (soon) soon.remove();

  let panel = document.getElementById('lib-guides');
  if (!panel) {
    panel = document.createElement('div');
    panel.className = 'sub';
    panel.id = 'lib-guides';
    panel.hidden = true;
    if (fibres) fibres.after(panel); else view.appendChild(panel);
  }

  if (chipGroup && !chipGroup.querySelector('[data-sub="lib-guides"]')) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.dataset.sub = 'lib-guides';
    chip.setAttribute('aria-pressed', 'false');
    chip.textContent = 'Guides';
    const after = chipGroup.querySelector('[data-sub="lib-fibres"]');
    if (after) after.after(chip); else chipGroup.appendChild(chip);
    chip.addEventListener('click', () => {
      if (typeof showSub === 'function') showSub('lib-guides');
    });
  }

  const tagged = (cls, label, title, items) => items && items.length
    ? `<h3 class="layer"><span class="tag ${cls}">${label}</span> ${title}</h3><ul class="plain">${items.map(i => `<li>${i}</li>`).join('')}</ul>`
    : '';
  const sourceLinks = keys => keys && keys.length
    ? `<p class="small-note">Sources: ${keys.map(k => GUIDE_SOURCES[k]).filter(Boolean).map(s =>
        `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join(' · ')}</p>`
    : '';

  const contents = LIBRARY_GUIDES.map(g => `<a href="#lg-${g.id}" class="chip lg-jump" style="text-decoration:none" data-jump="lg-${g.id}">${esc(g.title)}</a>`).join('');

  panel.innerHTML =
    `<p class="intro">Plain-English guides to the things a fibre label doesn't tell you. Each card keeps three kinds of statement apart:</p>
     <ul class="plain">
       <li><span class="tag t-fact">Established</span> what a scheme, law or study actually says, with sources</li>
       <li><span class="tag t-exp">General expectation</span> usually true, but not guaranteed</li>
       <li><span class="tag t-cant">Can't tell you</span> the limits of the label or claim</li>
     </ul>
     <div class="chips" role="group" aria-label="Guide topics">${contents}</div>` +
    LIBRARY_GUIDES.map(g => `
      <h2 class="cat-title" id="lg-${g.id}" tabindex="-1">${esc(g.title)}</h2>
      <p class="small-note">${g.intro}</p>` +
      g.cards.map(c => `
      <details class="card"><summary><span class="card-title">${esc(c.title)}</span>${c.sub ? `<span class="card-sub">${esc(c.sub)}</span>` : ''}</summary>
        ${tagged('t-fact', 'Established', 'What it means', c.fact)}
        ${tagged('t-exp', 'General expectation', 'What to expect', c.expect)}
        ${tagged('t-cant', "Can't tell you", 'What it can\'t tell you', c.cant)}
        ${c.tip ? `<h3 class="mini">What to do</h3><p>${c.tip}</p>` : ''}
        ${c.unverified ? `<p class="small-note"><strong>Not fully verified:</strong> ${c.unverified}</p>` : ''}
        ${sourceLinks(c.sources)}
      </details>`).join('')
    ).join('') +
    `<p class="small-note">Guides are general information, not legal or medical advice. Schemes and laws change: sources were checked in December 2026. We do not recommend brands.</p>`;

  // Topic links scroll within the page instead of changing the app's hash route.
  panel.querySelectorAll('.lg-jump').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.getElementById(a.dataset.jump);
    if (target) { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); target.focus({ preventScroll: true }); }
  }));
}

renderLibraryGuides();
