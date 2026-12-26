#!/usr/bin/env node
/*
 * Grand Forge build script.
 *
 * Reads the four original forge pages in ../original, normalises their tables
 * into one shared shape, tags every material and method with Essences, and
 * inlines the result into ../src/app.html to produce ../GrandForge.html (the DM's
 * forge), and copies ../src/player.html to ../Player.html (the players' page).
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

// Keywords for the ten newer essences (used only by expansion rows; the original
// tables keep their auto-tagging to the first ten).
const KW_NEW = {
  mind: ['mind', 'psychic', 'thought', 'psion'], beast: ['beast', 'feral', 'wild', 'animal'],
  order: ['order', 'law', 'measured'], chaos: ['chaos', 'wild', 'surge'],
  song: ['song', 'music', 'sound', 'thunder'], silence: ['silence', 'silent', 'hush', 'quiet'],
  luck: ['luck', 'lucky', 'fortune'], doom: ['doom', 'grave', 'death', 'curse'],
  spirit: ['spirit', 'ghost', 'soul'], flesh: ['flesh', 'blood', 'sinew', 'heart']
};
function keywordsFor(name, ess, extra) {
  const k = new Set();
  String(name).toLowerCase().replace(/[^a-z' ]/g, ' ').split(/\s+/).forEach(w => {
    w = w.replace(/'s$/, '').replace(/'/g, '');
    if (w.length >= 3) k.add(w);
  });
  ess.forEach(e => { k.add(e); ((ESS[e] && ESS[e].kw) || KW_NEW[e] || []).forEach(w => k.add(w)); });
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


/* ------------------------------------------------------------------ */
/* 3b. Glossaries: named bonds (synergies / risks) and outcome lore     */
/* ------------------------------------------------------------------ */
const GLOSS = { weapon: 'WeaponForgeGlossary.html', ranged: 'RangedForgeGlossary.html', armor: 'ArmorForgeGlossary.html', arcane: 'ArcaneFocusGlossary.html' };

function loadGlossary(file) {
  const p = path.join(ORIG, file);
  if (!fs.existsSync(p)) return {};
  const body = fs.readFileSync(p, 'utf8');
  const text = body.slice(body.indexOf('var DATA={'));
  const D = {};
  let sec = null;
  const u = s => JSON.parse('"' + s + '"');
  for (const line of text.split('\n')) {
    const m = line.match(/^\s*([a-zA-Z]+)\s*:\s*\[/);
    if (m) { sec = m[1]; D[sec] = D[sec] || []; }
    const re = /\{\s*src:\s*"((?:[^"\\]|\\.)*)"\s*,\s*srcCls:\s*"[^"]*"\s*,\s*name:\s*"((?:[^"\\]|\\.)*)"\s*,\s*cond:\s*"((?:[^"\\]|\\.)*)"\s*,\s*eff:\s*"((?:[^"\\]|\\.)*)"/g;
    let o;
    while ((o = re.exec(line))) if (sec) D[sec].push({ src: u(o[1]), name: u(o[2]), cond: u(o[3]), eff: u(o[4]) });
    if (/^\};?\s*$/.test(line)) break;
  }
  return D;
}

const norm = s => String(s).toLowerCase().replace(/[’']/g, '').replace(/\(.*?\)/g, ' ').replace(/[^a-z ]/g, ' ').split(/\s+/).filter(Boolean);
function nameScore(a, b) {
  const A = norm(a), B = norm(b);
  if (A.join(' ') === B.join(' ')) return 3;
  const [s, l] = A.length <= B.length ? [A, B] : [B, A];
  if (!s.length) return 0;
  const ok = s.every(w => l.some(x => x.startsWith(w) || (w.length >= 4 && w.startsWith(x))));
  if (ok) return 2;
  const okPre = s.every(w => l.some(x => x.slice(0, 4) === w.slice(0, 4)));
  return okPre ? 1 : 0;
}
function stageIdsFor(forge, word) {
  const w = word.toLowerCase();
  if (w === 'material' || w === 'mat') return ['material'];
  return w.split('/').map(x => {
    const st = forge.stages.find(s => (s.kind === 'method') && s.name.toLowerCase().slice(0, 4) === x.slice(0, 4));
    return st && st.id;
  }).filter(Boolean);
}
function resolveRow(forge, stageIds, name) {
  let best = null;
  const tryStages = stageIds.length ? forge.stages.filter(s => stageIds.includes(s.id)) : [];
  const all = forge.stages.filter(s => s.kind === 'method' || s.kind === 'material');
  for (const pool of [tryStages, all]) {
    for (const st of pool) st.rows.forEach((r, i) => {
      const sc = nameScore(r.name, name);
      if (sc && (!best || sc > best.sc)) best = { sc, st: st.id, i };
    });
    if (best && best.sc >= 2) break;
  }
  return best ? [best.st, best.i] : null;
}
// When a glossary names something that is not a real row ("Heating uses Fire",
// "Engraving uses Light Engraving") the bond binds to an essence instead:
// any chosen row in that stage carrying the essence completes it.
const ESS_WORDS = [[/fire|flame|heat|burn|forge|coal/i, 'flame'], [/water|ice|frost|cold|steam/i, 'frost'], [/light|holy|god|divine|sun|angel|hope/i, 'radiant'],
  [/shadow|necro|dark|blood|demon/i, 'shadow'], [/living|life|nature|wood|spirit/i, 'life'], [/void|vacuum|phase/i, 'void'], [/storm|lightning|thunder|wind|flexible/i, 'storm'],
  [/stone|earth|giant|bone|crystal|heavy|acid|bludgeon/i, 'stone'], [/arcane|magic|rune|glyph|soul|song/i, 'aether'], [/iron|steel|metal|hammer|silk|string|rivet|seam|precision|polearm|articulated|bellows/i, 'iron']];
function essenceEnd(sids, name) {
  if (/various|similar/i.test(name)) return sids.length ? [sids.length > 1 ? sids.join('/') : sids[0], 'any:great'] : null;
  const hit = ESS_WORDS.find(([re]) => re.test(name));
  if (!hit) return null;
  return [sids[0] || '*', 'ess:' + hit[1]];
}
function splitLore(eff) {
  const i = eff.search(/\.\s+[A-Z]/);
  if (i < 0) return { e: eff.trim(), lore: '' };
  return { e: eff.slice(0, i + 1).trim(), lore: eff.slice(i + 1).trim() };
}
const TIER_WORDS = [[/nat\s*1/i, 'nat1'], [/mythic|nat\s*20|600/i, 'nat20'], [/legendary|400/i, 'legendary'], [/great|200/i, 'great'], [/fail/i, 'fail'], [/basic/i, 'basic']];

function attachGlossary(forge, stats) {
  const G = loadGlossary(GLOSS[forge.key]);
  const bonds = [], seen = new Set();
  const entries = [];
  ['synergies', 'risks'].forEach(k => (G[k] || []).forEach(e => entries.push(Object.assign({ t: k === 'risks' ? 'risk' : 'syn' }, e))));
  entries.forEach(e => {
    const parts = e.cond.split(/\s*\+\s*/);
    if (parts.length === 2 && parts.every(p => /\s(is|uses)\s/.test(p))) {
      const ends = parts.map(p => {
        const m = p.match(/^(.+?)\s+(?:is|uses)\s+(.+)$/);
        const sids = stageIdsFor(forge, m[1].trim());
        return resolveRow(forge, sids, m[2].trim()) || essenceEnd(sids, m[2].trim());
      });
      if (!ends[0] || !ends[1] || (ends[0][0] === ends[1][0] && ends[0][1] === ends[1][1])) { stats.unresolved.push(forge.key + ': ' + e.name + ' (' + e.cond + ')'); return; }
      const key = e.t + '|' + [ends[0].join(':'), ends[1].join(':')].sort().join('|');
      if (seen.has(key)) return;
      seen.add(key);
      const sp = splitLore(e.eff);
      bonds.push({ t: e.t, n: e.name, e: sp.e, lore: sp.lore, a: ends[0], b: ends[1] });
      return;
    }
    // Arcane glossary keeps per-outcome lore inside "synergies"
    if (/—/.test(e.cond)) addLore(forge, e);
  });
  ['legendaries', 'mythics'].forEach(k => (G[k] || []).forEach(e => addLore(forge, e, k === 'mythics' ? 'nat20' : 'legendary')));
  forge.bonds = bonds;
  stats.bonds[forge.key] = bonds.length;
}
function addLore(forge, e, forced) {
  let tier = forced;
  if (!tier) { const tw = TIER_WORDS.find(([re]) => re.test(e.cond)); if (!tw) return; tier = tw[1]; }
  const stWord = e.cond.split(/\s*—\s*/)[0];
  const hit = resolveRow(forge, stageIdsFor(forge, stWord), e.src);
  if (!hit) return;
  const st = forge.stages.find(s => s.id === hit[0]);
  if (st.kind !== 'method') return;
  const row = st.rows[hit[1]];
  row.lore = row.lore || {};
  if (!row.lore[tier]) { const sp = splitLore(e.eff); row.lore[tier] = { n: e.name, e: sp.lore || sp.e }; }
}

const forges = {};
const stats = { bonds: {}, unresolved: [] };
Object.keys(DEFS).forEach(k => { forges[k] = buildForge(k); attachGlossary(forges[k], stats); });
console.log('Bonds:', JSON.stringify(stats.bonds), 'unresolved:', stats.unresolved.length);

/* ------------------------------------------------------------------ */
/* 3c. Tuning: ranged skill checks, DCs, Awakening ranges               */
/* ------------------------------------------------------------------ */
// The ranged forge's original tables name bare abilities; give each technique
// the same "Ability (Skill)" form as the other forges.
const RANGED_SKILL = {
  'Steam Bend': 'Con (Surv)', 'Forge Heat': 'Con (Athl)', 'Cold Quench': 'Int (Nat)', 'Alch Soak': 'Int (Arc)', 'Necro Pit': 'Wis (Relig)',
  'Void Furnace': 'Con (Arc)', 'Solar': 'Wis (Relig)', 'Shadow Oil': 'Cha (Decep)', 'Arcane Flux': 'Int (Arc)', 'Acid Bath': 'Con (Surv)',
  'Rough Carve': 'Str (Athl)', 'Steam Tillering': 'Dex (Sleight)', 'Laminating': 'Int (Tink)', 'Stock Carve': 'Wis (Perc)', 'Soul Fold': 'Wis (Insight)',
  'Heavy Draw': 'Str (Athl)', 'Delicate Carve': 'Dex (Sleight)', 'Phase Cut': 'Int (Arc)', 'Compound Curve': 'Int (Inv)', 'Spirit Graft': 'Wis (Nat)',
  'Feather Fletch': 'Dex (Sleight)', 'Bone Vanes': 'Int (Nat)', 'Gut String': 'Con (Surv)', 'Ice Fletch': 'Int (Arc)', 'Coal Dust': 'Con (Athl)',
  'Gold Leaf': 'Int (Inv)', 'Shadow Feathers': 'Dex (Stealth)', 'Astral Silk': 'Wis (Insight)', 'Steel Tip': 'Str (Athl)', 'Wind Walker': 'Dex (Acro)',
  'Simple Sight': 'Wis (Perc)', 'Long Scope': 'Int (Inv)', 'Rune Precision': 'Int (Arc)', 'Warding Sigil': 'Wis (Relig)', 'Runed Scope': 'Int (Arc)',
  'Repeater Gear': 'Int (Tink)', 'Heavy Rune': 'Str (Athl)', 'True Sight Glyph': 'Wis (Perc)', "Hunter's Mark": 'Wis (Surv)', 'Pain Glyph': 'Cha (Intim)',
  'Wooden Nock': 'Wis (Nat)', 'Gem Nock': 'Int (Inv)', 'Spirit String': 'Wis (Relig)', 'Demon Gut': 'Cha (Intim)', 'Angel Feather': 'Wis (Relig)',
  'Giant Knuckle': 'Str (Athl)', 'Clockwork': 'Int (Tink)', 'Essence Bind': 'Int (Arc)', 'Crystal Heart': 'Int (Inv)', 'Fey Strand': 'Cha (Persu)'
};
const ABILITY_SKILL = { Str: 'Str (Athl)', Dex: 'Dex (Sleight)', Con: 'Con (Surv)', Int: 'Int (Arc)', Wis: 'Wis (Perc)', Cha: 'Cha (Persu)', Tinker: 'Int (Investigation)' };
function tune(f) {
  const methods = f.stages.filter(s => s.kind === 'method');
  methods.forEach(st => st.rows.forEach(r => {
    if (!/\(/.test(r.check)) r.check = (f.key === 'ranged' && RANGED_SKILL[r.name]) || ABILITY_SKILL[r.check.trim()] || r.check;
  }));
  // DC I is centred so the forge's average is 15 at the first campaign stage.
  const all = methods.flatMap(st => st.rows);
  const avg = all.reduce((a, r) => a + r.dcs[0], 0) / all.length, adj = 15 - avg;
  const d = Math.round(adj); // one whole-number shift keeps every technique's difficulty relative to the others
  all.forEach(r => { r.dcs = r.dcs.map(x => x + d); });
  // Awakening: the higher the tier, the wider the gap to reach it.
  const aw = f.awaken;
  const mins = aw.map((t, i) => (i === 0 || t.min <= 0) ? t.min : Math.round(t.min * (1 + 0.015 * i)));
  for (let i = 1; i < mins.length; i++) if (mins[i] <= mins[i - 1]) mins[i] = mins[i - 1] + 1;
  aw.forEach((t, i) => { t.min = mins[i]; t.max = i < aw.length - 1 ? mins[i + 1] - 1 : 999; });
  f.dcAvg = Math.round(all.reduce((a, r) => a + r.dcs[0], 0) / all.length * 10) / 10;
}
// Expansion: materials 21-100 (a d100 table) and techniques up to 60 per forge.
const EXP = require('./expansion.js');
function mergeExpansion(f) {
  const X = EXP[f.key]; if (!X) return;
  const mat = f.stages[0];
  X.materials.forEach((m, i) => {
    const ess = m[2].split(',').map(x => x.trim());
    const row = { roll: mat.rows.length + 1, name: m[0], passive: m[1], syn: '', risk: '', lore: '', ess, kw: keywordsFor(m[0], ess) };
    if (f.key === 'arcane') row.lore = 'Aspects: ' + m[3] + ' / ' + m[4]; else { row.syn = m[3]; row.risk = m[4]; }
    row._exp = 1;
    mat.rows.push(row);
  });
  Object.keys(X.methods).forEach(stName => {
    const st = f.stages.find(s => s.kind === 'method' && s.name === stName);
    if (!st) throw new Error(f.key + ': no step ' + stName);
    X.methods[stName].forEach(r => {
      const ess = r[9].split(',').map(x => x.trim());
      st.rows.push({ _exp: 1, name: r[0], check: r[1], dcs: [r[2], r[2] + 3, r[2] + 6], out: { nat1: r[3], fail: r[4], basic: r[5], great: r[6], legendary: r[7], nat20: r[8] }, syn: r[10], risk: r[11], ess, kw: keywordsFor(r[0], ess) });
    });
  });
}
Object.values(forges).forEach(mergeExpansion);
// Expansion 2: every method step goes to 20 techniques.
[require('./expansion2.js'), require('./expansion3.js')].forEach((EXP2, xn) => Object.values(forges).forEach(f => {
  const X = EXP2[f.key]; if (!X) return;
  const seen = new Set(f.stages.flatMap(s => (s.rows || []).map(r => r.name.toLowerCase())));
  Object.keys(X).forEach(stName => {
    const st = f.stages.find(s => s.kind === 'method' && s.name === stName);
    if (!st) throw new Error(f.key + ': no step ' + stName);
    X[stName].forEach(r => {
      if (seen.has(r[0].toLowerCase())) throw new Error(f.key + ': duplicate technique ' + r[0]);
      seen.add(r[0].toLowerCase());
      const ess = r[9].split(',').map(x => x.trim());
      st.rows.push({ _exp: 1, name: r[0].replace(/ \(gamble\)$/, ""), check: r[1], dcs: [r[2], r[2] + 3, r[2] + 6], out: { nat1: r[3], fail: r[4], basic: r[5], great: r[6], legendary: r[7], nat20: r[8] }, syn: r[10], risk: r[11], ess, kw: keywordsFor(r[0], ess), gamble: /\(gamble\)/.test(r[0]) ? 1 : undefined });
    });
    if (st.rows.length !== 20 + 10 * xn) throw new Error(f.key + ' ' + stName + ' has ' + st.rows.length + ' techniques');
  });
}));

/* ------------------------------------------------------------------ */
/* 3d. Rebalance: spread all thirty essences over materials and steps  */
/* ------------------------------------------------------------------ */
// Keyword patterns for the twenty newer essences (the first ten use ESS[e].re).
const RE_NEW = {
  mind: /mind|psychic|psion|thought|telepath|memory|brain|intellect|insight|charm|enchant/i,
  beast: /beast|wolf|bear|owl|eagle|lion|hawk|feral|claw|fang|hide|pelt|horn|tusk|hunt|pack|drake|griffon|basilisk|mammoth|animal|totem/i,
  order: /\blaw|order|judge|oath|edict|measur|precision|clockwork|modron|rule|disciplin|paragon|balance|plumb|perfect/i,
  chaos: /chaos|wild|surge|random|limbo|slaad|warp|prism|trick|erratic|scatter|mad/i,
  song: /song|sing|choir|bell|harp|lute|hymn|chorus|music|bard|tune|siren|inspire|perf|resonan/i,
  silence: /silen|hush|quiet|mute|still|whisper|stealth|muffl|unseen|unheard/i,
  luck: /luck|fortune|clover|gambl|dice|coin|reroll|horseshoe|wish/i,
  doom: /doom|grave|death|reaper|hangman|bane|curse|fate|dread|execut|funeral|banshee|gallows/i,
  spirit: /spirit|ghost|soul|ancestor|ethereal|wraith|haunt|spectral|medium|phantom/i,
  flesh: /flesh|blood|sinew|\bheart\b|vampir|troll|lifesteal|muscle|\bgut\b|vital/i,
  time: /time|chrono|haste|slow|clock|hourglass|eternal|moment|instant|quick|age\b|ancient/i,
  rot: /\brot\b|decay|mould|mold|wither|blight|bog|rust|corro|fung|plague|sick/i,
  dream: /dream|illusion|sleep|glamour|mirage|phantasm|invis|mirror|image|gossamer/i,
  truth: /truth|true|reveal|sight|scope|detect|honest|lens|\beye|seeing/i,
  tide: /tide|\bsea\b|wave|water|coral|kraken|ocean|current|salt|brine|pearl|deep|trough|swim/i,
  sand: /sand|desert|dust|dune|glass|grit|erosion|scour/i,
  venom: /venom|poison|acid|toxin|sting|serpent|spider|wyvern|nettle|psn/i,
  balm: /balm|heal|cure|restor|salve|herb|mend|purif|sooth|regen/i,
  crown: /crown|king|queen|royal|regal|command|lord|noble|glory|gold|sovereign|dominat|gild/i,
  chain: /chain|bind|bound|shackle|restrain|grapple|\bnet\b|lock|cage|tether|anchor|\bhold\b|rivet|link/i
};
const ALL_ESS = ESS_ORDER.concat(Object.keys(RE_NEW));
const OPP = { flame: 'frost', radiant: 'shadow', life: 'void', storm: 'stone', aether: 'iron', mind: 'beast', order: 'chaos', song: 'silence', luck: 'doom', spirit: 'flesh', time: 'rot', dream: 'truth', tide: 'sand', venom: 'balm', crown: 'chain' };
Object.keys(OPP).forEach(k => { OPP[OPP[k]] = k; });
const reOf = e => (ESS[e] && ESS[e].re) || RE_NEW[e];
function affinity(row, e) {
  const re = reOf(e), name = row.name, text = row.out ? Object.values(row.out).join(' ') : (row.passive || '') + ' ' + (row.lore || '');
  let s = re.test(name) ? 4 : 0;
  const m = String(text).match(new RegExp(re.source, 'gi'));
  if (m) s += Math.min(3, m.length);
  const i = (row._was || []).indexOf(e);
  if (i === 0) s += row._exp ? 6 : 3; else if (i > 0) s += row._exp ? 5 : 3;
  return s;
}
// Every row keeps its main essence. Second essences go to the strongest
// keyword affinities, within a cap per essence; essences still below their
// minimum are then added to the expansion rows that suit them best (the
// original tables are never given an essence without a reason in their text).
function balance(rows, cap, min) {
  const count = {}; ALL_ESS.forEach(e => count[e] = 0);
  rows.forEach(r => { r._was = r.ess.slice(); r.ess = [r._was[0]]; count[r._was[0]]++; });
  const pairs = [];
  rows.forEach((r, ri) => ALL_ESS.forEach((e, ei) => { if (e === r.ess[0] || OPP[r.ess[0]] === e) return; const a = affinity(r, e); if (a >= 3) pairs.push([a, ri, ei, e]); }));
  pairs.sort((x, y) => y[0] - x[0] || x[1] - y[1] || x[2] - y[2]);
  pairs.forEach(([a, ri, , e]) => {
    const r = rows[ri];
    if (r.ess.length >= 2 || count[e] >= cap) return;
    r.ess.push(e); count[e]++;
  });
  ALL_ESS.forEach(e => {
    while (count[e] < min) {
      const ok = r => r.ess.length === 1 && OPP[r.ess[0]] !== e && r.ess[0] !== e;
      const byFit = (x, y) => affinity(y, e) - affinity(x, e) || count[y.ess[0]] - count[x.ess[0]];
      const cand = rows.filter(r => ok(r) && affinity(r, e) >= 1).sort(byFit)[0] || rows.filter(r => ok(r) && r._exp).sort(byFit)[0];
      if (!cand) break;
      cand.ess.push(e); count[e]++;
    }
  });
  rows.forEach(r => { r.kw = [...new Set(r.kw.concat(keywordsFor(r.name, r.ess)))]; delete r._was; });
  return count;
}
const balanceReport = [];
Object.values(forges).forEach(f => {
  const mats = f.stages[0].rows;
  const mc = balance(mats, 8, 4);
  const methods = f.stages.filter(s => s.kind === 'method');
  const all = methods.flatMap(s => s.rows);
  const tc = balance(all, 5, 2);
  const lo = o => Math.min(...Object.values(o)), hi = o => Math.max(...Object.values(o));
  balanceReport.push(f.key + ' materials ' + lo(mc) + '-' + hi(mc) + ', techniques ' + lo(tc) + '-' + hi(tc));
});
console.log('Essences per forge (fewest-most):', balanceReport.join('; '));
// A few glossary bonds need an essence at a step where no row carried it
// (true of the original tables too); give one fitting row that essence.
const BOND_FIX = {
  ranged: { Shaping: { 'Compound Curve': 'storm' }, Engraving: { 'Warding Sigil': 'radiant' } },
  armor: { Joining: { 'Cold Forge': 'stone' }, Tempering: { 'Law Quench': 'stone' } },
  arcane: { Shape: { 'Gem Setting': 'frost' } }
};
Object.keys(BOND_FIX).forEach(k => Object.keys(BOND_FIX[k]).forEach(stName => {
  const st = forges[k].stages.find(x => x.kind === 'method' && x.name === stName);
  Object.keys(BOND_FIX[k][stName]).forEach(rn => {
    const r = st && st.rows.find(x => x.name === rn); const e = BOND_FIX[k][stName][rn];
    if (!r) throw new Error('BOND_FIX: no ' + k + ' ' + stName + ' ' + rn);
    if (OPP[r.ess[0]] === e) throw new Error('BOND_FIX: ' + rn + ' cannot take its opposite ' + e);
    r.ess = [r.ess[0], e]; r.kw = [...new Set(r.kw.concat(keywordsFor(r.name, r.ess)))];
  });
}));
// Report any named bond that still cannot form (an essence end with no row carrying it).
Object.values(forges).forEach(f => (f.bonds || []).forEach(b => [b.a, b.b].forEach(end => {
  if (!String(end[1]).startsWith('ess:')) return;
  const ids = end[0] === '*' ? f.stages.filter(x => x.kind === 'method' || x.kind === 'material').map(x => x.id) : end[0].split('/');
  const es = end[1].slice(4);
  if (!ids.some(id => { const S0 = f.stages.find(x => x.id === id); return S0 && S0.rows.some(r => r.ess.includes(es)); })) console.log('  ! bond cannot form: ' + f.key + ' ' + b.n);
})));
console.log('Rows:', Object.values(forges).map(f => f.key + ' ' + f.stages[0].rows.length + ' materials, ' + f.stages.filter(s => s.kind === 'method').reduce((a, s) => a + s.rows.length, 0) + ' techniques').join('; '));
// Newer forges (Jewelry, Instrument, Tattoo) built on the Arcane Focus template.
Object.assign(forges, require('./newforges.js')(forges.arcane, keywordsFor));
Object.values(forges).forEach(tune);
console.log('Average DC I:', Object.values(forges).map(f => f.key + ' ' + f.dcAvg).join(', '));
if (process.argv.includes('--report')) stats.unresolved.forEach(x => console.log('  ? ' + x));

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

/* ------------------------------------------------------------------ */
/* 3c2. Every skill uses its own ability (D&D 2024).                      */
/* Religion, Nature, History, Arcana and Investigation are Intelligence;  */
/* Medicine, Insight, Perception, Survival and Animal Handling are        */
/* Wisdom; and so on. Tool checks are turned into skills below.             */
const SKILL_ABIL = [[/^(relig|religion|rel)$/i,'Int','Religion'],[/^(nat|nature)$/i,'Int','Nature'],[/^(hist|history)$/i,'Int','History'],[/^(arc|arcana)$/i,'Int','Arcana'],[/^(inv|invest|investigation)$/i,'Int','Investigation'],
  [/^(med|medicine)$/i,'Wis','Medicine'],[/^(ins|insight)$/i,'Wis','Insight'],[/^(perc|perception)$/i,'Wis','Perception'],[/^(surv|survival)$/i,'Wis','Survival'],[/^(ani|animal|animal handling)$/i,'Wis','Animal Handling'],
  [/^(pers|persu|persuasion)$/i,'Cha','Persuasion'],[/^(decep|deception)$/i,'Cha','Deception'],[/^(intim|intimidation)$/i,'Cha','Intimidation'],[/^(perf|performance)$/i,'Cha','Performance'],
  [/^(athl|athletics)$/i,'Str','Athletics'],[/^(acro|acrobatics)$/i,'Dex','Acrobatics'],[/^(sleight|sleight of hand)$/i,'Dex','Sleight of Hand'],[/^(stealth)$/i,'Dex','Stealth']];
let skillFixes = 0;
Object.values(forges).forEach(f => f.stages.forEach(st => (st.rows || []).forEach(r => {
  const m = typeof r.check === 'string' && r.check.match(/^(\w+)\s*\(([^)]+)\)$/); if (!m) return;
  const sk = SKILL_ABIL.find(x => x[0].test(m[2].trim())); if (!sk) return;
  const nc = sk[1] + ' (' + sk[2] + ')'; if (nc !== r.check) { r.check = nc; skillFixes++; }
})));
console.log('Skill checks normalised:', skillFixes);
/* Only real skills are rolled: a tool check becomes the skill that fits the work.
 * Mechanisms (Tinker's Tools) need Investigation; hand work with leather, gems or other tools is Sleight of Hand. */
const TOOL_SKILL = [[/^(tink|tinker|tinkers|tinker's tools)$/i, 'Int (Investigation)'], [/^(tools|leath|leather|jewel|jeweler|smith|smiths)$/i, 'Dex (Sleight of Hand)']];
let toolFixes = 0;
Object.values(forges).forEach(f => f.stages.forEach(st => (st.rows || []).forEach(r => {
  const m = typeof r.check === 'string' && r.check.match(/^(\w+)\s*\(([^)]+)\)$/); if (!m) return;
  const t = TOOL_SKILL.find(x => x[0].test(m[2].trim())); if (t) { r.check = t[1]; toolFixes++; }
})));
console.log('Tool checks turned into skills:', toolFixes);

// D&D 2024 wording: spell out shorthand and capitalise rules terms in the mechanical text.
const AB = { Str: 'Strength', Dex: 'Dexterity', Con: 'Constitution', Int: 'Intelligence', Wis: 'Wisdom', Cha: 'Charisma' };
const MECH = new Set(['passive', 'syn', 'risk', 'nat1', 'fail', 'basic', 'great', 'legendary', 'nat20', 'props', 'eff', 'e', 'a', 'b', 't']);
const COND = ['Blinded', 'Charmed', 'Deafened', 'Frightened', 'Grappled', 'Incapacitated', 'Paralyzed', 'Petrified', 'Poisoned', 'Prone', 'Restrained', 'Stunned', 'Unconscious'];
function rules2024(t) {
  let x = t;
  x = x.replace(/([+\-−]\d+) Atk\/Dmg\b/g, '$1 to attack and damage rolls')
    .replace(/\bDisadv(?:antage)? on Atk\b/g, 'Disadvantage on attack rolls').replace(/\bAdv(?:antage)? on Atk\b/g, 'Advantage on attack rolls')
    .replace(/([+\-−]\d+) Atk\b/g, '$1 to attack rolls').replace(/([+\-−]\d+) Dmg\b/g, '$1 to damage rolls')
    .replace(/\bDisadv\b\.?/g, 'Disadvantage').replace(/\bAdv\b\.?(?= )/g, 'Advantage').replace(/\bAdv\b(?=[.,;)]|$)/g, 'Advantage')
    .replace(/\b(Advantage|Disadvantage) (?:on )?Init\b/g, '$1 on Initiative').replace(/\bInit\b(?= ?[+\-−]\d)/g, 'Initiative')
    .replace(/\bSpd\b/g, 'Speed').replace(/\bVuln\b(?: to\b)?/g, 'Vulnerability to').replace(/\bthat Ele\b\.?/g, 'that element.').replace(/\bto Type\b/g, 'to that damage type').replace(/\bIgnore All Res\b/g, 'Ignore all Resistances')
    .replace(/\bIgnore Res\/Imm\b/g, 'Ignore Resistance and Immunity').replace(/\bIgnore Res\b/g, 'Ignore Resistance')
    .replace(/\bImm (Force|Fire|Cold|Lightning|Thunder|Acid|Poison|Psychic|Radiant|Necrotic|Necro|Fear\/Charm)\b/g, (m, d) => 'Immunity to ' + (d === 'Necro' ? 'Necrotic' : d === 'Fear/Charm' ? 'the Frightened and Charmed conditions' : d))
    .replace(/\btemp HP\b/gi, 'Temporary Hit Points')
    .replace(/\b(Str|Dex|Con|Int|Wis|Cha) saves\b/g, (m, a) => AB[a] + ' saving throws').replace(/\b(Str|Dex|Con|Int|Wis|Cha) save\b/g, (m, a) => AB[a] + ' saving throw')
    .replace(/\b(Strength|Dexterity|Constitution|Intelligence|Wisdom|Charisma) saves\b/g, '$1 saving throws').replace(/\b(Strength|Dexterity|Constitution|Intelligence|Wisdom|Charisma) save\b/g, '$1 saving throw')
    .replace(/\b(dis)?advantage\b/g, (m, d) => d ? 'Disadvantage' : 'Advantage')
    .replace(/\bbonus action\b/gi, 'Bonus Action').replace(/\bshort rest\b/gi, 'Short Rest').replace(/\blong rest\b/gi, 'Long Rest').replace(/\bcritical hit\b/gi, 'Critical Hit')
    .replace(/\b(as a|use a|your|their|its|Parry|Shield|one) reaction\b/gi, (m, w) => w + ' Reaction').replace(/\b1\/SR\b/g, '1/Short Rest').replace(/\bSR\b(?=[.,;)]|$)/g, 'Short Rest');
  x = x.replace(/\b(Advantage|Disadvantage) 1st Atk\b/g, '$1 on the first attack roll').replace(/\b(Advantage|Disadvantage) Spell Atk\b/g, '$1 on spell attack rolls')
    .replace(/\b(Advantage|Disadvantage) Atk\b/g, '$1 on attack rolls').replace(/Spell DC & Atk\b/g, 'spell save DC and spell attack rolls')
    .replace(/\bReroll 1 Atk\/d\b/g, 'Reroll 1 attack roll per day').replace(/\b1d4 Fire Atk\b/g, '1d4 Fire damage on attacks').replace(/\(Atk You\)/g, '(attacks you)');
  x = x.replace(/([+\-−]\d+) Init\b/g, '$1 to Initiative').replace(/\b(\d)\/d\b/g, '$1/day');
  COND.forEach(c => { x = x.replace(new RegExp('\\b' + c.toLowerCase() + '\\b', 'g'), c); });
  return x;
}
let rulesFixes = 0;
(function walk(o, k) {
  if (!o || typeof o !== 'object') return;
  for (const kk of Object.keys(o)) {
    const v = o[kk], key = isNaN(kk) ? kk : k;
    if (typeof v === 'string') { if (MECH.has(key)) { const n = rules2024(v); if (n !== v) { o[kk] = n; rulesFixes++; } } }
    else walk(v, key);
  }
})(forges, '');
console.log('D&D 2024 wording fixes:', rulesFixes);
// American spelling, as in the D&D books (ids and keys are left alone).
const USP = [['unarmored','unarmored'],['armoury','armory'],['armour','armor'],['favour','favor'],['colour','color'],['honour','honor'],['centred','centered'],['centre','center'],['harbour','harbor'],['jeweller','jeweler'],['stabilise','stabilize'],['crystallised','crystallized'],['crystallise','crystallize'],['paralyse','paralyze'],['travelled','traveled'],['rumour','rumor'],['vigour','vigor'],['neighbour','neighbor'],['splendour','splendor'],['valour','valor'],['behaviour','behavior'],['labour','labor'],['organise','organize'],['realise','realize'],['recognise','recognize'],['defence','defense']];
function usSpell(t) { let x = t; USP.forEach(([b, a]) => { x = x.replace(new RegExp('\\b(' + b + ')(s|ed|er|ers|ing|ite|ites|able|ly|y|ies|less|ful)?\\b', 'gi'), (m, w, suf) => (w === w.toLowerCase() ? a : w === w.toUpperCase() ? a.toUpperCase() : a[0].toUpperCase() + a.slice(1)) + (suf || '')); }); return x; }
let usFixes = 0;
(function walk(o, k) {
  if (!o || typeof o !== 'object') return;
  for (const kk of Object.keys(o)) {
    const v = o[kk], key = isNaN(kk) ? kk : k;
    if (typeof v === 'string') { if (!/^(id|key|kind|ess|icon|e?k)$/.test(key)) { const n = usSpell(v); if (n !== v) { o[kk] = n; usFixes++; } } }
    else walk(v, key);
  }
})(forges, '');
console.log('American spelling fixes:', usFixes);

Object.values(forges).forEach(f => f.stages.forEach(st => (st.rows || []).forEach(r => { delete r._exp; })));
const tplSrc = fs.readFileSync(path.join(ROOT, 'src', 'app.html'), 'utf8').replace('/*__NEWFX__*/{}', () => JSON.stringify(require('./newforges.js').FX));
/* Editions. The full edition is the owner's campaign forge (Eberron). The core edition is the
 * sellable forge: everything between the markers  /*@EB{*\/ ... /*}@EB*\/  is cut out, or replaced
 * by the text after a colon:  /*}@EB:[]*\/ . Then CORE_WORDS renames stray setting words, and the
 * build fails if any setting name is still in a core page. */
const EB_SPAN = /\/\*@EB\{\*\/[\s\S]*?\/\*\}@EB(?::([\s\S]*?))?\*\//g;
const EB_MARK = /\/\*@EB\{\*\/|\/\*\}@EB(?::[\s\S]*?)?\*\//g;
const fullEd = (t) => t.replace(EB_MARK, '');
const coreEd = (t) => t.replace(EB_SPAN, (m, alt) => alt || '');
const tpl = fullEd(tplSrc).replace('/*__CORE_SHIMS__*/', '');
const PSRC_RAW = fs.readFileSync(path.join(ROOT, 'src', 'player.html'), 'utf8');
const PSRC = fullEd(PSRC_RAW);
const data = JSON.stringify(forges).replace(/</g, '\\u003c');
// PeerJS (MIT, see vendor/peerjs.LICENSE) powers the no-login table; it is inlined so neither page needs a download.
const PEERJS = '/*! PeerJS 1.5.4, MIT License, Copyright (c) 2015 Michelle Bu and Eric Zhang, http://peerjs.com */\n' +
  fs.readFileSync(path.join(ROOT, 'vendor', 'peerjs.min.js'), 'utf8').replace(/\/\/# sourceMappingURL=\S+\s*$/, '');
const ITEMART = fs.readFileSync(path.join(ROOT, 'tools', 'itemart.js'), 'utf8') + '\n' + fs.readFileSync(path.join(ROOT, 'tools', 'keywords.js'), 'utf8') + '\n' + fs.readFileSync(path.join(ROOT, 'tools', 'forgespells.js'), 'utf8');
// A build id: changes whenever any page source changes. Open pages compare it with version.json.
const SITEJS = fs.readFileSync(path.join(ROOT, 'tools', 'site.js'), 'utf8');
const BUILD = require('crypto').createHash('sha256').update(tpl + PSRC + ITEMART + SITEJS + data).digest('hex').slice(0, 12);
const SITE = SITEJS.replace("'__BUILD__'", () => JSON.stringify(BUILD));
fs.writeFileSync(path.join(ROOT, 'version.json'), JSON.stringify({ v: BUILD }) + '\n');
const inlinePeer = (html) => html.replace('/*__PEERJS__*/', () => PEERJS).replace('/*__ITEMART__*/', () => ITEMART).replace('/*__SITE__*/', () => SITE);
// qrcode-generator (MIT, Kazuhiko Arase) draws the invite QR code on the DM's page.
const QRCODE = fs.readFileSync(path.join(ROOT, 'vendor', 'qrcode.js'), 'utf8');
// The Khorvaire map is its own file next to the pages (assets/), loaded only when a map is opened.
const KHORIMG = 'assets/khorvaire.webp';
/* The forge data goes in as JSON.parse('...'): browsers read a JSON string much faster than the same object written as code. */
const asParse = (t) => 'JSON.parse(' + JSON.stringify(t) + ')';
const outHtml = inlinePeer(tpl.replace('/*__FORGE_DATA__*/null', () => asParse(data))).replace('/*__QRCODE__*/', () => QRCODE).replace('__KHORIMG__', () => KHORIMG);
fs.writeFileSync(path.join(ROOT, 'GrandForge.html'), outHtml);
// The player page needs no forge tables: it hears the forge live.

const grabJSON = (re) => { const m = tpl.match(re); return m ? JSON.parse(m[1]) : null; };
const MAPDATA = JSON.stringify({ c: (grabJSON(/var CITIES=(\[[\s\S]*?\]\]);\n/) || []).map(c => [c[0], c[1], c[2], c[4]]), p: grabJSON(/var KHOR_POS=(\{[^;]*\});/) || {}, r: (grabJSON(/var ROUTES=(\[[\s\S]*?\]\]);/) || []).map(r => [r[0], r[1], r[2]]) }).replace(/</g, '\\u003c');
fs.writeFileSync(path.join(ROOT, 'Player.html'), inlinePeer(PSRC).replace('/*__MAPDATA__*/null', () => MAPDATA).replace('__KHORIMG__', () => KHORIMG));
console.log('Wrote Player.html (' + Math.round(fs.statSync(path.join(ROOT, 'Player.html')).size / 1024) + ' KB)');
console.log('Wrote GrandForge.html (' + Math.round(outHtml.length / 1024) + ' KB)');

/* ------------------------------------------------------------------ */
/* Core edition (sellable): core/GrandForge.html and core/Player.html   */
/* ------------------------------------------------------------------ */
const CORE_WORDS = require('./core-words.js');
const coreDir = path.join(ROOT, 'core');
fs.mkdirSync(coreDir, { recursive: true });
const coreText = (t) => { CORE_WORDS.replace.forEach(([re, to]) => { t = t.replace(re, to); }); return t; };
const coreData = coreText(data);
const coreDm = coreText(inlinePeer(coreEd(tplSrc).replace(/var EDITION='full'/g, "var EDITION='core'").replace('/*__CORE_SHIMS__*/', () => fs.readFileSync(path.join(ROOT, 'src', 'core-shims.js'), 'utf8')).replace('/*__FORGE_DATA__*/null', () => asParse(coreData))).replace('/*__QRCODE__*/', () => QRCODE).replace('__KHORIMG__', ''));
const corePl = coreText(inlinePeer(coreEd(PSRC_RAW).replace(/var EDITION='full'/g, "var EDITION='core'")).replace('/*__MAPDATA__*/null', 'null').replace('__KHORIMG__', ''));
let left = [];
[['GrandForge.html', coreDm], ['Player.html', corePl]].forEach(([n, t]) => {
  fs.writeFileSync(path.join(coreDir, n), t);
  const hits = {}; let m; const re = new RegExp(CORE_WORDS.banned.source, 'gi');
  while ((m = re.exec(t))) { const k = m[0].toLowerCase(); hits[k] = (hits[k] || 0) + 1; }
  if (/@EB/.test(t)) left.push(n + ': leftover edition marker (nested /*@EB{*/ spans?)');
  if (Object.keys(hits).length) left.push(n + ': ' + Object.entries(hits).sort((a, b) => b[1] - a[1]).map(([k, v]) => v + ' ' + k).join(', '));
});
console.log('Wrote core/ (sellable edition): ' + Math.round(coreDm.length / 1024) + ' KB DM page');
if (left.length) { console.log('CORE EDITION STILL NAMES THE SETTING:\n  ' + left.join('\n  ')); if (process.env.CORE_STRICT) process.exit(1); }

// The rest of the core site: the same app files as the full site (no map, no extension yet).
['sw.js', 'manifest-player.webmanifest', 'manifest-dm.webmanifest', 'version.json'].forEach(n => fs.copyFileSync(path.join(ROOT, n), path.join(coreDir, n)));
fs.writeFileSync(path.join(coreDir, 'index.html'), coreText(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')));
fs.mkdirSync(path.join(coreDir, 'icons'), { recursive: true });
fs.readdirSync(path.join(ROOT, 'icons')).forEach(n => fs.copyFileSync(path.join(ROOT, 'icons', n), path.join(coreDir, 'icons', n)));
