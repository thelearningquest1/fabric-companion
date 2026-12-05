// ============================================
// THE FABRIC COMPANION — App logic
// All content lives in fibres.js, rules.js and guides.js.
// ============================================
'use strict';

// ---------- SMALL HELPERS ----------
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

// Escape anything a user typed before it goes into the page.
function esc(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  }
};

// Storage keys. The "atelier-" names are kept on purpose so people who
// used the app before the rename keep their saved finds and ticks.
const KEYS = {
  finds: 'atelier-finds',
  checklist: 'atelier-checklist',
  mode: 'fc-mode',
  analyticsOff: 'fc-analytics-off',
  firstOpen: 'fc-first-open',
  lastOpen: 'fc-last-open',
  wardrobeFor: 'fc-wardrobe-for'
};

// ============================================
// ANALYTICS (privacy-friendly; off unless CONFIG.umamiWebsiteId is set)
// ============================================
const analyticsEnabled = () => !!CONFIG.umamiWebsiteId && store.get(KEYS.analyticsOff, false) !== true;

function loadAnalytics() {
  if (!analyticsEnabled()) return;
  const s = document.createElement('script');
  s.defer = true;
  s.src = CONFIG.umamiScript;
  s.dataset.websiteId = CONFIG.umamiWebsiteId;
  s.dataset.doNotTrack = 'true';
  s.addEventListener('load', recordReturnVisit);
  document.head.appendChild(s);
}

function track(name, data) {
  if (!analyticsEnabled()) return;
  try { if (window.umami && typeof window.umami.track === 'function') window.umami.track(name, data); } catch {}
}

// Returning visitors without cookies or IDs: the phone remembers the day it
// first opened the app and sends only "returned after N days" (bucketed).
function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function recordReturnVisit() {
  const today = todayStr();
  const first = store.get(KEYS.firstOpen, null);
  const last = store.get(KEYS.lastOpen, null);
  if (!first) { store.set(KEYS.firstOpen, today); store.set(KEYS.lastOpen, today); track('first-visit'); return; }
  if (last === today) return;
  store.set(KEYS.lastOpen, today);
  const days = Math.round((new Date(today) - new Date(first)) / 86400000);
  const bucket = days <= 7 ? '1-7 days' : days <= 30 ? '8-30 days' : '31+ days';
  track('return-visit', { since_first: bucket });
}

// ============================================
// NAVIGATION (hash-based: #check, #library, #wardrobe, #shop, #saved)
// ============================================
const VIEWS = ['check', 'library', 'wardrobe', 'shop', 'saved'];

function showView(name, opts = {}) {
  if (!VIEWS.includes(name)) name = 'check';
  $$('.view').forEach(v => { v.hidden = v.id !== 'v-' + name; });
  $$('.nav-item').forEach(a => {
    if (a.dataset.view === name) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (!opts.keepScroll) window.scrollTo(0, 0);
  if (name === 'saved') renderSavedFinds();
  track('section', { name });
}

window.addEventListener('hashchange', () => showView(location.hash.slice(1)));

// Sub-topic chips inside Library and Shop
function showSub(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const view = target.closest('.view');
  $$('.sub', view).forEach(s => { s.hidden = s.id !== id; });
  $$('.chip[data-sub]', view).forEach(c => c.setAttribute('aria-pressed', String(c.dataset.sub === id)));
}
$$('.chip[data-sub]').forEach(c => c.addEventListener('click', () => showSub(c.dataset.sub)));
$$('[data-open-sub]').forEach(a => a.addEventListener('click', () => setTimeout(() => showSub(a.dataset.openSub), 0)));

// ============================================
// FABRIC CHECK — reading the label
// ============================================

// Words that start a new part of the label ("Lining: 100% viscose").
const PART_RE = /\b(sleeve lining|body lining|pocket lining|shell|outer(?: fabric)?|outside|main(?: fabric| body)?|body|self|fabric(?: ?[1-9](?![\d.%]))?|lining(?: ?[1-9](?![\d.%]))?|lined|pocketing|trim(?:ming)?|contrast|rib(?:bing)?|filling|fill|padding|wadding|insulation|coating|backing|base(?: fabric)?)\s*(?::|-(?=\s)|(?=\s*\d))/g;

function partKind(word) {
  if (/sleeve lining/.test(word)) return { kind: 'lining', label: 'Sleeve lining' };
  if (/lining|lined/.test(word)) return { kind: 'lining', label: 'Lining' };
  if (/fill|padding|wadding|insulation/.test(word)) return { kind: 'filling', label: 'Filling' };
  if (/trim|contrast|rib|pocket/.test(word)) return { kind: 'trim', label: 'Trim' };
  if (/backing|base/.test(word)) return { kind: 'backing', label: 'Backing fabric' };
  if (/coating/.test(word)) return { kind: 'main', label: 'Coating' };
  return { kind: 'main', label: 'Main fabric' };
}

// All alias spellings, longest first, for matching words inside a name.
const ALIAS_KEYS = Object.keys(FIBRE_ALIASES);

function lookupFibre(rawName) {
  const name = rawName.toLowerCase().replace(/[^a-zà-ÿ\s'’-]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!name) return null;
  if (FIBRE_ALIASES[name]) return { key: FIBRE_ALIASES[name], alias: name };
  // Try the longest run of words that is a known fibre name
  // ("lenzing ecovero viscose", "cotton exclusive of decoration").
  const words = name.split(' ');
  for (let len = Math.min(words.length, 4); len >= 1; len--) {
    for (let i = 0; i + len <= words.length; i++) {
      const cand = words.slice(i, i + len).join(' ');
      if (FIBRE_ALIASES[cand]) return { key: FIBRE_ALIASES[cand], alias: cand };
    }
  }
  return null;
}

function editDistance(a, b) {
  const m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  }
  return d[m][n];
}

function suggestFibre(raw) {
  const w = raw.toLowerCase().trim();
  if (w.length < 3) return null;
  let best = null, bestD = 3;
  ALIAS_KEYS.forEach(k => {
    if (k.length < 4) return;
    const dist = editDistance(w, k);
    if (dist < bestD) { bestD = dist; best = k; }
  });
  return best;
}

function cleanName(s) {
  return s.replace(/\b(and|with|&|of which)\s*$/i, '').replace(/^\s*(and|&)\b/i, '').replace(/[\s,;:.()\-]+$/g, '').replace(/^[\s,;:.()\-]+/g, '').trim();
}

// Reads the fibres from one part, e.g. "80% wool, 20% polyamide" or "Cotton 100%".
function parseFibres(text) {
  const t = text.replace(/[™®©*]/g, ' ').replace(/(\d),(\d)/g, '$1.$2');
  const startsWithNumber = /^[\s,;:.()\-]*\d/.test(t);
  const re = startsWithNumber
    ? /(\d+(?:\.\d+)?)\s*%?\s*([a-zà-ÿ][a-zà-ÿ\s'’-]*)/gi
    : /([a-zà-ÿ][a-zà-ÿ\s'’-]*?)\s*(\d+(?:\.\d+)?)\s*%/gi;
  const out = [];
  let m;
  while ((m = re.exec(t)) !== null) {
    const pct = parseFloat(startsWithNumber ? m[1] : m[2]);
    const raw = cleanName(startsWithNumber ? m[2] : m[1]);
    if (!raw || isNaN(pct)) continue;
    const found = lookupFibre(raw);
    out.push({ raw, pct, key: found ? found.key : null, alias: found ? found.alias : null });
  }
  return out;
}

// Splits a whole label into parts (main fabric, lining, filling...).
function parseLabel(input) {
  let text = input.toLowerCase().replace(/\s+/g, ' ').replace(/[–—]/g, '-').trim();
  // "50/50 cotton polyester" or "65/35 polyester/cotton" -> "50% cotton, 50% polyester"
  text = text.replace(/\b(\d{1,3})\s*\/\s*(\d{1,3})\s*%?\s+([a-zà-ÿ]+)\s*[\/,&+-]?\s*(?:and\s+)?([a-zà-ÿ]+)/g,
    (all, a, b, f1, f2) => (+a + +b === 100 ? `${a}% ${f1}, ${b}% ${f2}` : all));
  const heads = [];
  let m;
  PART_RE.lastIndex = 0;
  while ((m = PART_RE.exec(text)) !== null) heads.push({ index: m.index, end: m.index + m[0].length, word: m[1] });
  const segments = [];
  if (heads.length === 0) segments.push({ word: '', body: text });
  else {
    const before = text.slice(0, heads[0].index);
    if (/\d/.test(before)) segments.push({ word: '', body: before });
    heads.forEach((h, i) => segments.push({ word: h.word, body: text.slice(h.end, i + 1 < heads.length ? heads[i + 1].index : undefined) }));
  }
  const parts = segments.map(s => {
    const info = s.word ? partKind(s.word) : { kind: 'main', label: 'Main fabric' };
    const fibres = parseFibres(s.body);
    const total = Math.round(fibres.reduce((a, f) => a + f.pct, 0) * 10) / 10;
    return { ...info, fibres, total };
  }).filter(p => p.fibres.length > 0);
  // Just a fibre name with no percentage ("cashmere"): read it as 100%.
  if (!parts.length) {
    const only = lookupFibre(text);
    if (only && text.replace(/[^a-zà-ÿ]/g, '').length <= only.alias.replace(/[^a-zà-ÿ]/g, '').length + 4) {
      parts.push({ kind: 'main', label: 'Main fabric', total: 100, assumed: true,
        fibres: [{ raw: only.alias, pct: 100, key: only.key, alias: only.alias }] });
    }
  }
  // Two parts both called "main" (e.g. "Fabric 1", "Fabric 2"): label them in order.
  let n = 0;
  parts.forEach(p => { if (p.kind === 'main' && parts.filter(q => q.kind === 'main').length > 1) p.label = `Fabric ${++n}`; });
  return parts;
}

// ============================================
// FABRIC CHECK — assessing the main fabric
// ============================================

function amountsFor(fibres) {
  const a = { plant: 0, animal: 0, regen: 0, synthetic: 0, stretch: 0, other: 0, unknown: 0 };
  fibres.forEach(f => {
    if (!f.key) { a.unknown += f.pct; return; }
    const fam = FIBRES[f.key].family;
    if (fam === 'regenerated') a.regen += f.pct; else a[fam] += f.pct;
  });
  a.natural = a.plant + a.animal;
  return a;
}

function shareOf(spec, ctx) {
  // spec like "wool|luxury_wool" or "natural|regen".
  // "fill:down" reads the filling part instead of the main fabric;
  // "fill:any" is the filling's total (0 when no filling was entered).
  if (spec.startsWith('fill:')) {
    const fill = ctx.fill || { amounts: amountsFor([]), fibres: [] };
    const rest = spec.slice(5);
    if (rest === 'any') return fill.fibres.reduce((s, f) => s + f.pct, 0);
    return shareOf(rest, fill);
  }
  return spec.split('|').reduce((sum, name) => {
    if (name in ctx.amounts) return sum + ctx.amounts[name];
    const keys = FIBRE_GROUPS[name] || [name];
    return sum + ctx.fibres.filter(f => keys.includes(f.key)).reduce((s, f) => s + f.pct, 0);
  }, 0);
}

function conditionHolds(condition, ctx) {
  const parts = condition.trim().split(/\s+/);
  if (parts[0] === 'has' || parts[0] === 'lacks') {
    const present = shareOf(parts[1], ctx) > 0;
    return parts[0] === 'has' ? present : !present;
  }
  const [spec, op, num] = parts;
  const value = shareOf(spec, ctx), limit = parseFloat(num);
  if (isNaN(limit)) throw new Error('Unreadable rule: "' + condition + '"');
  switch (op) {
    case '>=': return value >= limit;
    case '>': return value > limit;
    case '<=': return value <= limit;
    case '<': return value < limit;
    case '=': return value === limit;
  }
  throw new Error('Unreadable rule: "' + condition + '"');
}
const allHold = (conds, ctx) => (conds || []).every(c => conditionHolds(c, ctx));

function fillIn(text, ctx) {
  return String(text).replace(/\{(natural|plant|animal|regen|synthetic|stretch)\}/g, (_, k) => Math.round(ctx.amounts[k]));
}

function ratingWord(v) { return v >= 3.25 ? 'High' : v >= 2.25 ? 'Moderate' : 'Low'; }

const RATING_LABELS = { breathability: 'Breathability', durability: 'Durability', pilling: 'Pilling resistance', wrinkle: 'Crease resistance', care: 'Ease of care' };

function expectations(fibres) {
  const rated = fibres.filter(f => f.key && FIBRE_PROPS[f.key]);
  const tot = rated.reduce((s, f) => s + f.pct, 0);
  if (!tot) return null;
  return Object.keys(RATING_LABELS).map(k => ({
    label: RATING_LABELS[k],
    word: ratingWord(rated.reduce((s, f) => s + FIBRE_PROPS[f.key][k] * f.pct, 0) / tot)
  }));
}

// Leather and down need care that the fibre-based note would get wrong.
function specialCare(ctx, globalRule) {
  if (globalRule && shareOf('leather', ctx) >= 50) return 'Leather usually needs specialist cleaning; keep it away from direct heat and condition it now and then. Always follow the care label.';
  if (globalRule) return 'Wipe clean where possible, and keep faux leather away from heat. Always follow the care label.';
  if (ctx.fill && shareOf('fill:down|feather', ctx) >= 50) return 'Down needs washing rarely, on a gentle cycle with a down-friendly detergent, then thorough drying on low heat so it doesn\'t clump. Always follow the care label.';
  return null;
}

function careNote(fibres) {
  // The most delicate fibre (>= 10%) usually decides how to wash it.
  const sig = fibres.filter(f => f.key && f.pct >= 10 && FIBRE_PROPS[f.key]);
  if (!sig.length) return null;
  const delicate = sig.reduce((a, b) => (FIBRE_PROPS[b.key].care < FIBRE_PROPS[a.key].care ? b : a));
  const entry = FIBRE_ENCYCLOPEDIA.find(e => e.key === delicate.key)
    || FIBRE_ENCYCLOPEDIA.find(e => (FIBRE_GROUPS.wool.includes(delicate.key) && e.key === 'merino_wool') || (FIBRE_GROUPS.any_polyester.includes(delicate.key) && e.key === 'polyester') || (FIBRE_GROUPS.nylon.includes(delicate.key) && e.key === 'polyamide'));
  const name = FIBRES[delicate.key].name;
  return entry ? `Care is usually set by the ${name.toLowerCase()}: ${entry.care} Always follow the care label.` : 'Follow the care label.';
}

function riskNotes(ctx) {
  const notes = [];
  const s = k => shareOf(k, ctx);
  if (s('wool|luxury_wool') >= 30) notes.push('Wool can shrink and felt with heat and rubbing: wash cool and gently, and avoid the tumble dryer.');
  if (s('cotton') >= 50) notes.push('Cotton can shrink a little in hot washes or a hot dryer.');
  if (s('viscose') >= 30) notes.push('Viscose can shrink or distort if washed warm; it is weaker while wet.');
  if (s('acrylic') >= 10 || s('cashmere|angora') >= 30) notes.push('Some pilling is likely, especially where it rubs (underarms, sides, cuffs).');
  if (ctx.amounts.stretch > 0) notes.push('Elastane slowly loses stretch over time, faster with heat.');
  return notes;
}

function envNotes(ctx) {
  const fams = ['plant', 'animal', 'regenerated', 'synthetic', 'stretch'].filter(f => (f === 'regenerated' ? ctx.amounts.regen : ctx.amounts[f]) >= 10);
  const notes = fams.map(f => ENV_NOTES[f]);
  if (fams.filter(f => f !== 'stretch').length > 1) notes.push(ENV_NOTES.blend);
  notes.push(ENV_NOTES.always);
  return notes;
}

function otherPartNotes(parts, main) {
  return parts.filter(p => p !== main).map(p => {
    const a = amountsFor(p.fibres);
    let note = '';
    if (p.kind === 'lining') {
      if (shareOf('any_polyester', { amounts: a, fibres: p.fibres }) >= 50) note = 'A polyester lining is smooth and hard-wearing but less breathable than viscose, cupro or silk linings.';
      else if (a.regen >= 50) note = 'A regenerated lining (viscose, cupro, acetate) is smooth and breathes better than polyester, but is more delicate.';
      else if (a.natural >= 50) note = 'A natural-fibre lining is breathable and comfortable.';
    } else if (p.kind === 'filling') {
      if (shareOf('down', { amounts: a, fibres: p.fibres }) >= 50) note = 'Down is a very warm filling for its weight. Warmth depends on how much there is and its fill power, which a good listing will state.';
      else if (a.synthetic >= 50) note = 'Synthetic filling stays warmer than down when damp and is easy to wash, but is usually heavier for the same warmth.';
    }
    return { part: p, note };
  });
}

function assess(garment, parts) {
  const analysis = garment.analysis;
  const checks = GARMENT_CHECKS[garment.checks || analysis] || GARMENT_CHECKS.default;
  const base = { garment, parts, checks };

  if (!parts.length) {
    return { ...base, verdict: 'unclear', title: "We couldn't read that label",
      problem: 'Try the format <strong>98% cotton, 2% elastane</strong>. On a garment the label is usually inside, at the neck or side seam.' };
  }
  const main = parts.find(p => p.kind === 'main') || parts.find(p => p.kind !== 'lining' && p.kind !== 'filling') || parts[0];
  if (main.total < 97 || main.total > 103) {
    return { ...base, main, verdict: 'unclear', title: "The percentages don't add up",
      problem: `The ${esc(main.label.toLowerCase())} adds up to ${main.total}%, not 100%. Check for a missed fibre or a typo. If the label lists a lining, start that part with "Lining:".` };
  }
  const amounts = amountsFor(main.fibres);
  const unknown = main.fibres.filter(f => !f.key);
  if (amounts.unknown >= 10) {
    return { ...base, main, unknown, verdict: 'unclear', title: "We didn't recognise every fibre",
      problem: 'Check the spelling, or tap a suggestion below.' };
  }
  const fillPart = parts.find(p => p.kind === 'filling');
  const ctx = { amounts, fibres: main.fibres,
    fill: fillPart ? { amounts: amountsFor(fillPart.fibres), fibres: fillPart.fibres } : null };
  const rules = SUITABILITY_RULES[analysis] || SUITABILITY_RULES.default;
  const match = r => allHold(r.when, ctx) && (!r.any || r.any.some(g => allHold(g, ctx)));
  const globalRule = GLOBAL_RULES.find(match);
  const rule = globalRule || rules.find(match);
  const reasons = [];
  (rule.reasons || []).forEach(r => {
    let text = r;
    if (typeof r === 'object') text = allHold(r.when, ctx) ? r.text : r.otherwise;
    if (text) reasons.push(fillIn(text, ctx));
  });
  return {
    ...base, main, unknown, ctx,
    verdict: rule.verdict, title: fillIn(rule.title, ctx),
    plus: fillIn(rule.plus || '', ctx), watch: fillIn(rule.watch || '', ctx),
    reasons, ratings: globalRule ? null : expectations(main.fibres), care: specialCare(ctx, globalRule) || careNote(main.fibres),
    risks: riskNotes(ctx), env: envNotes(ctx), others: otherPartNotes(parts, main)
  };
}

// ============================================
// FABRIC CHECK — form and result
// ============================================
const GARMENT_BY_VALUE = {};
GARMENTS.forEach(g => g.items.forEach(i => { GARMENT_BY_VALUE[i.value] = i; }));

// "Shopping for" (Everyone / Women / Men) is one choice shared with the
// Wardrobe. Women-only garment types (dress, bra…) are hidden for "Men".
function currentWho() { const w = store.get(KEYS.wardrobeFor, 'all'); return ['all', 'women', 'men'].includes(w) ? w : 'all'; }
function fillGarments() {
  const sel = $('#garment-type');
  const keep = sel.value, who = currentWho();
  const fits = i => !i.for || who === 'all' || i.for === who;
  sel.innerHTML = '<option value="">Choose a garment…</option>' + GARMENTS.map(g => {
    const items = g.items.filter(fits);
    return items.length ? `<optgroup label="${esc(g.group)}">${items.map(i => `<option value="${esc(i.value)}">${esc(i.label)}</option>`).join('')}</optgroup>` : '';
  }).join('');
  sel.value = GARMENT_BY_VALUE[keep] && fits(GARMENT_BY_VALUE[keep]) ? keep : '';
}
// Pick a garment from an example or a saved find, widening the list if it is hidden.
function setGarment(value) {
  const g = GARMENT_BY_VALUE[value];
  if (!g) return;
  if (g.for && currentWho() !== 'all' && g.for !== currentWho()) setWho('all');
  $('#garment-type').value = value;
}
function setWho(who) {
  store.set(KEYS.wardrobeFor, who);
  const radio = $(`input[name="who"][value="${who}"]`);
  if (radio) radio.checked = true;
  fillGarments();
  renderWardrobe();
}
fillGarments();
(function restoreWho() {
  const radio = $(`input[name="who"][value="${currentWho()}"]`);
  if (radio) radio.checked = true;
  $$('input[name="who"]').forEach(r => r.addEventListener('change', () => {
    setWho(r.value);
    track('shopping-for', { for: r.value });
  }));
})();

// The hint under the label box changes for garments where a second part matters most.
const DEFAULT_HINT = $('#label-hint') ? $('#label-hint').innerHTML : '';
$('#garment-type').addEventListener('change', () => {
  const g = GARMENT_BY_VALUE[$('#garment-type').value];
  const hint = $('#label-hint');
  if (!hint) return;
  hint.innerHTML = g && g.analysis === 'puffer'
    ? 'Include the filling. It decides the warmth, e.g. "Shell: 100% polyamide. Filling: 90% down, 10% feather".'
    : DEFAULT_HINT;
});

function currentMode() { return ($('input[name="mode"]:checked') || {}).value || 'shop'; }
(function restoreMode() {
  const saved = store.get(KEYS.mode, 'shop');
  const radio = $(`input[name="mode"][value="${saved === 'online' ? 'online' : 'shop'}"]`);
  if (radio) radio.checked = true;
  $$('input[name="mode"]').forEach(r => r.addEventListener('change', () => {
    store.set(KEYS.mode, currentMode());
    if (lastResult) renderResult(lastResult);
  }));
})();

$$('.example-chip').forEach(chip => chip.addEventListener('click', () => {
  $('#composition-input').value = chip.dataset.fill;
  if (chip.dataset.garment) setGarment(chip.dataset.garment);
  runCheck();
}));

$('#check-form').addEventListener('submit', e => { e.preventDefault(); runCheck(); });

let lastResult = null;

function runCheck() {
  const garment = GARMENT_BY_VALUE[$('#garment-type').value];
  const text = $('#composition-input').value;
  const out = $('#check-result');
  if (!garment) {
    out.innerHTML = '<div class="notice">Choose what the garment is first, so the answer fits how it will be worn.</div>';
    $('#garment-type').focus();
    return;
  }
  if (!text.trim()) {
    out.innerHTML = '<div class="notice">Enter the composition, e.g. <em>98% cotton, 2% elastane</em>.</div>';
    $('#composition-input').focus();
    return;
  }
  const result = assess(garment, parseLabel(text));
  result.composition = text.trim();
  lastResult = result;
  renderResult(result);
  track('check', { garment: garment.analysis, result: result.verdict, mode: currentMode() });
  out.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function fibreRow(f) {
  if (!f.key) return `<li class="fx"><span class="fx-name">${esc(f.raw)}</span><span class="fx-pct">${f.pct}%</span><span class="fx-role">Not recognised</span></li>`;
  const fib = FIBRES[f.key];
  const note = f.alias && ALIAS_NOTES[f.alias] ? ` ${ALIAS_NOTES[f.alias]}` : '';
  return `<li class="fx"><span class="fx-name">${esc(fib.name)}</span><span class="fx-pct">${f.pct}%</span>
    <span class="fam">${esc(FAMILIES[fib.family].label)}</span><span class="fx-role">${esc(fib.role)}${esc(note)}</span></li>`;
}

// Three-step scale: Think twice / Worth considering / Strong match.
// Bars fill up to the step, and the matching word is marked, so the answer
// doesn't rely on colour alone.
function scaleHtml(verdict) {
  const v = VERDICTS[verdict];
  const steps = ['poor', 'tradeoffs', 'well'];
  return `<div class="scale" role="img" aria-label="Fabric match: ${esc(v.label)}, ${v.step} of 3">
    <div class="scale-bars">${steps.map((s, i) => `<span class="${i < v.step ? 'on' : ''}"></span>`).join('')}</div>
    <div class="scale-words" aria-hidden="true">${steps.map(s => `<span class="${s === verdict ? 'here' : ''}">${esc(VERDICTS[s].label)}</span>`).join('')}</div>
  </div>`;
}

function renderResult(r) {
  const out = $('#check-result');
  const mode = currentMode();
  const checks = r.checks[mode] || r.checks.shop;
  const v = VERDICTS[r.verdict];

  if (r.verdict === 'unclear') {
    let sugg = '';
    if (r.unknown && r.unknown.length) {
      sugg = '<ul class="sugg">' + r.unknown.map(u => {
        const s = suggestFibre(u.raw);
        return `<li>"${esc(u.raw)}"${s ? ` <button type="button" class="link-btn" data-fix="${esc(u.raw)}" data-to="${esc(s)}">Did you mean ${esc(s)}?</button>` : ' is not in our fibre list yet.'}</li>`;
      }).join('') + '</ul>';
    }
    out.innerHTML = `<div class="answer v-unclear"><p class="v-pill">${esc(v.label)}</p><h2 class="answer-title">${esc(r.title)}</h2><p>${r.problem}</p>${sugg}</div>`;
    $$('[data-fix]', out).forEach(b => b.addEventListener('click', () => {
      const input = $('#composition-input');
      input.value = input.value.replace(new RegExp(b.dataset.fix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), b.dataset.to);
      runCheck();
    }));
    return;
  }

  const unknownNote = r.unknown && r.unknown.length
    ? `<p class="small-note">Not recognised: ${r.unknown.map(u => `"${esc(u.raw)}" (${u.pct}%)`).join(', ')}. The answer is based on the rest.</p>` : '';

  out.innerHTML = `
  <div class="answer v-${r.verdict}">
    ${scaleHtml(r.verdict)}
    <p class="v-nudge">${esc(v.nudge)} <span class="v-for">(${esc(r.garment.label.toLowerCase())})</span></p>
    <h2 class="answer-title">${esc(r.title)}</h2>
    <ul class="quick">
      <li><span class="q-k">Strength</span>${esc(r.plus)}</li>
      <li><span class="q-k">Watch for</span>${esc(r.watch)}</li>
      <li><span class="q-k">${mode === 'online' ? 'Check online' : 'Check now'}</span>${esc(checks[0])}</li>
    </ul>
    ${unknownNote}
    <div class="answer-actions">
      <button type="button" class="primary-btn small" id="save-open">Save this find</button>
      <span class="helpful" id="helpful">Helpful? <button type="button" class="link-btn" data-help="yes">Yes</button> · <button type="button" class="link-btn" data-help="no">Not really</button></span>
    </div>
    <div id="save-form-slot"></div>

    <details class="more">
      <summary>More detail</summary>

      <h3 class="layer"><span class="tag t-fact">Label fact</span> What the label tells us</h3>
      <ul class="fx-list">${r.main.fibres.map(fibreRow).join('')}</ul>
      ${r.others.map(o => `<p class="part-h">${esc(o.part.label)}</p><ul class="fx-list">${o.part.fibres.map(fibreRow).join('')}</ul>${o.note ? `<p class="small-note">${esc(o.note)}</p>` : ''}`).join('')}

      <h3 class="layer"><span class="tag t-exp">General expectation</span> What to expect</h3>
      ${r.reasons.map(t => `<p>${esc(t)}</p>`).join('')}
      ${r.ratings ? `<dl class="ratings">${r.ratings.map(x => `<div><dt>${esc(x.label)}</dt><dd>${esc(x.word)}</dd></div>`).join('')}</dl>
      <p class="small-note">Typical for these fibres. Weave, weight and finishing can change all of these.</p>` : ''}
      ${r.risks.length ? `<ul class="plain">${r.risks.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      ${r.care ? `<p>${esc(r.care)}</p>` : ''}

      <h3 class="layer"><span class="tag t-exp">General expectation</span> Environmental notes</h3>
      <ul class="plain">${r.env.map(t => `<li>${esc(t)}</li>`).join('')}</ul>

      <h3 class="layer"><span class="tag t-cant">Not on the label</span> What the label can't tell you</h3>
      <ul class="plain">${r.checks.cant.concat(LABEL_LIMITS).map(t => `<li>${esc(t)}</li>`).join('')}</ul>

      <h3 class="layer">${mode === 'online' ? 'What to check online' : 'What to check in the shop'}</h3>
      <ol class="plain">${checks.map(t => `<li>${esc(t)}</li>`).join('')}</ol>
      <p class="small-note">${mode === 'online'
        ? 'When it arrives, do the hands-on checks at home before removing the tags. <a href="#shop" data-open-sub="shop-online">More on buying online</a>.'
        : '<a href="#shop" data-open-sub="shop-tests">How to do the hands-on checks</a>.'}</p>
    </details>
  </div>`;

  $('#save-open', out).addEventListener('click', () => openSaveForm($('#save-form-slot', out), {
    garment: r.garment.value, garmentLabel: r.garment.label, composition: r.composition,
    verdict: r.verdict, title: r.title, name: r.garment.label
  }));
  $$('[data-help]', out).forEach(b => b.addEventListener('click', () => {
    track('helpful', { answer: b.dataset.help, garment: r.garment.analysis });
    const fb = CONFIG.feedbackUrl && /^https:\/\//.test(CONFIG.feedbackUrl)
      ? ` <a href="${esc(CONFIG.feedbackUrl)}" target="_blank" rel="noopener">Tell us more</a>` : '';
    $('#helpful', out).innerHTML = `Thanks for letting us know.${fb}`;
  }));
  $$('[data-open-sub]', out).forEach(a => a.addEventListener('click', () => setTimeout(() => showSub(a.dataset.openSub), 0)));
}

// ============================================
// SAVED FINDS
// ============================================
const LEGACY_VERDICT = { excellent: 'well', good: 'well', okay: 'tradeoffs', poor: 'poor' };
const safeLink = url => /^https?:\/\//i.test(String(url || '').trim()) ? String(url).trim() : '';

function loadFinds() { const f = store.get(KEYS.finds, []); return Array.isArray(f) ? f : []; }
function saveFinds(finds) { return store.set(KEYS.finds, finds); }

function openSaveForm(slot, find) {
  const f = { name: '', retailer: '', price: '', link: '', note: '', ...find };
  slot.innerHTML = `
  <form class="save-form" novalidate>
    <label class="field-label" for="sf-name">Name</label>
    <input class="text-input" id="sf-name" name="name" maxlength="80" value="${esc(f.name)}">
    <div class="two">
      <div><label class="field-label" for="sf-retailer">Retailer</label>
      <input class="text-input" id="sf-retailer" name="retailer" maxlength="60" value="${esc(f.retailer)}"></div>
      <div><label class="field-label" for="sf-price">Price</label>
      <input class="text-input" id="sf-price" name="price" maxlength="20" inputmode="decimal" placeholder="£" value="${esc(f.price)}"></div>
    </div>
    <label class="field-label" for="sf-link">Link</label>
    <input class="text-input" id="sf-link" name="link" type="url" maxlength="500" placeholder="https://" value="${esc(f.link)}">
    <label class="field-label" for="sf-note">Notes</label>
    <textarea class="text-input" id="sf-note" name="note" rows="2" maxlength="500" placeholder="Size, colour, what you liked">${esc(f.note)}</textarea>
    <div class="btn-row"><button type="submit" class="primary-btn small">${f.id ? 'Save changes' : 'Save'}</button>
    <button type="button" class="ghost-btn" data-cancel>Cancel</button></div>
    <p class="form-msg" role="status"></p>
  </form>`;
  const form = $('form', slot);
  $('[data-cancel]', form).addEventListener('click', () => { slot.innerHTML = ''; });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const link = data.link.trim();
    if (link && !safeLink(link)) { $('.form-msg', form).textContent = 'Links need to start with https://'; return; }
    const finds = loadFinds();
    const record = { ...f, ...data, link, id: f.id || String(Date.now()), date: f.date || new Date().toISOString() };
    const i = finds.findIndex(x => x.id === record.id);
    if (i >= 0) finds[i] = record; else finds.unshift(record);
    if (!saveFinds(finds)) { $('.form-msg', form).textContent = "Couldn't save: this browser is blocking storage (private browsing?)."; return; }
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    if (!f.id) track('save', { garment: (GARMENT_BY_VALUE[record.garment] || {}).analysis || 'other' });
    slot.innerHTML = f.id ? '' : '<p class="small-note">Saved. <a href="#saved">See your saved finds</a>.</p>';
    if (f.id) renderSavedFinds();
  });
  $('#sf-name', form).focus();
}

function renderSavedFinds() {
  const container = $('#saved-list');
  const finds = loadFinds();
  if (!finds.length) {
    container.innerHTML = `<div class="empty-state"><p class="empty-title">Nothing saved yet</p>
      <p>Check a fabric, then tap <strong>Save this find</strong> to keep it here with the price, shop and your notes.</p></div>`;
    return;
  }
  container.innerHTML = finds.map(f => {
    const verdict = VERDICTS[f.verdict] ? f.verdict : (LEGACY_VERDICT[f.verdict] || 'tradeoffs');
    const date = new Date(f.date);
    const when = isNaN(date) ? '' : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    const link = safeLink(f.link);
    const price = /^\d+(\.\d{1,2})?$/.test(String(f.price).trim()) ? '£' + String(f.price).trim() : f.price;
    const meta = [f.retailer, price].filter(Boolean).map(esc).join(' · ');
    return `<article class="saved-card v-${verdict}" data-id="${esc(f.id)}">
      <p class="v-pill">${esc(VERDICTS[verdict].label)}</p>
      <h2 class="saved-name">${esc(f.name || f.garmentLabel || 'Saved find')}</h2>
      ${meta ? `<p class="saved-meta">${meta}</p>` : ''}
      <p class="saved-title">${esc(f.title || '')}</p>
      <p class="saved-comp"><span class="q-k">Composition</span>${esc(f.composition || '')}</p>
      ${f.note ? `<p class="saved-note">${esc(f.note)}</p>` : ''}
      ${link ? `<p><a href="${esc(link)}" target="_blank" rel="noopener noreferrer">View product</a></p>` : ''}
      <p class="saved-date">${esc(f.garmentLabel || '')}${when ? ` · saved ${esc(when)}` : ''}</p>
      <div class="btn-row"><button type="button" class="link-btn" data-edit>Edit</button><button type="button" class="link-btn" data-recheck>Check again</button><button type="button" class="link-btn danger" data-del>Remove</button></div>
      <div class="edit-slot"></div>
    </article>`;
  }).join('');
  $$('.saved-card', container).forEach(card => {
    const id = card.dataset.id;
    const find = () => loadFinds().find(x => x.id === id);
    $('[data-edit]', card).addEventListener('click', () => openSaveForm($('.edit-slot', card), find()));
    $('[data-del]', card).addEventListener('click', () => {
      if (confirm('Remove this saved find?')) { saveFinds(loadFinds().filter(x => x.id !== id)); renderSavedFinds(); }
    });
    $('[data-recheck]', card).addEventListener('click', () => {
      const f = find();
      if (GARMENT_BY_VALUE[f.garment]) setGarment(f.garment);
      $('#composition-input').value = f.composition || '';
      location.hash = '#check';
      setTimeout(runCheck, 0);
    });
  });
}

// Export / import as a small file, so data can be moved or backed up.
$('#export-btn').addEventListener('click', async () => {
  const payload = { app: 'the-fabric-companion', format: 1, exported: new Date().toISOString(),
    finds: loadFinds(), wardrobe: store.get(KEYS.checklist, {}) };
  const name = `fabric-companion-${todayStr()}.json`;
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const msg = $('#io-msg');
  try {
    const file = new File([blob], name, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] }) && /iPhone|iPad|Android/i.test(navigator.userAgent)) {
      await navigator.share({ files: [file], title: 'The Fabric Companion data' });
    } else {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }
    msg.textContent = `Exported ${payload.finds.length} saved find(s) and your wardrobe ticks.`;
    track('export');
  } catch (err) {
    if (err && err.name === 'AbortError') return;
    msg.textContent = "Export didn't work in this browser.";
  }
});

$('#import-file').addEventListener('change', e => {
  const file = e.target.files && e.target.files[0];
  const msg = $('#io-msg');
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!data || data.app !== 'the-fabric-companion' || !Array.isArray(data.finds)) throw new Error('format');
      const clean = x => (typeof x === 'string' ? x.slice(0, 500) : x == null ? '' : String(x).slice(0, 500));
      const fields = ['id', 'date', 'garment', 'garmentLabel', 'composition', 'verdict', 'title', 'name', 'retailer', 'price', 'link', 'note'];
      const incoming = data.finds.filter(f => f && typeof f === 'object').map(f => Object.fromEntries(fields.map(k => [k, clean(f[k])])));
      const finds = loadFinds();
      let added = 0;
      incoming.forEach(f => { if (!f.id) f.id = String(Date.now() + Math.random()); if (!finds.some(x => x.id === f.id)) { finds.push(f); added++; } });
      saveFinds(finds);
      if (data.wardrobe && typeof data.wardrobe === 'object') {
        const ticks = store.get(KEYS.checklist, {});
        Object.keys(data.wardrobe).forEach(k => { if (data.wardrobe[k] === true) ticks[String(k).slice(0, 200)] = true; });
        store.set(KEYS.checklist, ticks);
        renderWardrobe();
      }
      msg.textContent = `Imported ${added} new saved find(s).`;
      renderSavedFinds();
    } catch {
      msg.textContent = "That file isn't a Fabric Companion export.";
    }
    e.target.value = '';
  };
  reader.readAsText(file);
});

// ============================================
// WARDROBE (capsule + ticks)
// ============================================
const SEASON_NAMES = { foundation: 'Year-round', spring: 'Spring', summer: 'Summer', autumn: 'Autumn', winter: 'Winter' };
let currentSeason = 'foundation';

const itemId = (season, cat, item) => `${season}__${cat}__${item}`; // same format as before the rename

const WARDROBE_FOR = { all: 'Everyone', women: 'Women', men: 'Men' };
const FOR_TAG = { women: 'Womenswear', men: 'Menswear' };
const SHOWING = {
  all: 'Showing: <strong>everyone\'s wardrobe</strong>. Pieces just for women or just for men are tagged.',
  women: 'Showing: <strong>women\'s wardrobe</strong>. Shared pieces plus pieces just for women.',
  men: 'Showing: <strong>men\'s wardrobe</strong>. Shared pieces plus pieces just for men.'
};
const shows = (it, who) => !it.for || who === 'all' || it.for === who;

function renderWardrobe() {
  const ticks = store.get(KEYS.checklist, {});
  let who = store.get(KEYS.wardrobeFor, 'all');
  if (!WARDROBE_FOR[who]) who = 'all';

  // The "Show pieces for" switch is built here so index.html doesn't need to change.
  let forBox = $('#wardrobe-for');
  if (!forBox) {
    forBox = document.createElement('div');
    forBox.id = 'wardrobe-for';
    forBox.className = 'for-box';
        $('#season-chips').before(forBox);
  }
  // A segmented switch that looks different from the season chips, plus a
  // banner that says in words which wardrobe is showing.
  forBox.innerHTML = '<p class="field-label who-label" id="for-label">Whose wardrobe?</p><div class="seg-row seg-3 who-row" role="group" aria-labelledby="for-label">' +
    Object.keys(WARDROBE_FOR).map(k =>
      `<button type="button" class="who-btn" data-for="${k}" aria-pressed="${k === who}">${WARDROBE_FOR[k]}</button>`).join('') +
    `</div><p class="showing" role="status">${SHOWING[who]}</p>`;
  $$('#wardrobe-for .who-btn').forEach(c => c.addEventListener('click', () => {
    setWho(c.dataset.for);
    track('wardrobe-for', { for: c.dataset.for });
  }));

  $('#season-chips').innerHTML = Object.keys(CAPSULE).map(s =>
    `<button type="button" class="chip" data-season="${esc(s)}" aria-pressed="${s === currentSeason}">${esc(SEASON_NAMES[s] || s)}</button>`).join('');
  $$('#season-chips .chip').forEach(c => c.addEventListener('click', () => { currentSeason = c.dataset.season; renderWardrobe(); }));

  const data = CAPSULE[currentSeason];
  let total = 0, owned = 0;
  Object.entries(CAPSULE).forEach(([s, season]) => season.categories.forEach(cat => cat.items.forEach(it => {
    if (!shows(it, who)) return;
    total++; if (ticks[itemId(s, cat.name, it.name)]) owned++;
  })));
  $('#owned-count').textContent = `You have ticked ${owned} of ${total} pieces${who === 'all' ? '' : ` in the ${who === 'men' ? 'men' : 'women'}'s wardrobe`}, across all seasons.`;

  $('#capsule-content').innerHTML = `<p class="capsule-intro">${esc(data.intro)}</p>` + data.categories.map(cat => {
    const items = cat.items.filter(it => shows(it, who));
    if (!items.length) return '';
    return `
    <h2 class="cat-title">${esc(cat.name)}</h2>
    <ul class="items">${items.map(it => {
      const id = itemId(currentSeason, cat.name, it.name);
      const has = !!ticks[id];
      const tag = it.for && who === 'all' ? ` <span class="for-tag">${FOR_TAG[it.for]}</span>` : '';
      return `<li class="item ${has ? 'owned' : ''}">
        <div class="item-main">
          <p class="item-name">${esc(it.name)}${it.essential ? ' <span class="ess">Essential</span>' : ''}${tag}</p>
          <p class="item-desc">${esc(it.desc)}</p>
          <p class="item-spec"><span class="q-k">Look for</span>${it.spec}</p>
        </div>
        <button type="button" class="tick" data-id="${esc(id)}" aria-pressed="${has}" aria-label="I have: ${esc(it.name)}"><span aria-hidden="true">${has ? '✓' : ''}</span></button>
      </li>`;
    }).join('')}</ul>`;
  }).join('');
  $$('#capsule-content .tick').forEach(b => b.addEventListener('click', () => {
    const t = store.get(KEYS.checklist, {});
    if (t[b.dataset.id]) delete t[b.dataset.id]; else t[b.dataset.id] = true;
    store.set(KEYS.checklist, t);
    renderWardrobe();
  }));
}
$('#reset-checklist').addEventListener('click', () => {
  if (confirm('Clear all your wardrobe ticks?')) { store.set(KEYS.checklist, {}); renderWardrobe(); }
});

// ============================================
// LIBRARY
// ============================================
const listHtml = (items, cls = 'plain') => `<ul class="${cls}">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;

function renderLibrary() {
  // Fibres, grouped by family
  const order = ['Natural · plant', 'Natural · animal', 'Regenerated', 'Synthetic', 'Stretch'];
  $('#lib-fibres').innerHTML = `<p class="intro">Every fibre has strengths and trade-offs. Blends exist to combine them: a little polyamide makes wool last longer, a little elastane adds stretch.</p>` +
    order.map(type => {
      const entries = FIBRE_ENCYCLOPEDIA.filter(f => f.type === type);
      if (!entries.length) return '';
      const famKey = Object.keys(FAMILIES).find(k => FAMILIES[k].label === type);
      return `<h2 class="cat-title">${esc(type)}</h2>${famKey ? `<p class="small-note">${esc(FAMILIES[famKey].about)}</p>` : ''}` + entries.map(f => {
        const props = FIBRE_PROPS[f.key];
        const ratings = props ? `<dl class="ratings">${Object.keys(RATING_LABELS).map(k => `<div><dt>${RATING_LABELS[k]}</dt><dd>${ratingWord(props[k])}</dd></div>`).join('')}</dl>` : '';
        return `<details class="card"><summary><span class="card-title">${esc(f.name)}</span></summary>
          <p>${f.what}</p>${ratings}
          <h3 class="mini">Strengths</h3>${listHtml(f.strengths, 'good-list')}
          <h3 class="mini">Watch for</h3>${listHtml(f.watch, 'avoid-list')}
          <h3 class="mini">Best for</h3><p>${f.best}</p>
          <h3 class="mini">Care</h3><p>${f.care}</p></details>`;
      }).join('');
    }).join('') + `<p class="small-note">Ratings are general expectations for the fibre. Weave, yarn and weight change real-world results.</p>`;

  $('#lib-care').innerHTML = `<p class="intro">Good care can add years to a garment. Always check the care label first.</p>` + CARE_GUIDE.map(c => `
    <details class="card"><summary><span class="card-title">${esc(c.fibre)}</span><span class="card-sub">${esc(c.summary)}</span></summary>
      <h3 class="mini">Washing</h3>${listHtml(c.wash)}
      <h3 class="mini">Drying</h3>${listHtml(c.dry)}
      <h3 class="mini">Storing</h3>${listHtml(c.store)}
      <h3 class="mini">Reviving</h3><p>${c.revive}</p></details>`).join('');

  $('#lib-symbols').innerHTML = `<p class="intro">The common care-label symbols. A cross through a symbol always means "don't". Dots show heat: more dots, more heat.</p>` +
    CARE_SYMBOLS.map(g => `<h2 class="cat-title">${esc(g.group)}</h2><ul class="symbols">${g.items.map(s =>
      `<li><span class="symbol-icon">${s.svg}</span><span><strong>${esc(s.name)}</strong><br>${esc(s.meaning)}</span></li>`).join('')}</ul>`).join('');

  renderPrivacy();
}

function renderPrivacy() {
  const on = analyticsEnabled();
  const configured = !!CONFIG.umamiWebsiteId;
  $('#lib-privacy').innerHTML = `
    <h2 class="cat-title">Privacy</h2>
    <p><strong>No account, no cookies, no personal details.</strong> Your saved finds and wardrobe ticks are stored only on this device.</p>
    <p>${configured
      ? 'To understand which features are useful, the app counts visits and a few anonymous events using <a href="https://umami.is" target="_blank" rel="noopener">Umami</a>, which does not use cookies. It records things like "a fabric check was completed for a coat" or "returned after 8–30 days". It never sends the labels you type, your notes, links, prices or anything that identifies you.'
      : 'This copy of the app does not send any usage statistics.'}</p>
    ${configured ? `<p><label class="switch"><input type="checkbox" id="analytics-toggle" ${on ? 'checked' : ''}> Share anonymous usage statistics</label></p>` : ''}
    <p>To remove everything the app has stored, clear this site's data in your browser settings.</p>`;
  const t = $('#analytics-toggle');
  if (t) t.addEventListener('change', () => { store.set(KEYS.analyticsOff, !t.checked); if (t.checked) loadAnalytics(); });
}

// ============================================
// SHOP
// ============================================
function renderShop() {
  $('#shop-guides').innerHTML = `<p class="intro">What to look for, garment by garment.</p>` + Object.values(MATERIAL_GUIDES).map(m => `
    <details class="card"><summary><span class="card-title">${esc(m.name)}</span><span class="card-sub">${esc(m.sub)}</span></summary>
      <h2 class="mini">${m.idealTitle || 'Good compositions'}</h2>${listHtml(m.ideal, 'good-list')}
      <h2 class="mini">Practical note</h2><p>${m.weight_note}</p>
      ${m.extra || ''}
      <h2 class="mini">Watch for</h2>${listHtml(m.avoid, 'avoid-list')}</details>`).join('');

  $('#shop-online').innerHTML = `<p class="intro">You can't touch the fabric online, but the listing, photos and reviews tell you a lot.</p>` +
    ONLINE_GUIDE.map((g, i) => `<div class="step"><span class="step-n">${i + 1}</span><div><h2 class="step-title">${esc(g.title)}</h2><p>${esc(g.body)}</p></div></div>`).join('');

  $('#shop-tests').innerHTML = `<p class="intro">Quick checks that take seconds in a shop, or at home before you remove the tags.</p>` + HAND_FEEL_TESTS.map(t => `
    <details class="card"><summary><span class="card-title">${esc(t.name)}</span><span class="card-sub">${esc(t.when)}</span></summary>
      <h3 class="mini">How</h3><p>${esc(t.how)}</p>
      <h3 class="mini">Good sign</h3><p>${esc(t.pass)}</p>
      <h3 class="mini">Warning sign</h3><p>${esc(t.fail)}</p>
      ${t.online ? `<h3 class="mini">Shopping online?</h3><p>${esc(t.online)}</p>` : ''}
      <p class="small-note">${esc(t.note)}</p></details>`).join('');

  $('#shop-rules').innerHTML = `<p class="intro">Principles for buying less and choosing well.</p>` + RULES.map(r => `
    <div class="rule"><p class="rule-n">${esc(r.num)}</p><h2 class="rule-title">${esc(r.title)}</h2><p>${r.body}</p></div>`).join('');
}

// ============================================
// START
// ============================================
renderLibrary();
renderShop();
renderWardrobe();
if (CONFIG.feedbackUrl && /^https:\/\//.test(CONFIG.feedbackUrl)) {
  $('#feedback-link').href = CONFIG.feedbackUrl;
  $('#feedback-link-wrap').hidden = false;
}
loadAnalytics();
showView(location.hash.slice(1) || 'check');

// Footer version, from config.js
if ($('#app-version') && CONFIG.version) $('#app-version').textContent = CONFIG.version;
