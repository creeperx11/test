#!/usr/bin/env node
/*
 * Writes the sellable (core) edition as its own source tree, for the private product repo.
 *   node tools/export-core.js /path/to/grand-forge-core
 * The copy has no setting code: marked spans are cut, core-shims.js is inlined, stray names
 * are rewritten, and every file is checked for setting names and for the owner's site before
 * it is written. Its build (node tools/build.js) makes GrandForge.html and Player.html.
 */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), OUT = path.resolve(process.argv[2] || '');
if (!process.argv[2] || !fs.existsSync(path.join(OUT, '.git'))) { console.error('Give the product repo folder (a git checkout).'); process.exit(1); }
const W = require('./core-words.js');
const EB_SPAN = /\/\*@EB\{\*\/[\s\S]*?\/\*\}@EB(?::([\s\S]*?))?\*\//g;
const core = (t) => { t = t.replace(EB_SPAN, (m, a) => a || ''); W.replace.forEach(([re, to]) => { t = t.replace(re, to); }); return t; };
const PRIVATE = [/grandforge-dndforge/i, /creeperx11/i, /ivan1122/i, /claude\.ai\/code\/session/i];
const bad = [];
function check(rel, t) {
  const re = new RegExp(W.banned.source, 'gi'); let m; const hit = {};
  while ((m = re.exec(t))) hit[m[0]] = 1;
  PRIVATE.forEach(p => { const x = t.match(p); if (x) hit[x[0]] = 1; });
  if (Object.keys(hit).length) bad.push(rel + ': ' + Object.keys(hit).join(', '));
}
const files = {};
const put = (rel, t) => { files[rel] = t; };
const text = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

// Sources
put('src/app.html', core(text('src/app.html')).replace(/var EDITION='full'/, "var EDITION='core'").replace('/*__CORE_SHIMS__*/', () => text('src/core-shims.js')));
put('src/player.html', core(text('src/player.html')).replace(/var EDITION='full'/g, "var EDITION='core'"));
// Build: the same script, without the two-edition part (the product has one edition).
let build = text('tools/build.js');
const cut = build.indexOf('/* ------------------------------------------------------------------ */\n/* Core edition');
build = build.slice(0, cut).replace(/\/\* Editions\.[\s\S]*?\*\/\n/, '').replace("const KHORIMG = 'assets/khorvaire.webp';", "const KHORIMG = '';").replace(/^const MAPDATA = .*$/m, "const MAPDATA = 'null'; // no built-in world map: each DM uploads their own");
put('tools/build.js', core(build));
['tools/itemart.js', 'tools/site.js', 'tools/keywords.js', 'tools/forgespells.js', 'tools/expansion.js', 'tools/expansion2.js', 'tools/expansion3.js', 'tools/newforges.js'].forEach(f => put(f, core(text(f))));
// Server, site files and deploy
['cloudflare/worker.js', 'sw.js', 'manifest-player.webmanifest', 'manifest-dm.webmanifest', 'index.html', '_headers', 'deploy/ci/smoke.js', 'deploy/ci/check-and-go-live.yml'].forEach(f => put(f, core(text(f))));
put('wrangler.jsonc', text('wrangler.core.jsonc').replace(/^\/\/.*\n/gm, '').replace('"directory": "core"', '"directory": "."'));
put('.assetsignore', text('.assetsignore').split('\n').filter(l => l && !/^core$|wrangler\.core/.test(l)).join('\n') + '\n');
// Store page for the sellable edition (served at /shop/)
put('shop/index.html', core(text('shop/index.html')));
put('.gitignore', 'node_modules/\n.wrangler/\n.dev.vars\ntests/out/\n');
// Tests that do not depend on the campaign setting
fs.readdirSync(path.join(ROOT, 'tests')).filter(f => /\.js$/.test(f) && !/^eb/.test(f)).forEach(f => {
  const t = text('tests/' + f); const re = new RegExp(W.banned.source, 'i');
  if (!re.test(t) && !PRIVATE.some(p => p.test(t)) && !/CITIES\[0\]/.test(t)) put('tests/' + f, t);
});
// Check everything before writing
Object.keys(files).forEach(rel => check(rel, files[rel]));
if (bad.length) { console.error('Not exported, setting or private names found:\n  ' + bad.join('\n  ')); process.exit(1); }
Object.keys(files).forEach(rel => { const p = path.join(OUT, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, files[rel]); });
// Binary and third-party files copied as they are
const copyDir = (d) => fs.readdirSync(path.join(ROOT, d)).forEach(n => { const s = path.join(ROOT, d, n); if (fs.statSync(s).isDirectory()) return copyDir(path.join(d, n)); fs.mkdirSync(path.join(OUT, d), { recursive: true }); fs.copyFileSync(s, path.join(OUT, d, n)); });
['icons', 'vendor', 'original', 'shop'].forEach(copyDir);
console.log('Exported ' + Object.keys(files).length + ' text files plus icons, vendor and original to ' + OUT);
