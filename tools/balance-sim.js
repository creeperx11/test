// Balance simulation: forges many items at every campaign stage, for a new smith and a veteran,
// and prints success rates, item strength and shatter rates next to what each stage is meant to give.
// Usage: node tools/balance-sim.js [forgings per stage per smith, default 30] [path to GrandForge.html]
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const N = +process.argv[2] || 30;
const ST = (process.argv[4] || '1-10').split('-').map(Number);
const FILE = process.argv[3] || path.join(__dirname, '..', 'GrandForge.html');
const mock = fs.readFileSync(path.join(__dirname, '..', 'tests', 'mockroom.js'), 'utf8');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext();
  const html = fs.readFileSync(FILE, 'utf8');
  await ctx.route('http://forge.test/**', q => q.fulfill({ body: html, contentType: 'text/html' }));
  await ctx.addInitScript(mock);
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://forge.test/'); await p.waitForTimeout(2500);
  const rows = [];
  for (let st = ST[0] - 1; st < (ST[1] || ST[0]); st++) for (const who of ['new', 'typical', 'veteran']) {
    const r = await p.evaluate(([st, who, N]) => {
      SND.on = false; RM = true; try { closeO('ebO') } catch (e) {}
      const lvl = 2 * st + 1, prof = 2 + Math.floor((lvl - 1) / 4), abil = lvl >= 8 ? 5 : lvl >= 4 ? 4 : 3, mod = prof + abil;
      const name = 'Sim' + who;
      REN.stats = []; REN.outc = []; localStorage.setItem(AK, '[]');
      REN.stree = REN.stree || {}; REN.tuse = REN.tuse || {};
      const TREE = ['h1','h2','h3','h9','h4','f1','f2','f3','f9','f4','a1','a3','a9','a2','w1','w2','w3','w9','w4','l1','l9','l10','l3','c1','c2','c9','c3','h5','f5','a4'];
      const rank = who === 'new' ? 0 : who === 'typical' ? st : 10;
      const fixSkill = () => { const M = fskMap(); M[pkey(name)] = { n: name, x: FSKT[rank] }; };
      REN.stree[pkey(name)] = who === 'new' ? [] : who === 'typical' ? TREE.slice(0, 3 * st) : TREE;
      walletOf(name).ren = 1e6;
      const kinds = Object.keys(DATA).slice(0, 4), out = { ok: 0, checks: 0, great: 0, nat1: 0, fail: 0, tf: [], sh: 0, inst: [], fsk: 0 };
      for (let i = 0; i < N; i++) {
        fixSkill(); S = fresh(kinds[i % kinds.length]); S.tier = st; S.owner = name; S.mod = mod;
        const m = document.getElementById('modI'); if (m) m.value = mod;
        let g = 0;
        while (!S.done && g++ < 90) {
          const s = cur();
          if (s.kind === 'material') { S.picks[s.id] = Math.floor(Math.random() * Math.min(10, s.rows.length)); confirmMaterial() }
          else if (s.kind === 'method') { if (S.picks[s.id] == null) S.picks[s.id] = Math.floor(Math.random() * Math.min(8, s.rows.length)); if (!S.res[s.id]) { if (m) m.value = mod; if (i === 0 && !out.fsk) out.fsk = fskNow(); strike(1 + Math.floor(Math.random() * 20)) } else next() }
          else if (s.kind === 'event') { if (!S.res[s.id]) applyEvent(1 + Math.floor(Math.random() * 10)); else next() }
          else awaken(1 + Math.floor(Math.random() * 20));
        }
        Object.values(S.res || {}).forEach(v => { const o = v && v.outcome; if (!o || !OUT[o]) return; out.checks++; if (!OUT[o].bad) out.ok++; if (/^(great|legendary|nat20)$/.test(o)) out.great++; });
        try { saveArmory() } catch (e) {}
        out.inst.push(S.inst || 0);
        try { document.querySelectorAll('.ov.vi').forEach(o => o.classList.remove('vi')) } catch (e) {}
      }
      
      (REN.stats || []).forEach(s => { out.tf.push(s.tf); if (s.sh) out.sh++ });
      const RORD = ['common', 'uncommon', 'rare', 'very-rare', 'legendary', 'artifact'], cap = lvl >= 17 ? 4 : lvl >= 11 ? 3 : lvl >= 5 ? 2 : 1; out.over = 0; out.rar = {};
      armory().slice(0, N).forEach(x => { const r = rarityOf(x).r; out.rar[r] = (out.rar[r] || 0) + 1; if (RORD.indexOf(r) > cap) out.over++ });
      const C = balCfg(), A = F().awaken.length;
      return { st, who, mod, fsk: out.fsk, succ: out.checks ? out.ok / out.checks : 0, great: out.checks ? out.great / out.checks : 0, tf: out.tf.reduce((a, b) => a + b, 0) / Math.max(1, out.tf.length), target: C.fr[st], shatter: out.sh / N, inst: out.inst.reduce((a, b) => a + b, 0) / N, over: out.over / N, rar: out.rar, n: out.tf.length };
    }, [st, who, N]);
    rows.push(r);
    console.log(JSON.stringify(r));
  }
  console.log('\nstage smith    mod bonus  success  great  strength  target  shatter  instability');if(0)console.log('  success  great  strength  target  shatter  instability');
  rows.forEach(r => console.log([String(r.st + 1).padStart(5), r.who.padEnd(8), String(r.mod).padStart(3), ('+' + r.fsk).padStart(5), (Math.round(r.succ * 100) + '%').padStart(8), (Math.round(r.great * 100) + '%').padStart(6), (Math.round(r.tf * 100) + '%').padStart(9), (Math.round(r.target * 100) + '%').padStart(7), (Math.round(r.shatter * 100) + '%').padStart(8), r.inst.toFixed(1).padStart(12), (Math.round(r.over * 100) + '%').padStart(13)].join(' ')));
  if (errs.length) console.log('page errors:', errs.slice(0, 5));
  await b.close();
})();
