// ============================================
// Builds the evidence registers from the app's own data, so they can
// never drift from what the app says. Run from the app folder:
//   node tools/build-registers.js
// Writes:
//   docs/rules-register.md        every Fabric Check rule, its evidence level and sources
//   docs/knowledge-library.md     the knowledge library, readable
//   docs/knowledge-library.json   the knowledge library as data (for review or licensing)
//   docs/claims-needing-research.md  every statement marked "Needs research" or "Practical advice"
// ============================================
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = path.join(__dirname, '..');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(['config.js', 'fibres.js', 'knowledge.js', 'rules.js'].map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n').replace(/^const /gm, 'var '), ctx);
const { SOURCES, EVIDENCE_LEVELS, FIBRE_KNOWLEDGE, KNOWLEDGE_META, GLOBAL_RULES, SUITABILITY_RULES, VERDICTS, GARMENTS, CONFIG } = ctx;
const out = path.join(dir, 'docs');
if (!fs.existsSync(out)) fs.mkdirSync(out);

const cell = t => String(t == null ? '' : t).replace(/\|/g, '/').replace(/\n/g, ' ');
const lvl = k => (EVIDENCE_LEVELS[k] || { label: k }).label;
const src = ids => (ids || []).map(id => SOURCES[id] ? `${id}` : `${id}?`).join(', ') || 'none';
const conds = r => [...(r.when || []), ...(r.any ? [`any of: ${r.any.map(g => g.join(' & ')).join(' / ')}`] : [])].join(' & ').replace(/\|/g, ' or ') || '(fallback: anything else)';
const header = title => `# ${title}\n\nGenerated from the app data by \`tools/build-registers.js\` (app ${CONFIG.version}, knowledge library ${KNOWLEDGE_META.version}, reviewed ${KNOWLEDGE_META.reviewed}). Do not edit by hand: change the data and run the script again.\n\n${KNOWLEDGE_META.status}\n\n`;
const sourcesTable = () => '## Sources\n\n| ID | Source | Type | What it supports |\n|---|---|---|---|\n' +
  Object.entries(SOURCES).map(([id, s]) => `| ${id} | ${cell(s.author)}${s.year ? ` (${s.year})` : ''}. ${s.url ? `[${cell(s.title)}](${s.url})` : cell(s.title)} | ${cell(s.type)} | ${cell(s.note)} |`).join('\n') + '\n';
const levelsTable = () => '## Evidence levels\n\n| Level | Meaning |\n|---|---|\n' + Object.values(EVIDENCE_LEVELS).map(l => `| ${l.label} | ${l.about} |`).join('\n') + '\n\n';

// --- Rules register ---
const usedBy = {};
GARMENTS.forEach(g => g.items.forEach(i => { (usedBy[i.analysis] = usedBy[i.analysis] || []).push(i.label); }));
let rules = header('Fabric Check rules and evidence register') + levelsTable() +
  '## How to read this\n\nRules are checked top to bottom within each garment group, and the first match is used. Global rules (leather, faux leather) are checked first for every garment. Percentages refer to the main fabric unless the condition starts with `fill:`.\n\n' +
  '| Answer | Shown as |\n|---|---|\n' + ['well', 'tradeoffs', 'poor', 'unclear'].map(v => `| ${v} | ${VERDICTS[v].label} |`).join('\n') + '\n\n';
const counts = {};
const ruleRows = (list) => '| ID | When | Answer | Title | Evidence | Sources |\n|---|---|---|---|---|---|\n' +
  list.map(r => { counts[r.level] = (counts[r.level] || 0) + 1; return `| ${r.id} | ${cell(conds(r))} | ${VERDICTS[r.verdict].label} | ${cell(r.title)} | ${lvl(r.level)} | ${src(r.src)} |`; }).join('\n') + '\n\n';
rules += '## Global rules\n\n' + ruleRows(GLOBAL_RULES);
Object.entries(SUITABILITY_RULES).forEach(([name, list]) => {
  rules += `## ${name}\n\nUsed by: ${(usedBy[name] || ['(fallback for any garment without its own rules)']).join(', ')}.\n\n` + ruleRows(list);
});
rules += '## Summary\n\n| Evidence level | Rules |\n|---|---|\n' + Object.keys(EVIDENCE_LEVELS).map(k => `| ${lvl(k)} | ${counts[k] || 0} |`).join('\n') + '\n\n' + sourcesTable();
fs.writeFileSync(path.join(out, 'rules-register.md'), rules);

// --- Knowledge library (readable + data) ---
let kl = header('Knowledge library') + levelsTable();
FIBRE_KNOWLEDGE.forEach(k => {
  kl += `## ${k.id} ${k.name}\n\nCovers: ${k.keys.join(', ')}. Last reviewed ${k.reviewed}.\n\n${k.summary}\n\n` +
    '| Property | Statement | Evidence | Sources |\n|---|---|---|---|\n' +
    k.properties.map(p => `| ${cell(p.name)} | ${cell(p.text)} | ${lvl(p.level)} | ${src(p.src)} |`).join('\n') + '\n\n' +
    `**Strengths:** ${k.pros.join('; ')}.\n\n**Trade-offs:** ${k.cons.join('; ')}.\n\n**Common uses:** ${k.uses.join(', ')}.\n\n` +
    (k.blends.length ? `**In blends:** ${k.blends.join('; ')}.\n\n` : '') +
    (k.limitations.length ? `**Limitations:** ${k.limitations.join('; ')}.\n\n` : '') +
    `**Care:** ${k.care} (care sensitivity ${k.careSensitivity} of 3)\n\n`;
});
kl += sourcesTable();
fs.writeFileSync(path.join(out, 'knowledge-library.md'), kl);
fs.writeFileSync(path.join(out, 'knowledge-library.json'), JSON.stringify({ meta: KNOWLEDGE_META, evidenceLevels: EVIDENCE_LEVELS, sources: SOURCES, fibres: FIBRE_KNOWLEDGE }, null, 2));

// --- Statements still needing research or resting on practical advice ---
let nr = header('Statements that need research or rest on practical advice') +
  'These statements are in the app but are not backed by a source we have read. "Needs research" items are the priority for an expert or literature review. "Practical advice" items are common guidance that is reasonable to show, but should not be presented as tested.\n\n';
['research', 'practical'].forEach(level => {
  nr += `## ${lvl(level)}\n\n### Knowledge library\n\n| Entry | Property | Statement |\n|---|---|---|\n`;
  FIBRE_KNOWLEDGE.forEach(k => k.properties.filter(p => p.level === level).forEach(p => { nr += `| ${k.id} ${cell(k.name)} | ${cell(p.name)} | ${cell(p.text)} |\n`; }));
  nr += `\n### Fabric Check rules\n\n| Rule | Title | What it tells the shopper |\n|---|---|---|\n`;
  [...GLOBAL_RULES, ...Object.values(SUITABILITY_RULES).flat()].filter(r => r.level === level)
    .forEach(r => { nr += `| ${r.id} | ${cell(r.title)} | ${cell(r.plus)} / ${cell(r.watch)} |\n`; });
  nr += '\n';
});
fs.writeFileSync(path.join(out, 'claims-needing-research.md'), nr);

console.log('Wrote docs/rules-register.md, docs/knowledge-library.md, docs/knowledge-library.json, docs/claims-needing-research.md');
console.log('Rules by evidence level:', JSON.stringify(counts));
