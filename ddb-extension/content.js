// Grand Forge link for D&D Beyond.
// Adds a "Forge" tab to D&D Beyond character sheets. The tab opens the Grand Forge player page in a side panel,
// and every dice roll made on the sheet is passed to it, so it can answer the forge's roll calls.
(function () {
  if (window.__gfLoaded) return; window.__gfLoaded = true;
  if (!/\/characters\/\d+/.test(location.pathname)) return;

  var tab = document.createElement('button'); tab.id = 'gfTab'; tab.title = 'Grand Forge';
  tab.innerHTML = '<i></i>🔨 Forge';
  var panel = document.createElement('div'); panel.id = 'gfPanel';
  panel.innerHTML = '<div class="gfh"><span>🔨 Grand Forge</span><button id="gfDbg" title="Not seeing your rolls? Copy a report to send">🐞</button><button id="gfWide" title="Wider or narrower">↔</button><button id="gfClose">✕ Hide</button></div>';
  var frame = document.createElement('iframe'); frame.title = 'Grand Forge';
  frame.src = chrome.runtime.getURL('panel.html'); frame.allow = 'autoplay';
  panel.appendChild(frame);
  document.body.appendChild(tab); document.body.appendChild(panel);
  var wide = false;
  tab.onclick = function () { panel.classList.toggle('open'); };
  panel.querySelector('#gfClose').onclick = function () { panel.classList.remove('open'); };
  panel.querySelector('#gfDbg').onclick = function () { askDebug(); };
  panel.querySelector('#gfWide').onclick = function () { wide = !wide; panel.style.width = wide ? 'min(760px,70vw)' : ''; };

  function send(m) { try { frame.contentWindow.postMessage(m, '*'); } catch (e) {} }

  // ---- The character's name ----
  function charName() {
    var sel = ['.ddbc-character-tidbits__heading h1', '[class*="CharacterTidbits"] h1', '[class*="character-tidbits"] h1', 'h1[class*="CharacterName"]', '[class*="ddbc-character-name"]'];
    for (var i = 0; i < sel.length; i++) { var el = document.querySelector(sel[i]); if (el && el.textContent.trim()) return el.textContent.trim().slice(0, 32); }
    var t = document.title.split(/['’]s Character Sheet| - D&D Beyond| \| /)[0].trim();
    return /beyond/i.test(t) ? '' : t.slice(0, 32);
  }
  var lastName = '';
  function pushName(force) { var n = charName(); if (n && (force || n !== lastName)) { lastName = n; send({ gfddb: 'char', name: n }); } }
  setInterval(pushName, 3000);

  window.addEventListener('message', function (e) {
    if (e.source !== frame.contentWindow) return;
    var m = e.data || {};
    if (m.gfddb === 'ready') { pushName(true); }
    if (m.gfddb === 'linked') { tab.classList.toggle('on', !!m.on); }
  });

  // ---- Dice rolls from D&D Beyond's game log messages (main.js picks them up) ----
  var done = {}, popupOff = 0, lastMsg = [];
  function fromLog(data, t) {
    if (!data || !Array.isArray(data.rolls)) return;
    var key = data.rollId || data.id || JSON.stringify(data.rolls).slice(0, 200);
    if (done[key] === 'f') return; if (/pending/i.test(t) && done[key]) return;
    var ok = false;
    data.rolls.forEach(function (r, i) {
      var res = r && r.result; if (!res) return;
      var total = +res.total, vals = Array.isArray(res.values) ? res.values.map(Number) : [], c = +(res.constant || (r.diceNotation && r.diceNotation.constant) || 0);
      if (isNaN(total) || !vals.length) return;
      var set = r.diceNotation && r.diceNotation.set && r.diceNotation.set[0] || {}, die = parseInt(String(set.dieType || (set.dice && set.dice[0] && set.dice[0].dieType) || '').replace(/\D/g, ''), 10) || 20;
      var kind = String(r.rollKind || '').toLowerCase(), nat;
      if (die === 20 && vals.length > 1 && /advantage/.test(kind)) nat = /dis/.test(kind) ? Math.min.apply(null, vals) : Math.max.apply(null, vals);
      else nat = total - c;
      var label = [data.action, r.rollType].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim() || ('d' + die);
      if (kind) label += ' (' + (/dis/.test(kind) ? 'dis' : /adv/.test(kind) ? 'adv' : kind) + ')';
      send({ gfddb: 'roll', die: die, total: total, mod: total - nat, nat: nat, label: label.slice(0, 40) }); ok = true;
    });
    if (ok) { done[key] = /fulfilled/i.test(t) ? 'f' : 'p'; popupOff = Date.now(); }
  }
  window.addEventListener('message', function (e) {
    if (e.source !== window || !e.data) return;
    if (e.data.__gfddb === 'roll') { lastMsg.push(e.data.t + ' via ' + e.data.from); if (lastMsg.length > 10) lastMsg.shift(); fromLog(e.data.data, e.data.t); }
    if (e.data.__gfddb === 'debug') { debugOut(e.data); }
  });

  // ---- Recent page changes, for the report (catches a roll popup even after it has gone) ----
  var recent = [];
  function path(el) { var p = [], n = el; for (var i = 0; n && n.nodeType === 1 && i < 4; i++, n = n.parentElement) { var c = (typeof n.className === 'string' ? n.className : (n.getAttribute && n.getAttribute('class')) || '').trim().split(/\s+/).slice(0, 2).join('.'); p.push(n.tagName.toLowerCase() + (c ? '.' + c : '')); } return p.join(' < '); }
  new MutationObserver(function (ms) {
    ms.forEach(function (m) { m.addedNodes.forEach(function (n) {
      if (!n || n.nodeType !== 1 || n.id === 'gfPanel' || n.id === 'gfTab' || (n.closest && n.closest('#gfPanel'))) return;
      var t = (n.textContent || '').replace(/\s+/g, ' ').trim(); if (!t || t.length > 140 || !/\d/.test(t)) return;
      recent.push(Math.round(performance.now() / 1000) + 's ' + path(n) + ' => ' + t.slice(0, 100)); if (recent.length > 30) recent.shift();
    }); });
  }).observe(document.body, { childList: true, subtree: true });

  // ---- "Not seeing your rolls?" report ----
  function debugOut(main) {
    var seen = [];
    document.querySelectorAll('body *').forEach(function (el) {
      if (seen.length > 25 || el.children.length > 3) return; var t = (el.textContent || '').trim();
      if (/\b\d*d(4|6|8|10|12|20|100)\b/i.test(t) && t.length < 60) seen.push((el.className && el.className.baseVal === undefined ? String(el.className) : '') + ' => ' + t);
    });
    var rep = ['Grand Forge D&D Beyond report', 'Page: ' + location.pathname, 'Extension ' + chrome.runtime.getManifest().version,
      'Page hook running: ' + (main ? 'yes' : 'NO'), 'Messages seen: ' + (main && main.types.length ? main.types.join(', ') : 'none'),
      'Roll messages: ' + (lastMsg.join(', ') || 'none'),
      'Connections: ' + (main && main.socks && main.socks.length ? main.socks.join(' | ') : 'none'),
      'Sent: ' + (main && main.posts && main.posts.length ? main.posts.join(' | ') : 'none'),
      'Workers: ' + (main && main.workers && main.workers.length ? main.workers.join(', ') : 'none'),
      'Now: ' + Math.round(performance.now() / 1000) + 's', 'Recent page changes:', recent.join('\n') || 'none'].join('\n');
    var box = document.createElement('textarea'); box.value = rep; box.style.cssText = 'position:fixed;left:10px;bottom:10px;width:520px;height:260px;z-index:2147483002;font:11px monospace';
    document.body.appendChild(box); box.select(); try { document.execCommand('copy'); } catch (e) {}
    var x = document.createElement('button'); x.textContent = 'Copied. Paste it to Claude, then click to close'; x.style.cssText = 'position:fixed;left:10px;bottom:274px;z-index:2147483002;padding:6px 10px;background:#b91c1c;color:#fff;border:0;border-radius:6px;cursor:pointer';
    x.onclick = function () { box.remove(); x.remove(); }; document.body.appendChild(x);
  }
  var dbgT = 0;
  function askDebug() { var got = false; var h = function (e) { if (e.source === window && e.data && e.data.__gfddb === 'debug') got = true; }; window.addEventListener('message', h); window.postMessage({ __gfddb: 'debug?' }, '*'); setTimeout(function () { window.removeEventListener('message', h); if (!got) debugOut(null); }, 500); }

  // ---- Dice rolls from the result popup (used when no game log message arrived) ----
  // D&D Beyond shows each roll's result in a popup with a title ("Arcana: check"), the dice ("1d20+5") and a total.
  function txt(root, part) { var el = root.querySelector('[class*="dice_result__' + part + '"]'); return el ? el.textContent.trim() : ''; }
  function parse(root) {
    var total = parseInt(txt(root, 'total-result') || txt(root, 'total'), 10);
    var note = txt(root, 'info__dicenotation') || txt(root, 'info__breakdown');
    if (isNaN(total) || !note) return null;
    var dm = /d\s*(\d+)/i.exec(note); if (!dm) return null;
    var die = +dm[1], mod = 0, rest = note.replace(/\d*\s*d\s*\d+(\s*k[hl]\d+)?/gi, ' ');
    rest.replace(/([+-])\s*(\d+)/g, function (_, s, n) { mod += (s === '-' ? -1 : 1) * +n; });
    var title = txt(root, 'info__title').replace(/\s*:\s*/, ' ').replace(/\s+/g, ' ').trim();
    var adv = root.querySelector('[class*="advantage"]') ? ' (adv)' : root.querySelector('[class*="disadvantage"]') ? ' (dis)' : '';
    return { gfddb: 'roll', die: die, total: total, mod: mod, nat: total - mod, label: (title || ('d' + die)).slice(0, 34) + adv };
  }
  // A popup can be new, or an old one refilled with a new roll, so each one is read again whenever it changes.
  var sent = new WeakMap(), timers = new WeakMap();
  function rootOf(el) {
    if (!el || el.nodeType !== 1) el = el && el.parentElement; if (!el || !el.closest) return null;
    var r = el.closest('[class*="dice_result"]'); if (!r) return null;
    while (r.parentElement && r.parentElement.closest && r.parentElement.closest('[class*="dice_result"]')) r = r.parentElement.closest('[class*="dice_result"]');
    return r;
  }
  function check(root) {
    if (!root) return; clearTimeout(timers.get(root));
    timers.set(root, setTimeout(function () {
      var r = parse(root); if (!r) return; var sig = r.label + '|' + r.total + '|' + r.die + '|' + r.mod;
      if (sent.get(root) === sig) return; sent.set(root, sig); if (Date.now() - popupOff < 4000) return; send(r);
    }, 1500));
  }
  function scan(node) {
    if (!node) return; check(rootOf(node));
    if (node.querySelectorAll) node.querySelectorAll('[class*="dice_result__total"]').forEach(function (t) { check(rootOf(t)); });
  }
  new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type === 'characterData') check(rootOf(m.target)); else { m.addedNodes.forEach(scan); check(rootOf(m.target)); } }); })
    .observe(document.body, { childList: true, subtree: true, characterData: true });
})();
