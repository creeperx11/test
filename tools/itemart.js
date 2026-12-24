// ---- Item art: the forge draws each item itself (no outside service) ----
// itemArt(o) returns an animated SVG. Options:
//   forge: 'Weapon' | 'Ranged' | 'Armor' | 'Arcane' (forge title)   text: name, weapon type, material words
//   key: forge|type|material. Picks the item's shape, so it looks the same while forged and once done
//   mat: material name (its metal colours)   ess: essence ids, strongest first   cols: their colours, same order
//   frac: 0..1 how grand (rarity)   seed: number for small details   shat: shattered
//   prog: 0..1 how much is forged (TV), prev: the previous prog   fx: the forging step being done (TV)
//   res: how the last roll went (nat20, legendary, great, basic, fail, nat1): a one-time burst
//   reveal: play the finished-item reveal   over: let effects spill past the frame   w: css width
var IART_N = 0;
function iartRand(seed) { var s = (Math.abs(Math.floor(+seed || 1)) % 2147483646) + 1; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
function iartHash(t) { t = String(t || ''); var h = 2166136261; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) % 2147483646 + 1; }
// every weapon, ranged weapon and armor type: [drawing, variant, size, sword shape]
var IART_WT = {
  club: ['club', 0], greatclub: ['club', 1], dagger: ['dagger', 0], handaxe: ['axe', 2, .8], javelin: ['javelin', 0], lighthammer: ['hammer', 0, .78], mace: ['mace', 1], quarterstaff: ['qstaff', 0], sickle: ['sickle', 0], spear: ['spear', 0],
  battleaxe: ['axe', 0], flail: ['flail', 0], glaive: ['spear', 3], greataxe: ['axe', 1], greatsword: ['sword', 0, 1, [4, 15, 44, 1, 1]], halberd: ['spear', 2], lance: ['lance', 0], longsword: ['sword', 0, 1, [14, 11, 32, 0]], maul: ['hammer', 2], morningstar: ['mace', 0], pike: ['pike', 0],
  rapier: ['sword', 0, 1, [6, 4.6, 22, 3, 0, 1]], scimitar: ['sword', 2, 1, [22, 11, 26, 0]], shortsword: ['sword', 1, 1, [58, 10, 20, 2]], trident: ['spear', 1], warhammer: ['hammer', 1], warpick: ['pick', 0], whip: ['whip', 0],
  longbow: ['bow', 0], shortbow: ['bow', 1, .84], lightcrossbow: ['crossbow', 0], handcrossbow: ['crossbow', 0, .7], heavycrossbow: ['crossbow', 1], sling: ['sling', 0], dart: ['dart', 0], blowgun: ['blowgun', 0], musket: ['gun', 0], pistol: ['gun', 1]
};
function iartWt(t) { var w = String(t || '').toLowerCase().split(/\s+/)[0]; return IART_WT[w] ? w : ''; }
function iartKind(forge, t, h) {
  t = String(t || '').toLowerCase(); var f = String(forge || '').toLowerCase();
  var wt = iartWt(t); if (wt && !/arcane|focus|armor|armour/.test(f)) return IART_WT[wt][0];
  if (/jewel/.test(f)) return /amulet|pendant|locket|charm|pearl|bell/.test(t) ? 'amulet' : /ring|band|signet|torc|wire|coil|setting/.test(t) ? 'ring' : (h % 2 ? 'amulet' : 'ring');
  if (/instrument/.test(f)) return /drum|gong|skin|rattle|snare/.test(t) ? 'drum' : /horn|conch|flute|pipe|reed|bell|harmonica/.test(t) ? 'horn' : /string|fret|neck|body|top|wood|oak|pine|willow/.test(t) ? 'lute' : ['lute', 'drum', 'horn'][h % 3];
  if (/tattoo/.test(f)) return 'sigil';
  if (/arcane|focus/.test(f)) return /wand|feather/.test(t) ? 'wand' : /amulet|pendant|holy|symbol|locket|talisman|medallion|reliquary/.test(t) ? 'amulet' : /totem|idol|mask|skull|antler/.test(t) ? 'totem' : /\brod\b|sceptre|scepter|mace/.test(t) ? 'rod' : /shard|prism|quartz|crystal(?! ball)|geode/.test(t) ? 'crystal' : /\borb\b|sphere|crystal ball|pearl|\beye\b|heart|core|diamond|mana|vial|phylactery/.test(t) ? 'orb' : /tome|book|grimoire|codex|dust|sand/.test(t) ? 'tome' : /\bring\b|\bband\b|signet|charm|rope/.test(t) ? 'ring' : /staff|stave|root|willow|bone/.test(t) || !h ? 'staff' : ['staff', 'wand', 'orb', 'tome', 'ring', 'amulet', 'crystal', 'rod', 'totem'][h % 9];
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

// ---- painted parts. Items are drawn upright around x=100, then tilted ----
function iartParts(P) {
  var id = P.id, M = P.M, F = iartF, RS = P.RS;
  var U = function (n) { return 'url(#' + id + n + ')'; };
  var o = { n: 0 }, T = P.T || {}, TR = iartRand(iartHash(id + '#t'));
  // surface marks from how the item was made and what it is made of, drawn inside a part's outline
  o.tex = function (d, ridge) {
    var t = '', k;
    if (T.crystal) { t += '<path d="' + d + '" fill="#bae6fd" opacity=".22"/>'; for (k = 0; k < 7; k++) t += '<path d="M' + F(70 + TR() * 60) + ',' + F(TR() * 200) + ' l' + F((TR() - .5) * 40) + ',' + F(20 + TR() * 40) + '" stroke="#fff" stroke-width=".6" opacity=".5"/>'; }
    if (T.fold) t += '<path d="' + d + '" fill="' + U('dm') + '" opacity=".5"/>';
    if (T.hammer) t += '<path d="' + d + '" fill="' + U('hm') + '" opacity=".55"/>';
    if (T.scales) t += '<path d="' + d + '" fill="' + U('sc') + '" opacity=".6"/>';
    if (T.bone) t += '<path d="' + d + '" fill="' + U('bn') + '" opacity=".5"/>';
    if (T.grain) t += '<path d="' + d + '" fill="#6b4a2b" opacity=".35" filter="' + U('wg') + '"/>';
    if (T.speck) for (k = 0; k < 26; k++) t += '<circle cx="' + F(60 + TR() * 80) + '" cy="' + F(TR() * 230) + '" r="' + F(.4 + TR() * .9) + '" fill="#fff" opacity="' + F(.4 + TR() * .5) + '"/>';
    if (T.quench) t += '<path d="' + d + '" fill="none" stroke="' + T.quench + '" stroke-width="5.5" opacity=".42" filter="' + U('hw') + '"/>';
    if (T.inlay && ridge) t += '<path d="' + ridge + '" fill="none" stroke="' + P.accent + '" stroke-width="1.1" transform="translate(-3.2,0)"/><path d="' + ridge + '" fill="none" stroke="' + P.accent + '" stroke-width="1.1" transform="translate(3.2,0)"/>';
    if (T.engrave && ridge) t += '<path d="' + ridge + '" fill="none" stroke="#120d09" stroke-width="2.2" stroke-dasharray="3 2 1 2" opacity=".55"/>';
    if (T.rust) t += '<path d="' + d + '" fill="#9a3412" opacity=".8" filter="' + U('ru') + '"/>';
    if (T.serrate) t += '<path d="' + d + '" fill="none" stroke="#0c0a09" stroke-width="2.6" stroke-dasharray="2.4 2.6"/>';
    if (T.nicks) t += '<path d="' + d + '" fill="none" stroke="#0c0a09" stroke-width="3.2" stroke-dasharray="1.6 ' + F(40 / T.nicks) + '" stroke-dashoffset="' + F(TR() * 30) + '"/>';
    return t;
  };
  // the same marks, clipped to any outline (armour, shields, covers, shafts)
  o.texIn = function (d, ridge) { var t = o.tex(d, ridge); if (!t) return ''; var n = ++o.n; return '<clipPath id="' + id + 'tx' + n + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + 'tx' + n + ')">' + t + '</g>'; };
  // a pattern laid over an outline
  o.fillIn = function (d, pat, op) { return '<path d="' + d + '" fill="' + U(pat) + '" opacity="' + (op || 1) + '"/>'; };
  // stitches running just inside an outline
  o.stitches = function (d, cx, cy, sc) { sc = sc || .93; return '<path d="' + d + '" fill="none" stroke="#e7dcc0" stroke-width="1.1" stroke-dasharray="3 2.4" opacity=".75" transform="translate(' + F(cx * (1 - sc)) + ',' + F(cy * (1 - sc)) + ') scale(' + sc + ')"/>'; };
  // a row of rivet heads
  o.rivets = function (pts, r) { return pts.map(function (p) { return o.sphere(p[0], p[1], r || 2, U('As')); }).join(''); };
  // chain links hanging in a fringe or wound along a line
  o.chainLine = function (x0, y0, x1, y1, n) { var t = ''; for (var k = 0; k <= n; k++) { var x = x0 + (x1 - x0) * k / n, y = y0 + (y1 - y0) * k / n, a = Math.atan2(y1 - y0, x1 - x0) * 57.3; t += '<ellipse cx="' + F(x) + '" cy="' + F(y) + '" rx="' + (k % 2 ? 2 : 4) + '" ry="' + (k % 2 ? 4 : 2.2) + '" fill="none" stroke="#0c0a09" stroke-opacity=".6" stroke-width="2.6" transform="rotate(' + F(a) + ' ' + F(x) + ' ' + F(y) + ')"/><ellipse cx="' + F(x) + '" cy="' + F(y) + '" rx="' + (k % 2 ? 2 : 4) + '" ry="' + (k % 2 ? 4 : 2.2) + '" fill="none" stroke="' + U('A') + '" stroke-width="1.6" transform="rotate(' + F(a) + ' ' + F(x) + ' ' + F(y) + ')"/>'; } return t; };
  // a hanging feather
  o.feather = function (x, y, ang, len, col) { return '<g transform="rotate(' + F(ang) + ' ' + F(x) + ' ' + F(y) + ')"><path d="M' + F(x) + ',' + F(y) + ' q' + F(-len * .32) + ',' + F(len * .45) + ' 0,' + F(len) + ' q' + F(len * .32) + ',' + F(-len * .55) + ' 0,' + F(-len) + ' Z" fill="' + col + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".5"/><path d="M' + F(x) + ',' + F(y) + ' v' + F(len) + '" stroke="#f5f5f4" stroke-width=".6" opacity=".7"/>' + [.3, .5, .7].map(function (q) { return '<path d="M' + F(x) + ',' + F(y + len * q) + ' l' + F(-len * .18) + ',' + F(len * .08) + ' M' + F(x) + ',' + F(y + len * q) + ' l' + F(len * .18) + ',' + F(len * .08) + '" stroke="#0c0a09" stroke-opacity=".3" stroke-width=".5"/>'; }).join('') + '</g>'; };
  // a curling horn
  o.horn = function (x, y, flip) { var f = flip ? -1 : 1; return '<path d="M' + F(x) + ',' + F(y) + ' q' + F(-14 * f) + ',-6 ' + F(-20 * f) + ',-24 q' + F(-2 * f) + ',-10 ' + F(6 * f) + ',-14 q' + F(-4 * f) + ',10 ' + F(2 * f) + ',16 q' + F(6 * f) + ',10 ' + F(18 * f) + ',14 Z" fill="' + U('bo') + '" stroke="#0c0a09" stroke-opacity=".45" stroke-width=".7"/><path d="M' + F(x - 6 * f) + ',' + F(y - 2) + ' l' + F(-3 * f) + ',-4 M' + F(x - 12 * f) + ',' + F(y - 7) + ' l' + F(-3 * f) + ',-4 M' + F(x - 17 * f) + ',' + F(y - 14) + ' l' + F(-3 * f) + ',-3" stroke="#4f4636" stroke-width=".8" opacity=".6"/>'; };
  // a glowing heart-stone that beats slowly
  o.heartGlow = function (x, y, r) { return '<circle cx="' + F(x) + '" cy="' + F(y) + '" r="' + F(r * 2.2) + '" fill="url(#' + id + 'a)"><animate attributeName="r" values="' + F(r * 1.8) + ';' + F(r * 2.6) + ';' + F(r * 1.8) + '" dur="1.6s" repeatCount="indefinite"/></circle>' + o.gem(x, y, r); };
  // little gears
  o.gear = function (x, y, r) { var t = ''; for (var k = 0; k < 8; k++) { var a = k * Math.PI / 4; t += '<rect x="' + F(x - 1.6) + '" y="' + F(y - r - 2.4) + '" width="3.2" height="3.4" fill="' + U('A') + '" transform="rotate(' + F(a * 57.3) + ' ' + F(x) + ' ' + F(y) + ')"/>'; } return '<g>' + t + '<circle cx="' + F(x) + '" cy="' + F(y) + '" r="' + F(r) + '" fill="' + U('A') + '" stroke="#0c0a09" stroke-opacity=".5" stroke-width=".6"/><circle cx="' + F(x) + '" cy="' + F(y) + '" r="' + F(r * .35) + '" fill="#1c1917"/><animateTransform attributeName="transform" type="rotate" from="0 ' + F(x) + ' ' + F(y) + '" to="360 ' + F(x) + ' ' + F(y) + '" dur="12s" repeatCount="indefinite"/></g>'; };
  // copper wire wound round a shaft
  o.wire = function (x, w, y0, y1, col) { var t = ''; for (var k = y0; k < y1; k += 3.2) t += '<path d="M' + F(x - .5) + ',' + F(k + 2) + ' Q' + F(x + w / 2) + ',' + F(k - 1) + ' ' + F(x + w + .5) + ',' + F(k + .6) + '" fill="none" stroke="' + (col || '#c27c3e') + '" stroke-width="1.4"/>'; return t; };
  // a vine with leaves growing along a line
  o.vine = function (x, y0, y1, amp) { var p = 'M' + F(x) + ',' + F(y0), lv = '', k = 0; for (var y = y0; y < y1; y += 12, k++) { p += ' Q' + F(x + (k % 2 ? amp : -amp)) + ',' + F(y + 6) + ' ' + F(x) + ',' + F(y + 12); if (k % 2 === 0) lv += '<path d="M' + F(x + (k % 4 ? 6 : -6)) + ',' + F(y + 6) + ' q' + (k % 4 ? 7 : -7) + ',-6 ' + (k % 4 ? 12 : -12) + ',1 q' + (k % 4 ? -6 : 6) + ',5 ' + (k % 4 ? -12 : 12) + ',-1 Z" fill="#4d7c0f" stroke="#1a2e05" stroke-width=".5"/>'; } return '<path d="' + p + '" fill="none" stroke="#365314" stroke-width="2"/>' + lv; };
  // a small skull
  o.skull = function (x, y, s) { s = s || 1; return '<g transform="translate(' + F(x) + ',' + F(y) + ') scale(' + s + ')"><path d="M-9,0 Q-10,-12 0,-12 Q10,-12 9,0 Q9,5 5,6 L5,10 L-5,10 L-5,6 Q-9,5 -9,0 Z" fill="' + U('bo') + '" stroke="#0c0a09" stroke-opacity=".5" stroke-width=".7"/><ellipse cx="-3.6" cy="-1" rx="2.6" ry="3" fill="#1c1917"/><ellipse cx="3.6" cy="-1" rx="2.6" ry="3" fill="#1c1917"/><circle cx="-3.6" cy="-1" r=".9" fill="' + P.c1 + '"/><circle cx="3.6" cy="-1" r=".9" fill="' + P.c1 + '"/><path d="M-3,10 v-3 M0,10 v-3 M3,10 v-3" stroke="#1c1917" stroke-width=".8"/></g>'; };
  // a round bar (haft, grip core) shaded across its width
  o.cyl = function (x, y, w, h, fill) { return '<rect' + (fill === U('w') ? ' filter="' + U('wg') + '"' : '') + ' x="' + F(x) + '" y="' + F(y) + '" width="' + F(w) + '" height="' + F(h) + '" rx="' + F(w * .35) + '" fill="' + (fill || U('h')) + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".7"/><line x1="' + F(x + w * .3) + '" y1="' + F(y + 2) + '" x2="' + F(x + w * .3) + '" y2="' + F(y + h - 2) + '" stroke="#fff" stroke-width="' + F(Math.max(.6, w * .12)) + '" opacity=".35" stroke-linecap="round"/>'; };
  // a metal ring around a bar
  o.band = function (x, y, w, h) { return '<rect x="' + F(x) + '" y="' + F(y) + '" width="' + F(w) + '" height="' + F(h) + '" rx="' + F(Math.min(2, h / 2)) + '" fill="' + U('A') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".7"/><line x1="' + F(x + 1) + '" y1="' + F(y + .9) + '" x2="' + F(x + w - 1) + '" y2="' + F(y + .9) + '" stroke="#fff" stroke-width=".7" opacity=".55"/>'; };
  // a flared collar (where a head meets the haft)
  o.collar = function (cx, y, w1, w2, h) { return '<path d="M' + F(cx - w1 / 2) + ',' + F(y + h) + ' Q' + F(cx - w2 / 2 - 2) + ',' + F(y + h * .5) + ' ' + F(cx - w2 / 2) + ',' + F(y) + ' L' + F(cx + w2 / 2) + ',' + F(y) + ' Q' + F(cx + w2 / 2 + 2) + ',' + F(y + h * .5) + ' ' + F(cx + w1 / 2) + ',' + F(y + h) + ' Z" fill="' + U('A') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".7"/><path d="M' + F(cx - w2 / 2 + 2) + ',' + F(y + h * .3) + ' Q' + F(cx) + ',' + F(y + h * .9) + ' ' + F(cx + w2 / 2 - 2) + ',' + F(y + h * .3) + '" fill="none" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".6" opacity=".6"/>'; };
  // leather wrapped in overlapping strips, with ribbon tails
  o.wrap = function (x, y, w, h, tails) {
    var s = '<rect x="' + F(x) + '" y="' + F(y) + '" width="' + F(w) + '" height="' + F(h) + '" rx="2" fill="' + P.leather[2] + '"/>';
    for (var k = y; k < y + h - 2; k += 4.6) s += '<path d="M' + F(x - .6) + ',' + F(k + 3) + ' L' + F(x + w + .6) + ',' + F(k) + ' L' + F(x + w + .6) + ',' + F(k + 4.4) + ' L' + F(x - .6) + ',' + F(k + 7.4) + ' Z" fill="' + U('L') + '" stroke="' + P.leather[2] + '" stroke-width=".5"/>';
    if (tails) { var bx = x + w * .2, by = y + h - 3; s += '<path d="M' + F(bx) + ',' + F(by) + ' q-5,10 -3,22 l4,-3 l2,5 q-2,-12 3,-23 Z" fill="' + P.leather[1] + '" stroke="' + P.leather[2] + '" stroke-width=".5"><animateTransform attributeName="transform" type="rotate" values="0 ' + F(bx) + ' ' + F(by) + ';7 ' + F(bx) + ' ' + F(by) + ';0 ' + F(bx) + ' ' + F(by) + '" dur="' + F(2.6 + RS()) + 's" repeatCount="indefinite"/></path><path d="M' + F(bx + 3) + ',' + F(by) + ' q2,9 -1,16 l3,-1 l1,4 q3,-9 0,-19 Z" fill="' + P.leather[0] + '" stroke="' + P.leather[2] + '" stroke-width=".5"><animateTransform attributeName="transform" type="rotate" values="0 ' + F(bx) + ' ' + F(by) + ';-6 ' + F(bx) + ' ' + F(by) + ';0 ' + F(bx) + ' ' + F(by) + '" dur="' + F(2.2 + RS()) + 's" repeatCount="indefinite"/></path>'; }
    return s;
  };
  // a shaded metal ball
  o.sphere = function (cx, cy, r, fill) { var cd = 'M' + F(cx - r) + ',' + F(cy) + ' a' + F(r) + ',' + F(r) + ' 0 1,0 ' + F(r * 2) + ',0 a' + F(r) + ',' + F(r) + ' 0 1,0 ' + F(-r * 2) + ',0 Z'; return '<circle cx="' + F(cx) + '" cy="' + F(cy) + '" r="' + F(r) + '" fill="' + (fill || U('S')) + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".8"/>' + (r > 9 ? '<g clip-path="url(#' + id + 'sp' + (++o.n) + ')"><clipPath id="' + id + 'sp' + o.n + '"><path d="' + cd + '"/></clipPath>' + o.tex(cd) + '</g>' : '') + (r > 9 ? '<path d="M' + F(cx - r * .97) + ',' + F(cy + r * .12) + ' Q' + F(cx) + ',' + F(cy - r * .08) + ' ' + F(cx + r * .97) + ',' + F(cy + r * .12) + ' A' + F(r) + ',' + F(r) + ' 0 0,1 ' + F(cx - r * .97) + ',' + F(cy + r * .12) + ' Z" fill="#000" opacity=".3"/><ellipse cx="' + F(cx - r * .38) + '" cy="' + F(cy - r * .42) + '" rx="' + F(r * .16) + '" ry="' + F(r * .1) + '" transform="rotate(-35 ' + F(cx - r * .38) + ' ' + F(cy - r * .42) + ')" fill="#fff" opacity=".9"/>' : '') + '<path d="M' + F(cx + r * .2) + ',' + F(cy + r * .95) + ' A' + F(r * .95) + ',' + F(r * .95) + ' 0 0,0 ' + F(cx + r * .95) + ',' + F(cy + r * .2) + '" fill="none" stroke="' + M[0] + '" stroke-width="' + F(r * .08) + '" opacity=".35"/><ellipse cx="' + F(cx - r * .38) + '" cy="' + F(cy - r * .4) + '" rx="' + F(r * .28) + '" ry="' + F(r * .18) + '" fill="#fff" opacity=".55" transform="rotate(-35 ' + F(cx - r * .38) + ' ' + F(cy - r * .4) + ')"/>'; };
  // a cone spike out of a ball: lit half and shadow half
  o.spike = function (cx, cy, r, a, len, bw) {
    var dx = Math.cos(a), dy = Math.sin(a), px = -dy, py = dx, bx = cx + dx * (r - 2), by = cy + dy * (r - 2), tx = cx + dx * (r + len), ty = cy + dy * (r + len);
    var lit = (px * -1 + py * -1) > 0 ? 1 : -1;
    return '<path d="M' + F(bx + px * bw) + ',' + F(by + py * bw) + ' L' + F(tx) + ',' + F(ty) + ' L' + F(bx) + ',' + F(by) + ' Z" fill="' + (lit > 0 ? M[0] : M[2]) + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".5"/><path d="M' + F(bx - px * bw) + ',' + F(by - py * bw) + ' L' + F(tx) + ',' + F(ty) + ' L' + F(bx) + ',' + F(by) + ' Z" fill="' + (lit > 0 ? M[2] : M[1]) + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".5"/>';
  };
  // a blade: shadowed right half, lit left half, a ridge and bright edges
  o.blade = function (d, ridge, axisX) { axisX = axisX || 100; var sc = ''; for (var k = 0; k < 7; k++) { var y = 30 + RS() * 120, x = 92 + RS() * 16, l = 3 + RS() * 7, a = (RS() - .5) * 1.2; sc += '<line x1="' + F(x) + '" y1="' + F(y) + '" x2="' + F(x + Math.sin(a) * l) + '" y2="' + F(y + Math.cos(a) * l) + '" stroke="' + (k % 2 ? '#fff' : '#000') + '" stroke-width=".35" opacity=".35"/>'; } return '<path d="' + d + '" fill="' + U('env') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".9"/><path d="' + d + '" fill="' + U('mL') + '" opacity=".45" clip-path="url(#' + id + 'cl)"/><g clip-path="url(#' + id + 'bl' + (++o.n) + ')"><clipPath id="' + id + 'bl' + o.n + '"><path d="' + d + '"/></clipPath><rect x="' + F(axisX) + '" y="0" width="120" height="240" fill="#000" opacity=".28"/><path d="' + d + '" fill="none" stroke="#000" stroke-width="7" opacity=".22"/><path d="' + d + '" fill="none" stroke="#fff" stroke-width="4.2" opacity=".32"/><path d="' + d + '" fill="none" stroke="#fff" stroke-width="1.2" opacity=".55"/>' + o.tex(d, ridge) + sc + '</g>' + (ridge ? '<path d="' + ridge + '" fill="none" stroke="#fff" stroke-width=".9" opacity=".6"/>' : '') + '<path d="' + d + '" fill="none" stroke="' + M[0] + '" stroke-width=".7" opacity=".55" transform="translate(.6,0)"/>'; };
  // a faceted gem
  o.gem = function (x, y, r) {
    var s = '<circle cx="' + F(x) + '" cy="' + F(y) + '" r="' + F(r + 1.2) + '" fill="' + U('A') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".6"/><circle cx="' + F(x) + '" cy="' + F(y) + '" r="' + F(r) + '" fill="' + U('e') + '"/>';
    for (var k = 0; k < 8; k++) { var a1 = k * Math.PI / 4, a2 = a1 + Math.PI / 4; s += '<path d="M' + F(x) + ',' + F(y) + ' L' + F(x + Math.cos(a1) * r) + ',' + F(y + Math.sin(a1) * r) + ' L' + F(x + Math.cos(a2) * r) + ',' + F(y + Math.sin(a2) * r) + ' Z" fill="' + (k % 2 ? '#fff' : '#000') + '" opacity="' + (k % 2 ? .1 : .14) + '"/>'; }
    return s + '<circle cx="' + F(x - r * .35) + '" cy="' + F(y - r * .35) + '" r="' + F(r * .28) + '" fill="#fff" opacity=".85"/>';
  };
  // a box shaded as a 3D block (hammer heads)
  o.block = function (x, y, w, h, dep) { return '<path d="M' + F(x) + ',' + F(y) + ' l' + F(dep) + ',' + F(-dep) + ' h' + F(w) + ' l' + F(-dep) + ',' + F(dep) + ' Z" fill="' + M[0] + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".7"/><path d="M' + F(x + w) + ',' + F(y) + ' l' + F(dep) + ',' + F(-dep) + ' v' + F(h) + ' l' + F(-dep) + ',' + F(dep) + ' Z" fill="' + M[2] + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".7"/><rect x="' + F(x) + '" y="' + F(y) + '" width="' + F(w) + '" height="' + F(h) + '" fill="' + U('m') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".8"/>'; };
  // little filigree curls in the accent colour
  o.curl = function (x, y, s, flip) { var f = flip ? -1 : 1; return '<path d="M' + F(x) + ',' + F(y) + ' q' + F(8 * s * f) + ',' + F(-2 * s) + ' ' + F(9 * s * f) + ',' + F(-9 * s) + ' q' + F(-1 * s * f) + ',' + F(-5 * s) + ' ' + F(-5 * s * f) + ',' + F(-4 * s) + ' q' + F(-3 * s * f) + ',' + F(2 * s) + ' ' + F(-1 * s * f) + ',' + F(4 * s) + '" fill="none" stroke="' + P.accent + '" stroke-width="' + F(1.3 * s) + '" stroke-linecap="round"/>'; };
  return o;
}

function iartShape(kind, P) {
  var RS = P.RS, M = P.M, accent = P.accent, c1 = P.c1, c2 = P.c2, fr = P.fr, F = iartF, Q = iartParts(P), g = '', spots = [], axis, core, strike, v;
  var U = function (n) { return 'url(#' + P.id + n + ')'; };
  var V = function (n) { var r = Math.floor(RS() * n); return P.wv != null ? P.wv : r; };
  var metalHaft = RS() > .45, haft = metalHaft ? U('h') : U('w');
  var pommel = function (cx, y) { var pv = Math.floor(RS() * 4); if (pv === 1) return Q.band(cx - 5, y, 10, 3) + '<path d="M' + (cx - 5) + ',' + (y + 3) + ' L' + cx + ',' + (y + 14) + ' L' + (cx + 5) + ',' + (y + 3) + ' Z" fill="' + U('A') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".6"/>'; if (pv === 2) return Q.band(cx - 5, y, 10, 3) + Q.sphere(cx, y + 9, 6.5, U('As')); if (pv === 3) return Q.collar(cx, y, 9, 13, 6) + Q.gem(cx, y + 11, 4.5); return Q.band(cx - 5, y, 10, 3) + Q.band(cx - 6, y + 4, 12, 3) + '<path d="M' + (cx - 5) + ',' + (y + 7) + ' Q' + cx + ',' + (y + 18) + ' ' + (cx + 5) + ',' + (y + 7) + ' Z" fill="' + U('A') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".6"/>'; };
  var stroke = '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".8"';
  if (kind === 'club') {
    v = V(2);
    var cd2 = v ? 'M93,222 L86,152 Q68,74 74,32 Q100,4 126,32 Q132,74 114,152 L107,222 Z' : 'M95,220 L91,156 Q82,86 85,44 Q100,22 115,44 Q118,86 109,156 L105,220 Z';
    g += '<path d="' + cd2 + '" fill="' + U('w') + stroke + '/>' + Q.texIn(cd2, 'M100,40 L100,200');
    for (var kn2 = 0; kn2 < 4; kn2++) g += '<ellipse cx="' + F(92 + RS() * 16) + '" cy="' + F(50 + kn2 * 30 + RS() * 10) + '" rx="3" ry="4.5" fill="#3f2a1a" opacity=".75"/>';
    if (v) { g += Q.band(76, 46, 48, 6) + Q.band(80, 96, 40, 6); for (var st2 = 0; st2 < 9; st2++) g += Q.spike(100, 70, 20, -Math.PI / 2 + (st2 - 4) * .62, 9, 3.6); }
    else g += Q.band(88, 132, 24, 4);
    g += Q.wrap(93, 176, 14, 36, 1) + (fr >= .45 ? Q.gem(100, 70, 5) : '');
    axis = [[100, 30], [100, 200]]; core = [100, 70]; strike = [100, 40]; spots.push([100, 100], [100, 130]);
  } else if (kind === 'qstaff') {
    g += Q.cyl(95, 10, 10, 220, haft === U('h') ? U('w') : haft) + Q.texIn('M95,10 h10 v220 h-10 Z', 'M100,20 L100,220');
    g += Q.collar(100, 4, 9, 13, 10) + Q.band(93, 16, 14, 4) + Q.collar(100, 222, 13, 9, 10) + Q.band(93, 214, 14, 4) + Q.wrap(94, 94, 12, 52, 1) + Q.band(93, 90, 14, 4) + Q.band(93, 146, 14, 4);
    if (fr >= .3) g += Q.gem(100, 120, fr >= .45 ? 5 : 3.6);
    axis = [[100, 8], [100, 232]]; core = [100, 120]; strike = [100, 20]; spots.push([100, 50], [100, 190]);
  } else if (kind === 'sickle') {
    var sk2 = 'M96,128 Q92,46 146,28 Q184,24 182,62 Q166,40 142,48 Q112,62 108,128 Z';
    g += Q.blade(sk2, '') + '<path d="M150,30 Q180,30 180,58" fill="none" stroke="#fff" stroke-width="1.4" opacity=".6"/>';
    g += Q.collar(102, 124, 12, 16, 8) + Q.wrap(95, 132, 14, 60, 1) + pommel(102, 194);
    if (fr >= .45) g += Q.gem(102, 128, 4);
    axis = [[102, 126], [118, 60], [160, 30], [180, 58]]; core = [102, 130]; strike = [150, 34]; spots.push([110, 90], [130, 50]);
  } else if (kind === 'whip') {
    var lash = 'M100,140 C100,92 164,104 154,62 C144,22 58,36 66,80 C72,112 134,112 124,146 C116,170 60,160 38,124';
    g += '<g><animateTransform attributeName="transform" type="rotate" values="0 100 142;3 100 142;0 100 142" dur="2.4s" repeatCount="indefinite"/><path d="' + lash + '" fill="none" stroke="#0c0a09" stroke-opacity=".6" stroke-width="7" stroke-linecap="round"/><path d="' + lash + '" fill="none" stroke="' + P.leather[1] + '" stroke-width="5" stroke-linecap="round"/><path d="' + lash + '" fill="none" stroke="' + P.leather[0] + '" stroke-width="1.6" stroke-dasharray="3 3" stroke-linecap="round"/><path d="M38,124 l-12,-8 l6,12 Z" fill="' + P.leather[2] + '"/></g>';
    g += Q.band(93, 138, 14, 6) + Q.wrap(94, 146, 12, 58, 1) + pommel(100, 206);
    if (fr >= .45) g += Q.gem(100, 141, 4);
    axis = [[100, 140], [154, 62], [66, 80], [124, 146], [38, 124]]; core = [100, 142]; strike = [38, 124]; spots.push([100, 170], [100, 190]);
  } else if (kind === 'flail') {
    g += Q.cyl(95, 104, 10, 92, haft) + Q.wrap(94, 146, 12, 40, 1) + pommel(100, 188) + Q.collar(100, 92, 8, 14, 12);
    g += '<g><animateTransform attributeName="transform" type="rotate" values="0 100 96;-7 100 96;0 100 96" dur="2.2s" repeatCount="indefinite"/>' + Q.chainLine(100, 94, 132, 56, 6);
    var fsp = []; for (var fa2 = 0; fa2 < 10; fa2++) fsp.push(fa2 * Math.PI / 5);
    fsp.forEach(function (an) { if (Math.sin(an) < 0) g += Q.spike(138, 40, 19, an, 12, 3.6); });
    g += Q.sphere(138, 40, 19); fsp.forEach(function (an) { if (Math.sin(an) >= 0) g += Q.spike(138, 40, 19, an, 12, 3.6); });
    g += '</g>' + (fr >= .45 ? Q.gem(100, 100, 4) : '');
    axis = [[100, 96], [138, 40]]; core = [138, 40]; strike = [138, 40]; spots.push([100, 130], [100, 160]);
  } else if (kind === 'pick') {
    g += Q.cyl(95, 44, 10, 150, haft) + Q.band(94, 110, 12, 3) + Q.wrap(94, 150, 12, 40, 1) + pommel(100, 192);
    g += Q.blade('M108,46 Q150,44 182,80 Q150,62 108,66 Z', '');
    g += '<path d="M150,50 Q170,58 180,76" fill="none" stroke="#fff" stroke-width="1.3" opacity=".55"/>' + Q.block(72, 48, 20, 16, 3);
    g += '<rect x="90" y="38" width="20" height="38" rx="3" fill="' + U('Av') + stroke + '/>' + Q.band(89, 36, 22, 4) + Q.band(89, 74, 22, 4) + (fr >= .45 ? Q.gem(100, 56, 4.5) : Q.sphere(100, 56, 3, U('As')));
    axis = [[100, 56], [180, 78]]; core = [100, 56]; strike = [176, 76]; spots.push([140, 58], [100, 120]);
  } else if (kind === 'javelin') {
    g += Q.cyl(97, 54, 6, 170, haft) + Q.wrap(96, 118, 8, 26, 0) + '<path d="M97,224 L100,234 L103,224 Z" fill="' + M[1] + '"/>';
    g += Q.blade('M100,6 Q107,30 103,58 L97,58 Q93,30 100,6 Z', 'M100,12 L100,52') + Q.collar(100, 54, 6, 10, 8);
    g += '<path d="M97,200 l-10,14 l10,-4 Z M103,200 l10,14 l-10,-4 Z" fill="' + c1 + '" opacity=".85"/>' + (fr >= .45 ? Q.gem(100, 62, 3) : '');
    axis = [[100, 8], [100, 56]]; core = [100, 62]; strike = [100, 30]; spots.push([100, 130], [100, 170]);
  } else if (kind === 'pike') {
    g += Q.cyl(96, 40, 8, 188, haft) + Q.band(95, 130, 10, 3) + Q.wrap(95, 150, 10, 40, 0) + '<path d="M96,228 L100,238 L104,228 Z" fill="' + M[1] + '"/>';
    g += Q.blade('M100,2 L108,24 L100,44 L92,24 Z', 'M100,6 L100,40') + Q.collar(100, 40, 6, 10, 10) + '<path d="M97,48 V84 M103,48 V84" stroke="' + U('Av') + '" stroke-width="2"/>' + (fr >= .45 ? Q.gem(100, 46, 3) : '');
    axis = [[100, 4], [100, 42]]; core = [100, 48]; strike = [100, 20]; spots.push([100, 100], [100, 170]);
  } else if (kind === 'lance') {
    var ln = 'M100,4 L116,150 L84,150 Z';
    g += '<path d="' + ln + '" fill="' + U('m') + stroke + '/><clipPath id="' + P.id + 'lnc"><path d="' + ln + '"/></clipPath><g clip-path="url(#' + P.id + 'lnc)">';
    for (var lz = 0; lz < 9; lz++) g += '<path d="M70,' + (lz * 18 + 10) + ' L130,' + (lz * 18 - 8) + ' L130,' + (lz * 18 + 1) + ' L70,' + (lz * 18 + 19) + ' Z" fill="' + c1 + '" opacity=".55"/>';
    g += '</g><path d="M100,6 L100,148" stroke="#fff" stroke-width="1.2" opacity=".4"/>';
    g += '<path d="M66,150 Q100,134 134,150 L120,172 Q100,164 80,172 Z" fill="' + U('Av') + stroke + '/>' + Q.wrap(94, 172, 12, 40, 1) + Q.band(93, 212, 14, 6);
    if (fr >= .45) g += Q.gem(100, 152, 5);
    axis = [[100, 8], [100, 148]]; core = [100, 154]; strike = [100, 40]; spots.push([100, 100], [100, 190]);
  } else if (kind === 'sling') {
    g += '<g><animateTransform attributeName="transform" type="rotate" values="0 100 24;4 100 24;0 100 24;-4 100 24;0 100 24" dur="3s" repeatCount="indefinite"/>';
    g += '<path d="M94,30 Q68,100 80,166 M106,30 Q132,100 120,166" fill="none" stroke="#0c0a09" stroke-opacity=".6" stroke-width="4"/><path d="M94,30 Q68,100 80,166 M106,30 Q132,100 120,166" fill="none" stroke="' + P.leather[0] + '" stroke-width="2.4"/>';
    g += '<path d="M74,164 Q100,196 126,164 Q100,176 74,164 Z" fill="' + P.leather[1] + stroke + '/>' + Q.sphere(100, 164, 10, U('mD')) + '<path d="M74,164 Q100,196 126,164" fill="none" stroke="' + P.leather[2] + '" stroke-width="2"/></g>';
    g += '<circle cx="100" cy="22" r="9" fill="none" stroke="#0c0a09" stroke-opacity=".6" stroke-width="5"/><circle cx="100" cy="22" r="9" fill="none" stroke="' + P.leather[1] + '" stroke-width="3"/>' + (fr >= .45 ? Q.gem(100, 164, 4) : '');
    axis = [[100, 24], [100, 166]]; core = [100, 164]; strike = [100, 164]; spots.push([82, 100], [118, 100]);
  } else if (kind === 'dart') {
    [[76, 150, -16], [124, 150, 16], [100, 138, 0]].forEach(function (dp) {
      g += iartAt(dp[0], dp[1], Q.cyl(-2.5, -42, 5, 64, haft) + '<path d="M0,-78 L4,-44 L-4,-44 Z" fill="' + U('m') + stroke + '/>' + Q.band(-4, -46, 8, 4) + '<path d="M-2,14 L-12,34 L-2,28 Z M2,14 L12,34 L2,28 Z" fill="' + c1 + stroke + '/><path d="M0,12 L0,34" stroke="' + c2 + '" stroke-width="2"/>', ' rotate(' + dp[2] + ')');
    });
    if (fr >= .45) g += Q.gem(100, 96, 3.4);
    axis = [[100, 60], [100, 172]]; core = [100, 96]; strike = [100, 62]; spots.push([76, 140], [124, 140]);
  } else if (kind === 'blowgun') {
    g += '<g transform="rotate(-28 100 120)">' + Q.cyl(95, 6, 10, 228, haft) + Q.collar(100, 0, 10, 14, 10) + Q.band(93, 60, 14, 5) + Q.band(93, 170, 14, 5) + Q.wrap(94, 120, 12, 36, 1) + '<rect x="93" y="226" width="14" height="10" rx="4" fill="' + U('Av') + stroke + '/></g>';
    g += iartAt(150, 170, Q.cyl(-1.2, -30, 2.4, 40, U('w')) + '<path d="M0,-38 L2,-30 L-2,-30 Z" fill="' + M[1] + '"/><circle cy="12" r="5" fill="' + c1 + '" opacity=".85"/>', ' rotate(12)');
    if (fr >= .45) g += Q.gem(100, 120, 3.6);
    axis = [[47, 21], [156, 222]]; core = [100, 120]; strike = [48, 22]; spots.push([72, 70], [128, 170]);
  } else if (kind === 'gun') {
    v = V(2);
    if (v === 1) {
      g += '<path d="M118,72 L168,72 Q176,88 162,104 Q168,150 178,192 Q162,212 140,200 Q136,152 120,106 Z" fill="' + U('w') + stroke + '/>';
      g += '<rect x="30" y="78" width="96" height="16" rx="3" fill="' + U('m') + stroke + '/>' + Q.band(28, 76, 8, 20) + Q.band(78, 77, 6, 18) + Q.band(116, 74, 10, 24);
      g += '<path d="M126,72 Q122,54 134,52 L138,58 Q130,60 132,72 Z" fill="' + U('mD') + stroke + '/><path d="M130,104 Q132,130 150,124" fill="none" stroke="' + U('Av') + '" stroke-width="3"/><path d="M138,104 L140,118" stroke="' + M[2] + '" stroke-width="2.4"/>' + Q.sphere(160, 196, 6, U('As'));
      if (fr >= .45) g += Q.gem(150, 150, 4);
      axis = [[32, 86], [124, 86]]; core = [140, 90]; strike = [34, 86]; spots.push([150, 150], [80, 86]);
    } else {
      g += Q.cyl(96, 6, 8, 140, U('m')) + Q.band(94, 6, 12, 6) + Q.band(95, 60, 10, 4) + Q.band(95, 100, 10, 4);
      g += '<path d="M92,112 L108,112 L112,164 Q128,196 132,228 L96,228 Q98,196 90,166 Z" fill="' + U('w') + stroke + '/>';
      g += '<rect x="104" y="128" width="14" height="22" rx="2" fill="' + U('mD') + stroke + '/><path d="M114,128 Q126,118 122,108 L116,112 Q118,120 110,128 Z" fill="' + U('mD') + stroke + '/><path d="M92,160 Q78,166 86,180" fill="none" stroke="' + U('Av') + '" stroke-width="3"/>' + Q.band(94, 220, 38, 7);
      if (fr >= .45) g += Q.gem(110, 196, 4);
      axis = [[100, 8], [100, 140]]; core = [110, 140]; strike = [100, 10]; spots.push([110, 190], [100, 60]);
    }
  } else if (kind === 'amulet') {
    g += Q.chainLine(48, 6, 100, 100, 14) + Q.chainLine(152, 6, 100, 100, 14) + Q.band(94, 98, 12, 8);
    var am = Math.floor(RS() * 3);
    if (am === 1) { for (var ar = 0; ar < 8; ar++) g += Q.spike(100, 150, 36, ar * Math.PI / 4, 14, 8); }
    else if (am === 2) g += '<path d="M100,104 L140,150 L100,204 L60,150 Z" fill="' + U('Av') + stroke + '/>';
    g += '<circle cx="100" cy="150" r="40" fill="' + U('Av') + stroke + '/><circle cx="100" cy="150" r="32" fill="' + U('mD') + '" opacity=".6"/>';
    for (var ae = 0; ae < 8; ae++) { var aa = ae * Math.PI / 4; g += '<text x="' + F(100 + Math.cos(aa) * 26) + '" y="' + F(153 + Math.sin(aa) * 26) + '" font-size="7" text-anchor="middle" fill="#fde68a" opacity=".85">' + IART_RUNES[(ae * 5) % IART_RUNES.length] + '</text>'; }
    g += Q.gem(100, 150, 16);
    axis = [[60, 150], [100, 110], [140, 150], [100, 190], [60, 150]]; core = [100, 150]; strike = core; spots.push([74, 60], [126, 60]);
  } else if (kind === 'crystal') {
    g += '<ellipse cx="100" cy="214" rx="60" ry="14" fill="#44403c" stroke="#0c0a09" stroke-opacity=".6"/>';
    [[60, 214, 10, 48], [82, 214, 9, 34], [128, 214, 10, 52], [146, 214, 8, 30]].forEach(function (c) { g += '<path d="M' + (c[0] - c[2]) + ',' + c[1] + ' L' + c[0] + ',' + (c[1] - c[3]) + ' L' + (c[0] + c[2]) + ',' + c[1] + ' Z" fill="' + U('e') + stroke + '/><path d="M' + c[0] + ',' + (c[1] - c[3]) + ' L' + (c[0] + c[2]) + ',' + c[1] + '" stroke="#fff" opacity=".5"/>'; });
    g += '<g>' + iartBob(-6, 3) + '<path d="M100,16 L128,84 L100,164 L72,84 Z" fill="' + U('e') + stroke + '/><path d="M100,16 L100,164 M72,84 L128,84" stroke="#fff" stroke-width="1" opacity=".45"/><path d="M100,16 L86,84 L100,164" fill="#fff" opacity=".18"/></g>';
    axis = [[100, 16], [128, 84], [100, 164], [72, 84], [100, 16]]; core = [100, 84]; strike = core; spots.push([60, 190], [128, 186]);
  } else if (kind === 'rod') {
    g += Q.cyl(96, 84, 8, 132, U('h')) + Q.band(94, 120, 12, 4) + Q.wrap(95, 160, 10, 40, 0) + pommel(100, 214);
    for (var rf = 0; rf < 7; rf++) { var xo2 = -24 + rf * 8; g += '<path d="M' + (100 + xo2 * .4) + ',28 L' + (100 + xo2) + ',44 L' + (100 + xo2) + ',70 L' + (100 + xo2 * .4) + ',86 Z" fill="' + (xo2 < 0 ? M[0] : xo2 > 0 ? M[2] : M[1]) + stroke + '/>'; }
    g += '<path d="M82,30 L88,12 L94,26 L100,6 L106,26 L112,12 L118,30 Z" fill="' + U('Av') + stroke + '/>' + Q.gem(100, 56, fr >= .45 ? 9 : 7) + Q.collar(100, 84, 8, 16, 8);
    axis = [[100, 8], [100, 90]]; core = [100, 56]; strike = core; spots.push([100, 130], [100, 180]);
  } else if (kind === 'totem') {
    var tb = 'M72,40 H128 V224 H72 Z';
    g += Q.feather(64, 40, -40, 40, c1) + Q.feather(136, 40, 40, 40, c2);
    g += '<path d="' + tb + '" fill="' + U('w') + stroke + '/>' + Q.texIn(tb, 'M100,50 L100,214') + '<path d="M66,40 Q100,14 134,40 Z" fill="' + U('w') + stroke + '/>';
    for (var tf = 0; tf < 2; tf++) { var ty = 70 + tf * 86; g += '<path d="M72,' + (ty + 46) + ' H128" stroke="#3f2a1a" stroke-width="2"/><path d="M80,' + ty + ' q10,-8 18,0 M102,' + ty + ' q10,-8 18,0" fill="none" stroke="#3f2a1a" stroke-width="3"/><ellipse cx="89" cy="' + (ty + 8) + '" rx="5" ry="4" fill="' + c1 + '"><animate attributeName="opacity" values=".5;1;.5" dur="2.4s" repeatCount="indefinite"/></ellipse><ellipse cx="111" cy="' + (ty + 8) + '" rx="5" ry="4" fill="' + c1 + '"><animate attributeName="opacity" values=".5;1;.5" dur="2.4s" repeatCount="indefinite"/></ellipse><path d="M86,' + (ty + 26) + ' Q100,' + (ty + 36) + ' 114,' + (ty + 26) + '" fill="#1c1917" stroke="#3f2a1a"/><path d="M72,' + (ty + 18) + ' h8 M120,' + (ty + 18) + ' h8" stroke="' + c2 + '" stroke-width="3"/>'; }
    axis = [[72, 40], [128, 40], [128, 224], [72, 224], [72, 40]]; core = [100, 78]; strike = core; spots.push([100, 120], [100, 200]);
  } else if (kind === 'sword' || kind === 'dagger') {
    var SW = P.sw, dag = kind === 'dagger', top = F(dag ? 70 : 10 + RS() * 10), bw = F((dag ? 11 : 10) + RS() * 4), gy = SW && SW[4] ? 146 : dag ? 160 : 156, mid, d, tipx = 100, i;
    if (SW) { top = SW[0]; bw = SW[1]; } mid = F((top + gy) / 2);
    v = V(6);
    if (v === 1) d = 'M100,' + top + ' Q' + F(100 + bw * 1.9) + ',' + mid + ' ' + F(100 + bw * .7) + ',' + gy + ' L' + F(100 - bw * .7) + ',' + gy + ' Q' + F(100 - bw * 1.9) + ',' + mid + ' 100,' + top + ' Z';
    else if (v === 2) { tipx = 124; d = 'M' + F(100 - bw) + ',' + gy + ' C' + F(100 - bw) + ',' + mid + ' 104,' + F(top + 34) + ' 126,' + top + ' C' + F(122 + bw * .5) + ',' + F(top + 46) + ' ' + F(100 + bw * 1.5) + ',' + mid + ' ' + F(100 + bw) + ',' + gy + ' Z'; }
    else if (v === 3) { var Ls = [], Rr = [], n = 9; for (i = 0; i <= n; i++) { var y = F(top + 24 + (gy - top - 24) * i / n), w = bw * (.75 + .3 * Math.sin(i * 1.9)); Ls.push(F(100 - w) + ',' + y); Rr.unshift(F(100 + w) + ',' + y); } d = 'M100,' + top + ' L' + Ls.join(' L') + ' L' + Rr.join(' L') + ' Z'; }
    else if (v === 4) d = 'M' + F(100 - bw * 1.2) + ',' + gy + ' L' + F(100 - bw * 1.2) + ',' + F(top + 26) + ' Q' + F(100) + ',' + F(top + 6) + ' ' + F(100 + bw * 1.2) + ',' + top + ' L' + F(100 + bw * 1.2) + ',' + gy + ' Z';
    else if (v === 5) { var T = []; for (i = 0; i < 7; i++) { var yy = F(top + 30 + i * (gy - top - 40) / 7); T.push(F(100 + bw) + ',' + yy, F(100 + bw + 4) + ',' + F(yy + 5)); } d = 'M100,' + top + ' L' + F(100 + bw * .6) + ',' + F(top + 22) + ' L' + T.join(' L') + ' L' + F(100 + bw) + ',' + gy + ' L' + F(100 - bw) + ',' + gy + ' L' + F(100 - bw * .6) + ',' + F(top + 22) + ' Z'; }
    else d = 'M100,' + top + ' L' + F(100 + bw * .5) + ',' + F(top + 20) + ' L' + F(100 + bw * .9) + ',' + gy + ' L' + F(100 - bw * .9) + ',' + gy + ' L' + F(100 - bw * .5) + ',' + F(top + 20) + ' Z';
    g += Q.blade(d, v === 2 || v === 4 ? '' : 'M100,' + F(top + 8) + ' L100,' + (gy - 6));
    if (v !== 2 && v !== 4 && bw > 6) g += '<path d="M' + F(100 - 1.6) + ',' + F(top + 30) + ' L' + F(100 - 1.6) + ',' + (gy - 14) + ' Q100,' + (gy - 10) + ' ' + F(101.6) + ',' + (gy - 14) + ' L' + F(101.6) + ',' + F(top + 30) + ' Q100,' + F(top + 26) + ' ' + F(98.4) + ',' + F(top + 30) + ' Z" fill="' + M[2] + '" opacity=".55"/>'; // fuller
    g += Q.band(100 - bw - 1, gy - 6, bw * 2 + 2, 6); // ricasso
    var gl = F(24 + RS() * 18), gv = Math.floor(RS() * 4); if (SW) { gl = SW[2]; gv = SW[3]; }
    if (SW && SW[5]) g += '<path d="M' + F(100 - gl) + ',' + (gy + 10) + ' Q' + F(100 - gl - 4) + ',' + (gy + 40) + ' 100,' + (gy + 50) + '" fill="none" stroke="#0c0a09" stroke-opacity=".6" stroke-width="5"/><path d="M' + F(100 - gl) + ',' + (gy + 10) + ' Q' + F(100 - gl - 4) + ',' + (gy + 40) + ' 100,' + (gy + 50) + '" fill="none" stroke="' + U('Av') + '" stroke-width="3"/><ellipse cx="100" cy="' + (gy + 2) + '" rx="14" ry="5" fill="none" stroke="' + U('Av') + '" stroke-width="2.4"/>';
    if (gv === 1) g += '<path d="M' + F(100 - gl) + ',' + (gy - 12) + ' Q' + F(100 - gl * .5) + ',' + (gy + 6) + ' 100,' + gy + ' Q' + F(100 + gl * .5) + ',' + (gy + 6) + ' ' + F(100 + gl) + ',' + (gy - 12) + ' L' + F(100 + gl - 4) + ',' + (gy - 4) + ' Q100,' + (gy + 14) + ' ' + F(100 - gl + 4) + ',' + (gy - 4) + ' Z" fill="' + U('Av') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".8"/>';
    else if (gv === 2) g += '<rect x="' + F(100 - gl) + '" y="' + gy + '" width="' + F(gl * 2) + '" height="7" rx="3.5" fill="' + U('Av') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".8"/>' + Q.sphere(100 - gl, gy + 3.5, 4.4, U('As')) + Q.sphere(100 + gl, gy + 3.5, 4.4, U('As'));
    else if (gv === 3) g += '<path d="M' + F(100 - gl) + ',' + (gy + 14) + ' Q' + F(100 - gl * .7) + ',' + (gy - 2) + ' 100,' + gy + ' Q' + F(100 + gl * .7) + ',' + (gy - 2) + ' ' + F(100 + gl) + ',' + (gy + 14) + ' L' + F(100 + gl - 4) + ',' + (gy + 14) + ' Q100,' + (gy + 8) + ' ' + F(100 - gl + 4) + ',' + (gy + 14) + ' Z" fill="' + U('Av') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".8"/>';
    else g += '<path d="M' + F(100 - gl) + ',' + (gy + 2) + ' Q100,' + (gy - 6) + ' ' + F(100 + gl) + ',' + (gy + 2) + ' L' + F(100 + gl - 2) + ',' + (gy + 8) + ' Q100,' + (gy + 2) + ' ' + F(100 - gl + 2) + ',' + (gy + 8) + ' Z" fill="' + U('Av') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".8"/>';
    if (fr >= .45) g += Q.curl(100 - 8, gy + 4, .9, 1) + Q.curl(100 + 8, gy + 4, .9, 0);
    g += Q.gem(100, gy + 4, fr >= .45 ? 4.6 : 3.4);
    var gripL = dag ? 24 : SW && SW[4] ? 52 : 34; g += Q.wrap(93.5, gy + 10, 13, gripL, RS() > .5) + pommel(100, gy + gripL + 10);
    axis = [[tipx, top + 6], [100, gy - 4]]; core = [100, gy + 4]; strike = [(tipx + 100) / 2, mid];
    for (var r = 0; r < 4; r++) spots.push([100 + (tipx - 100) * (1 - (r + .5) / 4) * .7, top + 46 + r * (gy - top - 60) / 4]);
  } else if (kind === 'axe') {
    v = V(3);
    g += Q.cyl(95, 36, 10, 160, haft) + Q.band(94, 120, 12, 3) + Q.wrap(94, 160, 12, 34, 1) + pommel(100, 196);
    var hd;
    if (v === 1) hd = 'M104,44 Q150,30 162,80 Q150,128 104,122 Q118,84 104,44 Z M96,44 Q50,30 38,80 Q50,128 96,122 Q82,84 96,44 Z';
    else if (v === 2) hd = 'M104,48 L150,42 Q164,96 138,152 Q120,124 104,116 Z';
    else hd = 'M104,46 Q150,30 164,84 Q150,136 104,122 Q120,86 104,46 Z';
    g += Q.blade(hd, '', 300);
    g += '<path d="' + (v === 2 ? 'M150,46 Q162,96 140,148' : 'M152,46 Q166,84 152,124') + '" fill="none" stroke="#fff" stroke-width="1.6" opacity=".55"/>'; // honed edge
    if (v !== 1 && RS() > .4) g += '<path d="M96,62 L68,74 L96,90 Z" fill="' + M[1] + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".7"/><path d="M96,62 L68,74 L96,74 Z" fill="' + M[0] + '" opacity=".6"/>';
    g += '<rect x="92" y="56" width="16" height="54" rx="3" fill="' + U('Av') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".8"/>' + Q.band(91, 54, 18, 4) + Q.band(91, 108, 18, 4);
    if (fr >= .45) g += Q.gem(100, 83, 5); else g += Q.sphere(100, 83, 3, U('As'));
    axis = [[150, 50], [158, 84], [146, 118]]; core = [100, 83]; strike = [140, 84]; spots.push([132, 72], [136, 94], [126, 110]);
  } else if (kind === 'hammer' || kind === 'mace') {
    v = V(2);
    g += Q.cyl(95, 58, 10, 140, haft) + Q.band(94, 110, 12, 3) + Q.band(94, 140, 12, 3) + Q.wrap(94, 150, 12, 40, 1) + pommel(100, 190);
    if (kind === 'hammer') {
      if (v === 2) { g += Q.block(44, 20, 112, 60, 9) + Q.band(44, 32, 112, 6) + Q.band(44, 64, 112, 6) + '<path d="M58,28 v48 M142,28 v48" stroke="#0c0a09" stroke-opacity=".35" stroke-width="1.4"/>'; }
      else if (v === 1) g += Q.block(70, 38, 42, 34, 5) + '<path d="M112,42 L166,56 L112,68 Z" fill="' + M[2] + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".8"/><path d="M112,42 L166,56 L112,54 Z" fill="' + M[0] + '"/>' + Q.band(70, 50, 42, 5);
      else g += Q.block(58, 36, 82, 40, 6) + Q.band(58, 44, 82, 5) + Q.band(58, 62, 82, 5) + (fr >= .3 ? '<path d="M70,56 h20 M110,56 h20" stroke="#0c0a09" stroke-opacity=".6" stroke-width="1" opacity=".4"/>' : '');
      g += Q.collar(100, 76, 7, 16, 10);
      if (fr >= .45) g += Q.gem(100 + (v === 1 ? -9 : 0), 56, 6);
      axis = [[60, 56], [140, 56]]; core = [100, 56]; strike = [100, 38]; spots.push([80, 60], [120, 60]);
    } else {
      if (v === 1) { for (var a2 = 0; a2 < 7; a2++) { var xo = -30 + a2 * 10; g += '<path d="M' + (100 + xo * .45) + ',30 L' + (100 + xo) + ',44 L' + (100 + xo) + ',78 L' + (100 + xo * .45) + ',92 Z" fill="' + (xo < 0 ? M[0] : xo > 0 ? M[2] : M[1]) + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".7"/>'; } g += '<rect x="86" y="34" width="28" height="56" rx="8" fill="' + U('m') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".8"/>'; }
      else {
        var sp = [], ns = 11 + Math.floor(RS() * 4); for (var a = 0; a < ns; a++) sp.push(-Math.PI / 2 + (a - (ns - 1) / 2) * (2 * Math.PI / ns));
        sp.sort(function (x, y) { return Math.sin(x) - Math.sin(y); });
        sp.forEach(function (an) { if (Math.sin(an) < -.2) g += Q.spike(100, 60, 26, an, 18 + RS() * 10, 4.4); });
        g += Q.sphere(100, 60, 26);
        sp.forEach(function (an) { if (Math.sin(an) >= -.2) g += Q.spike(100, 60, 26, an, 16 + RS() * 10, 4.4); });
      }
      g += Q.collar(100, 84, 7, 22, 12) + (fr >= .3 ? Q.curl(92, 96, .8, 1) + Q.curl(108, 96, .8, 0) : '');
      if (fr >= .45) g += Q.gem(100, 90, 4);
      axis = [[100, 28], [100, 92]]; core = [100, 60]; strike = [100, 38]; spots.push([100, 106]);
    }
  } else if (kind === 'spear') {
    v = V(4);
    g += Q.cyl(96, 66, 8, 150, haft) + Q.band(95, 140, 10, 3) + Q.wrap(95, 150, 10, 30, 1) + pommel(100, 214);
    var hp;
    if (v === 1) hp = 'M100,4 L106,70 L94,70 Z M76,18 Q78,56 94,70 L94,62 Q86,48 84,22 Z M124,18 Q122,56 106,70 L106,62 Q114,48 116,22 Z';
    else if (v === 2) hp = 'M100,4 Q108,30 104,72 L96,72 Q92,30 100,4 Z M104,38 Q140,32 148,62 Q140,88 104,80 Z';
    else if (v === 3) hp = 'M98,74 Q88,40 114,4 Q132,40 106,74 Z';
    else hp = 'M100,4 Q120,40 105,72 L95,72 Q80,40 100,4 Z';
    g += Q.blade(hp, v === 0 ? 'M100,10 L100,66' : '');
    g += Q.collar(100, 68, 7, 14, 10) + Q.band(96, 78, 8, 3) + '<path d="M95,82 q-6,14 -3,30 M105,82 q6,14 3,30 M100,82 q0,16 0,28" stroke="' + c1 + '" stroke-width="2" fill="none" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="0 100 82;5 100 82;0 100 82" dur="2.6s" repeatCount="indefinite"/></path>' + (fr >= .45 ? Q.gem(100, 74, 3.6) : '');
    axis = [[100, 8], [100, 70]]; core = [100, 74]; strike = [100, 40]; spots.push([100, 120], [100, 132]);
  } else if (kind === 'bow') {
    v = V(2);
    var bp = v === 1 ? 'M70,14 Q96,24 106,60 Q120,120 106,180 Q96,216 70,226' : 'M84,14 Q176,120 84,226', sx = v === 1 ? 70 : 84, gx = v === 1 ? 106 : 122;
    g += '<path d="' + bp + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width="10" fill="none" stroke-linecap="round"/><path d="' + bp + '" stroke="' + U('w') + '" stroke-width="8" fill="none" stroke-linecap="round"/><path d="' + bp + '" stroke="#fff" stroke-width="1" fill="none" opacity=".3" transform="translate(-2,0)"/>';
    g += '<path d="' + bp + '" stroke="' + accent + '" stroke-width="2.4" fill="none" stroke-dasharray="3 26" stroke-linecap="round"/>';
    g += '<line x1="' + sx + '" y1="14" x2="' + sx + '" y2="226" stroke="#e7e5e4" stroke-width="1"/>' + Q.wrap(gx - 1, 100, 12, 40, 1) + (fr >= .45 ? Q.gem(gx + 5, 96, 4) : '');
    g += '<line x1="' + (sx - 20) + '" y1="120" x2="166" y2="120" stroke="#78350f" stroke-width="2.4"/><path d="M168,120 l-12,-5 l2,5 l-2,5 Z" fill="' + M[1] + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".6"/><path d="M' + (sx - 20) + ',120 l10,-6 l4,0 l-8,6 l8,6 l-4,0 Z" fill="' + c1 + '"/>';
    axis = v === 1 ? [[70, 14], [104, 60], [112, 120], [104, 180], [70, 226]] : [[84, 14], [118, 62], [130, 120], [118, 178], [84, 226]]; core = [gx + 5, 120]; strike = core; spots.push([gx - 14, 70], [gx - 14, 170]);
  } else if (kind === 'crossbow') {
    v = V(1);
    if (v === 1) g += '<path d="M10,96 Q100,30 190,96" stroke="#0c0a09" stroke-opacity=".6" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M10,96 Q100,30 190,96" stroke="' + U('mD') + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M88,10 Q100,-2 112,10 L108,24 H92 Z" fill="none" stroke="' + U('Av') + '" stroke-width="4"/>' + Q.sphere(100, 186, 13, U('mD')) + '<path d="M100,186 L130,206 M70,166 L100,186" stroke="' + U('Av') + '" stroke-width="4" stroke-linecap="round"/>' + Q.sphere(130, 206, 4, U('As')) + Q.sphere(70, 166, 4, U('As'));
    g += '<rect x="91" y="58" width="18" height="150" rx="5" fill="' + U('w') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".8"/>' + Q.band(90, 96, 20, 4) + Q.wrap(93, 150, 14, 36, 0) + pommel(100, 206);
    var arc = 'M28,86 Q100,' + F(36 + RS() * 12) + ' 172,86';
    g += '<path d="' + arc + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width="9" fill="none" stroke-linecap="round"/><path d="' + arc + '" stroke="' + U('m') + '" stroke-width="7" fill="none" stroke-linecap="round"/><line x1="30" y1="86" x2="100" y2="106" stroke="#e7e5e4"/><line x1="170" y1="86" x2="100" y2="106" stroke="#e7e5e4"/>';
    g += Q.cyl(96, 26, 8, 80, U('m')) + '<path d="M100,16 l-7,14 h14 Z" fill="' + M[1] + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".6"/>' + Q.gem(100, 70, fr >= .45 ? 5 : 3.5);
    axis = [[30, 86], [100, 56], [170, 86]]; core = [100, 90]; strike = [100, 70]; spots.push([100, 124]);
  } else if (kind === 'shield') {
    v = Math.floor(RS() * 3);
    var sh, bx, by;
    if (v === 1) { sh = 'M100,36 A84,84 0 1,1 99.9,36 Z'; bx = 100; by = 120; }
    else if (v === 2) { sh = 'M100,14 Q160,30 156,90 Q146,170 100,232 Q54,170 44,90 Q40,30 100,14 Z'; bx = 100; by = 86; }
    else { sh = 'M38,28 H162 V108 Q162,190 100,228 Q38,190 38,108 Z'; bx = 100; by = 104; }
    var TS = P.T || {}, sWood = TS.grain || /wood|root|oak/.test(P.text || ''), sHide = TS.hide;
    g += '<path d="' + sh + '" fill="' + (sWood ? U('w') : sHide ? U('L') : U('m')) + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width="1.2"/>';
    if (sWood) { g += '<clipPath id="' + P.id + 'shc"><path d="' + sh + '"/></clipPath><g clip-path="url(#' + P.id + 'shc)">'; for (var pk = 30; pk < 180; pk += 18) g += '<rect x="' + pk + '" y="0" width="18" height="240" fill="' + U('w') + '" filter="' + U('wg') + '" stroke="#2c1d10" stroke-width="1"/>'; g += '</g>'; }
    if (TS.scales) g += Q.fillIn(sh, 'sm', .9);
    g += '<path d="' + sh + '" fill="url(#' + P.id + 'gl)"/>' + Q.texIn(sh, 'M' + bx + ',' + (by - 60) + ' L' + bx + ',' + (by + 90));
    if (sHide) g += Q.stitches(sh, bx, by, .9);
    g += '<path d="' + sh + '" fill="none" stroke="' + U('Av') + '" stroke-width="7" transform="translate(' + F(bx * .06) + ',' + F(by * .06) + ') scale(.94)"/>';
    // the emblem follows the strongest essence
    var em = (P.ess || [])[0], ec = c1, EM = { flame: 'M0,-26 C10,-12 16,-2 10,10 C8,16 2,20 0,20 C-2,20 -8,16 -10,10 C-16,-2 -10,-12 -4,-18 C-4,-8 0,-6 2,-4 C4,-12 2,-20 0,-26 Z', frost: 'M0,-26 V26 M-22,-13 L22,13 M-22,13 L22,-13 M-5,-20 L0,-15 L5,-20 M-5,20 L0,15 L5,20', radiant: 'M0,-28 L5,-8 L24,-14 L10,0 L24,14 L5,8 L0,28 L-5,8 L-24,14 L-10,0 L-24,-14 L-5,-8 Z', shadow: 'M6,-24 A24,24 0 1,0 6,24 A18,18 0 1,1 6,-24 Z', storm: 'M6,-28 L-12,4 L0,4 L-6,28 L14,-6 L2,-6 Z', life: 'M0,24 C-22,8 -18,-18 0,-26 C18,-18 22,8 0,24 Z M0,24 V-18', void: 'M0,-22 A22,22 0 1,1 -0.1,-22 Z M0,-10 A10,10 0 1,0 0.1,-10 Z', beast: 'M-14,-22 Q-6,0 -16,22 M0,-26 Q8,0 -2,26 M14,-22 Q22,0 12,22', order: 'M0,-24 L21,12 L-21,12 Z M0,22 L-21,-12 L21,-12 Z', crown: 'M-20,12 L-20,-8 L-10,2 L0,-16 L10,2 L20,-8 L20,12 Z', death: 'M-14,-4 Q-14,-22 0,-22 Q14,-22 14,-4 Q14,6 6,8 L6,16 L-6,16 L-6,8 Q-14,6 -14,-4 Z' };
    if (em && EM[em]) { var stroked = /frost|beast/.test(em); g += '<g transform="translate(' + bx + ',' + (by + (v === 1 ? 0 : 34)) + ')"><path d="' + EM[em] + '" fill="' + (stroked ? 'none' : ec) + '" stroke="' + (stroked ? ec : '#0c0a09') + '" stroke-opacity="' + (stroked ? 1 : .5) + '" stroke-width="' + (stroked ? 4 : .8) + '" stroke-linecap="round" opacity=".9"/></g>'; }
    else if (RS() > .45) g += '<path d="M' + bx + ',' + (by - 60) + ' V' + (by + 100) + ' M' + (bx - 52) + ',' + by + ' H' + (bx + 52) + '" stroke="' + c1 + '" stroke-width="9" opacity=".8"/>';
    else g += '<path d="M' + (bx - 16) + ',' + (by + 30) + ' l16,-12 l16,12 l-16,32 Z" fill="' + c1 + '" opacity=".85" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".6"/>';
    if (TS.links) g += Q.chainLine(bx - 50, by - 50, bx + 50, by - 50, 16);
    if (TS.horn) g += Q.horn(bx - 46, by - 50, 0) + Q.horn(bx + 46, by - 50, 1);
    if (TS.feather) g += Q.feather(bx - 40, by + 70, 14, 34, c2) + Q.feather(bx + 40, by + 70, -14, 34, c2);
    if (TS.skull) g += Q.skull(bx, by - 40, .9);
    for (var q = 0; q < 10; q++) { var qa = q * Math.PI / 5; g += Q.sphere(bx + Math.cos(qa) * 64, by + Math.sin(qa) * 64 * (v === 1 ? 1 : .9), 2.2, U('As')); }
    g += Q.sphere(bx, by, 16, U('As')) + ((P.T || {}).heart ? Q.heartGlow(bx, by, fr >= .45 ? 8 : 6) : Q.gem(bx, by, fr >= .45 ? 7 : 4.5)) + ((P.T || {}).gears ? Q.gear(bx - 30, by, 6) + Q.gear(bx + 30, by, 6) : '') + ((P.T || {}).rivet ? Q.rivets([[bx - 20, by - 20], [bx + 20, by - 20], [bx - 20, by + 20], [bx + 20, by + 20]], 2.6) : '');
    core = [bx, by]; strike = core; axis = v === 1 ? [[40, 60], [160, 60], [160, 180], [40, 180], [40, 60]] : v === 2 ? [[100, 16], [154, 90], [100, 228], [46, 90], [100, 16]] : [[40, 30], [160, 30], [160, 110], [100, 224], [40, 110], [40, 30]]; spots.push([bx - 30, by - 34], [bx + 30, by - 34], [bx, by + 60]);
  } else if (kind === 'plate') {
    v = Math.floor(RS() * 3);
    var tt = P.text || '', TT = P.T || {};
    var sty = /pad|quilt/.test(tt) ? 'pad' : /stud/.test(tt) ? 'stud' : /leather/.test(tt) ? 'lea' : /hide/.test(tt) ? 'hide' : /chain ?shirt/.test(tt) ? 'cshirt' : /ring ?mail/.test(tt) ? 'ringm' : /chain/.test(tt) ? 'chain' : /scale/.test(tt) ? 'scale' : /splint/.test(tt) ? 'splint' : /half/.test(tt) ? 'half' : /breast/.test(tt) ? 'breast' : /plate/.test(tt) ? 'full' : TT.cloth ? 'pad' : TT.hide ? 'hide' : TT.scales ? 'scale' : ['breast', 'half', 'full'][v];
    var cshirt = sty === 'cshirt', ringm = sty === 'ringm'; if (cshirt) sty = 'chain';
    var soft = ringm || sty === 'pad' || sty === 'stud' || sty === 'lea' || sty === 'hide', metalB = !soft;
    var cu = cshirt ? 'M62,40 Q100,30 138,40 L146,74 Q146,130 142,172 L58,172 Q54,130 54,74 Z' : sty === 'chain' ? 'M60,40 Q100,28 140,40 L148,80 Q150,150 146,206 L54,206 Q50,150 52,80 Z' : soft ? 'M62,40 Q100,30 138,40 L146,80 Q142,150 134,200 H66 Q58,150 54,80 Z' : 'M60,40 Q100,26 140,40 L150,78 Q146,150 132,196 H68 Q54,150 50,78 Z';
    var bodyFill = soft ? (sty === 'pad' ? P.leather[0] : U('L')) : U('m');
    // shoulders first so the body sits over them
    if (sty === 'chain' && cshirt) g += '<path d="M62,40 Q46,44 40,64 L56,70 L54,62 Z M138,40 Q154,44 160,64 L144,70 L146,62 Z" fill="' + U('cm') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".8"/>';
    else if (sty === 'chain') g += '<path d="M60,40 Q36,48 26,96 L50,104 L52,80 Z M140,40 Q164,48 174,96 L150,104 L148,80 Z" fill="' + M[1] + '"/><path d="M60,40 Q36,48 26,96 L50,104 L52,80 Z M140,40 Q164,48 174,96 L150,104 L148,80 Z" fill="' + U('cm') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".8"/>';
    else if (soft) g += '<path d="M62,40 Q44,46 38,74 L56,80 L54,72 Z M138,40 Q156,46 162,74 L144,80 L146,72 Z" fill="' + bodyFill + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".8"/>';
    g += '<path d="' + cu + '" fill="' + bodyFill + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width="1.2"/>';
    if (sty === 'pad') g += Q.fillIn(cu, 'qt', .9) + Q.stitches(cu, 100, 120, .95);
    else if (sty === 'stud') g += Q.fillIn(cu, 'sd', 1) + Q.stitches(cu, 100, 120, .94);
    else if (sty === 'lea') g += '<path d="M70,60 Q100,74 130,60 M68,112 Q100,124 132,112" fill="none" stroke="' + P.leather[2] + '" stroke-width="1.6" opacity=".6"/>' + Q.stitches(cu, 100, 120, .94);
    else if (sty === 'hide') { g += Q.fillIn(cu, 'fu', .55) + Q.stitches(cu, 100, 120, .94); var fur = 'M58,42'; for (var fz = 0; fz <= 16; fz++) fur += ' L' + F(58 + fz * 5.25) + ',' + F(38 + (fz % 2 ? -7 : 2) + (fz > 4 && fz < 12 ? 6 : 0)); g += '<path d="' + fur + ' L142,50 Q100,58 58,50 Z" fill="#d6cfc2" stroke="#57534e" stroke-width=".6"/><path d="' + fur + '" fill="none" stroke="#fff" stroke-width=".6" opacity=".6"/>'; }
    else if (sty === 'chain') g += Q.fillIn(cu, 'cm', 1);
    else if (ringm) { g += '<clipPath id="' + P.id + 'rgc"><path d="' + cu + '"/></clipPath><g clip-path="url(#' + P.id + 'rgc)">'; for (var ry2 = 44; ry2 < 204; ry2 += 11) for (var rx3 = 56 + (ry2 % 22 ? 5 : 0); rx3 < 148; rx3 += 10) g += '<circle cx="' + rx3 + '" cy="' + ry2 + '" r="3.8" fill="none" stroke="' + M[1] + '" stroke-width="1.8"/><circle cx="' + rx3 + '" cy="' + (ry2 - .6) + '" r="3.8" fill="none" stroke="' + M[0] + '" stroke-width=".6"/>'; g += '</g>' + Q.stitches(cu, 100, 120, .94); }
    else if (sty === 'scale') g += '<path d="' + cu + '" fill="' + M[1] + '" opacity=".6"/>' + Q.fillIn(cu, 'sm', 1);
    else if (sty === 'splint') { g += '<clipPath id="' + P.id + 'spc"><path d="' + cu + '"/></clipPath><g clip-path="url(#' + P.id + 'spc)">'; for (var sx2 = 50; sx2 < 152; sx2 += 11) g += '<rect x="' + sx2 + '" y="34" width="9" height="170" rx="2" fill="' + U('mL') + '" stroke="#0c0a09" stroke-opacity=".5" stroke-width=".8"/>' + Q.sphere(sx2 + 4.5, 62, 1.4, U('As')) + Q.sphere(sx2 + 4.5, 150, 1.4, U('As')); g += '</g>'; }
    g += '<path d="' + cu + '" fill="url(#' + P.id + 'gl)"/>';
    // marks from the techniques, inside the body
    g += Q.texIn(cu, 'M100,52 L100,158');
    if (metalB && sty !== 'chain' && sty !== 'scale' && sty !== 'splint') for (var ri = 0; ri < 3; ri++) g += '<path d="M' + (58 + ri * 2) + ',' + (112 + ri * 18) + ' Q100,' + (124 + ri * 18) + ' ' + (142 - ri * 2) + ',' + (112 + ri * 18) + '" fill="none" stroke="#0c0a09" stroke-opacity=".6" stroke-width="1.2" opacity=".55"/><path d="M' + (58 + ri * 2) + ',' + (114 + ri * 18) + ' Q100,' + (126 + ri * 18) + ' ' + (142 - ri * 2) + ',' + (114 + ri * 18) + '" fill="none" stroke="#fff" stroke-width=".8" opacity=".35"/>';
    if (metalB && sty !== 'chain') g += '<line x1="100" y1="46" x2="100" y2="164" stroke="#fff" opacity=".35" stroke-width="1.6"/>';
    // plate shoulders, a gorget and faulds for the heavier suits
    if (sty === 'half' || sty === 'full' || (sty === 'scale' && v)) {
      g += '<path d="M60,40 Q34,46 28,82 L52,92 L50,78 Z M140,40 Q166,46 172,82 L148,92 L150,78 Z" fill="' + U('mD') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".9"/><path d="M60,40 Q40,46 34,70 L50,74 Z M140,40 Q160,46 166,70 L150,74 Z" fill="' + M[0] + '" opacity=".35"/>';
      g += '<path d="M34,72 Q30,86 30,96 L52,102 L52,92 Z M166,72 Q170,86 170,96 L148,102 L148,92 Z" fill="' + U('mD') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".8"/>';
    }
    if (sty === 'full') { g += '<path d="M76,40 Q100,22 124,40 L120,48 Q100,34 80,48 Z" fill="' + U('mL') + '" stroke="#0c0a09" stroke-opacity=".45" stroke-width=".8"/>'; for (var fa = 0; fa < 3; fa++) g += '<path d="M' + (68 + fa * 2) + ',' + (188 + fa * 10) + ' L' + (132 - fa * 2) + ',' + (188 + fa * 10) + ' L' + (130 - fa * 3) + ',' + (200 + fa * 10) + ' L' + (70 + fa * 3) + ',' + (200 + fa * 10) + ' Z" fill="' + U('mD') + '" stroke="#0c0a09" stroke-opacity=".45" stroke-width=".8"/>' + Q.sphere(73 + fa * 3, 194 + fa * 10, 1.4, U('As')) + Q.sphere(127 - fa * 3, 194 + fa * 10, 1.4, U('As')); }
    if (sty === 'breast') g += '<path d="M66,40 L60,26 L72,26 L78,38 Z M134,40 L140,26 L128,26 L122,38 Z" fill="' + P.leather[1] + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".6"/>' + Q.band(62, 26, 12, 3) + Q.band(126, 26, 12, 3);
    if (metalB && v === 1 && (sty === 'half' || sty === 'full')) g += '<path d="M34,62 L20,38 L42,56 Z M44,52 L40,26 L54,48 Z M166,62 L180,38 L158,56 Z M156,52 L160,26 L146,48 Z" fill="' + M[1] + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".6"/>';
    if (v === 2 && sty !== 'chain') g += '<path d="M82,178 L118,178 L114,234 L100,226 L86,234 Z" fill="' + c1 + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".6"/><path d="M82,178 L118,178 L117,186 L83,186 Z" fill="#000" opacity=".25"/>';
    if (sty === 'chain') { var hem = '', hy2 = cshirt ? 172 : 207; for (var hz = 0; hz < 15; hz++) hem += Q.sphere(57 + hz * 6.2, hy2 + (hz % 2) * 2, 1.6, U('As')); g += hem; }
    g += '<path d="M84,32 Q100,48 116,32" fill="none" stroke="' + (soft ? P.leather[2] : U('Av')) + '" stroke-width="4"/>';
    g += '<rect x="62" y="164" width="76" height="12" rx="3" fill="' + P.leather[1] + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".7"/>' + Q.band(93, 162, 14, 16);
    if (metalB) for (var rv = 0; rv < 6; rv++) g += Q.sphere([64, 136, 60, 140, 70, 130][rv], [52, 52, 90, 90, 150, 150][rv], 2.2, U('As'));
    // how it was joined
    if (TT.rivet) g += Q.rivets([[58, 70], [56, 100], [58, 130], [62, 156], [142, 70], [144, 100], [142, 130], [138, 156], [76, 170], [124, 170]], 2.4);
    if (TT.stitch && metalB) g += '<path d="M60,58 Q56,120 66,186 M140,58 Q144,120 134,186" fill="none" stroke="' + P.leather[0] + '" stroke-width="2.2" stroke-dasharray="4 3"/>';
    if (TT.links && sty !== 'chain') g += Q.chainLine(66, 196, 134, 196, 14);
    // what sits at its heart
    if (TT.heart) g += Q.heartGlow(100, 92, fr >= .45 ? 9 : 7); else g += Q.gem(100, 92, fr >= .45 ? 8 : 5);
    if (TT.gems) g += Q.gem(78, 170, 3.2) + Q.gem(122, 170, 3.2);
    if (TT.gears) g += Q.gear(82, 92, 6) + Q.gear(118, 92, 6);
    if (TT.horn) g += Q.horn(40, 50, 0) + Q.horn(160, 50, 1);
    if (TT.feather) g += Q.feather(30, 92, 18, 30, c1) + Q.feather(170, 92, -18, 30, c1);
    if (TT.skull) g += Q.skull(100, 140, .9);
    core = [100, 92]; axis = [[56, 46], [100, 34], [144, 46], [138, 190], [62, 190], [56, 46]]; strike = [100, 120]; spots.push([80, 120], [120, 120], [100, 140]);
  } else if (kind === 'orb') {
    v = Math.floor(RS() * 2);
    if (v === 1) g += '<path d="M64,224 L82,170 M136,224 L118,170 M100,224 L100,172 M60,224 H140" stroke="#0c0a09" stroke-opacity=".6" stroke-width="8" stroke-linecap="round"/><path d="M64,224 L82,170 M136,224 L118,170 M100,224 L100,172 M60,224 H140" stroke="' + U('Av') + '" stroke-width="6" stroke-linecap="round"/><path d="M68,150 Q58,170 82,172 M132,150 Q142,170 118,172" stroke="' + U('Av') + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    else g += '<path d="M70,190 Q100,160 130,190 L140,222 H60 Z" fill="' + U('Av') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".8"/>' + Q.band(62, 216, 76, 6);
    g += '<circle cx="100" cy="110" r="58" fill="' + U('e') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width="1"/><circle cx="100" cy="110" r="58" fill="url(#' + P.id + 'gl)"/>';
    g += '<path d="M60,110 Q100,70 140,110 Q100,150 60,110" fill="none" stroke="' + P.c2 + '" stroke-width="2" opacity=".7">' + iartSpin(100, 110, 14) + '</path><ellipse cx="78" cy="84" rx="16" ry="9" fill="#fff" opacity=".45" transform="rotate(-35 78 84)"/>';
    var TO = P.T || {};
    if (TO.crystal) for (var fc = 0; fc < 6; fc++) { var fa1 = fc * 1.05 + RS(); g += '<path d="M100,110 L' + F(100 + Math.cos(fa1) * 56) + ',' + F(110 + Math.sin(fa1) * 56) + '" stroke="#fff" stroke-width=".8" opacity=".35"/>'; }
    if (TO.speck) for (var sk = 0; sk < 22; sk++) g += '<circle cx="' + F(100 + (RS() - .5) * 90) + '" cy="' + F(110 + (RS() - .5) * 90) + '" r="' + F(.5 + RS()) + '" fill="#fff" opacity=".8"><animate attributeName="opacity" values=".2;1;.2" dur="' + F(2 + RS() * 3) + 's" repeatCount="indefinite"/></circle>';
    if (TO.wire || TO.inlay) { var wc = TO.inlay ? U('A') : '#c27c3e'; g += '<ellipse cx="100" cy="110" rx="60" ry="22" fill="none" stroke="' + wc + '" stroke-width="2.4"/><ellipse cx="100" cy="110" rx="22" ry="60" fill="none" stroke="' + wc + '" stroke-width="2.4"/><ellipse cx="100" cy="110" rx="44" ry="60" fill="none" stroke="' + wc + '" stroke-width="1.4" opacity=".8"/>'; }
    if (TO.links) g += Q.chainLine(44, 90, 156, 130, 22);
    if (TO.vine) g += '<path d="M62,190 Q40,150 52,120 Q60,90 80,70 M138,190 Q160,150 148,120 Q140,90 120,70" fill="none" stroke="#365314" stroke-width="2.4"/>' + [[50, 140], [58, 104], [150, 140], [142, 104]].map(function (p, j) { return '<path d="M' + p[0] + ',' + p[1] + ' q' + (j < 2 ? -8 : 8) + ',-6 ' + (j < 2 ? -13 : 13) + ',1 q' + (j < 2 ? 6 : -6) + ',5 ' + (j < 2 ? 13 : -13) + ',-1 Z" fill="#4d7c0f"/>'; }).join('');
    if (TO.gears) g += Q.gear(64, 184, 8) + Q.gear(136, 184, 8);
    if (TO.skull) g += Q.skull(100, 196, 1.1);
    if (TO.feather) g += Q.feather(56, 176, 30, 34, c2) + Q.feather(144, 176, -30, 34, c2);
    if (TO.engrave) for (var oe = 0; oe < 10; oe++) { var oa = oe * Math.PI / 5; g += '<text x="' + F(100 + Math.cos(oa) * 50) + '" y="' + F(113 + Math.sin(oa) * 50) + '" font-size="8" text-anchor="middle" fill="' + P.c2 + '" opacity=".8">' + IART_RUNES[Math.floor(RS() * IART_RUNES.length)] + '</text>'; }
    core = [100, 110]; axis = [[50, 110], [100, 54], [150, 110], [100, 166], [50, 110]]; strike = core; spots.push([100, 206]);
  } else if (kind === 'tome') {
    v = Math.floor(RS() * 2);
    g += '<rect x="46" y="30" width="112" height="170" rx="6" fill="' + P.leather[1] + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width="1"/><rect x="46" y="30" width="112" height="170" rx="6" fill="url(#' + P.id + 'gl)"/><rect x="152" y="36" width="14" height="158" fill="#f5f5f4" stroke="#a8a29e" stroke-width=".6"/>';
    for (var pl = 0; pl < 6; pl++) g += '<line x1="153" y1="' + (40 + pl * 26) + '" x2="165" y2="' + (40 + pl * 26) + '" stroke="#d6d3d1" stroke-width=".6"/>';
    var cov = 'M52,30 H158 V200 H52 Z', TB = P.T || {};
    if (TB.scales) g += Q.fillIn(cov, 'sm', .8); if (TB.bone) g += '<path d="' + cov + '" fill="' + U('bo') + '" opacity=".7"/>' + Q.fillIn(cov, 'bn', .6);
    if (TB.hide || TB.feather) g += Q.fillIn(cov, 'fu', .35);
    g += Q.texIn(cov, 'M102,50 L102,180') + Q.stitches(cov, 104, 115, .94);
    g += '<rect x="58" y="44" width="88" height="142" rx="4" fill="none" stroke="' + U('Av') + '" stroke-width="2"/>';
    if (TB.links) g += Q.chainLine(46, 76, 168, 150, 22) + Q.chainLine(46, 150, 168, 76, 22);
    if (TB.skull) g += Q.skull(102, 168, .9);
    if (TB.gears) g += Q.gear(70, 60, 6) + Q.gear(134, 168, 6);
    if (TB.feather) g += Q.feather(120, 196, -8, 30, c1);
    if (TB.wire) g += '<path d="M46,100 Q100,92 166,104" fill="none" stroke="#c27c3e" stroke-width="2"/>';
    if (v === 1) g += '<path d="M72,114 Q102,84 132,114 Q102,144 72,114 Z" fill="#f5f5f4" stroke="' + accent + '" stroke-width="2"/><circle cx="102" cy="114" r="11" fill="' + U('e') + '"><animate attributeName="r" values="11;11;1;11;11" keyTimes="0;.9;.95;.97;1" dur="5s" repeatCount="indefinite"/></circle>';
    else g += '<circle cx="102" cy="114" r="26" fill="none" stroke="' + U('Av') + '" stroke-width="3"/>' + Q.gem(102, 114, 9);
    for (var cc = 0; cc < 4; cc++) g += '<path d="M' + [46, 158, 46, 158][cc] + ',' + [30, 30, 200, 200][cc] + ' l' + [16, -16, 16, -16][cc] + ',0 l' + [-16, 16, -16, 16][cc] + ',' + [16, 16, -16, -16][cc] + ' Z" fill="' + U('Av') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".6"/>';
    g += '<rect x="148" y="102" width="26" height="24" rx="3" fill="' + U('Av') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".7"/>' + Q.sphere(161, 114, 3.4, U('As'));
    core = [102, 114]; axis = [[48, 32], [156, 32], [156, 198], [48, 198], [48, 32]]; strike = core; spots.push([78, 66], [126, 66], [78, 164], [126, 164]);
  } else if (kind === 'ring') {
    v = Math.floor(RS() * 2);
    g += '<ellipse cx="100" cy="136" rx="62" ry="48" fill="none" stroke="#0c0a09" stroke-opacity=".6" stroke-width="18"/><ellipse cx="100" cy="136" rx="62" ry="48" fill="none" stroke="' + U('Av') + '" stroke-width="15"/><ellipse cx="100" cy="132" rx="62" ry="46" fill="none" stroke="#fff" stroke-width="1.4" opacity=".45"/>';
    if (v === 1) g += '<path d="M44,124 Q30,100 52,94 Q66,92 70,104" stroke="' + U('Av') + '" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="54" cy="100" r="2" fill="' + c1 + '"/>' + Q.gem(100, 86, 13);
    else g += '<path d="M76,94 L100,70 L124,94 L100,106 Z" fill="' + U('Av') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".8"/>' + Q.gem(100, 82, 14);
    var TR2 = P.T || {};
    if (TR2.engrave || TR2.inlay) for (var re = 0; re < 9; re++) { var ra = Math.PI * (.15 + re * .085); g += '<text x="' + F(100 + Math.cos(ra) * 62) + '" y="' + F(139 + Math.sin(ra) * 48) + '" font-size="8" text-anchor="middle" fill="' + (TR2.inlay ? '#fde68a' : '#1c1917') + '" opacity=".8">' + IART_RUNES[Math.floor(RS() * IART_RUNES.length)] + '</text>'; }
    if (TR2.vine) g += '<path d="M40,140 Q60,190 100,186 Q140,190 160,140" fill="none" stroke="#365314" stroke-width="2.2"/><path d="M70,178 q-6,-8 2,-12 q4,6 -2,12 Z M130,178 q6,-8 -2,-12 q-4,6 2,12 Z" fill="#4d7c0f"/>';
    if (TR2.links) g += Q.chainLine(40, 140, 100, 190, 10) + Q.chainLine(100, 190, 160, 140, 10);
    if (TR2.skull) g += Q.skull(100, 186, .8);
    if (TR2.gems) g += Q.gem(62, 106, 4) + Q.gem(138, 106, 4);
    core = [100, 82]; axis = [[38, 136], [100, 88], [162, 136], [100, 184], [38, 136]]; strike = core; spots.push([46, 138], [154, 138], [100, 186]);
  } else if (kind === 'lute') {
    g += '<path d="M93,30 L107,30 L109,104 L91,104 Z" fill="' + U('w') + '" stroke="#0c0a09" stroke-opacity=".6"/><path d="M88,12 L112,12 L110,32 L90,32 Z" fill="' + U('w') + '" stroke="#0c0a09" stroke-opacity=".6"/>';
    for (var pg = 0; pg < 3; pg++) g += '<circle cx="86" cy="' + (16 + pg * 6) + '" r="2.5" fill="' + U('Av') + '"/><circle cx="114" cy="' + (16 + pg * 6) + '" r="2.5" fill="' + U('Av') + '"/>';
    g += '<ellipse cx="100" cy="150" rx="50" ry="54" fill="' + U('w') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width="2"/><ellipse cx="100" cy="150" rx="42" ry="46" fill="none" stroke="' + U('Av') + '" stroke-width="2"/><circle cx="100" cy="138" r="14" fill="#1c1917"/><circle cx="100" cy="138" r="16" fill="none" stroke="' + c1 + '" stroke-width="2"/><rect x="84" y="176" width="32" height="6" rx="2" fill="' + U('Av') + '"/>';
    for (var sl = 0; sl < 4; sl++) g += '<line x1="' + (95 + sl * 3.3) + '" y1="14" x2="' + (95 + sl * 3.3) + '" y2="179" stroke="#e7e5e4" stroke-width=".8" opacity=".85"/>';
    core = [100, 138]; axis = [[100, 14], [100, 104], [100, 200]]; strike = [100, 60]; spots.push([62, 160], [138, 160], [100, 196]);
  } else if (kind === 'drum') {
    g += '<rect x="42" y="96" width="116" height="74" fill="' + U('w') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width="2"/><ellipse cx="100" cy="170" rx="58" ry="18" fill="' + U('w') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width="2"/><rect x="42" y="96" width="116" height="74" fill="' + U('w') + '"/>';
    for (var zz = 0; zz < 6; zz++) g += '<path d="M' + (46 + zz * 19) + ',104 L' + (56 + zz * 19) + ',162 L' + (65 + zz * 19) + ',104" fill="none" stroke="' + U('Av') + '" stroke-width="2.4"/>';
    g += '<rect x="40" y="96" width="120" height="8" fill="' + U('Av') + '"/><rect x="40" y="160" width="120" height="8" fill="' + U('Av') + '"/><ellipse cx="100" cy="96" rx="60" ry="18" fill="#f5f0e1" stroke="#0c0a09" stroke-opacity=".6" stroke-width="2"/><circle cx="100" cy="96" r="9" fill="' + c1 + '" opacity=".7"/>';
    g += '<line x1="58" y1="40" x2="92" y2="88" stroke="' + U('w') + '" stroke-width="6" stroke-linecap="round"/><line x1="142" y1="40" x2="108" y2="88" stroke="' + U('w') + '" stroke-width="6" stroke-linecap="round"/><circle cx="58" cy="40" r="6" fill="#f5f0e1"/><circle cx="142" cy="40" r="6" fill="#f5f0e1"/>';
    core = [100, 96]; axis = [[42, 130], [100, 96], [158, 130], [100, 170]]; strike = [100, 96]; spots.push([48, 168], [152, 168], [100, 188]);
  } else if (kind === 'horn') {
    var hm = /bone|horn|ivory|bull|drake/.test(P.text || '') ? U('bo') : U('Av');
    g += '<path d="M40,60 Q40,150 110,160 Q150,166 168,140" fill="none" stroke="#0c0a09" stroke-opacity=".6" stroke-width="30" stroke-linecap="round"/><path d="M40,60 Q40,150 110,160 Q150,166 168,140" fill="none" stroke="' + hm + '" stroke-width="18" stroke-linecap="butt"/><path d="M40,60 Q40,150 110,160" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="4"/>';
    g += '<ellipse cx="170" cy="132" rx="18" ry="30" transform="rotate(35 170 132)" fill="' + hm + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width="2"/><ellipse cx="172" cy="130" rx="10" ry="20" transform="rotate(35 172 130)" fill="#1c1917"/><rect x="34" y="40" width="12" height="20" rx="3" fill="' + U('Av') + '"/>';
    for (var hb = 0; hb < 3; hb++) g += '<circle cx="' + [44, 70, 118][hb] + '" cy="' + [104, 146, 160][hb] + '" r="5" fill="' + c1 + '"/>';
    core = [118, 160]; axis = [[40, 50], [40, 120], [110, 160], [170, 132]]; strike = [170, 132]; spots.push([44, 104], [80, 154], [150, 166]);
  } else if (kind === 'sigil') {
    g += '<rect x="26" y="26" width="148" height="160" rx="40" fill="#e7c9a9" stroke="#0c0a09" stroke-opacity=".4" stroke-width="2"/><rect x="26" y="26" width="148" height="160" rx="40" fill="' + c1 + '" opacity=".08"/>';
    v = Math.floor(RS() * 3);
    if (v === 0) g += '<circle cx="100" cy="106" r="52" fill="none" stroke="#1e1b2e" stroke-width="5"/><circle cx="100" cy="106" r="38" fill="none" stroke="' + c1 + '" stroke-width="3"/><path d="M100,58 L140,130 L60,130 Z" fill="none" stroke="#1e1b2e" stroke-width="4"/>';
    else if (v === 1) g += '<path d="M100,40 Q150,70 128,110 Q110,140 140,170 M100,40 Q50,70 72,110 Q90,140 60,170" fill="none" stroke="#1e1b2e" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="106" r="12" fill="' + c1 + '"/>';
    else g += '<path d="M60,60 L140,152 M140,60 L60,152" stroke="#1e1b2e" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="106" r="30" fill="none" stroke="' + c1 + '" stroke-width="4"/><path d="M100,46 L100,166 M40,106 L160,106" stroke="#1e1b2e" stroke-width="2"/>';
    for (var rn = 0; rn < 8; rn++) { var ra2 = Math.PI * 2 * rn / 8; g += '<circle cx="' + F(100 + Math.cos(ra2) * 64) + '" cy="' + F(106 + Math.sin(ra2) * 64) + '" r="3" fill="#1e1b2e"/>'; }
    core = [100, 106]; axis = [[100, 40], [160, 106], [100, 172], [40, 106], [100, 40]]; strike = core; spots.push([60, 60], [140, 60], [100, 172]);
  } else { // staff, wand
    var wand = kind === 'wand', t0 = wand ? 92 : 64, hy = t0 - 26; v = Math.floor(RS() * 4); if (wand && v === 3) v = 0;
    var TW = P.T || {}, shf = TW.bone || TW.skull && /bone|skull/.test(P.text || '') ? U('bo') : TW.crystal ? U('e') : TW.metalM ? U('h') : U('w');
    g += Q.cyl(95, t0, 10, 222 - t0, shf) + Q.texIn('M95,' + t0 + ' h10 v' + (222 - t0) + ' h-10 Z', 'M100,' + (t0 + 10) + ' L100,210');
    for (var kn = 0; kn < 3; kn++) g += '<ellipse cx="' + (kn % 2 ? 103 : 97) + '" cy="' + (t0 + 40 + kn * 34) + '" rx="2" ry="3" fill="#3f2a1a"/>';
    g += Q.wrap(94, wand ? 168 : 146, 12, 34, 1) + Q.band(94, t0 + 2, 12, 4) + Q.band(94, 214, 12, 4);
    if (v === 1) g += '<circle cx="100" cy="' + hy + '" r="' + (wand ? 15 : 26) + '" fill="none" stroke="#0c0a09" stroke-opacity=".6" stroke-width="6"/><circle cx="100" cy="' + hy + '" r="' + (wand ? 15 : 26) + '" fill="none" stroke="' + U('Av') + '" stroke-width="4"/><g>' + iartBob(-4, 2.4) + '<circle cx="100" cy="' + hy + '" r="' + (wand ? 8 : 13) + '" fill="' + U('e') + '"/><ellipse cx="' + (wand ? 97 : 95) + '" cy="' + (hy - (wand ? 3 : 5)) + '" rx="' + (wand ? 3 : 5) + '" ry="' + (wand ? 2 : 3) + '" fill="#fff" opacity=".6"/></g>';
    else if (v === 2) g += '<path d="M100,' + (t0 + 2) + ' L88,' + (hy + 2) + ' L94,' + (hy - 28) + ' L100,' + (hy - 8) + ' L106,' + (hy - 34) + ' L112,' + (hy + 4) + ' Z" fill="' + U('e') + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".8"/><path d="M94,' + (hy - 28) + ' L100,' + (hy - 8) + ' L100,' + (t0 + 2) + ' L88,' + (hy + 2) + ' Z" fill="#fff" opacity=".25"/><path d="M90,' + (t0 + 2) + ' L80,' + (hy + 10) + ' L92,' + (hy + 6) + ' Z M110,' + (t0 + 2) + ' L120,' + (hy + 10) + ' L108,' + (hy + 6) + ' Z" fill="' + U('e') + '" opacity=".85" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".6"/>';
    else if (v === 3) g += '<path d="M100,' + (t0 + 2) + ' Q100,' + (hy - 30) + ' 124,' + (hy - 26) + ' Q140,' + (hy - 12) + ' 124,' + (hy + 4) + ' Q112,' + (hy + 8) + ' 114,' + (hy - 6) + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M100,' + (t0 + 2) + ' Q100,' + (hy - 30) + ' 124,' + (hy - 26) + ' Q140,' + (hy - 12) + ' 124,' + (hy + 4) + ' Q112,' + (hy + 8) + ' 114,' + (hy - 6) + '" stroke="' + U('w') + '" stroke-width="8" fill="none" stroke-linecap="round"/>' + Q.gem(120, hy - 8, 7);
    else g += '<path d="M100,' + (t0 + 2) + ' Q74,' + (t0 - 10) + ' 82,' + (t0 - 36) + ' M100,' + (t0 + 2) + ' Q126,' + (t0 - 10) + ' 118,' + (t0 - 36) + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M100,' + (t0 + 2) + ' Q74,' + (t0 - 10) + ' 82,' + (t0 - 36) + ' M100,' + (t0 + 2) + ' Q126,' + (t0 - 10) + ' 118,' + (t0 - 36) + '" stroke="' + U('Av') + '" stroke-width="4" fill="none" stroke-linecap="round"/>' + Q.gem(100, hy, wand ? 10 : 17);
    if (TW.vine) g += Q.vine(100, t0 + 6, wand ? 160 : 140, 7); else if (RS() > .5) for (var lv = 0; lv < 2; lv++) g += '<path d="M104,' + (t0 + 24 + lv * 22) + ' q10,-6 14,2 q-8,6 -14,-2 Z" fill="' + c1 + '" opacity=".85" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".4"/>';
    if (TW.wire) g += Q.wire(95, 10, t0 + 10, t0 + 46);
    if (TW.links) g += Q.chainLine(100, t0 + 8, 100, t0 + 70, 9);
    if (TW.gems) g += Q.gem(100, t0 + 60, 3.4) + Q.gem(100, t0 + 80, 3);
    if (TW.feather) g += '<path d="M106,' + (t0 + 6) + ' q8,6 10,18" stroke="#78716c" stroke-width=".7" fill="none"/>' + Q.feather(116, t0 + 24, -10, 26, c1) + Q.feather(110, t0 + 22, 8, 22, c2);
    if (TW.skull) g += Q.skull(100, hy + (wand ? 18 : 34), wand ? .7 : 1);
    if (TW.gears) g += Q.gear(100, t0 + 40, 6);
    if (TW.heart) g += Q.heartGlow(100, hy, wand ? 5 : 7);
    core = [100, hy]; axis = [[100, hy - 20], [100, 218]]; strike = core; spots.push([100, t0 + 30], [100, t0 + 52], [100, t0 + 74]);
  }
  strike = strike || core;
  if (P.sc && P.sc !== 1) { var k2 = P.sc, mp = function (p) { return [F(100 + (p[0] - 100) * k2), F(120 + (p[1] - 120) * k2)]; }; g = '<g transform="translate(100 120) scale(' + k2 + ') translate(-100 -120)">' + g + '</g>'; spots = spots.map(mp); axis = axis.map(mp); core = mp(core); strike = mp(strike); }
  return { g: g, spots: spots, axis: axis, core: core, strike: strike };
}
var IART_TILT = {};


// ---- shared animated effects ----
// embers drifting up from the forge, forever
function iartEmbers(R, n, cols, y0) { var F = iartF, s = ''; for (var i = 0; i < n; i++) { var x = 20 + R() * 160, d = 2.4 + R() * 2.6, b = R() * d, sw = (R() - .5) * 40, r = .8 + R() * 1.6, c = cols[i % cols.length]; s += '<circle cx="' + F(x) + '" cy="' + (y0 || 236) + '" r="' + F(r) + '" fill="' + c + '" opacity="0"><animate attributeName="cy" values="' + (y0 || 236) + ';' + F(20 + R() * 60) + '" dur="' + F(d) + 's" begin="' + F(b) + 's" repeatCount="indefinite"/><animate attributeName="cx" values="' + F(x) + ';' + F(x + sw) + ';' + F(x - sw * .4) + '" dur="' + F(d) + 's" begin="' + F(b) + 's" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;.8;0" dur="' + F(d) + 's" begin="' + F(b) + 's" repeatCount="indefinite"/></circle>'; } return s; }
// an expanding ring, once or every `per` seconds at moment `at`
function iartRing(x, y, r1, col, w, dur, begin, per, at, filt) { var F = iartF; if (per) { var kt = '0;' + at + ';' + Math.min(.99, at + dur / per) + ';1'; return '<circle cx="' + F(x) + '" cy="' + F(y) + '" r="2" fill="none" stroke="' + col + '" stroke-width="' + w + '"' + (filt ? ' filter="' + filt + '"' : '') + ' opacity="0"><animate attributeName="r" values="2;2;' + r1 + ';' + r1 + '" keyTimes="' + kt + '" dur="' + per + 's" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0;0" keyTimes="' + kt + '" dur="' + per + 's" repeatCount="indefinite"/><animate attributeName="stroke-width" values="' + w + ';' + w + ';.3;.3" keyTimes="' + kt + '" dur="' + per + 's" repeatCount="indefinite"/></circle>'; }
  return '<circle cx="' + F(x) + '" cy="' + F(y) + '" r="2" fill="none" stroke="' + col + '" stroke-width="' + w + '"' + (filt ? ' filter="' + filt + '"' : '') + ' opacity="0"><animate attributeName="r" values="2;' + r1 + '" dur="' + dur + 's" begin="' + begin + 's" fill="freeze"/><animate attributeName="opacity" values="0;1;0" dur="' + dur + 's" begin="' + begin + 's" fill="freeze"/><animate attributeName="stroke-width" values="' + w + ';.3" dur="' + dur + 's" begin="' + begin + 's" fill="freeze"/></circle>'; }
// a magic circle of runes that draws itself and turns
function iartRuneCircle(R, cx, cy, r, col, sq, spin, begin, filt) { var F = iartF, t = '', n = Math.round(r / 4.2); for (var i = 0; i < n; i++) { var a = i * 2 * Math.PI / n; t += '<text x="' + F(cx + Math.cos(a) * (r - 7)) + '" y="' + F(cy + Math.sin(a) * (r - 7) + 2.5) + '" font-size="7" text-anchor="middle" fill="' + col + '" transform="rotate(' + F(a * 57.3 + 90) + ' ' + F(cx + Math.cos(a) * (r - 7)) + ' ' + F(cy + Math.sin(a) * (r - 7)) + ')">' + IART_RUNES[Math.floor(R() * IART_RUNES.length)] + '</text>'; }
  var circ = F(2 * Math.PI * r), b = begin || 0, star = ''; for (var k = 0; k < 6; k++) { var a1 = k * Math.PI / 3, a2 = (k + 2) * Math.PI / 3; star += 'M' + F(cx + Math.cos(a1) * (r - 14)) + ',' + F(cy + Math.sin(a1) * (r - 14)) + ' L' + F(cx + Math.cos(a2) * (r - 14)) + ',' + F(cy + Math.sin(a2) * (r - 14)) + ' '; }
  return '<g transform="translate(' + F(cx) + ',' + F(cy) + ') scale(1,' + (sq || 1) + ') translate(' + F(-cx) + ',' + F(-cy) + ')"' + (filt ? ' filter="' + filt + '"' : '') + '><g><circle cx="' + F(cx) + '" cy="' + F(cy) + '" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="1.6" stroke-dasharray="' + circ + '" stroke-dashoffset="' + circ + '"><animate attributeName="stroke-dashoffset" values="' + circ + ';0" dur="1.2s" begin="' + b + 's" fill="freeze"/></circle><circle cx="' + F(cx) + '" cy="' + F(cy) + '" r="' + (r - 14) + '" fill="none" stroke="' + col + '" stroke-width="1" opacity=".8"/><path d="' + star + '" fill="none" stroke="' + col + '" stroke-width=".9" opacity="0"><animate attributeName="opacity" values="0;.8" dur=".8s" begin="' + (b + .6) + 's" fill="freeze"/></path><g opacity="0"><animate attributeName="opacity" values="0;1" dur=".8s" begin="' + (b + .4) + 's" fill="freeze"/>' + t + '</g>' + (spin ? '<animateTransform attributeName="transform" type="rotate" from="0 ' + F(cx) + ' ' + F(cy) + '" to="' + (spin > 0 ? 360 : -360) + ' ' + F(cx) + ' ' + F(cy) + '" dur="' + Math.abs(spin) + 's" repeatCount="indefinite"/>' : '') + '</g></g>'; }
// motes spiralling into a point (once at `begin`, or forever)
function iartConverge(R, cx, cy, n, cols, dur, begin, rep, filt) { var F = iartF, s = ''; for (var i = 0; i < n; i++) { var a = R() * 6.28, r = 80 + R() * 50, a2 = a + 1.6 + R(), d = dur * (.7 + R() * .5), b = begin + (rep ? R() * dur : R() * .4), path = 'M' + F(cx + Math.cos(a) * r) + ',' + F(cy + Math.sin(a) * r) + ' Q' + F(cx + Math.cos(a2) * r * .6) + ',' + F(cy + Math.sin(a2) * r * .6) + ' ' + F(cx) + ',' + F(cy); s += '<circle r="' + F(1.4 + R() * 1.8) + '" fill="' + cols[i % cols.length] + '"' + (filt ? ' filter="' + filt + '"' : '') + ' opacity="0"><animateMotion path="' + path + '" dur="' + F(d) + 's" begin="' + F(b) + 's"' + (rep ? ' repeatCount="indefinite"' : ' fill="freeze"') + '/><animate attributeName="opacity" values="0;1;1;0" dur="' + F(d) + 's" begin="' + F(b) + 's"' + (rep ? ' repeatCount="indefinite"' : ' fill="freeze"') + '/></circle>'; } return s; }
// light rays from a point
function iartRays(cx, cy, n, len, col, op, spin) { var F = iartF, b = ''; for (var i = 0; i < n; i++) { var a = i * 2 * Math.PI / n, w = .035 + (i % 3) * .02, L = len * (i % 2 ? .7 : 1); b += '<path d="M' + F(cx) + ',' + F(cy) + ' L' + F(cx + Math.cos(a - w) * L) + ',' + F(cy + Math.sin(a - w) * L) + ' L' + F(cx + Math.cos(a + w) * L) + ',' + F(cy + Math.sin(a + w) * L) + ' Z" fill="' + col + '"/>'; } return '<g opacity="' + op + '"><g>' + b + (spin ? '<animateTransform attributeName="transform" type="rotate" from="0 ' + F(cx) + ' ' + F(cy) + '" to="360 ' + F(cx) + ' ' + F(cy) + '" dur="' + spin + 's" repeatCount="indefinite"/>' : '') + '</g></g>'; }
// shards of the item flying off
function iartShards(R, x, y, n, col, begin) { var F = iartF, s = ''; for (var i = 0; i < n; i++) { var a = R() * 6.28, L = 50 + R() * 70, d = 1 + R() * .6, sz = 3 + R() * 4; s += '<g transform="translate(' + F(x) + ',' + F(y) + ')"><path d="M0,' + F(-sz) + ' L' + F(sz * .7) + ',' + F(sz * .4) + ' L' + F(-sz * .5) + ',' + F(sz * .6) + ' Z" fill="' + col + '" stroke="#0c0a09" stroke-width=".4" opacity="0"><animateMotion path="M0,0 Q' + F(Math.cos(a) * L * .6) + ',' + F(Math.sin(a) * L * .6 - 30) + ' ' + F(Math.cos(a) * L) + ',' + F(Math.sin(a) * L + 40) + '" dur="' + F(d) + 's" begin="' + begin + 's" fill="freeze"/><animateTransform attributeName="transform" type="rotate" from="0" to="' + F(360 + R() * 360) + '" dur="' + F(d) + 's" begin="' + begin + 's" fill="freeze"/><animate attributeName="opacity" values="1;1;0" dur="' + F(d) + 's" begin="' + begin + 's" fill="freeze"/></path></g>'; } return s; }

// ---- how a roll went: a one-time burst on top of the step ----
var IART_RES = { nat20: ['⭐ NATURAL 20!', '#fbbf24'], legendary: ['💜 Legendary success!', '#c4b5fd'], great: ['✅ Great success', '#34d399'], basic: ['✔ Success', '#86efac'], fail: ['✖ Failure', '#f87171'], nat1: ['💀 NATURAL 1', '#ef4444'] };
function iartResFx(oc, X) {
  var R = X.R, id = X.id, F = iartF, cx = X.core[0], cy = X.core[1], st = X.strike, f = '', b = '', i, gl = 'url(#' + id + 'g)', shake = '';
  var tint = function (col, vals, dur) { return '<rect x="-40" y="-40" width="280" height="320" fill="' + col + '" mask="url(#' + id + 'k)" opacity="0">' + iartAnim('opacity', vals, dur, 0, 0) + '</rect>'; };
  var burst = function (n, cols, dist, dur, shape) { var s = ''; for (var j = 0; j < n; j++) { var a = R() * 6.28, L = dist * (.5 + R() * .7), sz = 2 + R() * 3; s += iartAt(st[0], st[1], (shape === 'star' ? iartStar(sz + 1.5, cols[j % cols.length]) : '<circle r="' + F(sz * .6) + '" fill="' + cols[j % cols.length] + '"/>') + iartMove(Math.cos(a) * L, Math.sin(a) * L, dur * (.7 + R() * .5), R() * .15, 0) + iartAnim('opacity', '1;1;0', dur, 0, 0)); } return s; };
  var wave = function (col, r1, dur, w) { return '<circle cx="' + F(st[0]) + '" cy="' + F(st[1]) + '" r="4" fill="none" stroke="' + col + '" stroke-width="' + (w || 3) + '" filter="' + gl + '">' + iartAnim('r', '4;' + r1, dur, 0, 0) + iartAnim('opacity', '1;0', dur, 0, 0) + '</circle>'; };
  var smoke = function (n, col) { var s = ''; for (var j = 0; j < n; j++) { var d = 1.4 + R(); s += iartAt(st[0] + (R() - .5) * 40, st[1] + (R() - .5) * 30, '<circle r="6" fill="' + col + '" filter="url(#' + id + 'd)">' + iartAnim('r', '5;18', d, 0, 0) + iartAnim('opacity', '.7;0', d, 0, 0) + '</circle>' + iartMove((R() - .5) * 20, -40, d, 0, 0)); } return s; };
  if (oc === 'nat20') {
    for (i = 0; i < 16; i++) b += '<path d="M' + F(cx) + ',' + F(cy) + ' L' + F(cx + Math.cos(i * Math.PI / 8 - .05) * 170) + ',' + F(cy + Math.sin(i * Math.PI / 8 - .05) * 170) + ' L' + F(cx + Math.cos(i * Math.PI / 8 + .05) * 170) + ',' + F(cy + Math.sin(i * Math.PI / 8 + .05) * 170) + ' Z" fill="#fde68a"/>';
    b = '<g opacity="0">' + iartAnim('opacity', '0;.4;.25;0', 2.6, 0, 0) + '<g>' + b + iartSpin(cx, cy, 6) + '</g></g>';
    f += tint('#fff3c4', '0;.6;0', 1.2) + wave('#fde68a', 140, 1, 4) + wave('#fff', 100, .8, 2) + burst(26, ['#fde047', '#fff', '#f59e0b'], 120, 1.6, 'star') + iartBurst(R, st[0], st[1], 30, ['#fff7d6', '#fde047', '#f59e0b'], 0, 1.8) + iartRing(st[0], st[1], 170, '#fde68a', 5, 1.4, .25, 0, 0, gl) + iartRing(st[0], st[1], 120, '#fff', 2, 1.1, .5);
    b += '<g opacity="0">' + iartAnim('opacity', '0;1;.6;0', 3.4, 0, 0) + iartRays(cx, cy, 24, 190, '#fde68a', .55, 8) + '</g><g opacity="0">' + iartAnim('opacity', '0;1;1;0', 3.4, .2, 0) + iartRuneCircle(R, cx, cy, 96, '#fde047', 1, 10, .2, gl) + '</g>';
    shake = '<animateTransform attributeName="transform" type="translate" values="0,0;0,-10;0,0" dur=".9s" fill="freeze"/>';
  } else if (oc === 'legendary') {
    f += tint('#e9e3ff', '0;.5;0', 1.1) + wave('#a855f7', 120, 1, 3) + wave('#fde68a', 80, .8, 2) + burst(20, ['#c4b5fd', '#fde68a', '#fff'], 100, 1.4, 'star') + iartConverge(R, cx, cy, 16, ['#c4b5fd', '#a855f7', '#fff'], .9, 0, 0, gl) + iartRing(cx, cy, 140, '#c4b5fd', 3, 1.2, .3, 0, 0, gl);
    b += '<g opacity="0">' + iartAnim('opacity', '0;1;1;0', 3, 0, 0) + iartRuneCircle(R, cx, cy, 88, '#a855f7', 1, -12, 0, gl) + '</g>';
    shake = '<animateTransform attributeName="transform" type="translate" values="0,0;0,-7;0,0" dur=".8s" fill="freeze"/>';
  } else if (oc === 'great') {
    f += tint('#f3f7ee', '0;.4;0', .9) + wave('#34d399', 90, .8, 2.5) + burst(16, ['#fde68a', '#fb923c', '#fff'], 80, 1.1) + iartBurst(R, st[0], st[1], 16, ['#bbf7d0', '#34d399', '#fde68a'], .05, 1.3) + iartRing(st[0], st[1], 70, '#86efac', 1.6, .9, .2);
  } else if (oc === 'basic') {
    f += tint('#fff7ed', '0;.35;0', .7) + burst(8, ['#fde68a', '#fb923c'], 50, .9) + iartRing(st[0], st[1], 44, '#fde68a', 1.6, .7, 0) + iartBurst(R, st[0], st[1], 8, ['#fde68a', '#fb923c'], 0, 1);
  } else if (oc === 'fail') {
    f += tint('#000', '0;.55;0', 1.6) + smoke(9, '#52525b') + burst(4, ['#78716c'], 30, .8) + iartShards(R, st[0], st[1], 4, '#57534e', .1) + iartRing(st[0], st[1], 50, '#78716c', 2, .8, 0);
    shake = '<animateTransform attributeName="transform" type="rotate" values="0 ' + F(cx) + ' ' + F(cy) + ';3 ' + F(cx) + ' ' + F(cy) + ';-2 ' + F(cx) + ' ' + F(cy) + ';0 ' + F(cx) + ' ' + F(cy) + '" dur=".7s" fill="freeze"/>';
  } else if (oc === 'nat1') {
    var cr = ''; for (i = 0; i < 3; i++) { var p0 = X.axis[0], p1 = X.axis[X.axis.length - 1], a0 = [p0[0] + (p1[0] - p0[0]) * (.2 + i * .25), p0[1] + (p1[1] - p0[1]) * (.2 + i * .25)]; cr += '<polyline points="' + iartBolt(a0, [a0[0] + (R() - .5) * 50, a0[1] + 20 + R() * 30], R) + '" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="120" stroke-dashoffset="120" filter="' + gl + '">' + iartAnim('stroke-dashoffset', '120;0', .5, i * .12, 0) + iartAnim('opacity', '1;1;0', 2.6, 0, 0) + '</polyline>'; }
    b += '<circle cx="' + F(cx) + '" cy="' + F(cy) + '" r="120" fill="url(#' + id + 'Q)" opacity="0">' + iartAnim('opacity', '0;1;0', 1.4, 0, 0) + '</circle>';
    f += tint('#7f1d1d', '0;.75;.2;0', 1.8) + cr + smoke(10, '#1c1917') + burst(10, ['#ef4444', '#f97316'], 70, 1.3) + iartShards(R, cx, cy, 12, '#a8a29e', .15) + iartRing(cx, cy, 130, '#ef4444', 4, 1, .1, 0, 0, gl);
    b += '<g opacity="0">' + iartAnim('opacity', '0;.9;0', 1.6, 0, 0) + iartRays(cx, cy, 14, 160, '#7f1d1d', .6, 0) + '</g>';
    shake = '<animateTransform attributeName="transform" type="translate" values="0,0;-6,2;5,-3;-4,3;6,0;-3,-2;0,0" dur=".7s" fill="freeze"/>';
  }
  return { b: b, f: f, shake: shake };
}

// ---- what each essence does to the picture: [behind the item, in front of it] ----
function iartEssFx(e, k, X) {
  var R = X.R, c = X.col, cx = X.core[0], cy = X.core[1], A = X.axis, F = iartF, b = '', f = '', i, n = Math.max(1, Math.round(k * 6)), P = iartAlong(A, Math.max(3, n + 1)), op = (.45 + k * .55).toFixed(2), gl = 'url(#' + X.id + 'g)';
  var pick = function () { return P[Math.floor(R() * P.length)]; };
  var rise = function (x, y, inner, dy, dur, beg) { return iartAt(x, y, inner + iartAnim('opacity', '0;1;0', dur, beg) + iartMove((R() - .5) * 14, dy, dur, beg)); };
  switch (e) {
    case 'flame': P.forEach(function (p) { f += iartAt(p[0] + (R() - .5) * 8, p[1] + 4, iartFlame(5 + k * 5 + R() * 3, c, '#fde68a', .6 + R() * .6)); }); for (i = 0; i < n + 2; i++) { var q = pick(); f += rise(q[0], q[1], '<circle r="1.6" fill="#fbbf24"/>', -50, 1.6 + R(), R() * 2); } break;
    case 'frost': P.forEach(function (p) { f += '<path d="M' + F(p[0] - 6) + ',' + F(p[1]) + ' l-9,-4 l7,8 Z M' + F(p[0] + 6) + ',' + F(p[1]) + ' l9,-4 l-7,8 Z" fill="#e0f2fe" opacity=".8"/>'; }); for (i = 0; i < n + 3; i++) { var d = 4 + R() * 3; f += iartAt(40 + R() * 120, 10, (function(z){return '<g stroke="#e6f4fb" stroke-width=".7" stroke-linecap="round" opacity=".75"><path d="M0,-'+z+' V'+z+' M-'+F(z*.87)+',-'+F(z/2)+' L'+F(z*.87)+','+F(z/2)+' M-'+F(z*.87)+','+F(z/2)+' L'+F(z*.87)+',-'+F(z/2)+'"/></g>'})(2+R()*2.5) + iartMove((R() - .5) * 30, 210, d, R() * d) + iartAnim('opacity', '0;1;1;0', d, 0)); } break;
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
    case 'doom': for (i = 0; i < n + 3; i++) { var dd2 = 2.5 + R() * 2; f += iartAt(30 + R() * 140, 0, '<circle r="' + F(1.2 + R() * 1.5) + '" fill="#dc2626"/>' + iartMove(0, 230, dd2, R() * dd2) + iartAnim('opacity', '0;1;0', dd2, 0)); } b += '<circle cx="' + cx + '" cy="' + cy + '" r="88" fill="url(#' + X.id + 'v)" opacity="' + op + '"/>'; break;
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
  var TH = X.th || {}, H0 = TH.h0 || '#f97316', H1 = TH.h1 || '#fb923c', H2 = TH.h2 || '#fde047', W0 = TH.w0 || '#38bdf8', W1 = TH.w1 || '#e0f2fe';
  var R = X.R, id = X.id, F = iartF, cx = X.core[0], cy = X.core[1], st = X.strike, A = iartAlong(X.axis, 8), cols = X.cols, b = '', f = '', shake = '', i, gl = 'url(#' + id + 'g)';
  var tint = function (col, vals, dur, once) { return '<rect width="200" height="240" fill="' + col + '" mask="url(#' + id + 'k)" opacity="0">' + iartAnim('opacity', vals, dur, 0, once) + '</rect>'; };
  // sparks that fly once per period, at the moment `at` (0..1) of the period
  var sparks = function (x, y, n, per, at, beg) { var s = '', kt = '0;' + at + ';' + Math.min(.99, at + .4) + ';1'; for (var j = 0; j < n; j++) { var a = R() * 6.28, L = 14 + R() * 24, ex = F(x + Math.cos(a) * L), ey = F(y + Math.sin(a) * L), rep = ' dur="' + per + 's" begin="' + (beg || 0) + 's" keyTimes="' + kt + '" repeatCount="indefinite"'; s += '<line x1="' + F(x) + '" y1="' + F(y) + '" x2="' + F(x) + '" y2="' + F(y) + '" stroke="' + (j % 3 ? '#fde68a' : H1) + '" stroke-width="1.6" stroke-linecap="round" opacity="0"><animate attributeName="x2" values="' + F(x) + ';' + F(x) + ';' + ex + ';' + ex + '"' + rep + '/><animate attributeName="y2" values="' + F(y) + ';' + F(y) + ';' + ey + ';' + ey + '"' + rep + '/><animate attributeName="opacity" values="0;1;0;0"' + rep + '/></line>'; } return s; };
  if (k === 'pour') {
    f += '<rect x="' + (cx - 3) + '" y="0" width="6" height="0" fill="' + H1 + '" filter="' + gl + '">' + iartAnim('height', '0;' + cy + ';' + cy + ';0', 2.2) + '</rect>' + tint(H0, '0;.8;.4', 2.2, 0) + sparks(cx, cy, 10, 2.2, .45);
  } else if (k === 'heat') {
    for (i = 0; i < 5; i++) b += iartAt(60 + i * 20, 236, iartFlame(10 + R() * 8, H0, H2, .5 + R() * .4));
    f += tint('#ef4444', '.15;.65;.15', 2);
  } else if (k === 'hammer') {
    f += tint(H0, '.35;.55;.35', .9) + iartBurst(R, st[0], st[1], 16, ['#fff7d6', H2, H1, H0], .42, .6, .9) +
      '<circle cx="' + F(st[0]) + '" cy="' + F(st[1]) + '" r="10" fill="url(#' + id + 'hot)" opacity="0"><animate attributeName="opacity" values="0;0;1;.3;0" keyTimes="0;.42;.48;.7;1" dur=".9s" repeatCount="indefinite"/><animate attributeName="r" values="6;6;16;12;6" keyTimes="0;.42;.48;.7;1" dur=".9s" repeatCount="indefinite"/></circle>';
    f += '<g transform="translate(' + F(st[0] + 18) + ',' + F(st[1] - 52) + ')"><g><rect x="-4" y="0" width="8" height="46" rx="2" fill="#78350f"/><rect x="-16" y="-10" width="32" height="16" rx="3" fill="#71717a" stroke="#27272a"/><animateTransform attributeName="transform" type="rotate" values="-40 0 46;12 0 46;-40 0 46" keyTimes="0;.45;1" dur=".9s" repeatCount="indefinite"/></g></g>';
    shake = '<animateTransform attributeName="transform" type="translate" values="0,0;0,0;0,2.5;0,0" keyTimes="0;.44;.5;1" dur=".9s" repeatCount="indefinite"/>';
  } else if (k === 'quench') {
    f += tint(H0, '.8;0', 2.4, 0);
    for (i = 0; i < 9; i++) { var sp = A[Math.floor(R() * A.length)], d = 1.6 + R() * 1.4, bg = R() * 1.2; f += iartAt(sp[0] + (R() - .5) * 20, sp[1], '<circle r="5" fill="#e5e7eb" opacity="0" filter="url(#' + id + 'd)">' + iartAnim('r', '4;16', d, bg) + iartAnim('opacity', '.8;0', d, bg) + '</circle>' + iartMove((R() - .5) * 20, -50, d, bg)); }
    b += '<path d="M-40,228 q20,-6 40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="' + W0 + '" stroke-width="3" opacity=".6">' + iartMove(40, 0, 1.6) + '</path>';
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
  // ---- richer layers on top of each step ----
  var hotC = ['#fff7d6', H2, H1, H0], ec = cols[0] || '#a855f7';
  if (k !== 'quench' && k !== 'stable' && k !== 'polish') b = iartEmbers(R, 12, [H1, H2, H0]) + '<ellipse cx="100" cy="226" rx="80" ry="12" fill="url(#' + id + 'hot)" opacity=".35">' + iartAnim('opacity', '.2;.45;.2', 2.2) + '</ellipse>' + b;
  if (k === 'pour') { f += iartBurst(R, cx, cy, 14, hotC, 1, .8, 2.2) + iartRing(cx, cy, 40, H2, 2.5, .6, 0, 2.2, .45, gl); b += '<ellipse cx="' + F(cx) + '" cy="' + F(cy + 10) + '" rx="30" ry="8" fill="url(#' + id + 'hot)">' + iartAnim('rx', '0;34;30', 2.2) + '</ellipse>'; }
  else if (k === 'heat') { b += '<circle cx="' + F(cx) + '" cy="' + F(cy) + '" r="90" fill="url(#' + id + 'hot)" opacity=".35">' + iartAnim('opacity', '.15;.5;.15', 1.4) + iartAnim('r', '80;100;80', 1.4) + '</circle>'; f += tint(H2, '0;.35;0', 1.4) + iartEmbers(R, 10, hotC, 200); }
  else if (k === 'hammer') { f += iartRing(st[0], st[1], 48, '#fde68a', 3, .35, 0, .9, .46, gl) + iartRing(st[0], st[1], 28, '#fff', 1.5, .25, 0, .9, .46) + '<rect width="200" height="240" fill="#fff" mask="url(#' + id + 'k)" opacity="0"><animate attributeName="opacity" values="0;0;.55;0;0" keyTimes="0;.44;.47;.58;1" dur=".9s" repeatCount="indefinite"/></rect>'; }
  else if (k === 'quench') { f += iartBurst(R, cx, 224, 18, [W1, W0, W0, '#fff'], .1, .9, 2.4) + iartRing(cx, 226, 70, W1, 2, 1, 0, 2.4, .05); b += '<ellipse cx="100" cy="228" rx="90" ry="14" fill="' + W0 + '" opacity=".25">' + iartAnim('ry', '10;16;10', 1.2) + '</ellipse>'; }
  else if (k === 'join') { var jp = 'M' + A.map(function (p) { return F(p[0]) + ',' + F(p[1]); }).join(' L'); f += '<g filter="' + gl + '"><circle r="5" fill="' + W1 + '"><animateMotion dur="2s" repeatCount="indefinite" path="' + jp + '"/><animate attributeName="r" values="4;7;3;6;4" dur=".25s" repeatCount="indefinite"/></circle><circle r="12" fill="' + W0 + '" opacity=".35"><animateMotion dur="2s" repeatCount="indefinite" path="' + jp + '"/></circle></g>'; }
  else if (k === 'engrave') { A.forEach(function (p, j) { var d = 2.6 + R() * 1.5; f += iartAt(p[0] + 10, p[1], '<text font-size="8" fill="' + ec + '" filter="' + gl + '" text-anchor="middle">' + IART_RUNES[Math.floor(R() * IART_RUNES.length)] + '</text>' + iartAnim('opacity', '0;1;0', d, 1 + j * .3) + iartMove((R() - .5) * 20, -50, d, 1 + j * .3)); }); }
  else if (k === 'infuse') { f += iartConverge(R, cx, cy, 18, cols.concat(['#fff']), 1.6, 0, 1, gl) + iartRing(cx, cy, 60, ec, 2, 1.2, 0, 1.6, .1, gl); b += iartRuneCircle(R, cx, cy, 70, ec, 1, 16, 0, gl); for (i = 0; i < 3; i++) { var ta = R() * 6.28; f += '<polyline points="' + iartBolt([cx + Math.cos(ta) * 80, cy + Math.sin(ta) * 80], [cx, cy], R) + '" fill="none" stroke="' + ec + '" stroke-width="1.6" filter="' + gl + '" opacity="0"><animate attributeName="opacity" values="0;1;0;0" keyTimes="0;.06;.15;1" dur="' + F(1.2 + R()) + 's" begin="' + F(R()) + 's" repeatCount="indefinite"/></polyline>'; } }
  else if (k === 'stable') { b += iartRuneCircle(R, 100, 224, 80, ec, .3, 14, 0, gl) + iartRuneCircle(R, 100, 224, 52, '#fde68a', .3, -10, .4); f += iartConverge(R, cx, cy, 10, [ec, '#fff'], 2.4, 0, 1); }
  else if (k === 'polish') { f += iartRing(cx, cy, 90, '#fff', 1.2, 1.4, 0, 1.4, .5); }
  else if (k === 'awaken') { b += iartRuneCircle(R, cx, cy, 92, ec, 1, 20, 0, gl); f += iartConverge(R, cx, cy, 24, cols.concat(['#fff', '#fde68a']), 1.6, 0, 1, gl); }
  else if (k === 'event' || k === 'chaos') { f += iartRing(cx, cy, 90, k === 'chaos' ? '#a855f7' : '#ef4444', 3, .6, 0, 1.2, .02, gl); }
  return { b: b, f: f, shake: shake };
}

// ---- every material and method has its own look while it is worked: colours and an effect ----
var IART_THEMES = [
  [/frost|rime|\bice|snow|hoar|cold|glacier|winter|freez/, 'frost', '#7dd3fc', '#e0f2fe'], [/storm|thunder|lightning|tempest|\bsky/, 'storm', '#60a5fa', '#e0f2fe'],
  [/void|vacuum|abyss|\bnull|unmaking|nebulite/, 'void', '#7c3aed', '#c4b5fd'], [/holy|divine|angel|god-|radiant|dawn|sunlit|aegis|hymn|sunsteel|sunplate/, 'radiant', '#facc15', '#fffbeb'],
  [/phoenix|ember|flame|fire|magma|lava|forgeheart|chainfire|molten|heat weld|dragon blood/, 'flame', '#f97316', '#fde047'], [/doom|demon|infernal|hell/, 'doom', '#dc2626', '#fca5a5'],
  [/blood|flesh|sinew|viscera/, 'flesh', '#b91c1c', '#fca5a5'], [/venom|poison|viper/, 'venom', '#65a30d', '#d9f99d'], [/\brot\b|grave|plague|decay|gallows/, 'rot', '#84cc16', '#d9f99d'],
  [/spirit|ghost|ecto|soul|ancestor|ethereal|phase|lich/, 'spirit', '#a5f3fc', '#ecfeff'], [/shadow|umbral|night|gloom|obsidian|black/, 'shadow', '#a78bfa', '#ede9fe'],
  [/dream|lullaby|nightmare/, 'dream', '#c4b5fd', '#fbcfe8'], [/mind|thought|psion|psychic|beholder/, 'mind', '#f472b6', '#fbcfe8'],
  [/time|chrono|hourglass|clock|slow temper|\bages/, 'time', '#fbbf24', '#fef3c7'], [/sand|dune|desert|dust/, 'sand', '#d6b370', '#fef3c7'],
  [/song|chim|\bbell|sonic|choir|flute|tuning/, 'song', '#38bdf8', '#e0f2fe'], [/silen|hush|quiet|whisper/, 'silence', '#cbd5e1', '#f8fafc'],
  [/star|astral|aether|moon|celest|comet|meteor|mithral|moonsilver/, 'aether', '#a5b4fc', '#e0e7ff'], [/\blaw|order|oath|plumb|ruled/, 'order', '#fde68a', '#fffbeb'],
  [/crown|royal|\bking/, 'crown', '#fbbf24', '#fef3c7'], [/chaos|wild|prism/, 'chaos', '#f43f5e', '#fde047'], [/luck|clover|fortune/, 'luck', '#22c55e', '#fde047'],
  [/truth|witness/, 'truth', '#fef3c7', '#fffbeb'], [/tide|water|\bsea|coral|river|rain|brine|holy water/, 'tide', '#0ea5e9', '#bae6fd'],
  [/balm|heal|angel tears/, 'balm', '#f9a8d4', '#fdf2f8'], [/\blife|vine|living|green|wood|oak|root|yggdrasil|willow|fey|whittl/, 'life', '#4ade80', '#bbf7d0'],
  [/beast|wolf|bear|fang|claw|totem|\bhide|chitin|scale/, 'beast', '#d97706', '#fde68a'], [/chain|\blink/, 'chain', '#a1a1aa', '#f4f4f5'],
  [/stone|rock|earth|geode|granite|giant|titan|bone/, 'stone', '#a8a29e', '#e7e5e4'], [/\boil\b|tallow|amber|slake/, null, '#d4a017', '#fde68a'],
  [/adamant|copper|\biron|steel|anvil|gear|cold forge/, 'iron', '#94a3b8', '#e2e8f0'], [/crystal|glass|diamond|quartz|gem/, 'aether', '#67e8f9', '#ecfeff'],
  [/\bsun|solar|blazing|seraph|hallow|paragon|mercy|dove/, 'radiant', '#facc15', '#fffbeb'], [/gambler|dice|coin|rabbit|four-leaf|fable|spring/, 'luck', '#22c55e', '#fde047'],
  [/gold|gild|regal|sovereign|gavel|judge/, 'crown', '#fbbf24', '#fef3c7'], [/ash|basalt|kiln|coals|heat|forge|blaz|burn/, 'flame', '#ea580c', '#fdba74'],
  [/acid|mire|\bbog|mold|alchem/, 'venom', '#a3e635', '#ecfccb'], [/banshee|wraith|limbo|dead air|shade|lantern|echo/, 'spirit', '#a5f3fc', '#ecfeff'],
  [/hangman|noose|reaper|requiem|necro|cursed|vampire|apocalypse|godslayer|pain/, 'doom', '#dc2626', '#fca5a5'], [/shackle|lock/, 'chain', '#a1a1aa', '#f4f4f5'],
  [/kraken|narwhal|steam|ink/, 'tide', '#0ea5e9', '#bae6fd'], [/serpent|basilisk|wasp|troll|mammoth|griffon|lion|feral|hawk|raven|\bbat\b|owl|eagle|wyrm|talon|tusk|ivory|horn|tooth|gut|leather/, 'beast', '#d97706', '#fde68a'],
  [/chorus|harp|lute|heartstring|score/, 'song', '#38bdf8', '#e0f2fe'], [/sight|scope|\beye|mark|true|memory/, 'truth', '#fef3c7', '#fffbeb'],
  [/rune|glyph|script|sigil|etch|ward|measured|balance|precision|modron|cube|reach|defense/, 'order', '#fde68a', '#fffbeb'],
  [/gravity|warp|compass|limbo/, 'void', '#7c3aed', '#c4b5fd'], [/maelstrom|wind|cloud|feather|quill|fletch|speed/, 'storm', '#93c5fd', '#f0f9ff'],
  [/arcane|flux|elemental|essence|power/, 'chaos', '#e879f9', '#fde047'], [/thorn|briar|maple|spruce|ebony|yew|reed|bough|treant|acorn|sap|tiller|carve|branch|limb|bend|bark|verdant/, 'life', '#4ade80', '#bbf7d0'],
  [/clay|golem|stone|heavy/, 'stone', '#a8a29e', '#e7e5e4'], [/heart/, 'flesh', '#e11d48', '#fecdd3'],
  [/silver|plate|mail|frame|laminat|composite|draw|splint|hammer|rivet|stitch|glue|pad|brigandine|gambeson|disc|cutting|bind|fold|quench|tempering|finish|polish/, 'iron', '#cbd5e1', '#f8fafc']];
function iartTheme(t) { t = String(t || '').toLowerCase(); if (!t) return null; for (var i = 0; i < IART_THEMES.length; i++) if (IART_THEMES[i][0].test(t)) { var q = IART_THEMES[i]; return { e: q[1], c: q[2], l: q[3], h0: q[2], h1: q[2], h2: q[3], w0: q[2], w1: q[3] }; } return null; }

function itemArt(o) {
  o = o || {}; var id = 'ia' + (++IART_N), R = iartRand(o.seed || 7), key = o.key || [o.forge, o.text].join('|'), RS = iartRand(iartHash(key)), F = iartF;
  var kind = iartKind(o.forge, o.text, o.key ? iartHash(o.key + '#k') : 0), M = iartMetal(o.mat || o.text), ess = (o.ess || []).slice(0, 3);
  var cols = (o.cols && o.cols.length ? o.cols : ['#f97316']).slice(0, 3), c1 = cols[0], c2 = cols[1] || c1, c3 = cols[2] || c2, fr = Math.max(0, Math.min(1, +o.frac || 0));
  if (o.shat) M = ['#a8a29e', '#57534e', '#1c1917'];
  var AC = fr >= .6 ? ['#fef3c7', '#fbbf24', '#92400e'] : fr >= .3 ? ['#ffffff', '#d4d4d8', '#52525b'] : ['#d4d4d8', '#8a8a92', '#3f3f46'], accent = AC[1];
  var LEA = [['#f59e0b', '#b45309', '#451a03'], ['#f87171', '#b91c1c', '#450a0a'], ['#a8a29e', '#57534e', '#1c1917'], ['#86efac', '#15803d', '#052e16'], ['#93c5fd', '#1d4ed8', '#172554'], ['#fcd34d', '#a16207', '#422006']], leather = LEA[iartHash(key + '#l') % LEA.length];
  var T = iartTraits(o.tx, o.mat || o.text);
  if (T.wrap) leather = T.wrap;
  var WT = iartWt(o.text), WTI = WT && !/arcane|focus|armor|armour/.test(String(o.forge || '').toLowerCase()) ? IART_WT[WT] : null;
  var S = iartShape(kind, { wv: WTI ? WTI[1] : null, sc: WTI && WTI[2] || 1, sw: WTI && WTI[3], RS: RS, M: M, accent: accent, leather: leather, c1: c1, c2: c2, fr: fr, id: id, T: T, text: String(o.text || '').toLowerCase() + ' ' + String(o.mat || '').toLowerCase(), ess: ess });
  // tilt long items like a drawing in a sourcebook, and move the effect anchors with them
  var tilt = IART_TILT[kind] || 0, tsc = 1, tca = Math.cos(tilt * Math.PI / 180), tsa = Math.sin(tilt * Math.PI / 180);
  var TP = function (p) { var x = p[0] - 100, y = p[1] - 120; return [100 + tsc * (tca * x - tsa * y), 120 + tsc * (tsa * x + tca * y)]; };
  var tiltT = tilt ? 'translate(100,120) rotate(' + tilt + ') scale(' + tsc + ') translate(-100,-120)' : '';
  S.axis = S.axis.map(TP); S.core = TP(S.core); S.strike = TP(S.strike);
  var calm = !o.fx && !o.res, mt = String(o.mat || o.text || '').toLowerCase();
  // the magic shows in the colour of what the item is made of
  var vcol = /obsidian|onyx|void|shadow|night/.test(mt) ? '#a78bfa' : /dragon|blood|ruby|infernal|flame/.test(mt) ? '#f87171' : /crystal|glass|ice|frost|diamond/.test(mt) ? '#7dd3fc' : /star|meteor|sky|astral/.test(mt) ? '#c4b5fd' : /jade|verdant|emerald|wood|oak|root/.test(mt) ? '#86efac' : /gold|sun|aurum/.test(mt) ? '#fde68a' : /bone|ivory|grave/.test(mt) ? '#bef264' : c1;
  var deco = '';
  if (fr >= .3 && fr < .6) { var nr = fr >= .85 ? S.spots.length : Math.max(1, Math.ceil(S.spots.length * fr)); S.spots.slice(0, nr).forEach(function (p) { deco += '<text x="' + F(p[0]) + '" y="' + F(p[1] + 3) + '" font-size="' + (kind === 'sword' || kind === 'dagger' ? 8 : 11) + '" text-anchor="middle" fill="' + (fr >= .6 ? vcol : '#1a1410') + '" opacity=".8"' + (fr >= .6 ? ' filter="url(#' + id + 'g)"' : '') + '>' + IART_RUNES[Math.floor(R() * IART_RUNES.length)] + '<animate attributeName="opacity" values="' + (fr >= .6 ? '.6;.95;.6' : '.75;.8;.75') + '" dur="' + F(2 + R() * 2) + 's" repeatCount="indefinite"/></text>'; }); }
  var cracks = o.shat ? '<path d="M70,40 L96,90 L84,120 L110,170 L98,214 M140,60 L118,110 L132,140" stroke="#ef4444" stroke-width="2.5" fill="none" filter="url(#' + id + 'g)"><animate attributeName="opacity" values=".4;1;.4" dur="1.6s" repeatCount="indefinite"/></path>' : '';
  var ang = Math.floor(RS() * 40) - 20;
  var defs = '<defs><linearGradient id="' + id + 'm" x1="0" x2="1" gradientTransform="rotate(' + ang + ' .5 .5)"><stop offset="0" stop-color="' + M[2] + '"/><stop offset=".45" stop-color="' + M[0] + '"/><stop offset=".6" stop-color="' + M[1] + '"/><stop offset="1" stop-color="' + M[2] + '"/></linearGradient>' +
    '<linearGradient id="' + id + 'env" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + M[0] + '"/><stop offset=".16" stop-color="' + M[1] + '"/><stop offset=".3" stop-color="#f4f4f2"/><stop offset=".46" stop-color="' + M[2] + '"/><stop offset=".6" stop-color="' + M[0] + '"/><stop offset=".78" stop-color="' + M[1] + '"/><stop offset=".9" stop-color="' + M[2] + '"/><stop offset="1" stop-color="' + M[1] + '"/></linearGradient>' +
    '<filter id="' + id + 'wg" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9 .025" numOctaves="3" seed="' + (iartHash(key) % 53) + '" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 .1 0 0 0 0 .05 0 0 0 0 .02 -1.6 0 0 0 1.05" result="g"/><feComposite in="g" in2="SourceAlpha" operator="in" result="g2"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="g2"/></feMerge></filter>' +
    '<pattern id="' + id + 'dm" width="22" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(' + (iartHash(key + '#d') % 30 - 15) + ')"><path d="M0,2 Q5.5,-1 11,2 T22,2" fill="none" stroke="' + M[0] + '" stroke-width=".9"/><path d="M0,5 Q5.5,2 11,5 T22,5" fill="none" stroke="' + M[2] + '" stroke-width=".8"/></pattern>' +
    '<radialGradient id="' + id + 'dp" cx=".35" cy=".35"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>' +
    '<pattern id="' + id + 'hm" width="9" height="8" patternUnits="userSpaceOnUse"><ellipse cx="2.5" cy="2" rx="2.4" ry="1.9" fill="url(#' + id + 'dp)"/><ellipse cx="7" cy="6" rx="2.2" ry="1.8" fill="url(#' + id + 'dp)"/></pattern>' +
    '<pattern id="' + id + 'sc" width="10" height="7" patternUnits="userSpaceOnUse"><path d="M0,7 A5,5 0 0,1 10,7" fill="none" stroke="#1a0806" stroke-width="1"/><path d="M1.5,6 A3.6,3.6 0 0,1 8.5,6" fill="none" stroke="#fff" stroke-width=".5" opacity=".5"/><path d="M-5,3.5 A5,5 0 0,1 5,3.5 M5,3.5 A5,5 0 0,1 15,3.5" fill="none" stroke="#1a0806" stroke-width="1"/></pattern>' +
    '<linearGradient id="' + id + 'bo" x1="0" x2="1"><stop offset="0" stop-color="#8a8170"/><stop offset=".45" stop-color="#efe9da"/><stop offset="1" stop-color="#9c927c"/></linearGradient>' +
    '<pattern id="' + id + 'cm" width="6" height="5" patternUnits="userSpaceOnUse"><rect width="6" height="5" fill="' + M[2] + '"/><circle cx="3" cy="2.5" r="2.1" fill="none" stroke="' + M[0] + '" stroke-width="1"/><circle cx="0" cy="0" r="2.1" fill="none" stroke="' + M[1] + '" stroke-width="1"/><circle cx="6" cy="0" r="2.1" fill="none" stroke="' + M[1] + '" stroke-width="1"/><circle cx="0" cy="5" r="2.1" fill="none" stroke="' + M[1] + '" stroke-width="1"/><circle cx="6" cy="5" r="2.1" fill="none" stroke="' + M[1] + '" stroke-width="1"/></pattern>' +
    '<pattern id="' + id + 'qt" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="' + leather[0] + '"/><rect width="12" height="12" fill="none" stroke="' + leather[2] + '" stroke-width="1.2" opacity=".55"/><circle cx="6" cy="6" r="3.6" fill="#fff" opacity=".12"/></pattern>' +
    '<pattern id="' + id + 'sd" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="5.5" cy="5.5" r="1.8" fill="' + M[1] + '" stroke="#0c0a09" stroke-opacity=".5" stroke-width=".5"/><circle cx="4.9" cy="4.9" r=".6" fill="#fff" opacity=".8"/></pattern>' +
    '<pattern id="' + id + 'fu" width="6" height="8" patternUnits="userSpaceOnUse"><path d="M1,8 q1,-5 0,-8 M4,8 q-1,-4 1,-8" stroke="#1c1917" stroke-width=".6" fill="none" opacity=".6"/></pattern>' +
    '<pattern id="' + id + 'sm" width="10" height="8" patternUnits="userSpaceOnUse"><path d="M0,0 Q0,7 5,8 Q10,7 10,0 Z" fill="' + M[1] + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".7"/><path d="M2,1 Q2,5 5,6" fill="none" stroke="' + M[0] + '" stroke-width=".8" opacity=".8"/><path d="M-5,4 Q-5,11 0,12 Q5,11 5,4 Z M5,4 Q5,11 10,12 Q15,11 15,4 Z" fill="' + M[2] + '" stroke="#0c0a09" stroke-opacity=".6" stroke-width=".7"/></pattern>' +
    '<pattern id="' + id + 'bn" width="200" height="6" patternUnits="userSpaceOnUse"><path d="M0,3 Q50,1.5 100,3 T200,3" fill="none" stroke="#3a3226" stroke-width="1.1"/></pattern>' +
    '<filter id="' + id + 'hw" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="' + (iartHash(key) % 41) + '"/><feDisplacementMap in="SourceGraphic" scale="6"/><feGaussianBlur stdDeviation=".6"/></filter>' +
    '<filter id="' + id + 'ru" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="3" seed="' + (iartHash(key) % 37) + '" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 .55 0 0 0 0 .2 0 0 0 0 .06 0 0 0 -11 4.9" result="a"/><feComposite in="a" in2="SourceAlpha" operator="in"/></filter>' +
    '<filter id="' + id + 'fs" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation=".7" result="b"/><feGaussianBlur in="SourceGraphic" stdDeviation="2.6" result="b2"/><feMerge><feMergeNode in="b2"/><feMergeNode in="b"/></feMerge></filter>' +
    '<linearGradient id="' + id + 'w" x1="0" x2="1"><stop offset="0" stop-color="#3f2a1a"/><stop offset=".5" stop-color="#92603a"/><stop offset="1" stop-color="#3f2a1a"/></linearGradient>' +
    '<linearGradient id="' + id + 's" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
    '<linearGradient id="' + id + 'mL" x1="0" x2="1"><stop offset="0" stop-color="' + M[1] + '"/><stop offset=".55" stop-color="' + M[0] + '"/><stop offset="1" stop-color="#fff"/></linearGradient>' +
    '<linearGradient id="' + id + 'mD" x1="0" x2="1"><stop offset="0" stop-color="' + M[2] + '"/><stop offset=".5" stop-color="' + M[1] + '"/><stop offset="1" stop-color="' + M[2] + '"/></linearGradient>' +
    '<linearGradient id="' + id + 'h" x1="0" x2="1"><stop offset="0" stop-color="#0c0a09"/><stop offset=".3" stop-color="' + M[0] + '"/><stop offset=".55" stop-color="' + M[1] + '"/><stop offset="1" stop-color="' + M[2] + '"/></linearGradient>' +
    '<linearGradient id="' + id + 'A" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + AC[0] + '"/><stop offset=".5" stop-color="' + AC[1] + '"/><stop offset="1" stop-color="' + AC[2] + '"/></linearGradient>' +
    '<linearGradient id="' + id + 'Av" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + AC[0] + '"/><stop offset=".35" stop-color="' + AC[1] + '"/><stop offset="1" stop-color="' + AC[2] + '"/></linearGradient>' +
    '<radialGradient id="' + id + 'As" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="' + AC[0] + '"/><stop offset=".6" stop-color="' + AC[1] + '"/><stop offset="1" stop-color="' + AC[2] + '"/></radialGradient>' +
    '<radialGradient id="' + id + 'S" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".07" stop-color="' + M[0] + '"/><stop offset=".3" stop-color="' + M[1] + '"/><stop offset=".62" stop-color="' + M[2] + '"/><stop offset=".86" stop-color="' + M[1] + '"/><stop offset="1" stop-color="' + M[2] + '"/></radialGradient>' +
    '<linearGradient id="' + id + 'L" x1="0" x2="1"><stop offset="0" stop-color="' + leather[2] + '"/><stop offset=".35" stop-color="' + leather[0] + '"/><stop offset=".6" stop-color="' + leather[1] + '"/><stop offset="1" stop-color="' + leather[2] + '"/></linearGradient>' +
    '<radialGradient id="' + id + 'gl" cx=".3" cy=".2" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>' +
    '<clipPath id="' + id + 'cl"><rect x="0" y="0" width="100" height="240"/></clipPath><clipPath id="' + id + 'ct"><rect x="0" y="0" width="200" height="84"/></clipPath>' +
    '<filter id="' + id + 'p" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="2" dy="4" stdDeviation="2.4" flood-color="#000" flood-opacity=".5"/></filter>' +
    '<radialGradient id="' + id + 'e" cx=".4" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '" stop-opacity=".9"/></radialGradient>' +
    '<radialGradient id="' + id + 'a"><stop offset="0" stop-color="' + c1 + '" stop-opacity=".55"/><stop offset=".6" stop-color="' + c2 + '" stop-opacity=".18"/><stop offset="1" stop-color="' + c2 + '" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="' + id + 'Q"><stop offset="0" stop-color="#ef4444" stop-opacity=".7"/><stop offset="1" stop-color="#ef4444" stop-opacity="0"/></radialGradient><radialGradient id="' + id + 'P"><stop offset="0" stop-color="#a855f7" stop-opacity=".7"/><stop offset="1" stop-color="#a855f7" stop-opacity="0"/></radialGradient>' +
    "<radialGradient id=\"" + id + "hot\"><stop offset=\"0\" stop-color=\"#fffbeb\"/><stop offset=\".35\" stop-color=\"#fde047\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#f97316\" stop-opacity=\"0\"/></radialGradient>" +
    '<linearGradient id="' + id + 'bm" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fffbeb" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
    '<radialGradient id="' + id + 'v"><stop offset=".25" stop-color="#7f1d1d" stop-opacity="0"/><stop offset=".7" stop-color="#7f1d1d" stop-opacity=".55"/><stop offset="1" stop-color="#450a0a" stop-opacity="0"/></radialGradient>' +
    '<filter id="' + id + 'g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
    '<filter id="' + id + 'd" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4"/></filter>' +
    '<filter id="' + id + 'W"><feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/></filter>' +
    '<g id="' + id + 'i"><g transform="' + tiltT + '">' + S.g + deco + cracks + '</g></g>' +
    '<mask id="' + id + 'k" maskUnits="userSpaceOnUse" x="-40" y="-40" width="280" height="320"><use href="#' + id + 'i" filter="url(#' + id + 'W)"/></mask>';
  // essence effects, rarity backdrop, shine
  var X = { R: R, id: id, core: S.core, axis: S.axis, strike: S.strike, cols: cols }, back = '', front = '';
  if (!o.shat) ess.forEach(function (e, j) { if (calm && j > 1) return; var k = (j === 0 ? 1 : j === 1 ? .55 : .3) * (.35 + fr * .65) * (calm ? .75 : 1); if (o.prog != null && o.prog < 1) k *= Math.max(.25, o.prog); X.col = cols[j] || c1; var r = iartEssFx(e, k, X); back += r[0]; front += r[1]; });
  var aura = fr >= .6 && !o.shat ? '<ellipse cx="100" cy="120" rx="' + F(70 + fr * 20) + '" ry="' + F(100 + fr * 14) + '" fill="url(#' + id + 'a)"' + (calm ? ' opacity=".5"/>' : '><animate attributeName="opacity" values=".55;1;.55" dur="3.2s" repeatCount="indefinite"/></ellipse>') : '';
  var circle = '';
  if (fr >= .75 && !o.shat) { var cr = '', cxr = S.core[0], cyr = S.core[1]; for (var q = 0; q < 24; q++) { var qa = q * Math.PI / 12, tx = F(cxr + Math.cos(qa) * 96), ty = F(cyr + Math.sin(qa) * 96); cr += '<text x="' + tx + '" y="' + F(ty + 3) + '" font-size="8" fill="' + c2 + '" text-anchor="middle" transform="rotate(' + F(qa * 57.3 + 90) + ' ' + tx + ' ' + ty + ')">' + IART_RUNES[Math.floor(R() * IART_RUNES.length)] + '</text>'; } circle = '<g opacity=".22" filter="url(#' + id + 'g)"><g><circle cx="' + cxr + '" cy="' + cyr + '" r="104" fill="none" stroke="' + c2 + '" stroke-width=".8"/><circle cx="' + cxr + '" cy="' + cyr + '" r="88" fill="none" stroke="' + c2 + '" stroke-width=".8"/>' + cr + iartSpin(cxr, cyr, 60) + '</g></g>'; }
  var veins = '';
  // a line of glowing runes engraved along the blade or haft, in the colour of the material's magic
  if (fr >= .6 && !o.shat) { var a0 = S.axis[0], a1 = S.axis[S.axis.length - 1], va = Math.atan2(a1[1] - a0[1], a1[0] - a0[0]) * 57.3, nR = Math.round(5 + fr * 4), vp = '';
    for (var vi = 0; vi < nR; vi++) { var t = .14 + vi * (.6 / nR), vx = F(a0[0] + (a1[0] - a0[0]) * t), vy = F(a0[1] + (a1[1] - a0[1]) * t); vp += '<text x="' + vx + '" y="' + vy + '" font-size="6.5" text-anchor="middle" dominant-baseline="middle" fill="' + vcol + '" transform="rotate(' + F(va - 90) + ' ' + vx + ' ' + vy + ')">' + IART_RUNES[Math.floor(R() * IART_RUNES.length)] + '</text>'; }
    veins = '<g mask="url(#' + id + 'k)" filter="url(#' + id + 'g)" opacity=".85">' + vp + '<animate attributeName="opacity" values=".6;.95;.6" dur="7s" repeatCount="indefinite"/></g>'; }
  var glint = !o.shat && !o.noItem ? iartAt(S.axis[0][0], S.axis[0][1], '<g opacity="0">' + iartStar(9, '#fff') + '<animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;.86;.9;.95;1" dur="' + F(6 + R() * 3) + 's" repeatCount="indefinite"/><animateTransform attributeName="transform" type="rotate" values="0;90" dur="1.2s" repeatCount="indefinite"/></g>') : '';
  var shine = fr >= .3 && !o.shat ? '<rect x="-60" y="0" width="34" height="240" fill="url(#' + id + 's)" mask="url(#' + id + 'k)" transform="skewX(-18)" opacity=".8"><animate attributeName="x" values="-60;-60;260" keyTimes="0;.7;1" dur="' + F(5 + R() * 3) + 's" begin="' + F(R() * 3) + 's" repeatCount="indefinite"/></rect>' : '';
  var motes = '';
  if (calm) circle = '';
  if (fr >= .85 && !o.shat) for (var mi = 0; mi < 9; mi++) { var mx = F(40 + R() * 120), my = F(60 + R() * 150), d = F(3 + R() * 4); motes += '<circle cx="' + mx + '" cy="' + my + '" r="' + F(1.4 + R() * 1.8) + '" fill="' + [c1, c2, c3][mi % 3] + '"><animate attributeName="cy" values="' + my + ';' + F(my - 40) + '" dur="' + d + 's" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="' + d + 's" repeatCount="indefinite"/></circle>'; }
  // the forging step being done
  var SF = { b: '', f: '', shake: '' };
  if (o.fx) {
    var sk = iartStep(o.fx).k, stg = String(o.fx).toLowerCase().replace(/^event /, ''), meth = '';
    (o.tx || []).forEach(function (t) { t = String(t); if (t.indexOf(stg + ' ') === 0) meth = t.slice(stg.length + 1).split('~')[0]; });
    var mT = iartTheme(meth), aT = iartTheme(o.mat || o.text), hT = sk === 'pour' || sk === 'heat' ? aT || mT : mT || aT;
    var XS = { R: iartRand(iartHash((meth || stg) + '|' + (o.mat || '')) + (o.seed || 7)), id: id, core: S.core, axis: S.axis, strike: S.strike, cols: mT ? [mT.c, mT.l].concat(cols) : cols, th: hT ? { h0: hT.h0, h1: hT.h1, h2: hT.h2, w0: (mT || {}).w0, w1: (mT || {}).w1 } : null };
    SF = iartStepFx(sk, XS);
    // the method's own effect, strong, and the material's, softer
    var gT = mT || aT;
    if (gT) { defs += '<radialGradient id="' + id + 'th"><stop offset="0" stop-color="' + gT.l + '" stop-opacity=".7"/><stop offset=".4" stop-color="' + gT.c + '" stop-opacity=".35"/><stop offset="1" stop-color="' + gT.c + '" stop-opacity="0"/></radialGradient>';
      SF.b = '<ellipse cx="' + F(S.core[0]) + '" cy="' + F(S.core[1]) + '" rx="105" ry="120" fill="url(#' + id + 'th)"><animate attributeName="opacity" values=".55;1;.55" dur="' + F(1.6 + XS.R() * 1.4) + 's" repeatCount="indefinite"/></ellipse>' + SF.b;
      SF.f += '<rect x="-40" y="-40" width="280" height="320" fill="' + gT.c + '" mask="url(#' + id + 'k)" opacity="0" style="mix-blend-mode:color"><animate attributeName="opacity" values=".15;.4;.15" dur="2s" repeatCount="indefinite"/></rect>'; }
    if (mT && mT.e) { XS.col = mT.c; var mf = iartEssFx(mT.e, .9, XS); SF.b += mf[0]; SF.f += mf[1]; }
    if (aT && aT.e && (!mT || aT.e !== mT.e)) { XS.col = aT.c; var af = iartEssFx(aT.e, sk === 'pour' || sk === 'heat' ? .8 : .4, XS); SF.b += af[0]; SF.f += af[1]; }
  }
  var RF = o.res && IART_RES[o.res] ? iartResFx(o.res, X) : { b: '', f: '', shake: '' };
  SF = { b: SF.b + RF.b, f: SF.f + RF.f, shake: SF.shake, rs: RF.shake };
  var item = '<g filter="url(#' + id + 'p)"><use href="#' + id + 'i"/></g>', out;
  if (o.noItem) { item = ''; veins = ''; shine = ''; back = ''; circle = ''; aura = ''; motes = ''; }
  var p = o.prog == null ? 1 : Math.max(0, Math.min(1, +o.prog)), pp = o.prev == null ? p : Math.max(0, Math.min(1, +o.prev));
  if (o.reveal) {
    // ---- the Awakening: different for every item ----
    var RV = iartRand(iartHash(key + '#rv' + (o.seed || ''))), cx0 = S.core[0], cy0 = S.core[1], GL = 'url(#' + id + 'g)';
    var mTh = iartTheme(o.mat || o.text), e0 = ess[0] || (mTh && mTh.e) || 'flame', mc = mTh ? mTh.c : c1;
    var grp = /flame|doom/.test(e0) ? 'fire' : e0 === 'frost' ? 'ice' : e0 === 'storm' ? 'storm' : /radiant|crown|truth|order|balm/.test(e0) ? 'light' : /shadow|void|spirit|dream|silence|mind/.test(e0) ? 'dark' : /life|rot|venom|beast|stone|tide|sand/.test(e0) ? 'earth' : 'arcane';
    var ENT = { fire: 'rise', ice: 'form', storm: 'drop', light: 'drop', dark: 'form', earth: 'rise', arcane: 'spin' };
    var entry = RV() < .3 ? ['rise', 'drop', 'form', 'spin', 'split'][Math.floor(RV() * 5)] : ENT[grp];
    var T0 = 1.5, big = fr >= .9 ? 3 : fr >= .6 ? 2 : 1, metalish = !/arcane|focus/i.test(String(o.forge || '')) && !T.grain && !T.cloth && !T.hide;
    var rc = cols.concat(['#fff', mc]);
    // how the item arrives
    var clipA = '', ghost = false, wrapO = '', wrapC = '', scan = '';
    if (entry === 'rise' || entry === 'drop') { ghost = true; var vy = entry === 'rise' ? '240;-40' : '-360;-40', sy = entry === 'rise' ? '240;0' : '-10;230';
      clipA = '<animate attributeName="y" values="' + vy + '" dur="' + T0 + 's" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".3 0 .3 1"/>';
      defs += '<clipPath id="' + id + 'c"><rect x="-40" y="' + vy.split(';')[0] + '" width="280" height="320">' + clipA + '</rect></clipPath>';
      scan = '<rect x="20" y="0" width="160" height="3" fill="' + mc + '" filter="' + GL + '"><animate attributeName="y" values="' + sy + '" dur="' + T0 + 's" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".3 0 .3 1"/>' + iartAnim('opacity', '1;1;0', T0 + .1, 0, 0) + '</rect>';
      if (entry === 'drop') { wrapO = '<g><animateTransform attributeName="transform" type="translate" values="0,-40;0,0;0,-6;0,0" keyTimes="0;.6;.8;1" dur="' + (T0 + .3) + 's" fill="freeze"/>'; wrapC = '</g>'; } }
    else if (entry === 'split') { ghost = true; defs += '<clipPath id="' + id + 'c"><rect x="' + F(cx0) + '" y="-40" width="0" height="320"><animate attributeName="x" values="' + F(cx0) + ';-40" dur="' + T0 + 's" fill="freeze"/><animate attributeName="width" values="0;280" dur="' + T0 + 's" fill="freeze"/></rect></clipPath>';
      scan = [-1, 1].map(function (sg) { return '<rect x="' + F(cx0 - 1) + '" y="-20" width="2.5" height="280" fill="' + mc + '" filter="' + GL + '"><animate attributeName="x" values="' + F(cx0 - 1) + ';' + F(cx0 - 1 + sg * 140) + '" dur="' + T0 + 's" fill="freeze"/>' + iartAnim('opacity', '1;1;0', T0, 0, 0) + '</rect>'; }).join(''); }
    else if (entry === 'form') { defs += '<clipPath id="' + id + 'c"><rect x="-40" y="-40" width="280" height="320"/></clipPath>'; wrapO = '<g opacity="0"><animate attributeName="opacity" values="0;.25;.1;.6;.3;1" dur="' + T0 + 's" fill="freeze"/>'; wrapC = '</g>'; }
    else { defs += '<clipPath id="' + id + 'c"><rect x="-40" y="-40" width="280" height="320"/></clipPath>'; var sd = RV() < .5 ? -1 : 1;
      wrapO = '<g transform="translate(' + F(cx0) + ',' + F(cy0) + ')"><g><animateTransform attributeName="transform" type="scale" values="0;1.12;1" keyTimes="0;.8;1" dur="' + T0 + 's" fill="freeze"/><g><animateTransform attributeName="transform" type="rotate" values="' + (sd * 540) + ';0" dur="' + T0 + 's" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".2 0 .2 1"/><g transform="translate(' + F(-cx0) + ',' + F(-cy0) + ')">'; wrapC = '</g></g></g></g>'; }
    // what happens just before it arrives
    var intro = '';
    if (grp === 'fire') { for (var fi = 0; fi < 9; fi++) intro += iartAt(28 + fi * 18, 234, '<g>' + iartFlame(14 + RV() * 16, c1, '#fde047', .4 + RV() * .4) + '<animateTransform attributeName="transform" type="scale" values="0;1.6;1;0" keyTimes="0;.4;.8;1" dur="' + (T0 + 1) + 's" fill="freeze"/></g>'); intro += '<rect x="-40" y="140" width="280" height="120" fill="url(#' + id + 'hot)" opacity="0">' + iartAnim('opacity', '0;.8;0', T0 + 1, 0, 0) + '</rect>'; }
    else if (grp === 'ice') { for (var ci = 0; ci < 9; ci++) { var ix = 24 + ci * 19, ih = 30 + RV() * 60; intro += '<g transform="translate(' + F(ix) + ',236)"><g transform="scale(1,0)"><animateTransform attributeName="transform" type="scale" values="1,0;1,1;1,1" keyTimes="0;.7;1" dur="' + T0 + 's" fill="freeze"/><path d="M-7,0 L' + F((RV() - .5) * 10) + ',' + F(-ih) + ' L7,0 Z" fill="#e0f2fe" stroke="#7dd3fc" stroke-width=".8" opacity=".85">' + iartAnim('opacity', '.85;.85;0', T0 + .2, 0, 0) + '</path></g></g>'; } intro += iartShards(RV, cx0, 200, 16, '#e0f2fe', T0); }
    else if (grp === 'storm') { intro += '<ellipse cx="' + F(cx0) + '" cy="-14" rx="120" ry="34" fill="#1e293b" opacity="0" filter="url(#' + id + 'd)">' + iartAnim('opacity', '0;.9;.9;0', T0 + 1.2, 0, 0) + '</ellipse>'; for (var bi = 0; bi < 3; bi++) intro += '<polyline points="' + iartBolt([cx0 + (RV() - .5) * 80, -10], bi ? [cx0 + (RV() - .5) * 120, 120 + RV() * 80] : [cx0, cy0], RV) + '" fill="none" stroke="' + (bi ? '#93c5fd' : '#fff') + '" stroke-width="' + (bi ? 1.6 : 3.4) + '" filter="' + GL + '" opacity="0"><animate attributeName="opacity" values="0;1;0;1;0" dur=".5s" begin="' + F(bi ? .5 + bi * .35 : T0 - .15) + 's" fill="freeze"/></polyline>'; intro += '<circle cx="' + F(cx0) + '" cy="' + F(cy0) + '" r="130" fill="url(#' + id + 'hot)" style="mix-blend-mode:screen" opacity="0">' + iartAnim('opacity', '0;.9;0', .5, T0 - .1, 0) + '</circle>'; }
    else if (grp === 'light') { intro += '<rect x="' + F(cx0 - 30) + '" y="-40" width="60" height="0" fill="url(#' + id + 'bm)" opacity=".9"><animate attributeName="height" values="0;300;300" keyTimes="0;.6;1" dur="' + T0 + 's" fill="freeze"/>' + iartAnim('opacity', '.9;.9;0', T0 + 1.2, 0, 0) + '</rect>'; for (var li = 0; li < 14; li++) { var lx = cx0 + (RV() - .5) * 60, ld = .8 + RV() * .8; intro += '<circle cx="' + F(lx) + '" cy="-10" r="' + F(1 + RV() * 1.5) + '" fill="#fffbeb" opacity="0"><animate attributeName="cy" values="-10;' + F(cy0) + '" dur="' + F(ld) + 's" begin="' + F(RV() * .8) + 's" fill="freeze"/><animate attributeName="opacity" values="0;1;0" dur="' + F(ld) + 's" begin="' + F(RV() * .8) + 's" fill="freeze"/></circle>'; } }
    else if (grp === 'dark') { intro += '<ellipse cx="' + F(cx0) + '" cy="' + F(cy0) + '" rx="0" ry="0" fill="#05010a" stroke="' + c1 + '" stroke-width="2.5" filter="' + GL + '"><animate attributeName="rx" values="0;70;80;0" keyTimes="0;.5;.8;1" dur="' + (T0 + .6) + 's" fill="freeze"/><animate attributeName="ry" values="0;100;110;0" keyTimes="0;.5;.8;1" dur="' + (T0 + .6) + 's" fill="freeze"/></ellipse>'; for (var di = 0; di < 3; di++) intro += '<g opacity="0">' + iartAnim('opacity', '0;.8;0', T0 + .6, 0, 0) + '<path d="M' + F(cx0) + ',' + F(cy0) + ' q' + (30 + di * 15) + ',-10 ' + (45 + di * 18) + ',' + (30 + di * 8) + '" stroke="' + c1 + '" stroke-width="' + (4 - di) + '" fill="none">' + iartSpin(cx0, cy0, 1.2 + di * .4, di % 2) + '</path></g>'; }
    else { var ef = iartEssFx(e0, 1, { R: RV, id: id, core: S.core, axis: S.axis, strike: S.strike, cols: cols, col: c1 }); intro += '<g opacity="0">' + iartAnim('opacity', '0;1;1;0', T0 + .8, 0, 0) + ef[0] + ef[1] + '</g>'; if (grp === 'earth') intro += iartBurst(RV, cx0, 232, 18, ['#a8a29e', c1, '#78716c'], T0 - .2, 1.2); }
    // the circle beneath it
    var cs = Math.floor(RV() * 3), circ0 = cs === 0 ? iartRuneCircle(RV, 100, 224, 86, mc, .3, (RV() < .5 ? 1 : -1) * (14 + RV() * 10), 0, GL) : cs === 1 ? '<g opacity="0">' + iartAnim('opacity', '0;.8;.8;.25', 4, .2, 0) + iartRuneCircle(RV, cx0, cy0, 98, c1, 1, (RV() < .5 ? 1 : -1) * 30, .2, GL) + '</g>' : iartRuneCircle(RV, 100, 224, 70, mc, .3, 18, 0, GL) + iartRuneCircle(RV, 100, 224, 46, c2, .3, -12, .3);
    // the heat leaving it (metal) or its magic settling (everything else)
    var settle = metalish ? '<rect x="-40" y="-40" width="280" height="320" fill="#fffbeb" mask="url(#' + id + 'k)" opacity="0"><animate attributeName="fill" values="#fffbeb;#fde047;#f97316;#b91c1c" dur="2.4s" begin="' + (T0 - .2) + 's" fill="freeze"/>' + iartAnim('opacity', '0;.95;.75;.3;0', 2.4, T0 - .2, 0) + '</rect>' : '<rect x="-40" y="-40" width="280" height="320" fill="' + c1 + '" mask="url(#' + id + 'k)" opacity="0">' + iartAnim('opacity', '0;.9;.5;0', 2, T0 - .2, 0) + '</rect>';
    var rings = ''; for (var gi = 0; gi < big; gi++) rings += iartRing(cx0, cy0, 120 + gi * 35, gi ? c2 : c1, 4 - gi, 1.1 + gi * .2, T0 + gi * .22, 0, 0, GL);
    out = defs + '</defs>' + circ0 + intro +
      (fr >= .45 ? '<g opacity="0">' + iartAnim('opacity', '0;1;1;.35', 4, T0 - .1, 0) + iartRays(cx0, cy0, 12 + Math.floor(RV() * 4) * 4, 190, c1, .28, (RV() < .5 ? 1 : -1) * (20 + RV() * 20)) + '</g>' : '') +
      '<g opacity="0">' + iartAnim('opacity', '0;1', .8, T0, 0) + circle + aura + back + '</g>' +
      '<g><animateTransform attributeName="transform" type="translate" values="0,0;0,-5;0,0" dur="' + F(3 + RV()) + 's" begin="' + (T0 + .1) + 's" repeatCount="indefinite"/>' + (ghost ? '<g opacity=".15" style="filter:grayscale(1) brightness(.6)">' + item + '</g>' : '') + wrapO + '<g clip-path="url(#' + id + 'c)">' + item + '<g opacity="0">' + iartAnim('opacity', '0;1', 1.2, T0 + 1.9, 0) + veins + '</g></g>' + settle + shine + wrapC + '</g>' +
      rings + iartBurst(RV, cx0, cy0, 14 + Math.round(fr * 24), ['#fff7d6', c1, c2, mc], T0, 1.6) +
      iartConverge(RV, cx0, cy0, 18 + big * 8, rc, 1.1, .2, 0, GL) +
      '<g opacity="0">' + iartAnim('opacity', '0;1', .8, T0 + .2, 0) + '<g style="mix-blend-mode:screen" opacity=".85" filter="url(#' + id + 'fs)">' + front + '</g>' + motes + '</g>' +
      '<circle cx="' + F(cx0) + '" cy="' + F(cy0) + '" r="0" fill="#fff" opacity="0" filter="' + GL + '">' + iartAnim('r', '0;' + (90 + big * 20), .9, T0, 0) + iartAnim('opacity', '0;.9;0', .9, T0, 0) + '</circle>' + scan;
  } else if (p >= 1 && pp >= 1) out = defs + '</defs>' + circle + aura + back + SF.b + '<g>' + SF.rs + '<g>' + SF.shake + item + veins + shine + glint + SF.f + '</g></g>' + '<g style="mix-blend-mode:screen" opacity=".85" filter="url(#' + id + 'fs)">' + front + '</g>' + motes;
  else {
    var y1 = F(240 - 240 * p), y0 = F(240 - 240 * pp);
    out = defs + '<clipPath id="' + id + 'c"><rect x="-40" y="' + y1 + '" width="280" height="320"><animate attributeName="y" from="' + y0 + '" to="' + y1 + '" dur="1.4s" fill="freeze"/></rect></clipPath></defs>' + back + SF.b +
      '<g>' + SF.rs + '<g>' + SF.shake + '<g opacity=".16" style="filter:grayscale(1)">' + item + '</g><g clip-path="url(#' + id + 'c)">' + item + veins + '</g>' + SF.f + '</g></g>' + '<g style="mix-blend-mode:screen" opacity=".85" filter="url(#' + id + 'fs)">' + front + '</g>' +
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

// Every picture is drawn by the forge itself. Clear out anything an older version saved from an online image service.
function itemPic(o) { return itemArt(o); }
(function () { try { localStorage.removeItem('grandforge.aipaint'); localStorage.removeItem('grandforge.libseeds'); if (window.indexedDB && indexedDB.deleteDatabase) indexedDB.deleteDatabase('grandforge-paintings'); } catch (e) {} })();

// What went into the item shows on it: technique names (stage + method, with the roll result) and the material
function iartTraits(tx, mat) {
  var t = (tx || []).join(' | ').toLowerCase(), m = String(mat || '').toLowerCase(), T = {};
  T.fold = /fold|layer|damascus|pattern|twist|weave/.test(t);
  if (/quench|temper|cool|bath|douse|plunge/.test(t)) T.quench = /ice|frost|snow|cold|glacier/.test(t) ? '#7dd3fc' : /blood/.test(t) ? '#dc2626' : /oil|tallow|amber/.test(t) ? '#d4a017' : /fire|lava|flame|magma|ember/.test(t) ? '#f97316' : /void|shadow|night|ink/.test(t) ? '#7c3aed' : /water|brine|sea|tide|river|rain/.test(t) ? '#93c5fd' : '#cbd5e1';
  T.hammer = /hammer|beat|strik|pound|anvil|draw|upset|swage/.test(t);
  T.inlay = /gild|inlay|gold|silver|filigree|chase/.test(t);
  T.engrave = /engrav|etch|rune|inscri|carv|sigil|glyph|script/.test(t);
  T.serrate = /serrat|tooth|teeth|\bsaw|barb|jag|fang/.test(t);
  T.nicks = Math.min(4, (t.match(/~fail/g) || []).length);
  T.rust = /~nat1/.test(t);
  T.scales = /dragon|scale|wyrm|drake/.test(m);
  T.speck = /star|meteor|astral|sky|comet/.test(m);
  T.crystal = /crystal|glass|ice|diamond|quartz|prism/.test(m);
  T.grain = /wood|oak|yew|root|bark|branch|ash\b/.test(m);
  T.bone = /bone|ivory|horn|tooth|skull/.test(m);
  T.rivet = /rivet/.test(t);
  T.stitch = /stitch|lacing|seam|sinew|strap|knot/.test(t);
  T.links = /chain|link/.test(t);
  T.feather = /feather|plume|fletch/.test(t + ' ' + m);
  T.horn = /horn|antler/.test(t);
  T.heart = /heart|engine|phoenix|spirit cage/.test(t) || /heart|core|phylactery/.test(m);
  T.gears = /clockwork|gear|hourglass|chrono/.test(t);
  T.wire = /wire|thread|string|strand/.test(t);
  T.vine = /vine|greenwood|wild whittling|worldroot|yggdrasil/.test(t + ' ' + m);
  T.gems = /gem|jewel/.test(t);
  T.skull = /skull|grave|lich|death|bone flute/.test(t + ' ' + m);
  T.cloth = /silk|weave|ectoplasm|padded/.test(m);
  T.hide = /hide|leather|wolf|fur|pelt/.test(m);
  T.metalM = /iron|steel|mithral|silver|adamant|bronze|metal|sunsteel|lawsteel|gravesteel|moonsilver|nebulite|rod/.test(m);
  if (/chitin|carapace/.test(m)) T.scales = true;
  // the grip wrap from the techniques used on it
  T.wrap = /silk/.test(t) ? ['#a78bfa', '#5b21b6', '#1e1036'] : /shark|ray|eel/.test(t) ? ['#9ca3af', '#4b5563', '#111827'] : /dragonhide|wyvern|crimson|red/.test(t) ? ['#dc2626', '#7f1d1d', '#2a0808'] : /fur|wolf|bear/.test(t) ? ['#a8a29e', '#57534e', '#1c1917'] : /gold|royal/.test(t) ? ['#fde68a', '#b45309', '#3a1d05'] : null;
  return T;
}

// sparks flying out in arcs and falling under gravity: once (kept at the end), or every `per` seconds
function iartBurst(R, x, y, n, cols, begin, dur, per) {
  var F = iartF, out = '';
  for (var i = 0; i < n; i++) {
    var a = -Math.PI / 2 + (R() - .5) * 2.6, v = 30 + R() * 70, dx = Math.cos(a) * v, dy = Math.sin(a) * v, fall = 50 + R() * 60, d = dur * (.7 + R() * .5), col = cols[i % cols.length];
    var path = 'M0,0 Q' + F(dx * .6) + ',' + F(dy * 1.1) + ' ' + F(dx) + ',' + F(dy + fall), sp = '<path d="M0,0 l' + F(-dx * .05) + ',' + F(-dy * .05) + '" stroke="' + col + '" stroke-width="' + F(1 + R() * 1.4) + '" stroke-linecap="round" opacity="0">';
    if (per) { var t0 = Math.min(.9, begin / per), t1 = Math.min(.99, t0 + d / per), kt = '0;' + F(t0) + ';' + F(t1) + ';1';
      sp += '<animateMotion path="' + path + '" dur="' + per + 's" keyPoints="0;0;1;1" keyTimes="' + kt + '" calcMode="linear" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0;0" keyTimes="' + kt + '" dur="' + per + 's" repeatCount="indefinite"/>'; }
    else sp += '<animateMotion path="' + path + '" dur="' + F(d) + 's" begin="' + F(begin) + 's" fill="freeze"/><animate attributeName="opacity" values="1;1;0" dur="' + F(d) + 's" begin="' + F(begin) + 's" fill="freeze"/>';
    out += '<g transform="translate(' + F(x) + ',' + F(y) + ')">' + sp + '</path></g>';
  }
  return out;
}
