// ============================================
// Data integrity test: checks the knowledge library, rules and garment
// lists fit together. Run from the app folder with:
//   node tests/data-integrity.js
// It needs nothing installed except Node.
// ============================================
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = path.join(__dirname, '..');
const ctx = {}; vm.createContext(ctx);
const files = ['config.js', 'fibres.js', 'knowledge.js', 'rules.js', 'guides.js'];
vm.runInContext(files.map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n').replace(/^const /gm, 'var '), ctx);

const problems = [];
let checks = 0;
const check = (ok, msg) => { checks++; if (!ok) problems.push(msg); };

// Every fibre the Check recognises has a knowledge entry.
Object.keys(ctx.FIBRES).forEach(k => check(!!ctx.KNOWLEDGE_BY_KEY[k], `Fibre "${k}" has no entry in knowledge.js`));
// Every alias points at a real fibre.
Object.entries(ctx.FIBRE_ALIASES).forEach(([a, k]) => check(!!ctx.FIBRES[k], `Alias "${a}" points at unknown fibre "${k}"`));
// Every group lists real fibres.
Object.entries(ctx.FIBRE_GROUPS).forEach(([g, ks]) => ks.forEach(k => check(!!ctx.FIBRES[k], `Group "${g}" lists unknown fibre "${k}"`)));

// Knowledge entries: required fields, unique ids, real sources, valid levels.
const ids = new Set();
ctx.FIBRE_KNOWLEDGE.forEach(e => {
  check(/^FIB-\d{3}$/.test(e.id), `Bad knowledge id "${e.id}"`);
  check(!ids.has(e.id), `Duplicate knowledge id "${e.id}"`); ids.add(e.id);
  ['name', 'summary', 'care', 'reviewed'].forEach(f => check(typeof e[f] === 'string' && e[f].length, `${e.id} is missing "${f}"`));
  ['keys', 'properties', 'pros', 'cons', 'uses', 'limitations', 'blends'].forEach(f => check(Array.isArray(e[f]), `${e.id} "${f}" should be a list`));
  check([1, 2, 3].includes(e.careSensitivity), `${e.id} careSensitivity should be 1, 2 or 3`);
  e.keys.forEach(k => check(!!ctx.FIBRES[k], `${e.id} covers unknown fibre "${k}"`));
  e.properties.forEach(p => {
    check(!!ctx.EVIDENCE_LEVELS[p.level], `${e.id} "${p.name}" has unknown level "${p.level}"`);
    (p.src || []).forEach(s => check(!!ctx.SOURCES[s], `${e.id} "${p.name}" cites unknown source "${s}"`));
    // An "established" or "context" statement must cite a source.
    if (['established', 'context', 'industry'].includes(p.level)) check((p.src || []).length > 0, `${e.id} "${p.name}" is "${p.level}" but cites no source`);
  });
});
Object.entries(ctx.SOURCES).forEach(([id, s]) => {
  ['title', 'author', 'type', 'note'].forEach(f => check(!!s[f], `Source ${id} is missing "${f}"`));
  check(s.url === '' || /^https:\/\//.test(s.url), `Source ${id} link should start with https://`);
});

// Rules: unique ids, valid verdicts and levels, sources exist, a fallback.
const ruleIds = new Set();
const checkRule = (r, where) => {
  check(!!r.id, `A rule in ${where} has no id`);
  check(!ruleIds.has(r.id), `Duplicate rule id ${r.id}`); ruleIds.add(r.id);
  check(['well', 'tradeoffs', 'poor'].includes(r.verdict), `${r.id} has unknown verdict "${r.verdict}"`);
  check(!!ctx.EVIDENCE_LEVELS[r.level], `${r.id} has unknown level "${r.level}"`);
  (r.src || []).forEach(s => check(!!ctx.SOURCES[s], `${r.id} cites unknown source "${s}"`));
  if (['established', 'context', 'industry'].includes(r.level)) check((r.src || []).length > 0, `${r.id} is "${r.level}" but cites no source`);
  ['title', 'plus', 'watch'].forEach(f => check(typeof r[f] === 'string' && r[f].length, `${r.id} is missing "${f}"`));
};
ctx.GLOBAL_RULES.forEach(r => checkRule(r, 'GLOBAL_RULES'));
Object.entries(ctx.SUITABILITY_RULES).forEach(([name, rules]) => {
  rules.forEach(r => checkRule(r, name));
  check(!rules[rules.length - 1].when, `Rule set "${name}" needs a last rule with no conditions (the fallback)`);
});

// Garments: unique values, rules and checklists exist, Women/Men set right.
const values = new Set();
ctx.GARMENTS.forEach(g => g.items.forEach(i => {
  check(!values.has(i.value), `Duplicate garment "${i.value}"`); values.add(i.value);
  check(!!ctx.SUITABILITY_RULES[i.analysis], `Garment "${i.value}" uses missing rule set "${i.analysis}"`);
  check(!!ctx.GARMENT_CHECKS[i.checks || i.analysis] || !!ctx.GARMENT_CHECKS.default, `Garment "${i.value}" has no checklist`);
  check(!i.for || ['women', 'men'].includes(i.for), `Garment "${i.value}" has unknown "for"`);
}));
['women', 'men'].forEach(who => {
  const n = ctx.GARMENTS.reduce((a, g) => a + g.items.filter(i => !i.for || i.for === who).length, 0);
  check(n >= 30, `Only ${n} garments for ${who}`);
});

// The four answers have labels; there are no leftover fibre scores.
['well', 'tradeoffs', 'poor', 'unclear'].forEach(v => check(!!(ctx.VERDICTS[v] && ctx.VERDICTS[v].label && ctx.VERDICTS[v].short), `Verdict "${v}" is missing a label`));
check(typeof ctx.FIBRE_PROPS === 'undefined', 'FIBRE_PROPS (the old fibre scores) should be gone');

// The service worker caches every script the page loads.
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(dir, 'sw.js'), 'utf8');
(html.match(/<script src="([^"]+)"/g) || []).map(s => s.match(/"([^"]+)"/)[1]).forEach(f => check(sw.includes(`'./${f}'`), `sw.js does not cache ${f}`));

if (problems.length) { problems.forEach(p => console.log('FAIL', p)); console.log(`\n${problems.length} problems in ${checks} checks`); process.exit(1); }
console.log(`All ${checks} data checks passed (${ctx.FIBRE_KNOWLEDGE.length} knowledge entries, ${Object.keys(ctx.SOURCES).length} sources, ${ruleIds.size} rules).`);
