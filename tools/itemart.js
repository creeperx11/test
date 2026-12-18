// ---- Item art: the forge draws each item itself (no outside service) ----
// itemArt({forge, text, cols, frac, seed, shat, prog, prev, w}) returns an SVG.
//   forge: 'Weapon' | 'Ranged' | 'Armor' | 'Arcane' (forge title)   text: name, weapon type, material words
//   cols: essence colours, strongest first   frac: 0..1 how grand (rarity)   seed: number for variety
//   shat: shattered   prog: 0..1 how much of it is forged (TV), prev: the previous prog (to animate from)
var IART_N = 0;
function iartRand(seed) { var s = (Math.abs(+seed || 1) % 2147483646) + 1; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
function iartKind(forge, t) {
  t = String(t || '').toLowerCase(); var f = String(forge || '').toLowerCase();
  if (/arcane|focus/.test(f)) return /wand/.test(t) ? 'wand' : /\borb\b|sphere|crystal ball/.test(t) ? 'orb' : /tome|book|grimoire|codex/.test(t) ? 'tome' : /\bring\b|\bband\b|signet/.test(t) ? 'ring' : 'staff';
  if (/armor|armour/.test(f)) return /shield|buckler|aegis/.test(t) ? 'shield' : 'plate';
  if (/ranged/.test(f) || /\bbow\b|longbow|shortbow|crossbow|sling/.test(t)) return /crossbow/.test(t) ? 'crossbow' : 'bow';
  if (/axe/.test(t)) return 'axe';
  if (/hammer|maul/.test(t)) return 'hammer';
  if (/mace|morningstar|flail|club|cudgel/.test(t)) return 'mace';
  if (/spear|lance|pike|halberd|glaive|trident|javelin/.test(t)) return 'spear';
  if (/dagger|knife|dirk|sickle/.test(t)) return 'dagger';
  return 'sword';
}
function iartMetal(t) {
  t = String(t || '').toLowerCase();
  if (/gold|aurum|sun/.test(t)) return ['#fef3c7', '#f59e0b', '#78350f'];
  if (/adamant/.test(t)) return ['#ddd6fe', '#5b21b6', '#1e1b4b'];
  if (/mithral|mithril|silver|moon/.test(t)) return ['#f8fafc', '#cbd5e1', '#475569'];
  if (/bone|ivory|tooth|horn/.test(t)) return ['#fffbeb', '#e7e5d0', '#78716c'];
  if (/crystal|glass|ice|frost|diamond/.test(t)) return ['#ecfeff', '#67e8f9', '#0e7490'];
  if (/obsidian|onyx|shadow|night|black|void/.test(t)) return ['#a1a1aa', '#3f3f46', '#09090b'];
  if (/copper|bronze|brass/.test(t)) return ['#fed7aa', '#c2410c', '#431407'];
  if (/dragon|scale|blood|ruby/.test(t)) return ['#fecaca', '#b91c1c', '#450a0a'];
  if (/wood|oak|yew|ash|root|bark|branch/.test(t)) return ['#e7c9a0', '#92603a', '#3f2a1a'];
  if (/jade|verdant|emerald/.test(t)) return ['#d1fae5', '#10b981', '#064e3b'];
  return ['#f4f4f5', '#a1a1aa', '#3f3f46'];
}
var IART_RUNES = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ';
function itemArt(o) {
  o = o || {}; var id = 'ia' + (++IART_N), R = iartRand(o.seed || 7), kind = iartKind(o.forge, o.text), M = iartMetal(o.text);
  var cols = (o.cols && o.cols.length ? o.cols : ['#f97316']).slice(0, 3), c1 = cols[0], c2 = cols[1] || c1, c3 = cols[2] || c2, fr = Math.max(0, Math.min(1, +o.frac || 0));
  if (o.shat) M = ['#a8a29e', '#57534e', '#1c1917'];
  var wood = ['#e7c9a0', '#92603a', '#3f2a1a'], accent = fr >= .6 ? '#fbbf24' : M[1];
  var g = '', deco = '', runeSpots = [];
  var metal = 'url(#' + id + 'm)', woodF = 'url(#' + id + 'w)';
  var rune = function (x, y, s) { return '<text x="' + x + '" y="' + y + '" font-size="' + (s || 9) + '" text-anchor="middle" fill="' + c2 + '" opacity=".9" filter="url(#' + id + 'g)">' + IART_RUNES[Math.floor(R() * IART_RUNES.length)] + '</text>'; };
  var gem = function (x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + id + 'e)" stroke="' + M[2] + '" stroke-width="1"/><circle cx="' + (x - r * .35) + '" cy="' + (y - r * .35) + '" r="' + (r * .3) + '" fill="#fff" opacity=".7"/>'; };
  var grip = function (x, y, w, h) { var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + wood[2] + '"/>'; for (var k = y + 4; k < y + h; k += 6) s += '<line x1="' + x + '" y1="' + k + '" x2="' + (x + w) + '" y2="' + (k + 3) + '" stroke="' + (fr >= .6 ? '#b45309' : '#57534e') + '" stroke-width="2"/>'; return s; };
  if (kind === 'sword' || kind === 'dagger') {
    var top = kind === 'dagger' ? 78 : 16 + R() * 8, bw = (kind === 'dagger' ? 9 : 8) + R() * 5, gy = kind === 'dagger' ? 162 : 160, cv = -8 + R() * 16, gl = 30 + R() * 14;
    g += '<path d="M100,' + top + ' L' + (100 + bw * .45) + ',' + (top + 22) + ' L' + (100 + bw) + ',' + gy + ' L' + (100 - bw) + ',' + gy + ' L' + (100 - bw * .45) + ',' + (top + 22) + ' Z" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.2"/>';
    g += '<line x1="100" y1="' + (top + 26) + '" x2="100" y2="' + (gy - 8) + '" stroke="' + M[2] + '" stroke-width="2" opacity=".45"/>';
    g += '<path d="M' + (100 - gl) + ',' + gy + ' Q100,' + (gy - 10 + cv) + ' ' + (100 + gl) + ',' + gy + ' L' + (100 + gl - 3) + ',' + (gy + 8) + ' Q100,' + (gy - 2 + cv) + ' ' + (100 - gl + 3) + ',' + (gy + 8) + ' Z" fill="' + accent + '" stroke="' + M[2] + '" stroke-width="1.2"/>';
    g += grip(94, gy + 8, 12, 36) + '<circle cx="100" cy="' + (gy + 50) + '" r="9" fill="' + accent + '" stroke="' + M[2] + '"/>' + gem(100, gy + 50, 4.5);
    if (fr >= .45) g += gem(100, gy + 3, 4);
    for (var k = 0; k < 4; k++) runeSpots.push([100, top + 46 + k * (gy - top - 60) / 4]);
  } else if (kind === 'axe') {
    g += '<rect x="96" y="34" width="8" height="186" rx="3" fill="' + woodF + '"/>' + grip(95, 170, 10, 40);
    g += '<path d="M104,46 Q148,32 162,84 Q150,134 104,122 Q122,86 104,46 Z" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.3"/>';
    if (R() > .4) g += '<path d="M96,62 Q66,74 58,90 Q68,100 96,104 Z" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.2"/>';
    g += '<rect x="93" y="58" width="14" height="50" rx="3" fill="' + accent + '" stroke="' + M[2] + '"/>';
    if (fr >= .45) g += gem(100, 83, 5);
    runeSpots.push([136, 74], [140, 96], [128, 112]);
  } else if (kind === 'hammer' || kind === 'mace') {
    g += '<rect x="96" y="56" width="8" height="166" rx="3" fill="' + woodF + '"/>' + grip(95, 172, 10, 40);
    if (kind === 'hammer') { g += '<rect x="60" y="34" width="80" height="44" rx="6" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.4"/><rect x="60" y="44" width="80" height="6" fill="' + accent + '"/><rect x="60" y="62" width="80" height="6" fill="' + accent + '"/>'; runeSpots.push([80, 60], [120, 60]); if (fr >= .45) g += gem(100, 56, 6); }
    else { for (var a = 0; a < 8; a++) { var an = a * Math.PI / 4, x1 = 100 + Math.cos(an) * 24, y1 = 62 + Math.sin(an) * 24, x2 = 100 + Math.cos(an) * 36, y2 = 62 + Math.sin(an) * 36; g += '<path d="M' + (100 + Math.cos(an - .25) * 22) + ',' + (62 + Math.sin(an - .25) * 22) + ' L' + x2 + ',' + y2 + ' L' + (100 + Math.cos(an + .25) * 22) + ',' + (62 + Math.sin(an + .25) * 22) + ' Z" fill="' + M[1] + '" stroke="' + M[2] + '"/>'; } g += '<circle cx="100" cy="62" r="25" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.4"/>'; if (fr >= .45) g += gem(100, 62, 7); runeSpots.push([100, 96]); }
  } else if (kind === 'spear') {
    g += '<rect x="97" y="64" width="6" height="168" rx="3" fill="' + woodF + '"/>' + grip(95.5, 150, 9, 34);
    g += '<path d="M100,6 Q118,40 104,72 L96,72 Q82,40 100,6 Z" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.2"/><line x1="100" y1="16" x2="100" y2="66" stroke="' + M[2] + '" opacity=".45" stroke-width="1.5"/>';
    g += '<rect x="93" y="70" width="14" height="10" rx="2" fill="' + accent + '"/>' + (fr >= .45 ? gem(100, 90, 4) : '') + '<path d="M93,80 Q86,98 90,112 M107,80 Q114,98 110,112" stroke="' + c1 + '" stroke-width="2" fill="none"/>';
    runeSpots.push([100, 120], [100, 136]);
  } else if (kind === 'bow') {
    g += '<path d="M84,14 Q176,120 84,226" stroke="' + woodF + '" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M84,14 Q176,120 84,226" stroke="' + accent + '" stroke-width="2" fill="none" stroke-dasharray="6 18"/>';
    g += '<line x1="84" y1="14" x2="84" y2="226" stroke="#e7e5e4" stroke-width="1.2"/>' + grip(122, 104, 12, 32) + (fr >= .45 ? gem(128, 98, 4) : '');
    g += '<line x1="60" y1="120" x2="160" y2="120" stroke="' + M[1] + '" stroke-width="2"/><path d="M160,120 l-10,-5 v10 Z" fill="' + M[1] + '"/><path d="M60,120 l8,-6 M60,120 l8,6" stroke="' + c1 + '" stroke-width="2"/>';
    runeSpots.push([150, 70], [150, 170]);
  } else if (kind === 'crossbow') {
    g += '<rect x="92" y="60" width="16" height="160" rx="4" fill="' + woodF + '"/><path d="M30,84 Q100,40 170,84" stroke="' + metal + '" stroke-width="8" fill="none" stroke-linecap="round"/><line x1="32" y1="84" x2="100" y2="104" stroke="#e7e5e4"/><line x1="168" y1="84" x2="100" y2="104" stroke="#e7e5e4"/>';
    g += '<rect x="96" y="30" width="8" height="74" fill="' + M[1] + '"/><path d="M100,22 l-6,12 h12 Z" fill="' + M[1] + '"/>' + grip(93, 150, 14, 40) + (fr >= .45 ? gem(100, 70, 5) : '');
    runeSpots.push([100, 124]);
  } else if (kind === 'shield') {
    g += '<path d="M38,28 H162 V108 Q162,190 100,228 Q38,190 38,108 Z" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="2"/><path d="M50,40 H150 V108 Q150,180 100,214 Q50,180 50,108 Z" fill="none" stroke="' + accent + '" stroke-width="3"/>';
    g += '<path d="M100,40 V214 M50,104 H150" stroke="' + M[2] + '" stroke-width="2" opacity=".35"/><circle cx="100" cy="104" r="20" fill="' + accent + '" stroke="' + M[2] + '"/>' + gem(100, 104, fr >= .45 ? 9 : 6);
    runeSpots.push([72, 72], [128, 72], [100, 160]);
  } else if (kind === 'plate') {
    g += '<path d="M60,40 Q100,26 140,40 L150,78 Q146,150 132,196 H68 Q54,150 50,78 Z" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="2"/>';
    g += '<path d="M60,40 Q36,46 30,80 L52,90 L50,78 Z M140,40 Q164,46 170,80 L148,90 L150,78 Z" fill="' + M[1] + '" stroke="' + M[2] + '" stroke-width="1.5"/><path d="M84,32 Q100,48 116,32" fill="none" stroke="' + M[2] + '" stroke-width="2"/>';
    g += '<line x1="100" y1="46" x2="100" y2="184" stroke="' + M[2] + '" opacity=".4" stroke-width="2"/><rect x="62" y="166" width="76" height="12" rx="3" fill="' + wood[2] + '"/><rect x="94" y="164" width="12" height="16" rx="2" fill="' + accent + '"/>' + gem(100, 92, fr >= .45 ? 8 : 5);
    runeSpots.push([80, 120], [120, 120], [100, 140]);
  } else if (kind === 'orb') {
    g += '<path d="M70,190 Q100,160 130,190 L140,222 H60 Z" fill="' + accent + '" stroke="' + M[2] + '"/><circle cx="100" cy="110" r="58" fill="url(#' + id + 'e)" stroke="' + M[2] + '" stroke-width="2"/>';
    g += '<path d="M60,110 Q100,70 140,110 Q100,150 60,110" fill="none" stroke="' + c2 + '" stroke-width="2" opacity=".7"><animateTransform attributeName="transform" type="rotate" from="0 100 110" to="360 100 110" dur="14s" repeatCount="indefinite"/></path><circle cx="80" cy="88" r="12" fill="#fff" opacity=".35"/>';
    runeSpots.push([100, 206]);
  } else if (kind === 'tome') {
    g += '<rect x="46" y="30" width="112" height="170" rx="6" fill="' + M[2] + '" stroke="' + accent + '" stroke-width="3"/><rect x="152" y="36" width="14" height="158" fill="#f5f5f4"/><rect x="58" y="44" width="88" height="142" rx="4" fill="none" stroke="' + accent + '" stroke-width="1.5"/>';
    g += '<circle cx="102" cy="114" r="26" fill="none" stroke="' + c1 + '" stroke-width="2"/><rect x="150" y="104" width="22" height="20" rx="3" fill="' + accent + '"/>' + gem(102, 114, 8);
    runeSpots.push([78, 66], [126, 66], [78, 164], [126, 164]);
  } else if (kind === 'ring') {
    g += '<ellipse cx="100" cy="134" rx="62" ry="48" fill="none" stroke="' + metal + '" stroke-width="16"/><ellipse cx="100" cy="134" rx="62" ry="48" fill="none" stroke="' + M[2] + '" stroke-width="1"/>';
    g += '<path d="M78,92 L100,70 L122,92 L100,104 Z" fill="' + accent + '" stroke="' + M[2] + '"/>' + gem(100, 80, 15);
    runeSpots.push([46, 136], [154, 136], [100, 184]);
  } else { // staff, wand
    var wand = kind === 'wand', t0 = wand ? 92 : 64;
    g += '<rect x="96" y="' + t0 + '" width="8" height="' + (226 - t0) + '" rx="4" fill="' + woodF + '"/>' + grip(95, wand ? 170 : 150, 10, 40);
    g += '<path d="M100,' + (t0 + 2) + ' Q76,' + (t0 - 10) + ' 82,' + (t0 - 34) + ' M100,' + (t0 + 2) + ' Q124,' + (t0 - 10) + ' 118,' + (t0 - 34) + '" stroke="' + accent + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    g += '<circle cx="100" cy="' + (t0 - 26) + '" r="' + (wand ? 11 : 19) + '" fill="url(#' + id + 'e)" stroke="' + M[2] + '"/><circle cx="' + (wand ? 96 : 93) + '" cy="' + (t0 - (wand ? 30 : 33)) + '" r="' + (wand ? 3 : 5) + '" fill="#fff" opacity=".6"/>';
    runeSpots.push([100, t0 + 30], [100, t0 + 52], [100, t0 + 74]);
  }
  if (fr >= .3) { var nr = fr >= .85 ? runeSpots.length : Math.max(1, Math.ceil(runeSpots.length * fr)); runeSpots.slice(0, nr).forEach(function (p) { deco += rune(p[0], p[1] + 3, kind === 'sword' || kind === 'dagger' ? 8 : 11); }); }
  var aura = fr >= .6 && !o.shat ? '<ellipse cx="100" cy="120" rx="' + (70 + fr * 20) + '" ry="' + (100 + fr * 14) + '" fill="url(#' + id + 'a)"><animate attributeName="opacity" values=".55;1;.55" dur="3.2s" repeatCount="indefinite"/></ellipse>' : '';
  var motes = '';
  if (fr >= .85 && !o.shat) for (var mi = 0; mi < 9; mi++) { var mx = 40 + R() * 120, my = 60 + R() * 150, cc = [c1, c2, c3][mi % 3], d = 3 + R() * 4; motes += '<circle cx="' + mx + '" cy="' + my + '" r="' + (1.4 + R() * 1.8) + '" fill="' + cc + '"><animate attributeName="cy" values="' + my + ';' + (my - 40) + '" dur="' + d + 's" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="' + d + 's" repeatCount="indefinite"/></circle>'; }
  var cracks = o.shat ? '<path d="M70,40 L96,90 L84,120 L110,170 L98,214 M140,60 L118,110 L132,140" stroke="#ef4444" stroke-width="2.5" fill="none" filter="url(#' + id + 'g)"/>' : '';
  var defs = '<defs><linearGradient id="' + id + 'm" x1="0" x2="1"><stop offset="0" stop-color="' + M[2] + '"/><stop offset=".45" stop-color="' + M[0] + '"/><stop offset=".6" stop-color="' + M[1] + '"/><stop offset="1" stop-color="' + M[2] + '"/></linearGradient>' +
    '<linearGradient id="' + id + 'w" x1="0" x2="1"><stop offset="0" stop-color="' + wood[2] + '"/><stop offset=".5" stop-color="' + wood[1] + '"/><stop offset="1" stop-color="' + wood[2] + '"/></linearGradient>' +
    '<radialGradient id="' + id + 'e" cx=".4" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '" stop-opacity=".9"/></radialGradient>' +
    '<radialGradient id="' + id + 'a"><stop offset="0" stop-color="' + c1 + '" stop-opacity=".55"/><stop offset=".6" stop-color="' + c2 + '" stop-opacity=".18"/><stop offset="1" stop-color="' + c2 + '" stop-opacity="0"/></radialGradient>' +
    '<filter id="' + id + 'g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
    '<filter id="' + id + 'd"><feGaussianBlur stdDeviation="2.4"/></filter>';
  var body = '<g id="' + id + 'i">' + g + deco + cracks + '</g>';
  var p = o.prog == null ? 1 : Math.max(0, Math.min(1, +o.prog)), pp = o.prev == null ? p : Math.max(0, Math.min(1, +o.prev));
  var out;
  if (p >= 1 && pp >= 1) out = defs + '</defs>' + aura + body + motes;
  else {
    var y1 = 240 - 240 * p, y0 = 240 - 240 * pp;
    out = defs + '<clipPath id="' + id + 'c"><rect x="0" y="' + y1 + '" width="200" height="240"><animate attributeName="y" from="' + y0 + '" to="' + y1 + '" dur="1.4s" fill="freeze"/></rect></clipPath></defs>' +
      '<g opacity=".16" style="filter:grayscale(1)">' + body.replace('id="' + id + 'i"', '') + '</g>' +
      '<g clip-path="url(#' + id + 'c)">' + body.replace('id="' + id + 'i"', '') + '</g>' +
      '<rect x="20" y="' + y1 + '" width="160" height="3" fill="#fb923c" filter="url(#' + id + 'g)" opacity=".9"><animate attributeName="y" from="' + y0 + '" to="' + y1 + '" dur="1.4s" fill="freeze"/><animate attributeName="opacity" values=".4;1;.4" dur=".8s" repeatCount="indefinite"/></rect>';
  }
  return '<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" style="width:' + (o.w || '100%') + ';max-width:100%;display:block;margin:0 auto" role="img" aria-label="Drawing of the item">' +
    '<ellipse cx="100" cy="232" rx="60" ry="6" fill="#000" opacity=".35" filter="url(#' + id + 'd)"/>' + out + '</svg>';
}
var IART_RAR = { common: .1, uncommon: .35, rare: .6, 'very-rare': .75, 'very rare': .75, legendary: .9, artifact: 1 };
function iartCols(c) { return Object.keys(c || {}).filter(function (e) { return typeof ESS !== 'undefined' && ESS[e]; }).sort(function (a, b) { return c[b] - c[a]; }).slice(0, 3).map(function (e) { return ESS[e].c; }); }
