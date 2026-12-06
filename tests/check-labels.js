// ============================================
// Fabric Check regression test.
// Run from the app folder with:   node tests/check-labels.js
// CASES: garment, label as typed, expected result (well / tradeoffs / poor).
// INVALID: labels that must get "Not enough information", with the reason.
// NOTED: labels that are assessed but must carry a note.
// If you change rules.js or fibres.js, run this and check nothing
// changed that you didn't mean to change.
// ============================================
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = path.join(__dirname, '..');
const app = fs.readFileSync(path.join(dir, 'app.js'), 'utf8');
const logic = app.slice(app.indexOf('// FABRIC CHECK — reading the label'), app.indexOf('// FABRIC CHECK — form and result'));
const ctx = {}; vm.createContext(ctx);
const data = ['fibres.js', 'knowledge.js', 'rules.js'].map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
vm.runInContext((data + '\nconst esc = s => String(s);\n' + logic).replace(/^const /gm, 'var '), ctx);
const G = {}; ctx.GARMENTS.forEach(g => g.items.forEach(i => { G[i.value] = i; }));

const CASES = [
  ['dress', '5% silk, 95% polyester', 'tradeoffs'],
  ['skirt', '10% wool, 90% acrylic', 'tradeoffs'],
  ['trousers', '10% linen, 90% polyester', 'tradeoffs'],
  ['shirt', '5% modal, 95% polyester', 'tradeoffs'],
  ['tshirt', 'Cotton 100%', 'well'],
  ['tshirt', '100% polyester', 'tradeoffs'],
  ['tshirt', '95% cotton, 5% elastomultiester', 'well'],
  ['tshirt', '100% bamboo', 'well'],
  ['tshirt', '95% cottn, 5% elastane', 'unclear'],
  ['tshirt', '100% cotton, 100% polyester', 'unclear'],
  ['tshirt', 'hello', 'unclear'],
  ['shirt', '100% Tencel™ Lyocell', 'well'],
  ['shirt', '100% cotton exclusive of decoration', 'well'],
  ['coat', 'Shell: 80% wool, 20% polyamide. Lining: 100% viscose', 'well'],
  ['coat', '75% wool, 25% polyamide', 'well'],
  ['coat', '30% wool, 50% polyester, 20% acrylic', 'tradeoffs'],
  ['coat', '51% cotton, 49% polyester', 'well'],
  ['coat', 'Outer 100% polyamide Filling 90% duck down 10% feather Lining 100% polyamide', 'tradeoffs'],
  ['jumper', '50% wool, 50% acrylic', 'tradeoffs'],
  ['jumper', '70% wool, 30% acrylic', 'tradeoffs'],
  ['jumper', '70% wool, 30% polyamide', 'well'],
  ['jumper', '100% Cashmere', 'well'],
  ['jeans', '98% cotton, 2% elastane', 'well'],
  ['jeans', '100% cotton', 'well'],
  ['jeans', '92% cotton, 6% elastane, 2% polyester', 'tradeoffs'],
  ['trousers', '55% polyester, 45% wool', 'well'],
  ['blazer', 'Main fabric: 98% wool 2% elastane; Lining: 100% cupro', 'well'],
  ['activewear', '88% polyester, 12% elastane', 'well'],
  ['tights', '88% polyamide, 12% elastane', 'well'],
  ['socks', '80% cotton, 18% polyamide, 2% elastane', 'well'],
  // Garments added in v3.2
  ['polo', '100% cotton', 'well'],
  ['polo', '65% polyester, 35% cotton', 'tradeoffs'],
  ['knittop', '100% merino wool', 'well'],
  ['knittop', '50% wool, 50% acrylic', 'tradeoffs'],
  ['knitdress', '70% viscose, 30% polyamide', 'tradeoffs'],
  ['waistcoat', '100% wool. Lining: 100% polyester', 'well'],
  ['puffer', 'Shell: 100% polyamide. Filling: 90% down, 10% feather. Lining: 100% polyamide', 'well'],
  ['puffer', 'Shell: 100% polyamide. Filling: 50% down, 50% feather', 'tradeoffs'],
  ['puffer', 'Shell: 100% polyester. Filling: 100% polyester', 'well'],
  ['puffer', '100% polyester', 'tradeoffs'],
  ['gilet', 'Outer 100% nylon Padding 100% recycled polyester', 'well'],
  ['swimwear', '80% polyamide, 20% elastane', 'well'],
  ['swimwear', '100% cotton', 'poor'],
  ['swimwear', '100% polyester', 'tradeoffs'],
  ['bra', '85% polyamide, 15% elastane', 'well'],
  ['bra', '95% cotton, 5% elastane', 'well'],
  // Leather, faux leather and bare fibre names
  ['coat', '100% leather. Lining: 100% polyester', 'tradeoffs'],
  ['jacket', 'Main: 100% polyurethane. Backing: 100% polyester', 'tradeoffs'],
  ['skirt', 'Coating: 100% polyurethane, Base fabric: 100% polyester', 'tradeoffs'],
  ['skirt', 'Faux leather', 'tradeoffs'],
  ['jumper', 'cashmere', 'well'],
  ['tshirt', '100% cotton', 'well'],
  // Label formats found in the consumer walkthrough
  ['tshirt', 'CO 100%', 'well'],
  ['tshirt', '65/35 polyester/cotton', 'tradeoffs'],
  ['tshirt', '100% cotton / coton / algodón / Baumwolle', 'well'],
  ['scarf', '100% silk', 'well'],
  ['jumper', '35% wool 35% alpaca 30% polyamide', 'well'],
  // Women/Men garment types added in v3.10
  ['overshirt', '100% wool', 'well'],
  ['overshirt', '100% cotton', 'well'],
  ['overshirt', '100% polyester', 'tradeoffs'],
  ['vest', '100% cotton', 'well'],
  ['bodysuit', '95% cotton, 5% elastane', 'well'],
  ['baselayer', '100% merino wool', 'well'],
  ['swimwear', '100% polyester', 'tradeoffs'],
  // ---- Added in v4.0 (MVP): more compositions ----
  ['tshirt', '60% cotton, 40% polyester', 'tradeoffs'],
  ['tshirt', '50% cotton, 50% modal', 'well'],
  ['tshirt', '100% acrylic', 'tradeoffs'],
  ['shirt', '100% linen', 'well'],
  ['shirt', '100% silk', 'well'],
  ['shirt', '100% viscose', 'tradeoffs'],
  ['shirt', '100% polyester', 'tradeoffs'],
  ['jumper', '100% acrylic', 'tradeoffs'],
  ['jumper', '100% polyester', 'tradeoffs'],
  ['cardigan', '80% lambswool, 20% polyamide', 'well'],
  ['jeans', '80% cotton, 18% polyester, 2% elastane', 'tradeoffs'],
  ['jeans', '90% cotton, 8% elastane, 2% polyester', 'tradeoffs'],
  ['chinos', '98% cotton, 2% elastane', 'well'],
  ['trousers', '100% polyester', 'tradeoffs'],
  ['trousers', '70% viscose, 30% polyester', 'tradeoffs'],
  ['shorts', '55% linen, 45% cotton', 'well'],
  ['blazer', '100% polyester. Lining: 100% polyester', 'tradeoffs'],
  ['coat', '100% polyester', 'tradeoffs'],
  ['coat', 'Shell: 100% polyamide. Filling: 100% polyester', 'tradeoffs'],
  ['dress', '100% cotton', 'well'],
  ['dress', '95% viscose, 5% elastane', 'tradeoffs'],
  ['jumpsuit', '100% lyocell', 'well'],
  ['activewear', '100% cotton', 'tradeoffs'],
  ['leggings', '78% polyamide, 22% elastane', 'well'],
  ['baselayer', '100% polypropylene', 'well'],
  ['socks', '100% polyamide', 'tradeoffs'],
  ['underwear', '95% modal, 5% elastane', 'well'],
  ['tights', '100% polyamide', 'tradeoffs'],
  ['tie', '100% polyester', 'tradeoffs'],
  ['tie', '100% silk', 'well'],
  ['puffer', 'Shell: 100% polyester. Filling: 80% duck down, 20% feather', 'well'],
  ['gilet', 'Outer 100% polyamide Filling 100% recycled polyester Lining 100% polyamide', 'well'],
  ['swimwear', '82% recycled polyamide, 18% elastane', 'well'],
  ['bra', '100% cotton', 'well'],
  ['hat', '100% acrylic', 'tradeoffs'],
  ['scarf', '100% cashmere', 'well'],
  ['longsleeve', '100% cotton', 'well'],
  ['camisole', '100% silk', 'well'],
  ['sweatshirt', '80% cotton, 20% polyester', 'tradeoffs'],
  ['loungewear', '95% modal, 5% elastane', 'well'],
  ['gloves', '100% wool', 'well'],
  // Synonyms, other languages and label codes
  ['tshirt', '95% Baumwolle, 5% Elasthan', 'well'],
  ['tshirt', '60% poliéster, 40% algodón', 'tradeoffs'],
  ['tshirt', '95% cotton, 5% spandex', 'well'],
  ['tshirt', '95% cotton, 5% Lycra®', 'well'],
  ['shirt', '100% rayon', 'tradeoffs'],
  ['jumper', '100% laine', 'well'],
  ['tshirt', 'PES 65% CO 35%', 'tradeoffs'],
  ['tshirt', 'Cotton 60%, Polyester 40%', 'tradeoffs'],
  ['tshirt', '95 cotton 5 elastane', 'well'],
  ['tshirt', '97,5% cotton, 2,5% elastane', 'well'],
  ['tshirt', 'Made in Portugal. 100% cotton. Machine wash 30', 'well'],
  ['coat', 'Shell - 80% wool, 20% polyamide. Lining - 100% viscose', 'well'],
  ['jeans', '99% cotton 1% elastane. Pocketing: 65% polyester 35% cotton', 'well'],
  // Leather and faux leather
  ['jacket', '100% leather', 'tradeoffs'],
  ['jacket', 'PU leather', 'tradeoffs']
];

// Input the check must refuse to assess, and why.
//   garment, label, expected reason code
const INVALID = [
  ['tshirt', '', 'unreadable'],
  ['tshirt', 'hello', 'unreadable'],
  ['tshirt', '-20% cotton, 120% polyester', 'negative'],
  ['tshirt', '105% cotton, -5% elastane', 'negative'],
  ['tshirt', '30%', 'noname'],
  ['tshirt', '70% cotton, 30%', 'noname'],
  ['tshirt', 'cotton, polyester', 'nopct'],
  ['tshirt', '80% wool, polyamide', 'nopct'],
  ['coat', 'Lining: 100% viscose', 'nomain'],
  ['puffer', 'Filling: 90% down, 10% feather', 'nomain'],
  ['coat', 'Shell: 100% wool. Lining: 60% viscose', 'total'],
  ['tshirt', '1000% cotton', 'total'],
  ['tshirt', '90% cotton', 'total'],
  ['tshirt', '100% cotton, 100% polyester', 'total'],
  ['tshirt', '95% cottn, 5% elastane', 'unknown'],
  ['tshirt', '50% unobtanium, 50% cotton', 'unknown']
];

// Accepted, but with a note in "Limits of this assessment".
//   garment, label, text the note must contain
const NOTED = [
  ['tshirt', '60% cotton, 40% cotton', 'listed more than once'],
  ['tshirt', '95% cotton, 5% unobtanium', 'Not recognised'],
  ['tshirt', 'cotton', 'assumed it is 100%'],
  ['tshirt', '98% cotton, 1% elastane', ''],
  ['tshirt', '102% cotton', '']
];

let failed = 0;
const line = (ok, garment, label, got, want, title) =>
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${garment.padEnd(10)} ${JSON.stringify(label).padEnd(62)} -> ${got}${ok ? '' : ` (expected ${want})`}  ${title || ''}`);

console.log('--- Compositions: expected assessment ---');
CASES.forEach(([garment, label, expected]) => {
  const r = ctx.assess(G[garment], ctx.parseLabel(label));
  const ok = r.verdict === expected;
  if (!ok) failed++;
  line(ok, garment, label, r.verdict, expected, `"${r.title}"`);
});
console.log('\n--- Invalid input: must not be assessed ---');
INVALID.forEach(([garment, label, reason]) => {
  const r = ctx.assess(G[garment], ctx.parseLabel(label));
  const ok = r.verdict === 'unclear' && r.reason === reason;
  if (!ok) failed++;
  line(ok, garment, label, `${r.verdict}/${r.reason || '-'}`, `unclear/${reason}`, `"${r.title}"`);
});
console.log('\n--- Accepted with a note ---');
NOTED.forEach(([garment, label, text]) => {
  const r = ctx.assess(G[garment], ctx.parseLabel(label));
  const note = (r.limits || []).join(' ');
  const ok = r.verdict !== 'unclear' && (text ? note.includes(text) : true);
  if (!ok) failed++;
  line(ok, garment, label, r.verdict, text ? `a note with "${text}"` : 'an assessment', note ? `[${note}]` : '');
});
const total = CASES.length + INVALID.length + NOTED.length;
console.log(failed ? `\n${failed} of ${total} failed` : `\nAll ${total} passed (${CASES.length} compositions, ${INVALID.length} invalid inputs, ${NOTED.length} notes)`);
process.exit(failed ? 1 : 0);
