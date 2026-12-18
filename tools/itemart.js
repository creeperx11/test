// ---- Item art: the forge draws each item itself (no outside service) ----
// itemArt(o) returns an animated SVG. Options:
//   forge: 'Weapon' | 'Ranged' | 'Armor' | 'Arcane' (forge title)   text: name, weapon type, material words
//   key: forge|type|material. Picks the item's shape, so it looks the same while forged and once done
//   mat: material name (its metal colours)   ess: essence ids, strongest first   cols: their colours, same order
//   frac: 0..1 how grand (rarity)   seed: number for small details   shat: shattered
//   prog: 0..1 how much is forged (TV), prev: the previous prog   fx: the forging step being done (TV)
//   reveal: play the finished-item reveal   over: let effects spill past the frame   w: css width
var IART_N = 0;
function iartRand(seed) { var s = (Math.abs(Math.floor(+seed || 1)) % 2147483646) + 1; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
function iartHash(t) { t = String(t || ''); var h = 2166136261; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) % 2147483646 + 1; }
function iartKind(forge, t, h) {
  t = String(t || '').toLowerCase(); var f = String(forge || '').toLowerCase();
  if (/arcane|focus/.test(f)) return /wand/.test(t) ? 'wand' : /\borb\b|sphere|crystal ball/.test(t) ? 'orb' : /tome|book|grimoire|codex/.test(t) ? 'tome' : /\bring\b|\bband\b|signet/.test(t) ? 'ring' : /staff|rod|stave/.test(t) || !h ? 'staff' : ['staff', 'wand', 'orb', 'tome', 'ring'][h % 5];
  if (/armor|armour/.test(f)) return /shield|buckler|aegis/.test(t) ? 'shield' : 'plate';
  if (/ranged/.test(f) || /\bbow\b|longbow|shortbow|crossbow|sling/.test(t)) return /crossbow/.test(t) ? 'crossbow' : 'bow';
  if (/axe/.test(t)) return 'axe';
  if (/hammer|maul|pick/.test(t)) return 'hammer';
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
  if (/star|meteor|sky/.test(t)) return ['#e0e7ff', '#818cf8', '#1e1b4b'];
  return ['#f4f4f5', '#a1a1aa', '#3f3f46'];
}
var IART_RUNES = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ';
function iartF(n) { return Math.round(n * 10) / 10; }
// a group placed at x,y whose children are drawn around 0,0
function iartAt(x, y, inner, extra) { return '<g transform="translate(' + iartF(x) + ',' + iartF(y) + ')' + (extra || '') + '"><g>' + inner + '</g></g>'; }
function iartAnim(attr, values, dur, begin, once) { return '<animate attributeName="' + attr + '" values="' + values + '" dur="' + iartF(dur) + 's"' + (begin ? ' begin="' + iartF(begin) + 's"' : '') + (once === 0 ? ' fill="freeze"' : ' repeatCount="indefinite"') + '/>'; }
function iartSpin(cx, cy, dur, rev) { return '<animateTransform attributeName="transform" type="rotate" from="' + (rev ? 360 : 0) + ' ' + iartF(cx) + ' ' + iartF(cy) + '" to="' + (rev ? 0 : 360) + ' ' + iartF(cx) + ' ' + iartF(cy) + '" dur="' + dur + 's" repeatCount="indefinite"/>'; }
function iartMove(dx, dy, dur, begin, once) { return '<animateTransform attributeName="transform" type="translate" values="0,0;' + iartF(dx) + ',' + iartF(dy) + '" dur="' + iartF(dur) + 's"' + (begin ? ' begin="' + iartF(begin) + 's"' : '') + (once === 0 ? ' fill="freeze"' : ' repeatCount="indefinite"') + '/>'; }
function iartBob(dy, dur) { return '<animateTransform attributeName="transform" type="translate" values="0,0;0,' + dy + ';0,0" dur="' + dur + 's" repeatCount="indefinite"/>'; }
// evenly spaced points along a polyline
function iartAlong(pts, n) {
  var L = [0], i, tot; for (i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); tot = L[L.length - 1] || 1;
  var out = []; for (var k = 0; k < n; k++) { var d = tot * (n === 1 ? .5 : k / (n - 1)), j = 1; while (j < L.length - 1 && L[j] < d) j++; var t = (d - L[j - 1]) / ((L[j] - L[j - 1]) || 1); out.push([pts[j - 1][0] + (pts[j][0] - pts[j - 1][0]) * t, pts[j - 1][1] + (pts[j][1] - pts[j - 1][1]) * t]); } return out;
}
function iartFlame(s, c1, c2, dur) { var F = iartF; return '<path d="M0,0 C' + F(-s * .7) + ',' + F(-s * .5) + ' ' + F(-s * .4) + ',' + F(-s * 1.4) + ' 0,' + F(-s * 2.2) + ' C' + F(s * .4) + ',' + F(-s * 1.4) + ' ' + F(s * .7) + ',' + F(-s * .5) + ' 0,0 Z" fill="' + c1 + '" opacity=".85"/><path d="M0,0 C' + F(-s * .35) + ',' + F(-s * .3) + ' ' + F(-s * .2) + ',' + F(-s * .8) + ' 0,' + F(-s * 1.3) + ' C' + F(s * .2) + ',' + F(-s * .8) + ' ' + F(s * .35) + ',' + F(-s * .3) + ' 0,0 Z" fill="' + c2 + '"/><animateTransform attributeName="transform" type="scale" values="1 1;.85 1.25;1.1 .9;.95 1.15;1 1" dur="' + F(dur) + 's" repeatCount="indefinite"/>'; }
function iartBolt(a, b, R) { var p = [a], n = 5; for (var i = 1; i < n; i++) { var t = i / n; p.push([a[0] + (b[0] - a[0]) * t + (R() - .5) * 22, a[1] + (b[1] - a[1]) * t + (R() - .5) * 22]); } p.push(b); return p.map(function (q) { return iartF(q[0]) + ',' + iartF(q[1]); }).join(' '); }
function iartStar(s, col) { var F = iartF; return '<path d="M0,' + F(-s) + ' L' + F(s * .22) + ',' + F(-s * .22) + ' L' + F(s) + ',0 L' + F(s * .22) + ',' + F(s * .22) + ' L0,' + F(s) + ' L' + F(-s * .22) + ',' + F(s * .22) + ' L' + F(-s) + ',0 L' + F(-s * .22) + ',' + F(-s * .22) + ' Z" fill="' + col + '"/>'; }

// ---- the shapes. Variants are picked from the item's key, so items of the same type still differ ----
function iartShape(kind, P) {
  var RS = P.RS, M = P.M, metal = P.metal, woodF = P.woodF, accent = P.accent, wrap = P.wrap, c1 = P.c1, fr = P.fr, gem = P.gem, F = iartF, g = '', spots = [], axis, core, strike, v;
  var grip = function (x, y, w, h) { var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="#2a1d12"/>'; for (var k = y + 4; k < y + h; k += 6) s += '<line x1="' + x + '" y1="' + k + '" x2="' + (x + w) + '" y2="' + (k + 3) + '" stroke="' + wrap + '" stroke-width="2"/>'; return s; };
  var ln = function (pts, col, w, op) { return '<polyline points="' + pts.map(function (q) { return F(q[0]) + ',' + F(q[1]); }).join(' ') + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" opacity="' + (op == null ? 1 : op) + '" stroke-linecap="round"/>'; };
  var eg = 'url(#' + P.id + 'e)';
  if (kind === 'sword' || kind === 'dagger') {
    var dag = kind === 'dagger', top = F(dag ? 78 : 14 + RS() * 10), bw = F((dag ? 9 : 7.5) + RS() * 5), gy = dag ? 162 : 160, mid = F((top + gy) / 2), d, tipx = 100, i;
    v = Math.floor(RS() * 6);
    if (v === 1) d = 'M100,' + top + ' Q' + F(100 + bw * 1.9) + ',' + mid + ' ' + F(100 + bw * .7) + ',' + gy + ' L' + F(100 - bw * .7) + ',' + gy + ' Q' + F(100 - bw * 1.9) + ',' + mid + ' 100,' + top + ' Z'; // leaf
    else if (v === 2) { tipx = 128; d = 'M' + F(100 - bw) + ',' + gy + ' C' + F(100 - bw) + ',' + mid + ' 106,' + F(top + 34) + ' 130,' + top + ' C' + F(126 + bw * .5) + ',' + F(top + 46) + ' ' + F(100 + bw * 1.5) + ',' + mid + ' ' + F(100 + bw) + ',' + gy + ' Z'; } // curved
    else if (v === 3) { var Ls = [], Rr = [], n = 9; for (i = 0; i <= n; i++) { var y = F(top + 24 + (gy - top - 24) * i / n), w = bw * (.75 + .3 * Math.sin(i * 1.9)); Ls.push(F(100 - w) + ',' + y); Rr.unshift(F(100 + w) + ',' + y); } d = 'M100,' + top + ' L' + Ls.join(' L') + ' L' + Rr.join(' L') + ' Z'; } // flame-bladed
    else if (v === 4) d = 'M' + F(100 - bw * 1.25) + ',' + gy + ' L' + F(100 - bw * 1.25) + ',' + F(top + 26) + ' L' + F(100 + bw * 1.25) + ',' + top + ' L' + F(100 + bw * 1.25) + ',' + gy + ' Z'; // cleaver
    else if (v === 5) { var T = []; for (i = 0; i < 7; i++) { var yy = F(top + 30 + i * (gy - top - 40) / 7); T.push(F(100 + bw) + ',' + yy, F(100 + bw + 5) + ',' + F(yy + 6)); } d = 'M100,' + top + ' L' + F(100 + bw * .6) + ',' + F(top + 22) + ' L' + T.join(' L') + ' L' + F(100 + bw) + ',' + gy + ' L' + F(100 - bw) + ',' + gy + ' L' + F(100 - bw * .6) + ',' + F(top + 22) + ' Z'; } // serrated
    else d = 'M100,' + top + ' L' + F(100 + bw * .45) + ',' + F(top + 22) + ' L' + F(100 + bw) + ',' + gy + ' L' + F(100 - bw) + ',' + gy + ' L' + F(100 - bw * .45) + ',' + F(top + 22) + ' Z'; // straight
    g += '<path d="' + d + '" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.2"/>';
    if (v !== 2 && v !== 4) g += '<line x1="100" y1="' + F(top + 26) + '" x2="100" y2="' + (gy - 8) + '" stroke="' + M[2] + '" stroke-width="2" opacity=".45"/>';
    if (RS() > .45) for (var k2 = 0; k2 < 3; k2++) { var pts = []; for (var y2 = top + 30; y2 < gy - 6; y2 += 6) pts.push([100 + (k2 - 1) * bw * .35 + Math.sin(y2 / 7 + k2) * bw * .18 + (tipx - 100) * (gy - y2) / (gy - top) * .6, y2]); g += ln(pts, M[0], .8, .35); } // pattern-welded lines
    var gl = F(26 + RS() * 18), gv = Math.floor(RS() * 5), cv = F(-8 + RS() * 16);
    if (gv === 1) g += '<path d="M' + F(100 - gl) + ',' + (gy - 14) + ' Q' + F(100 - gl * .5) + ',' + (gy + 4) + ' 100,' + gy + ' Q' + F(100 + gl * .5) + ',' + (gy + 4) + ' ' + F(100 + gl) + ',' + (gy - 14) + ' L' + F(100 + gl - 4) + ',' + (gy - 6) + ' Q100,' + (gy + 14) + ' ' + F(100 - gl + 4) + ',' + (gy - 6) + ' Z" fill="' + accent + '" stroke="' + M[2] + '" stroke-width="1.2"/>'; // swept wings
    else if (gv === 2) g += '<rect x="' + F(100 - gl) + '" y="' + gy + '" width="' + F(gl * 2) + '" height="7" rx="3" fill="' + accent + '" stroke="' + M[2] + '"/>' + gem(F(100 - gl), gy + 3.5, 4) + gem(F(100 + gl), gy + 3.5, 4); // bar with gems
    else if (gv === 3) g += '<circle cx="100" cy="' + (gy + 3) + '" r="12" fill="none" stroke="' + accent + '" stroke-width="5"/><path d="M' + F(100 - gl) + ',' + (gy + 10) + ' Q100,' + (gy - 4) + ' ' + F(100 + gl) + ',' + (gy + 10) + '" stroke="' + accent + '" stroke-width="5" fill="none" stroke-linecap="round"/>'; // ring guard
    else if (gv === 4) g += '<path d="M' + F(100 - gl) + ',' + (gy + 16) + ' Q' + F(100 - gl * .7) + ',' + (gy - 2) + ' 100,' + gy + ' Q' + F(100 + gl * .7) + ',' + (gy - 2) + ' ' + F(100 + gl) + ',' + (gy + 16) + ' L' + F(100 + gl - 4) + ',' + (gy + 16) + ' Q100,' + (gy + 8) + ' ' + F(100 - gl + 4) + ',' + (gy + 16) + ' Z" fill="' + accent + '" stroke="' + M[2] + '" stroke-width="1.2"/>'; // crescent
    else g += '<path d="M' + F(100 - gl) + ',' + gy + ' Q100,' + F(gy - 10 + cv) + ' ' + F(100 + gl) + ',' + gy + ' L' + F(100 + gl - 3) + ',' + (gy + 8) + ' Q100,' + F(gy - 2 + cv) + ' ' + F(100 - gl + 3) + ',' + (gy + 8) + ' Z" fill="' + accent + '" stroke="' + M[2] + '" stroke-width="1.2"/>';
    g += grip(94, gy + 8, 12, 36);
    var pv = Math.floor(RS() * 4), py = gy + 50;
    if (pv === 1) g += '<path d="M100,' + (py + 14) + ' L92,' + (py - 4) + ' L108,' + (py - 4) + ' Z" fill="' + accent + '" stroke="' + M[2] + '"/>'; // spike
    else if (pv === 2) g += '<circle cx="100" cy="' + py + '" r="8" fill="none" stroke="' + accent + '" stroke-width="4"/>'; // ring
    else if (pv === 3) g += '<path d="M100,' + (py - 8) + ' L109,' + py + ' L100,' + (py + 11) + ' L91,' + py + ' Z" fill="' + accent + '" stroke="' + M[2] + '"/>' + gem(100, py + 1, 3.5); // diamond
    else g += '<circle cx="100" cy="' + py + '" r="9" fill="' + accent + '" stroke="' + M[2] + '"/>' + gem(100, py, 4.5);
    if (RS() > .55) g += '<path d="M100,' + (py + 6) + ' q-6,14 -3,26" stroke="' + c1 + '" stroke-width="3" fill="none" stroke-linecap="round"><animate attributeName="d" values="M100,' + (py + 6) + ' q-6,14 -3,26;M100,' + (py + 6) + ' q6,14 3,26;M100,' + (py + 6) + ' q-6,14 -3,26" dur="3s" repeatCount="indefinite"/></path>'; // tassel
    if (fr >= .45) g += gem(100, gy + 3, 4);
    axis = [[tipx, top + 6], [100, gy - 4]]; core = [100, gy]; strike = [(tipx + 100) / 2, mid];
    for (var r = 0; r < 4; r++) spots.push([100 + (tipx - 100) * (1 - (r + .5) / 4) * .7, top + 46 + r * (gy - top - 60) / 4]);
  } else if (kind === 'axe') {
    v = Math.floor(RS() * 3);
    g += '<rect x="96" y="34" width="8" height="186" rx="3" fill="' + woodF + '"/>' + grip(95, 170, 10, 40);
    if (v === 1) g += '<path d="M104,40 Q152,30 164,80 Q152,128 104,124 Q120,84 104,40 Z M96,40 Q48,30 36,80 Q48,128 96,124 Q80,84 96,40 Z" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.3"/>'; // double-bit
    else if (v === 2) g += '<path d="M104,48 L150,44 Q160,96 140,150 Q120,124 104,118 Z" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.3"/><path d="M96,60 L72,54 L76,78 L96,84 Z" fill="' + M[1] + '" stroke="' + M[2] + '"/>'; // bearded
    else { g += '<path d="M104,46 Q148,32 162,84 Q150,134 104,122 Q122,86 104,46 Z" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.3"/>'; if (RS() > .4) g += '<path d="M96,62 Q66,74 58,90 Q68,100 96,104 Z" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.2"/>'; }
    g += '<path d="M150,52 Q160,84 150,116" stroke="' + M[0] + '" stroke-width="2" fill="none" opacity=".7"/><rect x="93" y="58" width="14" height="50" rx="3" fill="' + accent + '" stroke="' + M[2] + '"/>';
    if (fr >= .45) g += gem(100, 83, 5);
    axis = [[150, 50], [156, 84], [146, 118]]; core = [100, 83]; strike = [140, 84]; spots.push([132, 72], [136, 94], [126, 110]);
  } else if (kind === 'hammer' || kind === 'mace') {
    v = Math.floor(RS() * 2);
    g += '<rect x="96" y="56" width="8" height="166" rx="3" fill="' + woodF + '"/>' + grip(95, 172, 10, 40);
    if (kind === 'hammer') {
      if (v === 1) g += '<rect x="66" y="36" width="50" height="40" rx="5" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.4"/><path d="M116,44 L168,58 L116,70 Z" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.3"/><rect x="66" y="50" width="50" height="6" fill="' + accent + '"/>'; // war pick
      else g += '<rect x="60" y="34" width="80" height="44" rx="6" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.4"/><rect x="60" y="44" width="80" height="6" fill="' + accent + '"/><rect x="60" y="62" width="80" height="6" fill="' + accent + '"/>';
      if (fr >= .45) g += gem(100, 56, 6); axis = [[62, 56], [138, 56]]; core = [100, 56]; strike = [100, 40]; spots.push([80, 60], [120, 60]);
    } else {
      if (v === 1) { for (var a2 = 0; a2 < 6; a2++) { var ca = Math.cos(a2 * Math.PI / 3); g += '<path d="M' + F(100 + ca * 18) + ',34 L' + F(100 + ca * 34) + ',50 L' + F(100 + ca * 34) + ',76 L' + F(100 + ca * 18) + ',90 Z" fill="' + M[1] + '" stroke="' + M[2] + '"/>'; } g += '<rect x="84" y="36" width="32" height="52" rx="8" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.4"/>'; } // flanged
      else { for (var a = 0; a < 8; a++) { var an = a * Math.PI / 4; g += '<path d="M' + F(100 + Math.cos(an - .25) * 22) + ',' + F(62 + Math.sin(an - .25) * 22) + ' L' + F(100 + Math.cos(an) * 36) + ',' + F(62 + Math.sin(an) * 36) + ' L' + F(100 + Math.cos(an + .25) * 22) + ',' + F(62 + Math.sin(an + .25) * 22) + ' Z" fill="' + M[1] + '" stroke="' + M[2] + '"/>'; } g += '<circle cx="100" cy="62" r="25" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.4"/>'; }
      if (fr >= .45) g += gem(100, 62, 7); axis = [[100, 30], [100, 96]]; core = [100, 62]; strike = [100, 40]; spots.push([100, 106]);
    }
  } else if (kind === 'spear') {
    v = Math.floor(RS() * 4);
    g += '<rect x="97" y="64" width="6" height="168" rx="3" fill="' + woodF + '"/>' + grip(95.5, 150, 9, 34);
    if (v === 1) g += '<path d="M100,6 L106,70 L94,70 Z M78,20 Q80,56 94,70 L94,64 Q86,50 84,24 Z M122,20 Q120,56 106,70 L106,64 Q114,50 116,24 Z" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.1"/>'; // trident
    else if (v === 2) g += '<path d="M100,6 Q108,30 104,72 L96,72 Q92,30 100,6 Z" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.1"/><path d="M104,40 Q138,34 146,62 Q138,88 104,80 Z" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.2"/><path d="M96,52 L78,58 L96,64 Z" fill="' + M[1] + '"/>'; // halberd
    else if (v === 3) g += '<path d="M98,74 Q90,40 112,6 Q130,40 106,74 Z" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.2"/>'; // glaive
    else g += '<path d="M100,6 Q118,40 104,72 L96,72 Q82,40 100,6 Z" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="1.2"/><line x1="100" y1="16" x2="100" y2="66" stroke="' + M[2] + '" opacity=".45" stroke-width="1.5"/>';
    g += '<rect x="93" y="70" width="14" height="10" rx="2" fill="' + accent + '"/>' + (fr >= .45 ? gem(100, 90, 4) : '') + '<path d="M93,80 Q86,98 90,112 M107,80 Q114,98 110,112" stroke="' + c1 + '" stroke-width="2" fill="none"><animate attributeName="d" values="M93,80 Q86,98 90,112 M107,80 Q114,98 110,112;M93,80 Q84,98 86,112 M107,80 Q116,98 114,112;M93,80 Q86,98 90,112 M107,80 Q114,98 110,112" dur="2.6s" repeatCount="indefinite"/></path>';
    axis = [[100, 8], [100, 70]]; core = [100, 75]; strike = [100, 40]; spots.push([100, 120], [100, 136]);
  } else if (kind === 'bow') {
    v = Math.floor(RS() * 2);
    var bp = v === 1 ? 'M70,14 Q96,24 106,60 Q120,120 106,180 Q96,216 70,226' : 'M84,14 Q176,120 84,226', sx = v === 1 ? 70 : 84, gx = v === 1 ? 106 : 122;
    g += '<path d="' + bp + '" stroke="' + woodF + '" stroke-width="9" fill="none" stroke-linecap="round"/><path d="' + bp + '" stroke="' + accent + '" stroke-width="2" fill="none" stroke-dasharray="6 18"/>';
    g += '<line x1="' + sx + '" y1="14" x2="' + sx + '" y2="226" stroke="#e7e5e4" stroke-width="1.2"/>' + grip(gx, 104, 12, 32) + (fr >= .45 ? gem(gx + 6, 98, 4) : '');
    g += '<line x1="' + (sx - 24) + '" y1="120" x2="160" y2="120" stroke="' + M[1] + '" stroke-width="2"/><path d="M160,120 l-10,-5 v10 Z" fill="' + M[1] + '"/><path d="M' + (sx - 24) + ',120 l8,-6 M' + (sx - 24) + ',120 l8,6" stroke="' + c1 + '" stroke-width="2"/>';
    axis = v === 1 ? [[70, 14], [104, 60], [112, 120], [104, 180], [70, 226]] : [[84, 14], [118, 62], [130, 120], [118, 178], [84, 226]]; core = [gx + 6, 120]; strike = core; spots.push([gx - 14, 70], [gx - 14, 170]);
  } else if (kind === 'crossbow') {
    g += '<rect x="92" y="60" width="16" height="160" rx="4" fill="' + woodF + '"/><path d="M30,84 Q100,' + F(36 + RS() * 12) + ' 170,84" stroke="' + metal + '" stroke-width="8" fill="none" stroke-linecap="round"/><line x1="32" y1="84" x2="100" y2="104" stroke="#e7e5e4"/><line x1="168" y1="84" x2="100" y2="104" stroke="#e7e5e4"/>';
    g += '<rect x="96" y="30" width="8" height="74" fill="' + M[1] + '"/><path d="M100,22 l-6,12 h12 Z" fill="' + M[1] + '"/>' + grip(93, 150, 14, 40) + (fr >= .45 ? gem(100, 70, 5) : '');
    axis = [[32, 84], [100, 56], [168, 84]]; core = [100, 90]; strike = [100, 70]; spots.push([100, 124]);
  } else if (kind === 'shield') {
    v = Math.floor(RS() * 3);
    if (v === 1) { g += '<circle cx="100" cy="120" r="84" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="2"/><circle cx="100" cy="120" r="72" fill="none" stroke="' + accent + '" stroke-width="3"/>'; for (var q = 0; q < 12; q++) g += '<circle cx="' + F(100 + Math.cos(q * Math.PI / 6) * 78) + '" cy="' + F(120 + Math.sin(q * Math.PI / 6) * 78) + '" r="2.4" fill="' + accent + '"/>'; g += '<circle cx="100" cy="120" r="22" fill="' + accent + '" stroke="' + M[2] + '"/>' + gem(100, 120, fr >= .45 ? 9 : 6); core = [100, 120]; axis = [[40, 60], [160, 60], [160, 180], [40, 180], [40, 60]]; spots.push([100, 70], [60, 140], [140, 140]); } // round
    else if (v === 2) { g += '<path d="M100,14 Q160,30 156,90 Q146,170 100,232 Q54,170 44,90 Q40,30 100,14 Z" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="2"/><path d="M100,30 V214 M58,86 H142" stroke="' + accent + '" stroke-width="5"/>' + gem(100, 86, fr >= .45 ? 9 : 6); core = [100, 86]; axis = [[100, 16], [154, 90], [100, 228], [46, 90], [100, 16]]; spots.push([74, 60], [126, 60], [100, 170]); } // kite
    else { g += '<path d="M38,28 H162 V108 Q162,190 100,228 Q38,190 38,108 Z" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="2"/><path d="M50,40 H150 V108 Q150,180 100,214 Q50,180 50,108 Z" fill="none" stroke="' + accent + '" stroke-width="3"/><path d="M100,40 V214 M50,104 H150" stroke="' + M[2] + '" stroke-width="2" opacity=".35"/><circle cx="100" cy="104" r="20" fill="' + accent + '" stroke="' + M[2] + '"/>' + gem(100, 104, fr >= .45 ? 9 : 6); core = [100, 104]; axis = [[40, 30], [160, 30], [160, 110], [100, 224], [40, 110], [40, 30]]; spots.push([72, 72], [128, 72], [100, 160]); }
    if (RS() > .5) g += '<path d="M' + (core[0] - 14) + ',' + (core[1] + 34) + ' l14,-10 l14,10 l-14,26 Z" fill="' + c1 + '" opacity=".75"/>'; // heraldic mark
    strike = core;
  } else if (kind === 'plate') {
    v = Math.floor(RS() * 3);
    g += '<path d="M60,40 Q100,26 140,40 L150,78 Q146,150 132,196 H68 Q54,150 50,78 Z" fill="' + metal + '" stroke="' + M[2] + '" stroke-width="2"/>';
    g += '<path d="M60,40 Q36,46 30,80 L52,90 L50,78 Z M140,40 Q164,46 170,80 L148,90 L150,78 Z" fill="' + M[1] + '" stroke="' + M[2] + '" stroke-width="1.5"/><path d="M84,32 Q100,48 116,32" fill="none" stroke="' + M[2] + '" stroke-width="2"/>';
    if (v === 1) g += '<path d="M34,62 L22,40 L42,56 Z M44,52 L40,28 L54,48 Z M166,62 L178,40 L158,56 Z M156,52 L160,28 L146,48 Z" fill="' + M[1] + '" stroke="' + M[2] + '"/>'; // spiked pauldrons
    if (v === 2) g += '<path d="M84,178 L116,178 L112,232 L100,224 L88,232 Z" fill="' + c1 + '" opacity=".85"/>'; // tabard
    for (var ri = 0; ri < 3; ri++) g += '<path d="M' + (58 + ri * 2) + ',' + (112 + ri * 18) + ' Q100,' + (122 + ri * 18) + ' ' + (142 - ri * 2) + ',' + (112 + ri * 18) + '" fill="none" stroke="' + M[2] + '" stroke-width="1.5" opacity=".5"/>';
    g += '<line x1="100" y1="46" x2="100" y2="184" stroke="' + M[2] + '" opacity=".4" stroke-width="2"/><rect x="62" y="166" width="76" height="12" rx="3" fill="#2a1d12"/><rect x="94" y="164" width="12" height="16" rx="2" fill="' + accent + '"/>' + gem(100, 92, fr >= .45 ? 8 : 5);
    core = [100, 92]; axis = [[56, 46], [100, 34], [144, 46], [138, 190], [62, 190], [56, 46]]; strike = [100, 120]; spots.push([80, 120], [120, 120], [100, 140]);
  } else if (kind === 'orb') {
    v = Math.floor(RS() * 2);
    if (v === 1) g += '<path d="M64,224 L82,170 M136,224 L118,170 M100,224 L100,172 M60,224 H140" stroke="' + accent + '" stroke-width="6" stroke-linecap="round"/><path d="M68,150 Q58,170 82,172 M132,150 Q142,170 118,172" stroke="' + accent + '" stroke-width="5" fill="none" stroke-linecap="round"/>'; // claw stand
    else g += '<path d="M70,190 Q100,160 130,190 L140,222 H60 Z" fill="' + accent + '" stroke="' + M[2] + '"/>';
    g += '<circle cx="100" cy="110" r="58" fill="' + eg + '" stroke="' + M[2] + '" stroke-width="2"/>';
    g += '<path d="M60,110 Q100,70 140,110 Q100,150 60,110" fill="none" stroke="' + P.c2 + '" stroke-width="2" opacity=".7">' + iartSpin(100, 110, 14) + '</path><circle cx="80" cy="88" r="12" fill="#fff" opacity=".35"/>';
    core = [100, 110]; axis = [[50, 110], [100, 54], [150, 110], [100, 166], [50, 110]]; strike = core; spots.push([100, 206]);
  } else if (kind === 'tome') {
    v = Math.floor(RS() * 2);
    g += '<rect x="46" y="30" width="112" height="170" rx="6" fill="' + M[2] + '" stroke="' + accent + '" stroke-width="3"/><rect x="152" y="36" width="14" height="158" fill="#f5f5f4"/><rect x="58" y="44" width="88" height="142" rx="4" fill="none" stroke="' + accent + '" stroke-width="1.5"/>';
    if (v === 1) g += '<path d="M72,114 Q102,84 132,114 Q102,144 72,114 Z" fill="#f5f5f4" stroke="' + accent + '" stroke-width="2"/><circle cx="102" cy="114" r="11" fill="' + eg + '"><animate attributeName="r" values="11;11;1;11;11" keyTimes="0;.9;.95;.97;1" dur="5s" repeatCount="indefinite"/></circle>'; // eye
    else g += '<circle cx="102" cy="114" r="26" fill="none" stroke="' + c1 + '" stroke-width="2"/>' + gem(102, 114, 8);
    for (var cc = 0; cc < 4; cc++) g += '<path d="M' + [48, 156, 48, 156][cc] + ',' + [32, 32, 198, 198][cc] + ' l' + [14, -14, 14, -14][cc] + ',0 l' + [-14, 14, -14, 14][cc] + ',' + [14, 14, -14, -14][cc] + ' Z" fill="' + accent + '"/>';
    g += '<rect x="150" y="104" width="22" height="20" rx="3" fill="' + accent + '"/>';
    core = [102, 114]; axis = [[48, 32], [156, 32], [156, 198], [48, 198], [48, 32]]; strike = core; spots.push([78, 66], [126, 66], [78, 164], [126, 164]);
  } else if (kind === 'ring') {
    v = Math.floor(RS() * 2);
    g += '<ellipse cx="100" cy="134" rx="62" ry="48" fill="none" stroke="' + metal + '" stroke-width="16"/><ellipse cx="100" cy="134" rx="62" ry="48" fill="none" stroke="' + M[2] + '" stroke-width="1"/>';
    if (v === 1) g += '<path d="M44,124 Q30,100 52,94 Q66,92 70,104" stroke="' + accent + '" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="54" cy="100" r="2" fill="' + c1 + '"/>' + gem(100, 86, 13); // serpent
    else g += '<path d="M78,92 L100,70 L122,92 L100,104 Z" fill="' + accent + '" stroke="' + M[2] + '"/>' + gem(100, 80, 15);
    core = [100, 82]; axis = [[38, 134], [100, 86], [162, 134], [100, 182], [38, 134]]; strike = core; spots.push([46, 136], [154, 136], [100, 184]);
  } else { // staff, wand
    var wand = kind === 'wand', t0 = wand ? 92 : 64, hy = t0 - 26; v = Math.floor(RS() * 4); if (wand && v === 3) v = 0;
    g += '<rect x="96" y="' + t0 + '" width="8" height="' + (226 - t0) + '" rx="4" fill="' + woodF + '"/>' + grip(95, wand ? 170 : 150, 10, 40);
    if (v === 1) g += '<circle cx="100" cy="' + hy + '" r="' + (wand ? 15 : 26) + '" fill="none" stroke="' + accent + '" stroke-width="4"/><circle cx="100" cy="' + hy + '" r="' + (wand ? 8 : 13) + '" fill="' + eg + '">' + iartBob(-4, 2.4) + '</circle>'; // ring and floating orb
    else if (v === 2) g += '<path d="M100,' + (t0 + 2) + ' L88,' + (hy + 2) + ' L94,' + (hy - 28) + ' L100,' + (hy - 8) + ' L106,' + (hy - 34) + ' L112,' + (hy + 4) + ' Z" fill="' + eg + '" stroke="' + M[2] + '"/><path d="M90,' + (t0 + 2) + ' L80,' + (hy + 10) + ' L92,' + (hy + 6) + ' Z M110,' + (t0 + 2) + ' L120,' + (hy + 10) + ' L108,' + (hy + 6) + ' Z" fill="' + eg + '" opacity=".8"/>'; // crystal cluster
    else if (v === 3) g += '<path d="M100,' + (t0 + 2) + ' Q100,' + (hy - 30) + ' 124,' + (hy - 26) + ' Q140,' + (hy - 12) + ' 124,' + (hy + 4) + ' Q112,' + (hy + 8) + ' 114,' + (hy - 6) + '" stroke="' + woodF + '" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="120" cy="' + (hy - 8) + '" r="7" fill="' + eg + '"/>'; // crook
    else g += '<path d="M100,' + (t0 + 2) + ' Q76,' + (t0 - 10) + ' 82,' + (t0 - 34) + ' M100,' + (t0 + 2) + ' Q124,' + (t0 - 10) + ' 118,' + (t0 - 34) + '" stroke="' + accent + '" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="100" cy="' + hy + '" r="' + (wand ? 11 : 19) + '" fill="' + eg + '" stroke="' + M[2] + '"/><circle cx="' + (wand ? 96 : 93) + '" cy="' + (t0 - (wand ? 30 : 33)) + '" r="' + (wand ? 3 : 5) + '" fill="#fff" opacity=".6"/>';
    if (RS() > .5) for (var lv = 0; lv < 3; lv++) g += '<path d="M104,' + (t0 + 20 + lv * 26) + ' q10,-6 14,2 q-8,6 -14,-2 Z" fill="' + c1 + '" opacity=".8"/>'; // leaves
    core = [100, hy]; axis = [[100, hy - 20], [100, 220]]; strike = core; spots.push([100, t0 + 30], [100, t0 + 52], [100, t0 + 74]);
  }
  return { g: g, spots: spots, axis: axis, core: core, strike: strike || core };
}

// ---- what each essence does to the picture: [behind the item, in front of it] ----
function iartEssFx(e, k, X) {
  var R = X.R, c = X.col, cx = X.core[0], cy = X.core[1], A = X.axis, F = iartF, b = '', f = '', i, n = Math.max(1, Math.round(k * 6)), P = iartAlong(A, Math.max(3, n + 1)), op = (.45 + k * .55).toFixed(2), gl = 'url(#' + X.id + 'g)';
  var pick = function () { return P[Math.floor(R() * P.length)]; };
  var rise = function (x, y, inner, dy, dur, beg) { return iartAt(x, y, inner + iartAnim('opacity', '0;1;0', dur, beg) + iartMove((R() - .5) * 14, dy, dur, beg)); };
  switch (e) {
    case 'flame': P.forEach(function (p) { f += iartAt(p[0] + (R() - .5) * 8, p[1] + 4, iartFlame(5 + k * 5 + R() * 3, c, '#fde68a', .6 + R() * .6)); }); for (i = 0; i < n + 2; i++) { var q = pick(); f += rise(q[0], q[1], '<circle r="1.6" fill="#fbbf24"/>', -50, 1.6 + R(), R() * 2); } break;
    case 'frost': P.forEach(function (p) { f += '<path d="M' + F(p[0] - 6) + ',' + F(p[1]) + ' l-9,-4 l7,8 Z M' + F(p[0] + 6) + ',' + F(p[1]) + ' l9,-4 l-7,8 Z" fill="#e0f2fe" opacity=".8"/>'; }); for (i = 0; i < n + 3; i++) { var d = 4 + R() * 3; f += iartAt(40 + R() * 120, 10, '<text font-size="' + F(7 + R() * 6) + '" fill="#e0f2fe" text-anchor="middle">❄</text>' + iartMove((R() - .5) * 30, 210, d, R() * d) + iartAnim('opacity', '0;1;1;0', d, 0)); } break;
    case 'radiant': for (i = 0; i < 12; i++) b += '<path d="M' + cx + ',' + cy + ' L' + F(cx + Math.cos(i * Math.PI / 6 - .05) * 130) + ',' + F(cy + Math.sin(i * Math.PI / 6 - .05) * 130) + ' L' + F(cx + Math.cos(i * Math.PI / 6 + .05) * 130) + ',' + F(cy + Math.sin(i * Math.PI / 6 + .05) * 130) + ' Z" fill="' + c + '" opacity=".22"/>'; b = '<g opacity="' + op + '">' + b + iartSpin(cx, cy, 40) + '</g><circle cx="' + cx + '" cy="' + cy + '" r="22" fill="#fff" opacity=".35" filter="' + gl + '">' + iartAnim('r', '18;26;18', 3) + '</circle>'; break;
    case 'shadow': for (i = 0; i < n + 3; i++) { var s = pick(), dd = 3 + R() * 2; b += rise(s[0] + (R() - .5) * 30, s[1] + 20, '<ellipse rx="' + F(8 + R() * 10) + '" ry="' + F(6 + R() * 6) + '" fill="#0a0a0a" filter="url(#' + X.id + 'd)"/>', -60, dd, R() * dd); } f += '<g opacity=".6">' + P.map(function (p) { return '<circle cx="' + F(p[0]) + '" cy="' + F(p[1]) + '" r="3" fill="' + c + '" filter="' + gl + '">' + iartAnim('opacity', '.2;1;.2', 2 + R() * 2) + '</circle>'; }).join('') + '</g>'; break;
    case 'life': var vp = iartAlong(A, 14).map(function (p, j) { return [p[0] + Math.sin(j * 1.3) * 12, p[1]]; }); f += '<polyline points="' + vp.map(function (p) { return F(p[0]) + ',' + F(p[1]); }).join(' ') + '" fill="none" stroke="#16a34a" stroke-width="2.4" stroke-dasharray="400" stroke-dashoffset="400" stroke-linecap="round">' + iartAnim('stroke-dashoffset', '400;0', 3, 0, 0) + '</polyline>'; vp.forEach(function (p, j) { if (j % 2) f += iartAt(p[0], p[1], '<path d="M0,0 q7,-6 12,0 q-6,6 -12,0 Z" fill="' + (j % 4 === 1 ? c : '#4ade80') + '" opacity="0">' + iartAnim('opacity', '0;1', .4, .2 * j, 0) + '</path>', ' rotate(' + (j * 47 % 360) + ')'); }); break;
    case 'void': for (i = 0; i < 3; i++) b += '<path d="M' + cx + ',' + cy + ' q' + (30 + i * 12) + ',-10 ' + (40 + i * 16) + ',' + (30 + i * 8) + '" stroke="#4c1d95" stroke-width="' + (6 - i) + '" fill="none" opacity=".55" transform="rotate(' + i * 120 + ' ' + cx + ' ' + cy + ')"/>'; b = '<g opacity="' + op + '"><g>' + b + iartSpin(cx, cy, 6, 1) + '</g></g><circle cx="' + cx + '" cy="' + cy + '" r="14" fill="#000" stroke="' + c + '" stroke-width="2" opacity=".85"/>'; for (i = 0; i < n + 3; i++) { var an = R() * 6.28, dv = 2 + R() * 2; f += iartAt(cx + Math.cos(an) * 80, cy + Math.sin(an) * 80, '<circle r="1.8" fill="' + c + '">' + iartAnim('opacity', '0;1;0', dv, R() * dv) + '</circle>' + iartMove(-Math.cos(an) * 80, -Math.sin(an) * 80, dv, R() * dv)); } break;
    case 'storm': for (i = 0; i < 2 + Math.round(k * 2); i++) { var a1 = pick(), a2 = [a1[0] + (R() - .5) * 90, a1[1] + (R() - .5) * 90], du = 1.3 + R() * 1.6; f += '<polyline points="' + iartBolt(a1, a2, R) + '" fill="none" stroke="' + c + '" stroke-width="2" filter="' + gl + '" opacity="0"><animate attributeName="opacity" values="0;1;0;1;0;0" keyTimes="0;.05;.1;.15;.25;1" dur="' + F(du) + 's" begin="' + F(R() * 2) + 's" repeatCount="indefinite"/></polyline>'; } break;
    case 'stone': for (i = 0; i < n + 1; i++) { var an2 = i * 6.28 / (n + 1) + R(), rx = 70 + R() * 10, sz = F(5 + R() * 5), rock = iartAt(cx + Math.cos(an2) * rx, cy + Math.sin(an2) * rx * .6, '<path d="M' + -sz + ',0 L' + F(-sz * .3) + ',' + -sz + ' L' + sz + ',' + F(-sz * .4) + ' L' + F(sz * .6) + ',' + F(sz * .8) + ' L' + F(-sz * .6) + ',' + sz + ' Z" fill="#78716c" stroke="#292524"/>' + iartBob(-6, F(2 + R() * 2))); if (Math.sin(an2) < 0) b += rock; else f += rock; } break;
    case 'aether': for (i = 0; i < n + 6; i++) b += iartAt(20 + R() * 160, 20 + R() * 200, iartStar(3 + R() * 2, i % 3 ? '#e0e7ff' : c) + iartAnim('opacity', '.1;1;.1', 1.5 + R() * 3, R() * 2)); b += '<polyline points="' + [0, 1, 2, 3].map(function () { return F(30 + R() * 140) + ',' + F(30 + R() * 160); }).join(' ') + '" fill="none" stroke="#c7d2fe" stroke-width=".6" opacity=".5"/>'; break;
    case 'iron': var gr = ''; for (i = 0; i < 16; i++) { var ga = i * Math.PI / 8, gx = F(cx + Math.cos(ga) * 92), gy = F(cy + Math.sin(ga) * 92); gr += '<rect x="' + F(gx - 4) + '" y="' + F(gy - 4) + '" width="8" height="8" fill="#71717a" transform="rotate(' + F(ga * 57.3) + ' ' + gx + ' ' + gy + ')"/>'; } b += '<g opacity="' + (k * .6).toFixed(2) + '"><g><circle cx="' + cx + '" cy="' + cy + '" r="88" fill="none" stroke="#71717a" stroke-width="6"/>' + gr + iartSpin(cx, cy, 30) + '</g></g>'; break;
    case 'mind': for (i = 0; i < 3; i++) b += '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="none" stroke="' + c + '" stroke-width="2" opacity="0">' + iartAnim('r', '10;90', 3, i) + iartAnim('opacity', '.9;0', 3, i) + '</circle>'; f += iartAt(cx, cy - 34, '<path d="M-10,0 Q0,-8 10,0 Q0,8 -10,0 Z" fill="#fff" stroke="' + c + '"/><circle r="3" fill="' + c + '"/>' + iartBob(-3, 2)); break;
    case 'beast': for (i = 0; i < 3; i++) b += '<path d="M' + (cx - 40 + i * 18) + ',' + (cy - 70) + ' q14,60 -6,130" stroke="' + c + '" stroke-width="' + (5 - i) + '" fill="none" stroke-linecap="round" stroke-dasharray="200" stroke-dashoffset="200" opacity=".55">' + iartAnim('stroke-dashoffset', '200;0;0;200', 4, i * .15) + '</path>'; break;
    case 'order': var hx = ''; for (i = 0; i < 6; i++) { var h1 = i * Math.PI / 3, h2 = (i + 2) * Math.PI / 3; hx += '<line x1="' + F(cx + Math.cos(h1) * 80) + '" y1="' + F(cy + Math.sin(h1) * 80) + '" x2="' + F(cx + Math.cos(h2) * 80) + '" y2="' + F(cy + Math.sin(h2) * 80) + '"/>'; } b += '<g stroke="' + c + '" stroke-width="1.4" fill="none" opacity="' + (k * .7).toFixed(2) + '"><g><circle cx="' + cx + '" cy="' + cy + '" r="80"/><circle cx="' + cx + '" cy="' + cy + '" r="40"/>' + hx + iartSpin(cx, cy, 50) + '</g></g>'; break;
    case 'chaos': var hues = ['#f43f5e', '#a855f7', '#22d3ee', '#facc15', '#4ade80']; for (i = 0; i < n + 3; i++) { var ch = pick(); f += iartAt(ch[0] + (R() - .5) * 40, ch[1] + (R() - .5) * 30, '<path d="M0,-6 L4,3 L-4,4 Z" fill="' + hues[i % 5] + '"><animate attributeName="fill" values="' + hues.join(';') + '" dur="' + F(1 + R()) + 's" repeatCount="indefinite"/></path><animateTransform attributeName="transform" type="rotate" values="0;120;-60;0" dur="' + F(1.2 + R()) + 's" repeatCount="indefinite"/>'); } break;
    case 'song': for (i = 0; i < n + 2; i++) { var sn = pick(), ds = 3 + R() * 2; f += rise(sn[0] + (R() - .5) * 30, sn[1], '<text font-size="' + F(10 + R() * 6) + '" fill="' + c + '" text-anchor="middle">' + '♪♫♩♬'[i % 4] + '</text>', -60, ds, R() * ds); } break;
    case 'silence': for (i = 0; i < 3; i++) b += '<circle cx="' + cx + '" cy="' + cy + '" r="90" fill="none" stroke="#cbd5e1" stroke-width="1.5" opacity="0">' + iartAnim('r', '90;6', 4, i * 1.33) + iartAnim('opacity', '0;.7;0', 4, i * 1.33) + '</circle>'; break;
    case 'luck': for (i = 0; i < n + 3; i++) f += iartAt(30 + R() * 140, 30 + R() * 180, iartStar(6, '#fde047') + iartAnim('opacity', '0;1;0', 1.4 + R() * 2, R() * 2)); if (k >= .6) f += iartAt(cx + 30, cy - 30, '<text font-size="16" text-anchor="middle">🍀</text><animateTransform attributeName="transform" type="rotate" values="-10;10;-10" dur="3s" repeatCount="indefinite"/>'); break;
    case 'doom': for (i = 0; i < n + 3; i++) { var dd2 = 2.5 + R() * 2; f += iartAt(30 + R() * 140, 0, '<circle r="' + F(1.2 + R() * 1.5) + '" fill="#dc2626"/>' + iartMove(0, 230, dd2, R() * dd2) + iartAnim('opacity', '0;1;0', dd2, 0)); } b += '<circle cx="' + cx + '" cy="' + cy + '" r="110" fill="url(#' + X.id + 'v)" opacity="' + op + '"/>'; break;
    case 'spirit': for (i = 0; i < Math.max(2, n - 1); i++) { var sr = 60 + i * 12; f += '<g>' + iartAt(cx + sr, cy, '<path d="M0,-6 Q6,-6 6,0 Q6,8 0,12 Q2,6 -4,8 Q0,2 -6,0 Q-6,-6 0,-6 Z" fill="#e0f2fe" opacity=".75"/><circle cx="-2" cy="-1" r="1" fill="#0c4a6e"/><circle cx="2" cy="-1" r="1" fill="#0c4a6e"/>') + iartSpin(cx, cy, 5 + i * 1.5, i % 2) + '</g>'; } break;
    case 'flesh': P.forEach(function (p, j) { var s2 = j % 2 ? 1 : -1; f += '<path d="M' + F(p[0]) + ',' + F(p[1]) + ' q' + 10 * s2 + ',6 ' + 16 * s2 + ',18 M' + F(p[0]) + ',' + F(p[1]) + ' q' + -6 * s2 + ',8 ' + -4 * s2 + ',20" stroke="#b91c1c" fill="none" stroke-width="1.6">' + iartAnim('stroke-width', '1;2.6;1', 1.1) + '</path>'; }); break;
    case 'time': var tk = ''; for (i = 0; i < 12; i++) tk += '<line x1="' + F(cx + Math.cos(i * Math.PI / 6) * 80) + '" y1="' + F(cy + Math.sin(i * Math.PI / 6) * 80) + '" x2="' + F(cx + Math.cos(i * Math.PI / 6) * 88) + '" y2="' + F(cy + Math.sin(i * Math.PI / 6) * 88) + '"/>'; b += '<g stroke="' + c + '" stroke-width="2" fill="none" opacity="' + (k * .7).toFixed(2) + '"><circle cx="' + cx + '" cy="' + cy + '" r="88"/>' + tk + '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy - 70) + '">' + iartSpin(cx, cy, 8) + '</line><line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + 44) + '" y2="' + cy + '">' + iartSpin(cx, cy, 60) + '</line></g>'; break;
    case 'rot': for (i = 0; i < n + 3; i++) { var rb = pick(), dr = 2 + R() * 2; f += rise(rb[0] + (R() - .5) * 20, rb[1], '<circle r="' + F(2 + R() * 3) + '" fill="none" stroke="#84cc16" stroke-width="1.2"/>', -30, dr, R() * dr); } break;
    case 'dream': for (i = 0; i < n + 3; i++) { var dm = 6 + R() * 4; b += iartAt(20 + R() * 160, 30 + R() * 180, (i % 2 ? '<path d="M0,-6 A6,6 0 1,0 0,6 A4,4 0 1,1 0,-6 Z" fill="#c4b5fd"/>' : '<circle r="2" fill="#fbcfe8"/>') + iartAnim('opacity', '.2;.9;.2', dm) + iartMove((R() - .5) * 30, -20, dm)); } break;
    case 'truth': b += iartAt(cx, 20, '<path d="M-18,0 Q0,-14 18,0 Q0,14 -18,0 Z" fill="#fffbeb" stroke="' + c + '" stroke-width="1.5"/><circle r="5" fill="' + c + '"><animate attributeName="cx" values="-4;4;-4" dur="4s" repeatCount="indefinite"/></circle>'); for (i = 0; i < 8; i++) b += '<line x1="' + cx + '" y1="20" x2="' + F(cx + Math.cos(i * Math.PI / 8 + .2) * 60) + '" y2="' + F(20 + Math.sin(i * Math.PI / 8 + .2) * 60) + '" stroke="' + c + '" stroke-width="1" opacity=".35"/>'; break;
    case 'tide': for (i = 0; i < 2; i++) f += '<path d="M-40,' + (214 + i * 8) + ' q20,-10 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="' + (i ? '#0ea5e9' : c) + '" stroke-width="3" opacity=".7">' + iartMove(40, 0, 2 + i) + '</path>'; for (i = 0; i < n; i++) { var tp = pick(); f += iartAt(tp[0], tp[1], '<path d="M0,-4 Q3,0 0,3 Q-3,0 0,-4 Z" fill="#7dd3fc"/>' + iartMove(0, 30, 1.6, R() * 2) + iartAnim('opacity', '1;0', 1.6)); } break;
    case 'sand': var sd = '', sd2 = ''; for (i = 0; i < n + 6; i++) { var sy = F(cy + (R() - .5) * 20); sd += '<circle cx="' + F(cx + 70 + R() * 10) + '" cy="' + sy + '" r="1.2" fill="#d6b370"/>'; sd2 += '<circle cx="' + F(cx - 70 - R() * 10) + '" cy="' + sy + '" r="1.2" fill="#d6b370"/>'; } b += '<g opacity="' + op + '"><g>' + sd + iartSpin(cx, cy, 5) + '</g></g><g opacity="' + op + '"><g>' + sd2 + iartSpin(cx, cy, 7) + '</g></g>'; break;
    case 'venom': P.forEach(function (p) { var dv2 = 1.6 + R() * 1.4; f += iartAt(p[0] + (R() - .5) * 6, p[1], '<path d="M0,-3 Q3,2 0,5 Q-3,2 0,-3 Z" fill="#65a30d"/>' + iartMove(0, 40, dv2, R() * 2) + iartAnim('opacity', '1;1;0', dv2)); }); break;
    case 'balm': for (i = 0; i < n + 2; i++) { var bl = pick(), db = 3 + R() * 2; f += rise(bl[0] + (R() - .5) * 24, bl[1], '<path d="M0,3 C-6,-2 -4,-7 0,-4 C4,-7 6,-2 0,3 Z" fill="#f9a8d4"/>', -40, db, R() * db); } b += '<circle cx="' + cx + '" cy="' + cy + '" r="60" fill="' + c + '" opacity=".12">' + iartAnim('r', '50;70;50', 4) + '</circle>'; break;
    case 'crown': var tx = A[0][0], ty = Math.max(14, A[0][1] - 14); f += iartAt(tx, ty, '<path d="M-14,6 L-14,-4 L-7,2 L0,-8 L7,2 L14,-4 L14,6 Z" fill="#fbbf24" stroke="#78350f"/><circle cy="-8" r="2" fill="#f43f5e"/>' + iartBob(-4, 2.4)); b += '<ellipse cx="' + F(tx) + '" cy="' + F(ty) + '" rx="22" ry="6" fill="none" stroke="#fde68a" stroke-width="2" opacity=".7"/>'; break;
    case 'chain': var ch2 = ''; for (i = 0; i < 18; i++) { var cha = i * Math.PI / 9, lx = F(cx + Math.cos(cha) * 84), ly = F(cy + Math.sin(cha) * 84); ch2 += '<ellipse cx="' + lx + '" cy="' + ly + '" rx="7" ry="4" fill="none" stroke="#a1a1aa" stroke-width="2" transform="rotate(' + F(cha * 57.3 + (i % 2) * 90) + ' ' + lx + ' ' + ly + ')"/>'; } b += '<g opacity="' + op + '"><g>' + ch2 + iartSpin(cx, cy, 24, 1) + '</g></g>'; break;
    default: for (i = 0; i < n + 2; i++) { var dp = pick(), dq = 3 + R() * 3; f += rise(dp[0] + (R() - .5) * 30, dp[1], '<circle r="1.8" fill="' + c + '"/>', -40, dq, R() * dq); }
  }
  return [b, f];
}

// ---- what each forging step looks like on the TV ----
var IART_STEPS = [
  [/awaken/i, 'awaken', '✨ Awakening'], [/chaos/i, 'chaos', '🌀 Chaos'], [/event|mishap|accident|flaw|reject/i, 'event', '⚡ Something happens'],
  [/material/i, 'pour', '🔥 Pouring the material'], [/heat/i, 'heat', '🔥 Heating'], [/fold|shap/i, 'hammer', '🔨 Hammering'],
  [/quench|temper/i, 'quench', '💨 Quenching'], [/join/i, 'join', '🔩 Joining'], [/fletch/i, 'fletch', '🪶 Fletching'],
  [/engrav|rune/i, 'engrave', '✒ Engraving runes'], [/soul|core|infuse|lattice/i, 'infuse', '🌀 Infusing essence'], [/stabil/i, 'stable', '🔮 Stabilising'],
  [/polish|finish/i, 'polish', '✨ Polishing']];
function iartStep(stage) { stage = String(stage || ''); for (var i = 0; i < IART_STEPS.length; i++) if (IART_STEPS[i][0].test(stage)) return { k: IART_STEPS[i][1], label: IART_STEPS[i][2] }; return { k: 'hammer', label: '🔨 ' + stage }; }
function iartStepFx(k, X) {
  var R = X.R, id = X.id, F = iartF, cx = X.core[0], cy = X.core[1], st = X.strike, A = iartAlong(X.axis, 8), cols = X.cols, b = '', f = '', shake = '', i, gl = 'url(#' + id + 'g)';
  var tint = function (col, vals, dur, once) { return '<rect width="200" height="240" fill="' + col + '" mask="url(#' + id + 'k)" opacity="0">' + iartAnim('opacity', vals, dur, 0, once) + '</rect>'; };
  // sparks that fly once per period, at the moment `at` (0..1) of the period
  var sparks = function (x, y, n, per, at, beg) { var s = '', kt = '0;' + at + ';' + Math.min(.99, at + .4) + ';1'; for (var j = 0; j < n; j++) { var a = R() * 6.28, L = 14 + R() * 24, ex = F(x + Math.cos(a) * L), ey = F(y + Math.sin(a) * L), rep = ' dur="' + per + 's" begin="' + (beg || 0) + 's" keyTimes="' + kt + '" repeatCount="indefinite"'; s += '<line x1="' + F(x) + '" y1="' + F(y) + '" x2="' + F(x) + '" y2="' + F(y) + '" stroke="' + (j % 3 ? '#fde68a' : '#fb923c') + '" stroke-width="1.6" stroke-linecap="round" opacity="0"><animate attributeName="x2" values="' + F(x) + ';' + F(x) + ';' + ex + ';' + ex + '"' + rep + '/><animate attributeName="y2" values="' + F(y) + ';' + F(y) + ';' + ey + ';' + ey + '"' + rep + '/><animate attributeName="opacity" values="0;1;0;0"' + rep + '/></line>'; } return s; };
  if (k === 'pour') {
    f += '<rect x="' + (cx - 3) + '" y="0" width="6" height="0" fill="#fb923c" filter="' + gl + '">' + iartAnim('height', '0;' + cy + ';' + cy + ';0', 2.2) + '</rect>' + tint('#f97316', '0;.8;.4', 2.2, 0) + sparks(cx, cy, 10, 2.2, .45);
  } else if (k === 'heat') {
    for (i = 0; i < 5; i++) b += iartAt(60 + i * 20, 236, iartFlame(10 + R() * 8, '#ea580c', '#fde047', .5 + R() * .4));
    f += tint('#ef4444', '.15;.65;.15', 2);
  } else if (k === 'hammer') {
    f += tint('#f97316', '.35;.55;.35', .9) + sparks(st[0], st[1], 14, .9, .45);
    f += '<g transform="translate(' + F(st[0] + 18) + ',' + F(st[1] - 52) + ')"><g><rect x="-4" y="0" width="8" height="46" rx="2" fill="#78350f"/><rect x="-16" y="-10" width="32" height="16" rx="3" fill="#71717a" stroke="#27272a"/><animateTransform attributeName="transform" type="rotate" values="-40 0 46;12 0 46;-40 0 46" keyTimes="0;.45;1" dur=".9s" repeatCount="indefinite"/></g></g>';
    shake = '<animateTransform attributeName="transform" type="translate" values="0,0;0,0;0,2.5;0,0" keyTimes="0;.44;.5;1" dur=".9s" repeatCount="indefinite"/>';
  } else if (k === 'quench') {
    f += tint('#f97316', '.8;0', 2.4, 0);
    for (i = 0; i < 9; i++) { var sp = A[Math.floor(R() * A.length)], d = 1.6 + R() * 1.4, bg = R() * 1.2; f += iartAt(sp[0] + (R() - .5) * 20, sp[1], '<circle r="5" fill="#e5e7eb" opacity="0" filter="url(#' + id + 'd)">' + iartAnim('r', '4;16', d, bg) + iartAnim('opacity', '.8;0', d, bg) + '</circle>' + iartMove((R() - .5) * 20, -50, d, bg)); }
    b += '<path d="M-40,228 q20,-6 40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="#38bdf8" stroke-width="3" opacity=".6">' + iartMove(40, 0, 1.6) + '</path>';
  } else if (k === 'join') {
    A.forEach(function (p, j) { f += '<circle cx="' + F(p[0]) + '" cy="' + F(p[1]) + '" r="0" fill="#fbbf24" stroke="#78350f">' + iartAnim('r', '0;5;3.5', .35, j * .25, 0) + '</circle>' + sparks(p[0], p[1], 4, 2, Math.min(.9, j * .25 / 2)); });
  } else if (k === 'fletch') {
    for (i = 0; i < 7; i++) { var dfl = 2.4 + R() * 1.5; f += iartAt(40 + R() * 120, -10, '<g><path d="M0,0 Q6,-10 0,-22 Q-6,-10 0,0 Z M0,0 L0,6" fill="' + (cols[i % cols.length] || '#e5e7eb') + '" stroke="#57534e" stroke-width=".6"/><animateTransform attributeName="transform" type="rotate" values="-30;30;-30" dur="1.2s" repeatCount="indefinite"/></g>' + iartMove((R() - .5) * 40, 200, dfl, R() * 2)); }
  } else if (k === 'engrave') {
    var path = 'M' + A.map(function (p) { return F(p[0]) + ',' + F(p[1]); }).join(' L');
    f += '<path d="' + path + '" fill="none" stroke="' + (cols[0] || '#fbbf24') + '" stroke-width="2" stroke-dasharray="600" stroke-dashoffset="600" filter="' + gl + '">' + iartAnim('stroke-dashoffset', '600;0', 3.2) + '</path>';
    f += '<circle r="3.5" fill="#fff" filter="' + gl + '"><animateMotion dur="3.2s" repeatCount="indefinite" path="' + path + '"/></circle>';
    A.forEach(function (p, j) { var t0 = (j / A.length).toFixed(2), t1 = Math.min(.99, (j + 1) / A.length).toFixed(2); f += '<text x="' + F(p[0] + 12) + '" y="' + F(p[1] + 3) + '" font-size="9" fill="' + (cols[0] || '#fbbf24') + '" filter="' + gl + '" opacity="0">' + IART_RUNES[Math.floor(R() * IART_RUNES.length)] + '<animate attributeName="opacity" values="0;0;1;1" keyTimes="0;' + t0 + ';' + t1 + ';1" dur="3.2s" repeatCount="indefinite"/></text>'; });
  } else if (k === 'infuse') {
    for (i = 0; i < 16; i++) { var an = R() * 6.28, rr = 90 + R() * 20, dd = 1.6 + R() * 1.2, col = cols[i % cols.length] || '#a855f7', bgn = R() * 2; f += '<circle r="' + F(2 + R() * 2) + '" fill="' + col + '" filter="' + gl + '" opacity="0"><animateMotion dur="' + F(dd) + 's" begin="' + F(bgn) + 's" repeatCount="indefinite" path="M' + F(cx + Math.cos(an) * rr) + ',' + F(cy + Math.sin(an) * rr) + ' Q' + F(cx + Math.cos(an + 1.4) * rr * .6) + ',' + F(cy + Math.sin(an + 1.4) * rr * .6) + ' ' + cx + ',' + cy + '"/>' + iartAnim('opacity', '0;1;1;0', dd, bgn) + '</circle>'; }
    f += '<circle cx="' + cx + '" cy="' + cy + '" r="8" fill="' + (cols[0] || '#a855f7') + '" filter="' + gl + '">' + iartAnim('r', '6;14;6', 1.2) + '</circle>' + tint(cols[0] || '#a855f7', '.1;.45;.1', 1.6);
  } else if (k === 'stable') {
    for (i = 0; i < 3; i++) b += '<ellipse cx="100" cy="222" rx="' + (40 + i * 22) + '" ry="' + (8 + i * 4) + '" fill="none" stroke="' + (cols[0] || '#a855f7') + '" stroke-width="1.5" stroke-dasharray="6 5" opacity=".8">' + iartAnim('stroke-dashoffset', i % 2 ? '0;44' : '44;0', 2) + iartAnim('opacity', '.3;.9;.3', 2, i * .4) + '</ellipse>';
    shake = iartBob(-6, 2.4);
  } else if (k === 'polish') {
    f += '<rect x="-60" y="0" width="40" height="240" fill="url(#' + id + 's)" mask="url(#' + id + 'k)" transform="skewX(-18)"><animate attributeName="x" values="-60;260" dur="1.4s" repeatCount="indefinite"/></rect>';
    for (i = 0; i < 6; i++) { var pp = A[Math.floor(R() * A.length)]; f += iartAt(pp[0] + (R() - .5) * 16, pp[1], iartStar(7, '#fff') + iartAnim('opacity', '0;1;0', 1 + R(), R() * 1.5)); }
  } else if (k === 'event' || k === 'chaos') {
    var flash = k === 'chaos' ? '#a855f7' : '#ef4444';
    b += '<circle cx="' + cx + '" cy="' + cy + '" r="120" fill="url(#' + id + (k === 'chaos' ? 'P' : 'Q') + ')" opacity="0">' + iartAnim('opacity', '0;.9;0;.6;0', 1.2) + '</circle>';
    f += '<path d="M' + F(cx - 10) + ',' + F(cy - 50) + ' L' + F(cx + 4) + ',' + F(cy - 20) + ' L' + F(cx - 6) + ',' + F(cy) + ' L' + F(cx + 8) + ',' + F(cy + 30) + '" stroke="' + flash + '" stroke-width="2.5" fill="none" filter="' + gl + '">' + iartAnim('opacity', '0;1;0;1;0', .8) + '</path>';
    if (k === 'chaos') for (i = 0; i < 10; i++) { var ca = R() * 6.28; f += iartAt(cx, cy, '<path d="M0,-6 L4,3 L-4,4 Z" fill="' + ['#f43f5e', '#a855f7', '#22d3ee', '#facc15', '#4ade80'][i % 5] + '"/>' + iartMove(Math.cos(ca) * 90, Math.sin(ca) * 90, 1.4, R())); }
    shake = '<animateTransform attributeName="transform" type="translate" values="0,0;-4,1;3,-2;-2,2;4,0;0,0" dur=".5s" repeatCount="indefinite"/>';
  } else if (k === 'awaken') {
    for (i = 0; i < 16; i++) b += '<path d="M' + cx + ',' + cy + ' L' + F(cx + Math.cos(i * Math.PI / 8 - .06) * 140) + ',' + F(cy + Math.sin(i * Math.PI / 8 - .06) * 140) + ' L' + F(cx + Math.cos(i * Math.PI / 8 + .06) * 140) + ',' + F(cy + Math.sin(i * Math.PI / 8 + .06) * 140) + ' Z" fill="' + (cols[i % cols.length] || '#fde68a') + '" opacity=".25"/>';
    b = '<g>' + iartAnim('opacity', '.4;1;.4', 2) + '<g>' + b + iartSpin(cx, cy, 10) + '</g></g>';
    f += '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="#fff" filter="' + gl + '">' + iartAnim('r', '6;30;6', 1.6) + iartAnim('opacity', '1;.3;1', 1.6) + '</circle>' + tint('#fff', '0;.45;0', 1.6);
    shake = iartBob(-8, 1.6);
  }
  return { b: b, f: f, shake: shake };
}

function itemArt(o) {
  o = o || {}; var id = 'ia' + (++IART_N), R = iartRand(o.seed || 7), key = o.key || [o.forge, o.text].join('|'), RS = iartRand(iartHash(key)), F = iartF;
  var kind = iartKind(o.forge, o.text, o.key ? iartHash(o.key + '#k') : 0), M = iartMetal(o.mat || o.text), ess = (o.ess || []).slice(0, 3);
  var cols = (o.cols && o.cols.length ? o.cols : ['#f97316']).slice(0, 3), c1 = cols[0], c2 = cols[1] || c1, c3 = cols[2] || c2, fr = Math.max(0, Math.min(1, +o.frac || 0));
  if (o.shat) M = ['#a8a29e', '#57534e', '#1c1917'];
  var accent = fr >= .6 ? '#fbbf24' : fr >= .3 ? M[0] : M[1], wrap = fr >= .6 ? '#b45309' : fr >= .3 ? c1 : '#57534e';
  var gem = function (x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + id + 'e)" stroke="' + M[2] + '" stroke-width="1"/><circle cx="' + F(x - r * .35) + '" cy="' + F(y - r * .35) + '" r="' + F(r * .3) + '" fill="#fff" opacity=".7"/>'; };
  var S = iartShape(kind, { RS: RS, M: M, metal: 'url(#' + id + 'm)', woodF: 'url(#' + id + 'w)', accent: accent, wrap: wrap, c1: c1, c2: c2, fr: fr, gem: gem, id: id });
  var deco = '';
  if (fr >= .3) { var nr = fr >= .85 ? S.spots.length : Math.max(1, Math.ceil(S.spots.length * fr)); S.spots.slice(0, nr).forEach(function (p) { deco += '<text x="' + F(p[0]) + '" y="' + F(p[1] + 3) + '" font-size="' + (kind === 'sword' || kind === 'dagger' ? 8 : 11) + '" text-anchor="middle" fill="' + c2 + '" filter="url(#' + id + 'g)">' + IART_RUNES[Math.floor(R() * IART_RUNES.length)] + '<animate attributeName="opacity" values=".55;1;.55" dur="' + F(2 + R() * 2) + 's" repeatCount="indefinite"/></text>'; }); }
  var cracks = o.shat ? '<path d="M70,40 L96,90 L84,120 L110,170 L98,214 M140,60 L118,110 L132,140" stroke="#ef4444" stroke-width="2.5" fill="none" filter="url(#' + id + 'g)"><animate attributeName="opacity" values=".4;1;.4" dur="1.6s" repeatCount="indefinite"/></path>' : '';
  var ang = Math.floor(RS() * 40) - 20;
  var defs = '<defs><linearGradient id="' + id + 'm" x1="0" x2="1" gradientTransform="rotate(' + ang + ' .5 .5)"><stop offset="0" stop-color="' + M[2] + '"/><stop offset=".45" stop-color="' + M[0] + '"/><stop offset=".6" stop-color="' + M[1] + '"/><stop offset="1" stop-color="' + M[2] + '"/></linearGradient>' +
    '<linearGradient id="' + id + 'w" x1="0" x2="1"><stop offset="0" stop-color="#3f2a1a"/><stop offset=".5" stop-color="#92603a"/><stop offset="1" stop-color="#3f2a1a"/></linearGradient>' +
    '<linearGradient id="' + id + 's" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
    '<radialGradient id="' + id + 'e" cx=".4" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '" stop-opacity=".9"/></radialGradient>' +
    '<radialGradient id="' + id + 'a"><stop offset="0" stop-color="' + c1 + '" stop-opacity=".55"/><stop offset=".6" stop-color="' + c2 + '" stop-opacity=".18"/><stop offset="1" stop-color="' + c2 + '" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="' + id + 'Q"><stop offset="0" stop-color="#ef4444" stop-opacity=".7"/><stop offset="1" stop-color="#ef4444" stop-opacity="0"/></radialGradient><radialGradient id="' + id + 'P"><stop offset="0" stop-color="#a855f7" stop-opacity=".7"/><stop offset="1" stop-color="#a855f7" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="' + id + 'v"><stop offset=".4" stop-color="#7f1d1d" stop-opacity="0"/><stop offset="1" stop-color="#450a0a" stop-opacity=".7"/></radialGradient>' +
    '<filter id="' + id + 'g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
    '<filter id="' + id + 'd" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4"/></filter>' +
    '<filter id="' + id + 'W"><feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/></filter>' +
    '<g id="' + id + 'i">' + S.g + deco + cracks + '</g>' +
    '<mask id="' + id + 'k" maskUnits="userSpaceOnUse" x="-40" y="-40" width="280" height="320"><use href="#' + id + 'i" filter="url(#' + id + 'W)"/></mask>';
  // essence effects, rarity backdrop, shine
  var X = { R: R, id: id, core: S.core, axis: S.axis, strike: S.strike, cols: cols }, back = '', front = '';
  if (!o.shat) ess.forEach(function (e, j) { var k = (j === 0 ? 1 : j === 1 ? .55 : .3) * (.35 + fr * .65); if (o.prog != null && o.prog < 1) k *= Math.max(.25, o.prog); X.col = cols[j] || c1; var r = iartEssFx(e, k, X); back += r[0]; front += r[1]; });
  var aura = fr >= .6 && !o.shat ? '<ellipse cx="100" cy="120" rx="' + F(70 + fr * 20) + '" ry="' + F(100 + fr * 14) + '" fill="url(#' + id + 'a)"><animate attributeName="opacity" values=".55;1;.55" dur="3.2s" repeatCount="indefinite"/></ellipse>' : '';
  var circle = '';
  if (fr >= .75 && !o.shat) { var cr = '', cxr = S.core[0], cyr = S.core[1]; for (var q = 0; q < 24; q++) { var qa = q * Math.PI / 12, tx = F(cxr + Math.cos(qa) * 96), ty = F(cyr + Math.sin(qa) * 96); cr += '<text x="' + tx + '" y="' + F(ty + 3) + '" font-size="8" fill="' + c2 + '" text-anchor="middle" transform="rotate(' + F(qa * 57.3 + 90) + ' ' + tx + ' ' + ty + ')">' + IART_RUNES[Math.floor(R() * IART_RUNES.length)] + '</text>'; } circle = '<g opacity=".55" filter="url(#' + id + 'g)"><g><circle cx="' + cxr + '" cy="' + cyr + '" r="104" fill="none" stroke="' + c2 + '" stroke-width=".8"/><circle cx="' + cxr + '" cy="' + cyr + '" r="88" fill="none" stroke="' + c2 + '" stroke-width=".8"/>' + cr + iartSpin(cxr, cyr, 60) + '</g></g>'; }
  var shine = fr >= .3 && !o.shat ? '<rect x="-60" y="0" width="34" height="240" fill="url(#' + id + 's)" mask="url(#' + id + 'k)" transform="skewX(-18)" opacity=".8"><animate attributeName="x" values="-60;-60;260" keyTimes="0;.7;1" dur="' + F(5 + R() * 3) + 's" begin="' + F(R() * 3) + 's" repeatCount="indefinite"/></rect>' : '';
  var motes = '';
  if (fr >= .85 && !o.shat) for (var mi = 0; mi < 9; mi++) { var mx = F(40 + R() * 120), my = F(60 + R() * 150), d = F(3 + R() * 4); motes += '<circle cx="' + mx + '" cy="' + my + '" r="' + F(1.4 + R() * 1.8) + '" fill="' + [c1, c2, c3][mi % 3] + '"><animate attributeName="cy" values="' + my + ';' + F(my - 40) + '" dur="' + d + 's" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="' + d + 's" repeatCount="indefinite"/></circle>'; }
  // the forging step being done
  var SF = o.fx ? iartStepFx(iartStep(o.fx).k, X) : { b: '', f: '', shake: '' };
  var item = '<use href="#' + id + 'i"/>', out;
  var p = o.prog == null ? 1 : Math.max(0, Math.min(1, +o.prog)), pp = o.prev == null ? p : Math.max(0, Math.min(1, +o.prev));
  if (o.reveal) {
    var rays = ''; for (var ri = 0; ri < 18; ri++) rays += '<path d="M' + S.core[0] + ',' + S.core[1] + ' L' + F(S.core[0] + Math.cos(ri * Math.PI / 9 - .05) * 170) + ',' + F(S.core[1] + Math.sin(ri * Math.PI / 9 - .05) * 170) + ' L' + F(S.core[0] + Math.cos(ri * Math.PI / 9 + .05) * 170) + ',' + F(S.core[1] + Math.sin(ri * Math.PI / 9 + .05) * 170) + ' Z" fill="' + [c1, c2, c3][ri % 3] + '"/>';
    var wipe = '<animate attributeName="y" values="240;0" dur="1.5s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".3 0 .3 1"/>';
    defs += '<clipPath id="' + id + 'c"><rect x="-40" y="240" width="280" height="320">' + wipe + '</rect></clipPath>';
    out = defs + '</defs>' + (o.shat ? '' : '<g opacity="0">' + iartAnim('opacity', '0;.55;.3', 1.2, 1.5, 0) + '<g>' + rays + iartSpin(S.core[0], S.core[1], 30) + '</g></g>') +
      '<g opacity="0">' + iartAnim('opacity', '0;1', .8, 1.5, 0) + circle + aura + back + '</g>' +
      '<g><animateTransform attributeName="transform" type="translate" values="0,0;0,-5;0,0" dur="3.4s" begin="1.6s" repeatCount="indefinite"/><g opacity=".15" style="filter:grayscale(1) brightness(.6)">' + item + '</g><g clip-path="url(#' + id + 'c)">' + item + '</g>' +
      '<rect x="-40" y="-40" width="280" height="320" fill="#fde68a" mask="url(#' + id + 'k)" opacity="0">' + iartAnim('opacity', '0;.9;0', 1.1, 1.3, 0) + '</rect>' + shine + '</g>' +
      '<g opacity="0">' + iartAnim('opacity', '0;1', .8, 1.7, 0) + front + motes + '</g>' +
      '<circle cx="' + S.core[0] + '" cy="' + S.core[1] + '" r="0" fill="#fff" opacity="0" filter="url(#' + id + 'g)">' + iartAnim('r', '0;120', .9, 1.5, 0) + iartAnim('opacity', '0;.9;0', .9, 1.5, 0) + '</circle>' +
      '<rect x="20" y="240" width="160" height="3" fill="#fb923c" filter="url(#' + id + 'g)">' + wipe + iartAnim('opacity', '1;1;0', 1.6, 0, 0) + '</rect>';
  } else if (p >= 1 && pp >= 1) out = defs + '</defs>' + circle + aura + back + SF.b + '<g>' + SF.shake + item + shine + SF.f + '</g>' + front + motes;
  else {
    var y1 = F(240 - 240 * p), y0 = F(240 - 240 * pp);
    out = defs + '<clipPath id="' + id + 'c"><rect x="-40" y="' + y1 + '" width="280" height="320"><animate attributeName="y" from="' + y0 + '" to="' + y1 + '" dur="1.4s" fill="freeze"/></rect></clipPath></defs>' + back + SF.b +
      '<g>' + SF.shake + '<g opacity=".16" style="filter:grayscale(1)">' + item + '</g><g clip-path="url(#' + id + 'c)">' + item + '</g>' + SF.f + '</g>' + front +
      '<rect x="20" y="' + y1 + '" width="160" height="3" fill="#fb923c" filter="url(#' + id + 'g)" opacity=".9"><animate attributeName="y" from="' + y0 + '" to="' + y1 + '" dur="1.4s" fill="freeze"/><animate attributeName="opacity" values=".4;1;.4" dur=".8s" repeatCount="indefinite"/></rect>';
  }
  return '<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" style="width:' + (o.w || '100%') + ';max-width:100%;display:block;margin:0 auto;overflow:' + (o.over ? 'visible' : 'hidden') + '" role="img" aria-label="Drawing of the item">' +
    '<ellipse cx="100" cy="232" rx="60" ry="6" fill="#000" opacity=".35" filter="url(#' + id + 'd)"/>' + out + '</svg>';
}
var IART_RAR = { common: .1, uncommon: .35, rare: .6, 'very-rare': .75, 'very rare': .75, legendary: .9, artifact: 1 };
function iartEss(c) { return Object.keys(c || {}).filter(function (e) { return typeof ESS !== 'undefined' && ESS[e] && c[e] > 0; }).sort(function (a, b) { return c[b] - c[a]; }).slice(0, 3); }
function iartCols(c) { return iartEss(c).map(function (e) { return ESS[e].c; }); }

// the same key everywhere, so an item looks the same while forged and once done
function iartKey(forge, wt, mat) { return [forge || '', wt || '', mat || ''].join('|'); }
