# Fabric Check rules and evidence register

Generated from the app data by `tools/build-registers.js` (app 4.0, knowledge library 1.0, reviewed 2026-12-06). Do not edit by hand: change the data and run the script again.

AI-assisted draft, checked against the listed sources. Not independently reviewed by a textile scientist.

## Evidence levels

| Level | Meaning |
|---|---|
| Established | A measured property or a legal rule, repeatedly confirmed. |
| Depends on the fabric | Supported by studies, but the result depends on yarn, weave, weight or use. |
| Standard or industry rule | Set by a regulation, a standard or an industry body. |
| Practical advice | Common practical guidance that has not been tested for this app. |
| Needs research | Often repeated, but we have not yet read a source that supports it. |

## How to read this

Rules are checked top to bottom within each garment group, and the first match is used. Global rules (leather, faux leather) are checked first for every garment. Percentages refer to the main fabric unless the condition starts with `fill:`.

| Answer | Shown as |
|---|---|
| well | Promising composition |
| tradeoffs | Suitable with considerations |
| poor | Potential performance limitations |
| unclear | Not enough information to assess |

## Global rules

| ID | When | Answer | Title | Evidence | Sources |
|---|---|---|---|---|---|
| GLB-01 | leather >= 50 | Suitable with considerations | Leather: check the type | Standard or industry rule | S03 |
| GLB-02 | polyurethane >= 50 | Suitable with considerations | Faux leather: check the surface | Needs research | none |

## tshirt

Used by: T-shirt / top, Bodysuit, Vest / undershirt, Long-sleeve top, Polo shirt, Sweatshirt / hoodie, Loungewear / pyjamas.

| ID | When | Answer | Title | Evidence | Sources |
|---|---|---|---|---|---|
| TSH-01 | cotton or linen_hemp >= 90 | Promising composition | A dependable everyday choice | Depends on the fabric | S10, S07 |
| TSH-02 | natural or regen >= 85 & regen >= 10 | Promising composition | Soft and absorbent | Practical advice | none |
| TSH-03 | acrylic >= 30 | Suitable with considerations | Soft and light; absorbs little sweat | Depends on the fabric | S10, S09, S13 |
| TSH-04 | synthetic >= 50 | Suitable with considerations | Quick-drying, absorbs little sweat | Depends on the fabric | S10, S07 |
| TSH-05 | (fallback: anything else) | Suitable with considerations | A practical blend | Depends on the fabric | S08, S10 |

## shirt

Used by: Shirt / blouse, Camisole / vest top.

| ID | When | Answer | Title | Evidence | Sources |
|---|---|---|---|---|---|
| SHI-01 | cotton or linen_hemp >= 90 | Promising composition | A classic shirting fibre | Established | S10 |
| SHI-02 | silk >= 80 | Promising composition | Beautiful drape, needs care | Practical advice | none |
| SHI-03 | smooth_regen >= 50 | Promising composition | Soft drape, easier care than silk | Needs research | none |
| SHI-04 | viscose >= 50 | Suitable with considerations | Lovely drape, gentle care | Depends on the fabric | S11 |
| SHI-05 | synthetic >= 50 | Suitable with considerations | Easy-care, absorbs little sweat | Established | S10 |
| SHI-06 | (fallback: anything else) | Suitable with considerations | An easy-care blend | Depends on the fabric | S08, S10 |

## jumper

Used by: Jumper, Cardigan, Knitted top / knitted vest / knitted polo, Knitted dress, Scarf, Hat / beanie, Gloves.

| ID | When | Answer | Title | Evidence | Sources |
|---|---|---|---|---|---|
| KNT-01 | acrylic >= 50 | Suitable with considerations | Light and easy-care; check the knit | Depends on the fabric | S10, S09, S13 |
| KNT-02 | has acrylic & acrylic >= 10 | Suitable with considerations | A lower-cost wool blend | Depends on the fabric | S09, S13 |
| KNT-03 | wool or luxury_wool >= 90 | Promising composition | A classic knitwear fibre | Established | S10, S12, S05 |
| KNT-04 | wool or luxury_wool >= 50 & lacks acrylic | Promising composition | A sturdy wool blend | Practical advice | none |
| KNT-05 | cotton or linen_hemp >= 90 | Promising composition | An easy, washable knit | Practical advice | none |
| KNT-06 | silk >= 70 | Promising composition | Smooth, light and luxurious | Practical advice | none |
| KNT-07 | natural >= 70 | Promising composition | A mostly plant or animal-fibre knit | Practical advice | none |
| KNT-08 | synthetic >= 50 | Suitable with considerations | Light and easy-care | Depends on the fabric | S05, S10, S13 |
| KNT-09 | (fallback: anything else) | Suitable with considerations | A mixed blend | Practical advice | none |

## jeans

Used by: Jeans.

| ID | When | Answer | Title | Evidence | Sources |
|---|---|---|---|---|---|
| JEA-01 | cotton >= 95 & stretch = 0 | Promising composition | Classic rigid denim | Practical advice | none |
| JEA-02 | cotton >= 90 & stretch >= 1 & stretch <= 3 | Promising composition | A balanced everyday denim | Practical advice | none |
| JEA-03 | stretch > 3 & stretch <= 6 | Suitable with considerations | Comfortable stretch, may bag | Practical advice | none |
| JEA-04 | stretch > 6 | Suitable with considerations | Very stretchy: comfort over structure | Practical advice | none |
| JEA-05 | (fallback: anything else) | Suitable with considerations | A mixed denim blend | Practical advice | none |

## trousers

Used by: Tailored trousers, Chinos / casual trousers, Shorts.

| ID | When | Answer | Title | Evidence | Sources |
|---|---|---|---|---|---|
| TRO-01 | wool or luxury_wool >= 85 | Promising composition | Classic tailoring cloth | Practical advice | none |
| TRO-02 | wool or luxury_wool >= 40 | Promising composition | A practical wool blend | Practical advice | none |
| TRO-03 | cotton >= 90 | Promising composition | Good casual trousers | Practical advice | none |
| TRO-04 | linen_hemp >= 50 | Promising composition | Cool summer trousers | Practical advice | none |
| TRO-05 | regen >= 50 | Suitable with considerations | Fluid drape, gentler care | Depends on the fabric | S11 |
| TRO-06 | synthetic >= 70 | Suitable with considerations | Easy-care, absorbs little moisture | Established | S10 |
| TRO-07 | (fallback: anything else) | Suitable with considerations | A mixed blend | Practical advice | none |

## blazer

Used by: Blazer / suit jacket, Waistcoat (tailored).

| ID | When | Answer | Title | Evidence | Sources |
|---|---|---|---|---|---|
| TAI-01 | wool or luxury_wool >= 85 | Promising composition | Classic tailoring cloth | Practical advice | none |
| TAI-02 | wool or luxury_wool >= 40 | Promising composition | A practical wool blend | Practical advice | none |
| TAI-03 | cotton or linen_hemp >= 70 | Promising composition | A relaxed, casual jacket | Practical advice | none |
| TAI-04 | regen >= 50 | Suitable with considerations | Drapes well, less structured | Depends on the fabric | S11 |
| TAI-05 | synthetic >= 70 | Suitable with considerations | Holds shape, absorbs little moisture | Established | S10 |
| TAI-06 | (fallback: anything else) | Suitable with considerations | A mixed blend | Practical advice | none |

## coat

Used by: Coat / overcoat, Casual or rain jacket.

| ID | When | Answer | Title | Evidence | Sources |
|---|---|---|---|---|---|
| COA-01 | wool or luxury_wool >= 70 | Promising composition | A warm wool coat | Depends on the fabric | S05, S10 |
| COA-02 | has wool or luxury_wool & wool or luxury_wool < 50 & synthetic >= 50 | Suitable with considerations | A wool-look coat | Standard or industry rule | S04, S05 |
| COA-03 | wool or luxury_wool >= 50 | Suitable with considerations | Warm wool blend, with trade-offs | Practical advice | none |
| COA-04 | cotton >= 50 | Promising composition | A good trench or light coat | Practical advice | none |
| COA-05 | synthetic >= 50 | Suitable with considerations | Weather-resistant, check the warmth | Depends on the fabric | S05 |
| COA-06 | (fallback: anything else) | Suitable with considerations | A mixed blend | Practical advice | none |

## dress

Used by: Dress, Skirt, Jumpsuit.

| ID | When | Answer | Title | Evidence | Sources |
|---|---|---|---|---|---|
| DRE-01 | silk >= 80 | Promising composition | Beautiful drape, needs care | Practical advice | none |
| DRE-02 | wool or luxury_wool >= 70 | Promising composition | Structured and warm | Practical advice | none |
| DRE-03 | cotton or linen_hemp >= 80 | Promising composition | An easy everyday choice | Established | S10 |
| DRE-04 | smooth_regen >= 50 | Promising composition | Fluid and soft | Needs research | none |
| DRE-05 | viscose >= 50 | Suitable with considerations | Lovely drape, gentle care | Depends on the fabric | S11 |
| DRE-06 | synthetic >= 50 | Suitable with considerations | Easy-care, warmer to wear | Established | S10 |
| DRE-07 | (fallback: anything else) | Suitable with considerations | A mixed blend | Practical advice | none |

## activewear

Used by: Leggings, Activewear / sportswear, Thermal / base layer.

| ID | When | Answer | Title | Evidence | Sources |
|---|---|---|---|---|---|
| ACT-01 | synthetic >= 40 & stretch >= 3 | Promising composition | Built for movement | Depends on the fabric | S10, S07 |
| ACT-02 | wool >= 50 | Promising composition | A wool performance layer | Established | S10 |
| ACT-03 | synthetic >= 40 | Promising composition | Quick-drying performance fabric | Depends on the fabric | S10, S07 |
| ACT-04 | cotton >= 70 | Suitable with considerations | Fine for light activity | Established | S10 |
| ACT-05 | (fallback: anything else) | Suitable with considerations | A mixed blend | Practical advice | none |

## hosiery

Used by: Socks, Underwear.

| ID | When | Answer | Title | Evidence | Sources |
|---|---|---|---|---|---|
| HOS-01 | natural or regen >= 55 & any of: stretch > 0 / has nylon | Promising composition | The right kind of blend | Practical advice | none |
| HOS-02 | natural or regen >= 55 | Promising composition | Soft and absorbent | Practical advice | none |
| HOS-03 | synthetic >= 70 | Suitable with considerations | Hard-wearing and quick-drying | Established | S10 |
| HOS-04 | (fallback: anything else) | Suitable with considerations | A mixed blend | Practical advice | none |

## tights

Used by: Tights.

| ID | When | Answer | Title | Evidence | Sources |
|---|---|---|---|---|---|
| TIG-01 | nylon >= 50 & stretch > 0 | Promising composition | The standard tights blend | Practical advice | none |
| TIG-02 | wool or cotton >= 40 | Promising composition | Thicker and warmer | Established | S05 |
| TIG-03 | (fallback: anything else) | Suitable with considerations | A mixed blend | Practical advice | none |

## tie

Used by: Tie.

| ID | When | Answer | Title | Evidence | Sources |
|---|---|---|---|---|---|
| TIE-01 | silk >= 85 | Promising composition | The classic tie | Practical advice | none |
| TIE-02 | wool or linen_hemp >= 70 | Promising composition | A textured, seasonal tie | Practical advice | none |
| TIE-03 | synthetic >= 50 | Suitable with considerations | Durable, shinier finish | Practical advice | none |
| TIE-04 | (fallback: anything else) | Suitable with considerations | A mixed blend | Practical advice | none |

## puffer

Used by: Puffer / down jacket, Gilet / padded vest.

| ID | When | Answer | Title | Evidence | Sources |
|---|---|---|---|---|---|
| PUF-01 | fill:down >= 70 | Promising composition | Warm, light down filling | Depends on the fabric | S06, S05 |
| PUF-02 | fill:down or feather >= 50 | Suitable with considerations | Feather-heavy filling | Practical advice | none |
| PUF-03 | fill:synthetic >= 50 | Promising composition | Synthetic insulation | Depends on the fabric | S06 |
| PUF-04 | fill:any = 0 & synthetic >= 50 | Suitable with considerations | Check what the filling is | Practical advice | none |
| PUF-05 | (fallback: anything else) | Suitable with considerations | Check the filling and shell | Practical advice | none |

## swim

Used by: Swimwear.

| ID | When | Answer | Title | Evidence | Sources |
|---|---|---|---|---|---|
| SWM-01 | cotton or linen_hemp >= 50 | Potential performance limitations | Not made for swimming | Established | S10 |
| SWM-02 | synthetic >= 60 & stretch >= 10 | Promising composition | A standard swim fabric | Practical advice | none |
| SWM-03 | any_polyester >= 50 & stretch < 10 | Suitable with considerations | Firm, quick-drying swim fabric | Needs research | none |
| SWM-04 | (fallback: anything else) | Suitable with considerations | A mixed swim fabric | Practical advice | none |

## bra

Used by: Bra.

| ID | When | Answer | Title | Evidence | Sources |
|---|---|---|---|---|---|
| BRA-01 | synthetic >= 50 & stretch > 0 | Promising composition | Typical supportive bra fabric | Practical advice | none |
| BRA-02 | cotton or smooth_regen or viscose >= 50 | Promising composition | Soft and absorbent | Practical advice | none |
| BRA-03 | (fallback: anything else) | Suitable with considerations | A mixed blend | Practical advice | none |

## overshirt

Used by: Overshirt / shacket.

| ID | When | Answer | Title | Evidence | Sources |
|---|---|---|---|---|---|
| OVS-01 | wool or luxury_wool >= 50 | Promising composition | A warm wool overshirt | Practical advice | none |
| OVS-02 | cotton or linen_hemp >= 70 | Promising composition | A sturdy cotton overshirt | Practical advice | none |
| OVS-03 | synthetic >= 50 | Suitable with considerations | Easy-care, absorbs little moisture | Established | S10 |
| OVS-04 | (fallback: anything else) | Suitable with considerations | A mixed blend | Practical advice | none |

## default

Used by: (fallback for any garment without its own rules).

| ID | When | Answer | Title | Evidence | Sources |
|---|---|---|---|---|---|
| DEF-01 | natural or regen >= 80 | Suitable with considerations | Mostly plant, animal or regenerated fibre | Practical advice | none |
| DEF-02 | synthetic >= 50 | Suitable with considerations | Mostly synthetic | Practical advice | none |
| DEF-03 | (fallback: anything else) | Suitable with considerations | A mixed blend | Practical advice | none |

## Summary

| Evidence level | Rules |
|---|---|
| Established | 13 |
| Depends on the fabric | 18 |
| Standard or industry rule | 2 |
| Practical advice | 51 |
| Needs research | 4 |

## Sources

| ID | Source | Type | What it supports |
|---|---|---|---|
| S01 | European Parliament and Council (2011). [Regulation (EU) No 1007/2011 on textile fibre names and labelling (as retained in UK law)](https://www.legislation.gov.uk/eur/2011/1007/contents) | Regulation | Sets the legal fibre names (Annex I) and a 3% manufacturing tolerance between the label and lab analysis (Article 20). |
| S02 | UK Government (1995). [The Footwear (Indication of Composition) Labelling Regulations 1995](https://www.legislation.gov.uk/uksi/1995/2489/made) | Regulation | Footwear must show the material of the upper, the lining and sock, and the outer sole. Business Companion explains it: https://businesscompanion.info/en/quick-guides/goods/labelling-of-footwear |
| S03 | SATRA Technology. [EN 15987 leather terminology, summarised by SATRA](https://satra.com/spotlight/article.php?id=512) | Standard summary | Explains the European definitions of leather and that bonded leather must contain at least 50% leather fibre by weight. |
| S04 | The Woolmark Company (2026). [F-7 Wool Blend Products specification (2026)](https://files.woolmark.com/download/assets/F-7+Wool+Blend+Products+2026+FV.pdf/a16789605fce11f1a614f276cdc61770) | Industry specification | Licensing rule for the Wool Blend logo (at least 30% new wool). An industry body with a commercial interest in wool. |
| S05 | Winston, Backer (1948). [Thermal insulation of fabrics (report ADA955736)](https://apps.dtic.mil/sti/citations/ADA955736) | Research report | Found that thickness (trapped air) mattered more than fibre type for insulation. Old, but its conclusion is widely used. |
| S06 | Gibson, P. (1990). [Effect of wetting on the insulation of down and synthetic battings (report ADA222291)](https://apps.dtic.mil/sti/citations/ADA222291) | Research report | US Army Natick lab study. Synthetic batting kept more insulation than down when wet; down was best when dry. |
| S07 | Callewaert, C. et al. (2014). [Microbial odor profile of polyester and cotton clothes after a fitness session](https://pmc.ncbi.nlm.nih.gov/articles/PMC4249026/) | Peer-reviewed study | Applied and Environmental Microbiology 80(21). Polyester shirts smelled less pleasant than cotton after exercise. 26 volunteers. |
| S08 | Ijaz, M., Namood-e-Sahar, Rasheed, A. (2022). [Determination of abrasive strength of fabrics through mass loss at various washing intervals](https://doaj.org/article/a37c823d17604d4f897966ba94ff48f3) | Peer-reviewed study | Mehran University Research Journal of Engineering and Technology 41(4). Polyester/cotton lost less mass than cotton, but weave and weight also differed. Small sample. |
| S09 | Lohrasbi, Behzadan, Mosavi Pour Gharbi (2003). Pilling of acrylic knitted fabrics (Research Journal of Textile and Apparel 7(2):26-34) | Peer-reviewed study | Linked pilling in acrylic knits to fibre properties. Did not compare acrylic with other fibres. |
| S10 | Venkatraman, P.. [Fibres for sportswear (book chapter, repository copy)](https://e-space.mmu.ac.uk/605921/) | Book chapter | Reproduces commercial moisture regain values from ASTM D1909-04: wool 13.6%, rayon (viscose) 11.0%, cotton 7.0%, nylon 4.5%, acrylic 1.5%, spandex 1.3%, polyester 0.4%. |
| S11 | Gamper, C., Thompson, K., Quye, A. (2013). [Viscose rayon: an absorbing problem (conservation research)](https://core.ac.uk/download/46165607.pdf) | Research dissertation | Reports that viscose loses roughly half its strength when wet (40-51% in their modern samples) and mostly recovers when dry. Historic fabrics. |
| S12 | Hassan, M. M., Carr, C. M. (2019). [A review of the sustainable methods in imparting shrink resistance to wool fabrics](https://pmc.ncbi.nlm.nih.gov/articles/PMC6369147/) | Peer-reviewed review | Journal of Advanced Research 18. Explains felting: wool scales lock together under moisture, heat and agitation, and the shrinkage is permanent. |
| S13 | Živičnjak, J., Tomljenović, A., Zjakić, I. (2026). [Innovative approach to textile pilling assessment using uniform digital imaging](https://doi.org/10.3390/fib14020021) | Peer-reviewed study | Fibers 14(2):21. Six plain-weave fabrics on a Martindale tester. Polyamide pilled most; acrylic least; strong synthetic fibres kept pills anchored. Woven fabrics only, not knits. |
