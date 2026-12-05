#!/usr/bin/env node
/*
 * Grand Forge build script.
 *
 * Reads the four original forge pages in ../original, normalises their tables
 * into one shared shape, tags every material and method with Essences, and
 * inlines the result into ../src/app.html to produce ../GrandForge.html.
 *
 *   node tools/build.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const ORIG = path.join(ROOT, 'original');

/* ------------------------------------------------------------------ */
/* 1. Pull the raw tables out of each original page                    */
/* ------------------------------------------------------------------ */
function loadRaw(file) {
  const html = fs.readFileSync(path.join(ORIG, file), 'utf8');
  const js = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const stub = { addEventListener() {}, getElementById() { return {}; }, createElement() { return {}; } };
  const ctx = { document: stub, alert() {}, location: {} };
  vm.createContext(ctx);
  vm.runInContext(js + ';this.__T=T;this.__ST=ST;this.__MT=(typeof MAT_TAGS!=="undefined")?MAT_TAGS:null;', ctx);
  return { T: ctx.__T, ST: ctx.__ST, MT: ctx.__MT };
}

/* ------------------------------------------------------------------ */
/* 2. Essences                                                         */
/* ------------------------------------------------------------------ */
// Ten essences in five opposed pairs. Keyword regexes drive auto-tagging;
// `kw` words are added to an item's keyword set so conditions like
// "Heating Fire" or "Mat Wood" match anything carrying that essence/class.
const ESS = {
  flame:   { re: /fire|flame|burn|ember|blaz|molten|inferno|infernal|phoenix|coal|cinder|lava|heat|hell|demon|combust|scorch|ash/i, kw: ['fire', 'flame', 'heat', 'burn'] },
  frost:   { re: /frost|cold|ice|icy|freez|winter|rime|snow|water|tidal|aquatic|sea|quench|frozen|chill/i, kw: ['frost', 'cold', 'ice', 'water'] },
  radiant: { re: /holy|radiant|angel|divine|sun|solar|light|bless|god|sacred|celestial|smite|silver|gold|daylight|avatar|heal/i, kw: ['holy', 'light', 'radiant', 'angel', 'divine', 'sun'] },
  shadow:  { re: /shadow|dark|necro|night|lich|undead|curse|blood|vampir|ghost|fear|death|wraith|count|shade|moon/i, kw: ['shadow', 'dark', 'necrotic', 'blood'] },
  life:    { re: /life|regen|root|wood|vine|nature|plant|tree|fey|bear|beast|living|sap|grove|oak|yew|pine|bamboo|serpent|wolf|owl|eagle|lion|druid|spirit/i, kw: ['life', 'nature', 'living'] },
  void:    { re: /void|force|gravity|vacuum|astral|ethereal|phase|teleport|black hole|blink|misty|tentacle|hunger|incorporeal/i, kw: ['void', 'force', 'astral', 'ethereal'] },
  storm:   { re: /storm|thunder|lightning|wind|sky|feather|fly|shock|copper|static|sonic|deafen|speed|haste|quick/i, kw: ['storm', 'lightning', 'thunder', 'wind', 'air'] },
  stone:   { re: /stone|earth|giant|titan|bone|crystal|gem|quartz|geode|obsidian|diamond|tectonic|heavy|prone|mountain|knuckle|scale|chitin/i, kw: ['stone', 'earth', 'bone', 'crystal', 'gem'] },
  aether:  { re: /arcane|rune|runic|glyph|spell|mana|magic|time|chrono|star|nebul|mind|psychic|sigil|dc|wish|scope|sight|soul|essence|wild|dispel|counterspell/i, kw: ['arcane', 'magic', 'rune', 'glyph', 'soul'] },
  iron:    { re: /iron|steel|metal|mithral|adamant|bronze|rivet|plate|clockwork|gear|repeater|forge|anvil|pommel|wire|chain|hammer|tip|lock|splint|mechan/i, kw: ['iron', 'steel', 'metal'] }
};
const ESS_ORDER = Object.keys(ESS);

// Material class keywords so flaw/synergy text like "Wood:" or "Mat Glass" resolves.
const CLASS = [
  [/oak|yew|wood|timber|root|bamboo|pine|thorn|sap|branch|staff|feather/i, 'wood'],
  [/iron|steel|mithral|metal|adamant|silver|bronze|rod|forge/i, 'metal'],
  [/glass|obsidian/i, 'glass'],
  [/crystal|geode|diamond|quartz|gem|mana/i, 'crystal'],
  [/bone|chitin|giant|dragon/i, 'bone']
];

// Hand overrides where keyword scoring picks something odd.
const OVERRIDE = {
  'weapon:Deep Sea': ['frost', 'life'],
  'weapon:Living Wood': ['life'],
  'weapon:Cold Iron': ['iron', 'frost'],
  'weapon:Cold Steel': ['frost', 'iron'],
  'weapon:Blood Iron': ['shadow', 'iron'],
  'weapon:Infernal Iron': ['flame', 'iron'],
  'weapon:Angel Steel': ['radiant', 'iron'],
  'weapon:Star Metal': ['aether', 'iron'],
  'weapon:Void Metal': ['void', 'iron'],
  'weapon:Obsidian': ['stone', 'flame'],
  'weapon:Reach': ['storm'],
  'weapon:Precision': ['aether'],
  'weapon:Balance': ['life'],
  'weapon:Power': ['stone'],
  'weapon:Defense': ['iron'],
  'weapon:Echo': ['storm', 'aether'],
  'armor:Iron': ['iron'],
  'armor:Steel': ['iron'],
  'armor:Cold Iron': ['iron', 'frost'],
  'armor:Sunsteel': ['radiant', 'flame'],
  'armor:Forgeheart': ['flame', 'iron'],
  'armor:Star Metal': ['aether', 'iron'],
  'armor:Void Iron': ['void', 'iron'],
  'armor:Living Steel': ['life', 'iron'],
  'armor:Water Trough': ['frost'],
  'arcane:Iron Rod': ['iron'],
  'arcane:Star Metal': ['aether', 'iron'],
  'arcane:Pure Mithral': ['iron', 'aether'],
  'arcane:Time Sand': ['aether', 'stone'],
  'arcane:Phoenix Feather': ['flame', 'life'],
  'arcane:Lich\'s Phylactery': ['shadow', 'aether'],
  'arcane:Beholder Eye': ['aether', 'void'],
  'arcane:Simulacrum Dust': ['frost', 'aether'],
  'ranged:Steel (Crossbow)': ['iron'],
  'ranged:Bone (Sling)': ['stone'],
  'ranged:Forgeheart': ['flame', 'iron'],
  'ranged:Star Metal': ['aether', 'iron'],
  'ranged:Steel Tip': ['iron'],
  'ranged:Forge Heat': ['flame', 'iron'],
  'ranged:Steam Bend': ['frost', 'flame'],
  'ranged:Steam Tillering': ['frost', 'life'],
  'ranged:Alch Soak': ['aether'],
  'ranged:Hunter\'s Mark': ['life', 'aether'],
  'ranged:Angel Feather': ['radiant', 'storm'],
  'ranged:Dragon Bone': ['stone', 'flame'],
  'weapon:Dragonscale': ['stone', 'flame'],
  'weapon:Dragon Soul': ['flame', 'stone'],
  'weapon:Oil Slake': ['flame'],
  'weapon:Acid Bath': ['stone'],
  'weapon:Lightning': ['storm'],
  'weapon:Holy Water': ['radiant'],
  'weapon:Eagle Eye': ['storm', 'life'],
  'armor:Angel Feather': ['radiant', 'storm'],
  'armor:Leather Strap': ['life'],
  'armor:Poison Soak': ['shadow'],
  'armor:Holy Water': ['radiant'],
  'armor:Spirit Cage': ['shadow', 'aether'],
  'armor:Dragon Scale': ['stone', 'flame'],
  'arcane:Dragon Bone': ['stone', 'flame'],
  'arcane:Elemental Core': ['aether', 'storm'],
  'arcane:Hollow Chambers': ['void'],
  'arcane:Liquid Core': ['frost', 'life'],
  'arcane:Invisible Threads': ['void', 'aether'],
  'arcane:Standard Oil': ['iron'],
  'arcane:Dragon Blood': ['flame', 'stone'],
  'arcane:Quick Silver': ['storm', 'iron'],
  'arcane:Holy Water': ['radiant']
};

function tagEssences(forgeKey, name, texts) {
  const o = OVERRIDE[forgeKey + ':' + name];
  if (o) return o;
  const score = {};
  ESS_ORDER.forEach(e => {
    let s = 0;
    if (ESS[e].re.test(name)) s += 4;
    texts.forEach((t, i) => {
      if (!t) return;
      const m = String(t).match(new RegExp(ESS[e].re.source, 'gi'));
      if (m) s += m.length * (i >= texts.length - 2 ? 1 : 0.5); // late outcomes weigh more
    });
    if (s > 0) score[e] = s;
  });
  const ranked = Object.keys(score).sort((a, b) => score[b] - score[a]);
  if (!ranked.length) return ['iron']; // pure craft
  const out = [ranked[0]];
  if (ranked[1] && score[ranked[1]] >= Math.max(2, score[ranked[0]] * 0.6)) out.push(ranked[1]);
  return out;
}

function keywordsFor(name, ess, extra) {
  const k = new Set();
  String(name).toLowerCase().replace(/[^a-z' ]/g, ' ').split(/\s+/).forEach(w => {
    w = w.replace(/'s$/, '').replace(/'/g, '');
    if (w.length >= 3) k.add(w);
  });
  ess.forEach(e => { k.add(e); ESS[e].kw.forEach(w => k.add(w)); });
  CLASS.forEach(([re, tag]) => { if (re.test(name)) k.add(tag); });
  (extra || []).forEach(w => k.add(String(w).toLowerCase()));
  return [...k];
}

/* ------------------------------------------------------------------ */
/* 3. Normalisers                                                      */
/* ------------------------------------------------------------------ */
const clean = v => (v === undefined || v === null || v === '-' || v === 'undefined') ? '' : String(v).replace(/[’]/g, "'").trim();

function parseDCs(s) {
  const n = String(s).match(/\d+/g).map(Number);
  if (n.length >= 3) return n.slice(0, 3);
  return [n[0], n[0] + 3, n[0] + 6];
}

function parseRange(s) {
  s = String(s).replace(/[–—]/g, '-').trim();
  if (s[0] === '<') return { min: -999, max: parseInt(s.slice(1), 10) - 1 };
  if (/\+$/.test(s)) return { min: parseInt(s, 10), max: 999 };
  const m = s.match(/(-?\d+)\s*-\s*(-?\d+)/);
  return { min: Number(m[1]), max: Number(m[2]) };
}

function method(forgeKey, row, order) {
  // order: indices for [name, check, dc, nat1, fail, basic, great, legendary, nat20, syn, risk]
  const g = i => clean(row[order[i]]);
  const m = {
    name: g(0), check: g(1), dcs: parseDCs(g(2)),
    out: { nat1: g(3), fail: g(4), basic: g(5), great: g(6), legendary: g(7), nat20: g(8) },
    syn: g(9), risk: g(10)
  };
  m.ess = tagEssences(forgeKey, m.name, [m.out.basic, m.out.great, m.out.legendary, m.out.nat20]);
  m.kw = keywordsFor(m.name, m.ess);
  return m;
}

function event(row, fourCol) {
  if (fourCol) return { roll: +row[0], name: clean(row[1]), eff: clean(row[2]), fm: parseInt(row[3], 10) };
  const t = clean(row[1]);
  const ci = t.indexOf(':');
  const pi = t.indexOf('(');
  if (ci > 0) return { roll: +row[0], name: t.slice(0, ci).trim(), eff: t.slice(ci + 1).trim(), fm: parseInt(row[2], 10) };
  if (pi > 0) return { roll: +row[0], name: t.slice(0, pi).trim(), eff: t.slice(pi + 1).replace(/\)\s*$/, '').trim(), fm: parseInt(row[2], 10) };
  return { roll: +row[0], name: t, eff: '', fm: parseInt(row[2], 10) };
}

const ORDER_ARCANE = [0, 1, 2, 4, 3, 5, 6, 7, 8, 9, 10]; // arcane lists Fail before Nat 1
const ORDER_STD = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const DEFS = {
  weapon: { file: 'WeaponForge.html', title: 'Weapon', points: 'Forge Mastery', nouns: ['Blade', 'Brand', 'Edge', 'Fang'], icon: '⚔' },
  ranged: { file: 'RangedForge.html', title: 'Ranged', points: 'Forge Mastery', nouns: ['Bow', 'Longbow', 'Warbow', 'Recurve'], icon: '➶' },
  armor:  { file: 'ArmorForge.html',  title: 'Armor',  points: 'Forge Points', nouns: ['Plate', 'Aegis', 'Mantle', 'Hauberk'], icon: '⛨' },
  arcane: { file: 'ArcaneFocus.html', title: 'Arcane Focus', points: 'Arcane Flux', nouns: ['Focus', 'Staff', 'Orb', 'Rod'], icon: '✦' }
};

function buildForge(key) {
  const def = DEFS[key];
  const raw = loadRaw(def.file);
  const T = raw.T;
  const out = { key, title: def.title, points: def.points, nouns: def.nouns, icon: def.icon, stages: [] };

  // Material
  const mats = T[1].r.map(r => {
    const name = clean(r[1]);
    const passive = clean(r[2]);
    let syn = clean(r[3]), risk = clean(r[4]);
    let lore = '';
    if (key === 'arcane') { lore = 'Aspects: ' + syn + ' / ' + risk; syn = ''; risk = ''; }
    const ess = tagEssences(key, name, [passive]);
    const extra = raw.MT && raw.MT[r[0]] ? raw.MT[r[0]] : [];
    return { roll: +r[0], name, passive, syn, risk, lore, ess, kw: keywordsFor(name, ess, extra) };
  });
  out.stages.push({ id: 'material', kind: 'material', name: 'Material', title: T[1].name.replace(/^\d+\.\s*/, '').replace(/\s*\(d20\)/, ''), rows: mats });

  // Method + event stages
  const four = key === 'ranged' || key === 'weapon';
  const order = key === 'arcane' ? ORDER_ARCANE : ORDER_STD;
  raw.ST.forEach((s, i) => {
    const id = String(s.id);
    if (id === '1') return;
    if (id === '1.1') { // arcane material event
      out.stages.push({ id: 'ev1', kind: 'event', name: 'Stability', title: T['1.1'].name.replace(/^\S+\s*/, '').replace(/\s*\(d10\)/, ''), parent: 'Material', rows: T['1.1'].r.map(r => event(r, false)) });
      return;
    }
    if (/^\d+$/.test(id) && T[id] && T[id].h && T[id].h.length >= 10) {
      out.stages.push({ id: 'm' + id, kind: 'method', name: s.name, title: T[id].name.replace(/^\d+\.\s*/, ''), rows: T[id].r.map(r => method(key, r, order)) });
      return;
    }
    if (/\.1$/.test(id)) {
      const parent = raw.ST[i - 1].name;
      out.stages.push({ id: 'ev' + id[0], kind: 'event', name: s.name === 'Event' ? parent + ' Event' : s.name, title: T[id].name.replace(/^\S+\s*/, '').replace(/\s*\(d10\)/, ''), parent, rows: T[id].r.map(r => event(r, four)) });
      return;
    }
    if (s.name === 'Chaos') {
      out.stages.push({ id: 'chaos', kind: 'event', chaos: true, name: 'Chaos', title: 'Chaos Event', parent: 'the Forge', rows: T[id].r.map(r => event(r, four)) });
    }
  });

  // Arcane Focus has no Chaos stage: give it one built from its own flavour.
  if (!out.stages.some(s => s.id === 'chaos')) {
    out.stages.push({ id: 'chaos', kind: 'event', chaos: true, name: 'Chaos', title: 'Ley-Line Surge', parent: 'the Weave', rows: [
      { roll: 1, name: 'Weave Collapse', eff: 'Focus goes dead for 1d4 days; caster takes 2d6 psychic.', fm: -3 },
      { roll: 2, name: 'Memory Bleed', eff: 'Lose one prepared spell until next long rest.', fm: -2 },
      { roll: 3, name: 'Arcane Backlash', eff: '2d6 force damage to the caster.', fm: -1 },
      { roll: 4, name: 'Planar Static', eff: 'Vulnerable to a random damage type for 1 week.', fm: -1 },
      { roll: 5, name: 'Wild Hum', eff: 'Disadvantage on the first concentration check each day.', fm: 0 },
      { roll: 6, name: 'Ley Kiss', eff: 'Advantage on the next 3 spell attack rolls.', fm: 1 },
      { roll: 7, name: 'Starlit Seam', eff: '+1 spell attack.', fm: 2 },
      { roll: 8, name: 'Convergence', eff: '+1 to all saving throws while attuned.', fm: 2 },
      { roll: 9, name: 'Perfect Chaos', eff: 'Roll a random Legendary effect from any stage.', fm: 3 },
      { roll: 10, name: 'Ascension', eff: '+2 Spell DC and Magic Resistance.', fm: 5 }
    ] });
  }

  // Awakening
  const awT = T[Object.keys(T).find(k => /Awakening/.test(T[k].name))];
  out.awaken = awT.r.map(r => Object.assign(parseRange(r[0]), { tier: clean(r[1]), props: clean(r[2]) }));
  out.stages.push({ id: 'awaken', kind: 'awaken', name: 'Awaken', title: 'Awakening' });
  return out;
}

const forges = {};
Object.keys(DEFS).forEach(k => { forges[k] = buildForge(k); });

/* ------------------------------------------------------------------ */
/* 4. Emit                                                             */
/* ------------------------------------------------------------------ */
const report = process.argv.includes('--report');
if (report) {
  Object.values(forges).forEach(f => {
    console.log('##', f.title);
    f.stages.forEach(s => {
      if (!s.rows || s.kind === 'event') return;
      console.log('  [' + s.name + '] ' + s.rows.map(r => r.name + '=' + r.ess.join('/')).join(', '));
    });
  });
}

const tpl = fs.readFileSync(path.join(ROOT, 'src', 'app.html'), 'utf8');
const data = JSON.stringify(forges).replace(/</g, '\\u003c');
const outHtml = tpl.replace('/*__FORGE_DATA__*/null', data);
fs.writeFileSync(path.join(ROOT, 'GrandForge.html'), outHtml);
console.log('Wrote GrandForge.html (' + Math.round(outHtml.length / 1024) + ' KB)');
