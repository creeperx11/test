// Splits a picture library file saved from the DM page (grandforge-pictures.json) into assets/paintings/<kind>-<group>.webp
// Usage: node tools/importpics.js path/to/grandforge-pictures.json
const fs = require('fs'), path = require('path');
const src = process.argv[2]; if (!src) { console.error('Give the library file'); process.exit(1); }
const lib = JSON.parse(fs.readFileSync(src, 'utf8')), out = path.join(__dirname, '..', 'assets', 'paintings');
fs.mkdirSync(out, { recursive: true }); let n = 0, skipped = [];
for (const [k, d] of Object.entries(lib)) {
  const m = /^data:image\/(webp|jpeg|png);base64,(.+)$/.exec(d || '');
  if (!/^[a-z]+-[a-z]+$/.test(k) || !m) { skipped.push(k); continue; }
  // the page asks for .webp; store others under that name too (browsers read the real type from the content)
  fs.writeFileSync(path.join(out, k + '.webp'), Buffer.from(m[2], 'base64')); n++;
}
console.log('wrote', n, 'pictures to', out, skipped.length ? 'skipped ' + skipped.join(',') : '');
