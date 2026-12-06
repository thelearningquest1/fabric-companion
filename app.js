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

// Sub-topic chips inside Library and Buying Guide
function showSub(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const view = target.closest('.view');
  $$('.sub', view).forEach(s => { s.hidden = s.id !== id; });
  $$('.chip[data-sub]', view).forEach(c => c.setAttribute('aria-pressed', String(c.dataset.sub === id)));
}
$$('.chip[data-sub]').forEach(c => c.addEventListener('click', () => showSub(c.dataset.sub)));
// Links that open a Library or Buying Guide topic (also ones added later).
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('[data-open-sub]');
  if (a) setTimeout(() => showSub(a.dataset.openSub), 0);
});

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

// Every known fibre name in a piece of text, longest names first
// ("cotton polyester" -> cotton, polyester).
function fibresIn(text) {
  const words = text.toLowerCase().replace(/[^a-zà-ÿ\s'’-]/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  const found = [];
  for (let i = 0; i < words.length;) {
    let hit = null;
    for (let len = Math.min(4, words.length - i); len >= 1 && !hit; len--) {
      const cand = words.slice(i, i + len).join(' ');
      if (FIBRE_ALIASES[cand] && (cand.length > 2 || len > 1)) hit = { alias: cand, key: FIBRE_ALIASES[cand], len };
    }
    if (hit) { found.push(hit); i += hit.len; } else i++;
  }
  return found;
}

// Reads the fibres from one part, e.g. "80% wool, 20% polyamide" or "Cotton 100%".
// Also notes fibre names that have no percentage, and percentages with no
// fibre name, so the result can say exactly what is missing.
function parseFibres(text) {
  const t = text.replace(/[™®©*]/g, ' ').replace(/(\d),(\d)/g, '$1.$2');
  // Labels put the number first ("80% wool") or last ("Wool 80%"). Read it
  // both ways and keep the reading that finds more known fibres.
  const read = numberFirst => {
    const re = numberFirst
      ? /(\d+(?:\.\d+)?)\s*%?\s*([a-zà-ÿ][a-zà-ÿ\s'’-]*)/gi
      : /([a-zà-ÿ][a-zà-ÿ\s'’-]*?)\s*(\d+(?:\.\d+)?)\s*%/gi;
    const out = [];
    let leftover = t, m;
    while ((m = re.exec(t)) !== null) {
      const pct = parseFloat(numberFirst ? m[1] : m[2]);
      const raw = cleanName(numberFirst ? m[2] : m[1]);
      if (!raw || isNaN(pct)) continue;
      leftover = leftover.replace(m[0], ' ');
      const found = lookupFibre(raw);
      out.push({ raw, pct, key: found ? found.key : null, alias: found ? found.alias : null });
    }
    return { out, leftover, known: out.filter(f => f.key).length };
  };
  const a = read(true), b = read(false);
  const startsWithNumber = /^[\s,;:.()\-]*\d/.test(t);
  const pick = a.known !== b.known ? (a.known > b.known ? a : b)
    : a.out.length !== b.out.length ? (a.out.length > b.out.length ? a : b)
    : (startsWithNumber ? a : b);
  const { out, leftover } = pick;
  // Numbers left over have no fibre name ("30%").
  const numberOnly = (leftover.match(/\d+(?:\.\d+)?\s*%/g) || []).map(s => s.replace(/\s/g, ''));
  // Fibre names left over have no percentage ("80% wool, polyamide").
  // Names already listed are ignored: labels often repeat a fibre in
  // other languages ("100% cotton / coton / algodón").
  const missingPct = [];
  fibresIn(leftover).forEach(f => {
    if (!out.some(o => o.key === f.key) && !missingPct.includes(f.alias)) missingPct.push(f.alias);
  });
  return { fibres: out, numberOnly, missingPct };
}

// The same fibre listed twice in one part is combined, and noted.
function mergeDuplicates(fibres) {
  const merged = [], dupes = [];
  fibres.forEach(f => {
    const same = merged.find(g => (f.key ? g.key === f.key : !g.key && g.raw === f.raw));
    if (same) { same.pct = Math.round((same.pct + f.pct) * 10) / 10; if (!dupes.includes(same.raw)) dupes.push(same.raw); }
    else merged.push({ ...f });
  });
  return { merged, dupes };
}

// Splits a whole label into parts (main fabric, lining, filling...).
// Returns the list of parts; problems found while reading are attached
// to the list as `issues` so the assessment can explain them.
function parseLabel(input) {
  let text = input.toLowerCase().replace(/\s+/g, ' ').replace(/[–—−]/g, '-').trim();
  const issues = { negative: [], numberOnly: [], missingPct: [] };
  const negRe = /(^|[\s,;:(])-(\d+(?:[.,]\d+)?)\s*%/g;
  let nm;
  while ((nm = negRe.exec(text)) !== null) {
    // "Shell -80% wool" is a separator after a part name, not a minus.
    if (/(shell|outer|main|body|lining|fabric|filling|fill|trim|backing|coating|padding)\s*$/.test(text.slice(0, nm.index + nm[1].length))) continue;
    issues.negative.push('-' + nm[2] + '%');
  }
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
    if (/\d|[a-z]{3}/.test(before)) segments.push({ word: '', body: before });
    heads.forEach((h, i) => segments.push({ word: h.word, body: text.slice(h.end, i + 1 < heads.length ? heads[i + 1].index : undefined) }));
  }
  const parts = [];
  segments.forEach(s => {
    const info = s.word ? partKind(s.word) : { kind: 'main', label: 'Main fabric' };
    const read = parseFibres(s.body);
    read.numberOnly.forEach(n => issues.numberOnly.push(n));
    read.missingPct.forEach(n => issues.missingPct.push(n));
    if (!read.fibres.length) return;
    const { merged, dupes } = mergeDuplicates(read.fibres);
    const total = Math.round(merged.reduce((a, f) => a + f.pct, 0) * 10) / 10;
    parts.push({ ...info, fibres: merged, dupes, total });
  });
  // Just a fibre name with no percentage ("cashmere"): read it as 100%.
  if (!parts.length && !issues.numberOnly.length) {
    const only = lookupFibre(text);
    if (only && text.replace(/[^a-zà-ÿ]/g, '').length <= only.alias.replace(/[^a-zà-ÿ]/g, '').length + 4) {
      parts.push({ kind: 'main', label: 'Main fabric', total: 100, assumed: true, dupes: [],
        fibres: [{ raw: only.alias, pct: 100, key: only.key, alias: only.alias }] });
      issues.missingPct = [];
    }
  }
  // Two parts both called "main" (e.g. "Fabric 1", "Fabric 2"): label them in order.
  let n = 0;
  parts.forEach(p => { if (p.kind === 'main' && parts.filter(q => q.kind === 'main').length > 1) p.label = `Fabric ${++n}`; });
  parts.issues = issues;
  return parts;
}

// ============================================
// FABRIC CHECK — assessing the main fabric
// ============================================

// Labels may be up to 3% out from a lab test (Regulation 1007/2011,
// Article 20), so a part totalling 97-103% is accepted.
const TOTAL_TOLERANCE = 3;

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

// Leather and down need care that the fibre-based note would get wrong.
function specialCare(ctx, globalRule) {
  if (globalRule && shareOf('leather', ctx) >= 50) return 'Leather usually needs specialist cleaning; keep it away from direct heat and condition it now and then. Always follow the care label.';
  if (globalRule) return 'Wipe clean where possible, and keep faux leather away from heat. Always follow the care label.';
  if (ctx.fill && shareOf('fill:down|feather', ctx) >= 50) return 'Down needs washing rarely, on a gentle cycle with a down-friendly detergent, then thorough drying on low heat so it doesn\'t clump. Always follow the care label.';
  return null;
}

// The most delicate fibre (10% or more) usually decides how to wash it.
function careNote(fibres) {
  const sig = fibres.filter(f => f.key && f.pct >= 10 && KNOWLEDGE_BY_KEY[f.key]);
  if (!sig.length) return 'Follow the care label.';
  const delicate = sig.reduce((a, b) => (KNOWLEDGE_BY_KEY[b.key].careSensitivity > KNOWLEDGE_BY_KEY[a.key].careSensitivity ? b : a));
  const entry = KNOWLEDGE_BY_KEY[delicate.key];
  return `Care is usually set by the ${FIBRES[delicate.key].name.toLowerCase()}: ${entry.care.charAt(0).toLowerCase() + entry.care.slice(1)} Always follow the care label.`;
}

function riskNotes(ctx) {
  const notes = [];
  const s = k => shareOf(k, ctx);
  if (s('wool|luxury_wool') >= 30) notes.push('Wool can felt and shrink permanently with heat, water and rubbing: wash cool and gently, and avoid the tumble dryer.');
  if (s('cotton') >= 50) notes.push('Cotton can shrink a little in hot washes or a hot dryer.');
  if (s('viscose') >= 30) notes.push('Viscose loses about half its strength while wet, so it can stretch or distort in the wash.');
  if (s('acrylic') >= 10 || s('cashmere|angora') >= 30 || s('nylon|any_polyester') >= 30 && /knit|jumper/.test(ctx.analysis || '')) notes.push('Pilling is possible where it rubs (underarms, sides, cuffs). How tightly it is knitted or woven matters most.');
  if (ctx.amounts.stretch > 0) notes.push('Elastane slowly loses stretch over time; heat is often said to speed this up.');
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
      if (shareOf('any_polyester', { amounts: a, fibres: p.fibres }) >= 50) note = 'A polyester lining is smooth and hard-wearing but absorbs less moisture than viscose, cupro or silk linings.';
      else if (a.regen >= 50) note = 'A regenerated lining (viscose, cupro, acetate) is smooth and absorbs more moisture than polyester, but is more delicate.';
      else if (a.natural >= 50) note = 'A plant or animal-fibre lining absorbs moisture well.';
    } else if (p.kind === 'filling') {
      if (shareOf('down', { amounts: a, fibres: p.fibres }) >= 50) note = 'Down is a very warm filling for its weight when dry. Warmth depends on how much there is and its fill power, which a good listing will state.';
      else if (a.synthetic >= 50) note = 'Synthetic filling kept more of its warmth than down when wet in lab tests, and is easy to wash, but is usually heavier for the same warmth.';
    }
    return { part: p, note };
  });
}

// Sources behind a result: the rule's own, then those behind the main
// fibres' knowledge entries. Each source appears once.
function evidenceFor(rule, fibres) {
  const ids = [...(rule.src || [])];
  fibres.filter(f => f.key && f.pct >= 10 && KNOWLEDGE_BY_KEY[f.key]).forEach(f => {
    KNOWLEDGE_BY_KEY[f.key].properties.forEach(p => (p.src || []).forEach(id => { if (!ids.includes(id)) ids.push(id); }));
  });
  return { level: rule.level || 'practical', ruleId: rule.id || '', sources: ids.filter(id => SOURCES[id]).slice(0, 6) };
}

// An answer that can't be given yet, with the reason in plain words.
function notEnough(base, reason, title, problem, extra = {}) {
  return { ...base, ...extra, verdict: 'unclear', reason, title, problem };
}

function assess(garment, parts) {
  const analysis = garment.analysis;
  const checks = GARMENT_CHECKS[garment.checks || analysis] || GARMENT_CHECKS.default;
  const base = { garment, parts, checks };
  const issues = parts.issues || { negative: [], numberOnly: [], missingPct: [] };
  const example = 'Try the format <strong>98% cotton, 2% elastane</strong>. On a garment the label is usually inside, at the neck or side seam.';

  if (issues.negative.length) {
    return notEnough(base, 'negative', 'A percentage looks negative',
      `We read <strong>${esc(issues.negative[0])}</strong>. Percentages on a label can't be negative, so check for a stray minus sign or dash.`);
  }
  if (!parts.length) {
    if (issues.numberOnly.length) return notEnough(base, 'noname', 'A fibre name is missing',
      `We found <strong>${esc(issues.numberOnly.join(', '))}</strong> but no fibre name next to it. Add the fibre, e.g. <strong>30% polyamide</strong>.`);
    if (issues.missingPct.length) return notEnough(base, 'nopct', 'The percentages are missing',
      `We found <strong>${esc(issues.missingPct.join(', '))}</strong> but no percentages. Add the percentage for each fibre, as printed on the label.`);
    return notEnough(base, 'unreadable', "We couldn't read that label", example);
  }
  if (issues.missingPct.length) {
    return notEnough(base, 'nopct', 'A percentage is missing',
      `<strong>${esc(issues.missingPct.join(', '))}</strong> ${issues.missingPct.length > 1 ? 'have' : 'has'} no percentage. Add the percentage for each fibre, as printed on the label.`);
  }
  if (issues.numberOnly.length) {
    return notEnough(base, 'noname', 'A fibre name is missing',
      `We found <strong>${esc(issues.numberOnly.join(', '))}</strong> without a fibre name next to it. Check the label for the missing fibre.`);
  }
  const main = parts.find(p => p.kind === 'main');
  if (!main) {
    const what = parts.map(p => p.label.toLowerCase()).filter((v, i, a) => a.indexOf(v) === i).join(' and ');
    return notEnough(base, 'nomain', 'The main fabric is missing',
      `We found only the ${esc(what)}. Add the main fabric (sometimes called outer, shell or body) as well, e.g. <strong>Shell: 100% polyamide. ${esc(parts[0].label)}: …</strong>`);
  }
  const off = parts.find(p => Math.abs(p.total - 100) > TOTAL_TOLERANCE);
  if (off) {
    const over = off.fibres.find(f => f.pct > 100);
    return notEnough(base, 'total', "The percentages don't add up",
      `The ${esc(off.label.toLowerCase())} adds up to ${off.total}%, not 100%.${over ? ` ${esc(over.raw)} is listed as ${over.pct}%.` : ''} Check for a missed fibre or a typo. Labels can be up to 3% out, so we accept 97–103%.${off === main && parts.length === 1 ? ' If the label lists a lining, start that part with "Lining:".' : ''}`, { main });
  }
  const amounts = amountsFor(main.fibres);
  const unknown = main.fibres.filter(f => !f.key);
  if (amounts.unknown >= 10) {
    return notEnough(base, 'unknown', "We didn't recognise every fibre",
      'Check the spelling, or tap a suggestion below.', { main, unknown });
  }
  const fillPart = parts.find(p => p.kind === 'filling');
  const ctx = { amounts, fibres: main.fibres, analysis,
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
  // Things this check could not take into account for this label.
  const limits = [];
  if (main.assumed) limits.push('You entered a fibre name without a percentage, so we assumed it is 100% of the main fabric.');
  if (unknown.length) limits.push(`Not recognised: ${unknown.map(u => `"${u.raw}" (${u.pct}%)`).join(', ')}. The assessment is based on the rest.`);
  parts.forEach(p => (p.dupes || []).forEach(d => limits.push(`"${d}" was listed more than once in the ${p.label.toLowerCase()}, so we added the amounts together.`)));
  return {
    ...base, main, unknown, ctx, ruleId: rule.id,
    verdict: rule.verdict, title: fillIn(rule.title, ctx),
    plus: fillIn(rule.plus || '', ctx), watch: fillIn(rule.watch || '', ctx),
    reasons, care: specialCare(ctx, globalRule) || careNote(main.fibres),
    risks: riskNotes(ctx), env: envNotes(ctx), others: otherPartNotes(parts, main),
    limits, evidence: evidenceFor(rule, main.fibres)
  };
}

// ============================================
// FABRIC CHECK — form and result
// ============================================
const GARMENT_BY_VALUE = {};
GARMENTS.forEach(g => g.items.forEach(i => { GARMENT_BY_VALUE[i.value] = i; }));

// "Shopping for" (Women / Men) is one choice shared with the
// Wardrobe. Women-only garment types (dress, bra…) are hidden for "Men".
// Women or Men, like an online shop. Women is the starting choice; anyone who
// had the old "Everyone" option saved also starts on Women.
function currentWho() { return store.get(KEYS.wardrobeFor, 'women') === 'men' ? 'men' : 'women'; }
function fillGarments() {
  const sel = $('#garment-type');
  const keep = sel.value, who = currentWho();
  const fits = i => !i.for || i.for === who;
  sel.innerHTML = '<option value="">Choose a garment…</option>' + GARMENTS.map(g => {
    const items = g.items.filter(fits);
    return items.length ? `<optgroup label="${esc(g.group)}">${items.map(i => `<option value="${esc(i.value)}">${esc((i.labels && i.labels[who]) || i.label)}</option>`).join('')}</optgroup>` : '';
  }).join('');
  sel.value = GARMENT_BY_VALUE[keep] && fits(GARMENT_BY_VALUE[keep]) ? keep : '';
}
// Pick a garment from an example or a saved find, widening the list if it is hidden.
function setGarment(value) {
  const g = GARMENT_BY_VALUE[value];
  if (!g) return;
  if (g.for && g.for !== currentWho()) setWho(g.for);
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
  track('check', { garment: garment.analysis, result: result.verdict, reason: result.reason || 'assessed', mode: currentMode() });
  out.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function fibreRow(f) {
  if (!f.key) return `<li class="fx"><span class="fx-name">${esc(f.raw)}</span><span class="fx-pct">${f.pct}%</span><span class="fx-role">Not recognised</span></li>`;
  const fib = FIBRES[f.key];
  const note = f.alias && ALIAS_NOTES[f.alias] ? ` ${ALIAS_NOTES[f.alias]}` : '';
  return `<li class="fx"><span class="fx-name">${esc(fib.name)}</span><span class="fx-pct">${f.pct}%</span>
    <span class="fam">${esc(FAMILIES[fib.family].label)}</span><span class="fx-role">${esc(fib.role)}${esc(note)}</span></li>`;
}

// Three-step scale: Limitations / With considerations / Promising.
// Bars fill up to the step, and the matching word is marked, so the answer
// doesn't rely on colour alone.
function scaleHtml(verdict) {
  const v = VERDICTS[verdict];
  const steps = ['poor', 'tradeoffs', 'well'];
  return `<div class="scale" role="img" aria-label="Assessment: ${esc(v.label)}, ${v.step} of 3">
    <div class="scale-bars">${steps.map((s, i) => `<span class="${i < v.step ? 'on' : ''}"></span>`).join('')}</div>
    <div class="scale-words" aria-hidden="true">${steps.map(s => `<span class="${s === verdict ? 'here' : ''}">${esc(VERDICTS[s].short)}</span>`).join('')}</div>
  </div>`;
}

function sourceLink(id) {
  const s = SOURCES[id];
  const who = `${s.author.replace(/\.$/, '')}${s.year ? ` (${s.year})` : ''}`;
  return s.url
    ? `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>. ${esc(who)}. <span class="src-type">${esc(s.type)}</span></li>`
    : `<li>${esc(s.title)}. ${esc(who)}. <span class="src-type">${esc(s.type)}, no free link</span></li>`;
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

  const lvl = EVIDENCE_LEVELS[r.evidence.level] || EVIDENCE_LEVELS.practical;
  const works = [r.plus].concat(r.reasons);
  const limitations = [r.watch].concat(r.risks);
  const limits = r.limits.concat(r.checks.cant, LABEL_LIMITS);

  out.innerHTML = `
  <div class="answer v-${r.verdict}">
    ${scaleHtml(r.verdict)}
    <p class="v-label">${esc(v.label)}</p>
    <p class="v-nudge">${esc(v.nudge)} <span class="v-for">(${esc(r.garment.label.toLowerCase())})</span></p>
    <h2 class="answer-title">${esc(r.title)}</h2>
    <ul class="quick">
      <li><span class="q-k">What works</span>${esc(r.plus)}</li>
      <li><span class="q-k">Limitation</span>${esc(r.watch)}</li>
      <li><span class="q-k">${mode === 'online' ? 'Check online' : 'Check now'}</span>${esc(checks[0])}</li>
    </ul>
    ${r.limits.length ? `<p class="small-note">${r.limits.map(esc).join(' ')}</p>` : ''}
    <div class="answer-actions">
      <button type="button" class="primary-btn small" id="save-open">Save this find</button>
      <span class="helpful" id="helpful">Helpful? <button type="button" class="link-btn" data-help="yes">Yes</button> · <button type="button" class="link-btn" data-help="no">Not really</button></span>
    </div>
    <div id="save-form-slot"></div>

    <details class="more">
      <summary>Full assessment</summary>

      <h3 class="layer"><span class="tag t-fact">Label fact</span> Breakdown</h3>
      <ul class="fx-list">${r.main.fibres.map(fibreRow).join('')}</ul>
      ${r.others.map(o => `<p class="part-h">${esc(o.part.label)}</p><ul class="fx-list">${o.part.fibres.map(fibreRow).join('')}</ul>${o.note ? `<p class="small-note">${esc(o.note)}</p>` : ''}`).join('')}

      <h3 class="layer"><span class="tag t-exp">General expectation</span> What works</h3>
      <ul class="plain">${works.map(t => `<li>${esc(t)}</li>`).join('')}</ul>

      <h3 class="layer"><span class="tag t-exp">General expectation</span> Limitations</h3>
      <ul class="plain">${limitations.map(t => `<li>${esc(t)}</li>`).join('')}</ul>

      <h3 class="layer">${mode === 'online' ? 'Checks before buying online' : 'Checks before buying'}</h3>
      <ol class="plain">${checks.map(t => `<li>${esc(t)}</li>`).join('')}</ol>
      <p class="small-note">${mode === 'online'
        ? 'When it arrives, do the hands-on checks at home before removing the tags. <a href="#shop" data-open-sub="shop-online">More on buying online</a>.'
        : '<a href="#shop" data-open-sub="shop-tests">How to do the hands-on checks</a>.'}</p>

      <h3 class="layer">Care</h3>
      <p>${esc(r.care)}</p>

      <h3 class="layer"><span class="tag t-exp">General expectation</span> Environmental notes</h3>
      <ul class="plain">${r.env.map(t => `<li>${esc(t)}</li>`).join('')}</ul>

      <h3 class="layer"><span class="tag t-cant">Not on the label</span> Limits of this assessment</h3>
      <ul class="plain">${limits.map(t => `<li>${esc(t)}</li>`).join('')}</ul>

      <h3 class="layer">Evidence</h3>
      <p><span class="ev-level ev-${esc(r.evidence.level)}">${esc(lvl.label)}</span> ${esc(lvl.about)}</p>
      ${r.evidence.sources.length ? `<ul class="plain src-list">${r.evidence.sources.map(sourceLink).join('')}</ul>` : '<p class="small-note">No published source is cited for this rule yet. It is practical guidance.</p>'}
      <p class="small-note">Rule ${esc(r.evidence.ruleId)} · Knowledge library ${esc(KNOWLEDGE_META.version)}, reviewed ${esc(KNOWLEDGE_META.reviewed)}. ${esc(KNOWLEDGE_META.status)} <a href="#library" data-open-sub="lib-about">How we assess</a>.</p>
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

const WARDROBE_FOR = { women: 'Women', men: 'Men' };
const FOR_TAG = { women: 'Womenswear', men: 'Menswear' };
const SHOWING = {
  women: 'Showing: <strong>women\'s wardrobe</strong>. Shared pieces plus pieces just for women.',
  men: 'Showing: <strong>men\'s wardrobe</strong>. Shared pieces plus pieces just for men.'
};
const shows = (it, who) => !it.for || it.for === who;

function renderWardrobe() {
  const ticks = store.get(KEYS.checklist, {});
  const who = currentWho();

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
  forBox.innerHTML = '<p class="field-label who-label" id="for-label">Whose wardrobe?</p><div class="seg-row who-row" role="group" aria-labelledby="for-label">' +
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
  $('#owned-count').textContent = `You have ticked ${owned} of ${total} pieces in the ${who === 'men' ? 'men' : 'women'}'s wardrobe, across all seasons.`;

  $('#capsule-content').innerHTML = `<p class="capsule-intro">${esc(data.intro)}</p>` + data.categories.map(cat => {
    const items = cat.items.filter(it => shows(it, who));
    if (!items.length) return '';
    return `
    <h2 class="cat-title">${esc(cat.name)}</h2>
    <ul class="items">${items.map(it => {
      const id = itemId(currentSeason, cat.name, it.name);
      const has = !!ticks[id];
      const tag = '';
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
  // Fibres, grouped by family, from the knowledge library (knowledge.js)
  const order = ['plant', 'animal', 'regenerated', 'synthetic', 'stretch', 'other'];
  const evTag = p => `<span class="ev-level ev-${esc(p.level)}">${esc(EVIDENCE_LEVELS[p.level].label)}</span>`;
  const srcRefs = p => (p.src || []).filter(id => SOURCES[id]).map(id => SOURCES[id].url
    ? `<a href="${esc(SOURCES[id].url)}" target="_blank" rel="noopener">${esc(SOURCES[id].author.split(',')[0])}${SOURCES[id].year ? ` ${SOURCES[id].year}` : ''}</a>`
    : `${esc(SOURCES[id].author.split(',')[0])} ${SOURCES[id].year}`).join('; ');
  $('#lib-fibres').innerHTML = `<p class="intro">Every fibre has strengths and trade-offs. Each statement below shows how well supported it is, and its source where there is one. <a href="#library" data-open-sub="lib-about">How we assess</a>.</p>` +
    order.map(fam => {
      const entries = FIBRE_KNOWLEDGE.filter(k => FIBRES[k.keys[0]].family === fam);
      if (!entries.length) return '';
      return `<h2 class="cat-title">${esc(FAMILIES[fam].label)}</h2><p class="small-note">${esc(FAMILIES[fam].about)}</p>` + entries.map(k => `
        <details class="card"><summary><span class="card-title">${esc(k.name)}</span></summary>
          <p>${esc(k.summary)}</p>
          <h3 class="mini">Properties</h3>
          <ul class="plain props">${k.properties.map(p => `<li><strong>${esc(p.name)}.</strong> ${esc(p.text)} ${evTag(p)}${p.src && p.src.length ? ` <span class="src-refs">${srcRefs(p)}</span>` : ''}</li>`).join('')}</ul>
          <h3 class="mini">Strengths</h3>${listHtml(k.pros.map(esc), 'good-list')}
          <h3 class="mini">Trade-offs</h3>${listHtml(k.cons.map(esc), 'avoid-list')}
          <h3 class="mini">Common uses</h3><p>${esc(k.uses.join(', '))}.</p>
          ${k.blends.length ? `<h3 class="mini">In blends</h3>${listHtml(k.blends.map(esc))}` : ''}
          ${k.limitations.length ? `<h3 class="mini">Good to know</h3>${listHtml(k.limitations.map(esc))}` : ''}
          <h3 class="mini">Care</h3><p>${esc(k.care)}</p>
          <p class="small-note">${esc(k.id)} · reviewed ${esc(k.reviewed)}</p></details>`).join('');
    }).join('');

  $('#lib-about').innerHTML = `
    <h2 class="cat-title">How we assess a label</h2>
    <p>The Fabric Check reads the fibre composition and compares it with how that garment is usually worn. It describes how well the fibres suit that use. It is not a quality score: a label can't show how well a garment is made.</p>
    <h3 class="mini">The four answers</h3>
    <ul class="plain">${['well', 'tradeoffs', 'poor', 'unclear'].map(k => `<li><strong>${esc(VERDICTS[k].label)}.</strong> ${esc(VERDICTS[k].nudge || 'The label is incomplete or we could not read it, so we do not guess.')}</li>`).join('')}</ul>
    <h3 class="mini">How sure we are</h3>
    <p>Every rule and every fibre statement carries one of these evidence levels:</p>
    <ul class="plain">${Object.keys(EVIDENCE_LEVELS).map(k => `<li><span class="ev-level ev-${k}">${esc(EVIDENCE_LEVELS[k].label)}</span> ${esc(EVIDENCE_LEVELS[k].about)}</li>`).join('')}</ul>
    <h3 class="mini">About the knowledge library</h3>
    <p>${esc(KNOWLEDGE_META.status)} Version ${esc(KNOWLEDGE_META.version)}, last reviewed ${esc(KNOWLEDGE_META.reviewed)}. We do not favour natural or synthetic fibres: each is judged on how it suits the garment.</p>
    <h3 class="mini">Sources</h3>
    <ul class="plain src-list">${Object.keys(SOURCES).map(sourceLink).join('')}</ul>
    <p class="small-note">Spotted something wrong? Use "Send feedback" at the bottom of the page.</p>`;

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
// BUYING GUIDE (the view keeps its old id, #shop, so saved links still work)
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
