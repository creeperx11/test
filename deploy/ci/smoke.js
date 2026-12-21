// Loads each forge page in a real browser and fails if one is blank or throws.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); let bad = 0;
  for (const [u, min] of [['/Player.html', 2000], ['/Player.html?tv', 50], ['/GrandForge.html', 5000]]) {
    const p = await b.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.goto('http://127.0.0.1:8000' + u); await p.waitForTimeout(4000);
    const n = await p.evaluate(() => document.body.innerText.trim().length);
    const ok = n >= min && !errs.length; if (!ok) bad++;
    console.log(ok ? 'pass' : 'FAIL', u, 'text', n, errs.join(' | '));
    await p.close();
  }
  await b.close(); process.exit(bad ? 1 : 0);
})();
