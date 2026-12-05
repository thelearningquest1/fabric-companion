// ============================================
// Fabric Check regression test.
// Run from the app folder with:   node tests/check-labels.js
// Each line: garment, label as typed, expected result.
// If you change rules.js or fibres.js, run this and check nothing
// changed that you didn't mean to change.
// ============================================
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = path.join(__dirname, '..');
const app = fs.readFileSync(path.join(dir, 'app.js'), 'utf8');
const logic = app.slice(app.indexOf('// FABRIC CHECK — reading the label'), app.indexOf('// FABRIC CHECK — form and result'));
const ctx = {}; vm.createContext(ctx);
const data = ['fibres.js', 'rules.js'].map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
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
  ['jumper', '50% wool, 50% acrylic', 'poor'],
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
  ['socks', '80% cotton, 18% polyamide, 2% elastane', 'well']
];

let failed = 0;
CASES.forEach(([garment, label, expected]) => {
  const r = ctx.assess(G[garment], ctx.parseLabel(label));
  const ok = r.verdict === expected;
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${garment.padEnd(10)} ${label.padEnd(58)} -> ${r.verdict}${ok ? '' : ` (expected ${expected})`}  "${r.title}"`);
});
console.log(failed ? `\n${failed} of ${CASES.length} failed` : `\nAll ${CASES.length} passed`);
process.exit(failed ? 1 : 0);
