// Grand Forge link for D&D Beyond.
// Adds a "Forge" tab to D&D Beyond character sheets. The tab opens the Grand Forge player page in a side panel,
// and every dice roll made on the sheet is passed to it, so it can answer the forge's roll calls.
(function () {
  if (window.__gfLoaded) return; window.__gfLoaded = true;
  if (!/\/characters\/\d+/.test(location.pathname)) return;

  var tab = document.createElement('button'); tab.id = 'gfTab'; tab.title = 'Grand Forge';
  tab.innerHTML = '<i></i>🔨 Forge';
  var panel = document.createElement('div'); panel.id = 'gfPanel';
  panel.innerHTML = '<div class="gfh"><span>🔨 Grand Forge</span><button id="gfWide" title="Wider or narrower">↔</button><button id="gfClose">✕ Hide</button></div>';
  var frame = document.createElement('iframe'); frame.title = 'Grand Forge';
  frame.src = chrome.runtime.getURL('panel.html'); frame.allow = 'autoplay';
  panel.appendChild(frame);
  document.body.appendChild(tab); document.body.appendChild(panel);
  var wide = false;
  tab.onclick = function () { panel.classList.toggle('open'); };
  panel.querySelector('#gfClose').onclick = function () { panel.classList.remove('open'); };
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

  // ---- Dice rolls from the sheet ----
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
      if (sent.get(root) === sig) return; sent.set(root, sig); send(r);
    }, 600));
  }
  function scan(node) {
    if (!node) return; check(rootOf(node));
    if (node.querySelectorAll) node.querySelectorAll('[class*="dice_result__total"]').forEach(function (t) { check(rootOf(t)); });
  }
  new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type === 'characterData') check(rootOf(m.target)); else { m.addedNodes.forEach(scan); check(rootOf(m.target)); } }); })
    .observe(document.body, { childList: true, subtree: true, characterData: true });
})();
