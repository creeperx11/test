// Grand Forge link for D&D Beyond.
// Adds a "Forge" tab to D&D Beyond character sheets. The tab opens the Grand Forge player page in a side panel,
// and every dice roll made on the sheet is passed to it, so it can answer the forge's roll calls.
(function () {
  if (window.__gfLoaded) return; window.__gfLoaded = true;
  // ---- Recorder: what D&D Beyond's pages send (names and short settings, never sign-in details) ----
  // It keeps the last 80 entries across pages, so a homebrew item made over several pages can be reported in one go.
  var LOGK = 'gfLog';
  // Entries are written one batch at a time, so two arriving together are both kept.
  var logQ = [], logBusy = false;
  function logFlush() {
    if (logBusy || !logQ.length) return; logBusy = true; var batch = logQ.splice(0);
    try { chrome.storage.local.get(LOGK, function (o) { var a = ((o && o[LOGK]) || []).concat(batch); if (a.length > 80) a = a.slice(-80); var x = {}; x[LOGK] = a; chrome.storage.local.set(x, function () { logBusy = false; logFlush(); }); }); } catch (err) { logBusy = false; }
  }
  function logAdd(e) { logQ.push(e); logFlush(); }
  function pathOf(u) { try { var x = new URL(String(u), location.href); return x.host + x.pathname; } catch (e) { return String(u).split('?')[0]; } }
  var SECRET = /token|csrf|password|captcha|secret|auth|cookie|session/i;
  function fieldsOf(form, withOptions) {
    var out = [];
    Array.prototype.forEach.call(form.elements || [], function (el) {
      if (!el.name) return; var n = el.name, t = (el.type || el.tagName || '').toLowerCase();
      if (SECRET.test(n)) { out.push(n + '=[hidden]'); return; }
      if (t.indexOf('select') === 0) {
        var o = el.options[el.selectedIndex], line = n + '=' + String(el.value).slice(0, 40) + (o ? ' (' + o.text.trim().slice(0, 40) + ')' : '');
        if (withOptions) line += ' options: ' + Array.prototype.slice.call(el.options, 0, 60).map(function (op) { return op.value + ':' + op.text.trim().slice(0, 24); }).join(', ');
        out.push(line);
      } else if (t === 'checkbox' || t === 'radio') { if (el.checked || withOptions) out.push(n + (el.checked ? '=' : ' (off) ') + String(el.value).slice(0, 40)); }
      else if (t === 'hidden' || t === 'number') out.push(n + '=' + String(el.value).slice(0, 40) + ' [' + t + ']');
      else out.push(n + ' [' + t + ', ' + String(el.value).length + ' chars' + (String(el.value).length && String(el.value).length < 30 ? ': ' + el.value : '') + ']');
    });
    return out;
  }
  document.addEventListener('submit', function (ev) { var f = ev.target; if (!f || f.tagName !== 'FORM') return; logAdd({ at: Date.now(), page: location.pathname, kind: 'form', to: (f.method || 'get').toUpperCase() + ' ' + pathOf(f.action || location.href), fields: fieldsOf(f, false) }); }, true);
  window.addEventListener('message', function (e) { if (e.source === window && e.data && e.data.__gfddb === 'net' && e.data.rec) logAdd({ at: Date.now(), page: location.pathname, kind: 'net', to: e.data.rec.to, fields: e.data.rec.fields || [] }); });
  window.postMessage({ __gfddb: 'net?' }, '*');
  function pageForms() {
    return Array.prototype.slice.call(document.forms, 0, 6).map(function (f, i) { return 'Form ' + (i + 1) + ': ' + (f.method || 'get').toUpperCase() + ' ' + pathOf(f.action || location.href) + '\n  ' + fieldsOf(f, true).join('\n  '); }).join('\n');
  }
  function fullLog(cb) { try { chrome.storage.local.get(LOGK, function (o) { var a = (o && o[LOGK]) || []; cb(a.map(function (x) { return Math.round((Date.now() - x.at) / 1000) + 's ago on ' + x.page + ': ' + x.kind + ' ' + x.to + '\n  ' + x.fields.join('\n  '); }).join('\n')); }); } catch (e) { cb('(no log)'); } }
  window.__gfFullLog = fullLog; window.__gfPageForms = pageForms;
  function showBox(text) {
    var box = document.createElement('textarea'); box.value = text; box.style.cssText = 'position:fixed;left:10px;bottom:10px;width:560px;height:300px;z-index:2147483002;font:11px monospace';
    document.body.appendChild(box); box.select(); try { document.execCommand('copy'); } catch (e) {}
    var x = document.createElement('div'); x.style.cssText = 'position:fixed;left:10px;bottom:316px;z-index:2147483002;display:flex;gap:6px';
    x.innerHTML = '<button style="padding:6px 10px;background:#b91c1c;color:#fff;border:0;border-radius:6px;cursor:pointer">Copied. Paste it to Claude, then click to close</button><button style="padding:6px 10px;background:#374151;color:#fff;border:0;border-radius:6px;cursor:pointer">Clear the recorder</button>';
    x.children[0].onclick = function () { box.remove(); x.remove(); };
    x.children[1].onclick = function () { try { chrome.storage.local.remove(LOGK); } catch (e) {} box.remove(); x.remove(); };
    document.body.appendChild(x);
  }
  window.__gfShowBox = showBox;
  // Everything on the page that looks like it is for a picture: upload fields, picture URL fields, image previews, buttons.
  function picInfo() {
    var out = [], seen = [], path = function (el) { var p = [], e = el; for (var i = 0; e && e !== document.body && i < 5; i++, e = e.parentElement) p.push(e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '')); return p.join(' < '); };
    var add = function (kind, el, extra) { if (seen.indexOf(el) >= 0 || out.length > 30) return; seen.push(el); out.push(kind + ': ' + path(el) + (extra ? ' ' + extra : '')); };
    try {
      Array.prototype.forEach.call(document.querySelectorAll('input[type=file]'), function (el) { var f = el.form ? Array.prototype.indexOf.call(document.forms, el.form) + 1 : 0; add('upload', el, 'name=' + (el.name || '') + ' accept=' + (el.getAttribute('accept') || '') + ' form=' + f + ' near: "' + ((el.closest('div,section,fieldset') || el).parentElement || el).textContent.replace(/\s+/g, ' ').trim().slice(0, 120) + '"'); });
      Array.prototype.forEach.call(document.querySelectorAll('input,textarea,select'), function (el) { var n = (el.name || '') + ' ' + (el.id || '') + ' ' + (el.placeholder || ''); if (/avatar|image|img|picture|portrait|art|url|icon|photo/i.test(n) && el.type !== 'file') add('field', el, 'type=' + el.type + ' name=' + (el.name || '') + ' value="' + String(el.value || '').slice(0, 80) + '"'); });
      Array.prototype.forEach.call(document.querySelectorAll('label,button,a,h1,h2,h3,h4,legend,span,div'), function (el) { if (el.children.length > 3) return; var t = (el.textContent || '').replace(/\s+/g, ' ').trim(); if (t.length < 60 && /avatar|image|picture|portrait|upload|artwork|photo/i.test(t)) add('text', el, '"' + t + '"' + (el.htmlFor ? ' for=' + el.htmlFor : '')); });
      Array.prototype.forEach.call(document.querySelectorAll('main img, form img, .homebrew img, img[src*="avatar"], img[src*="attachments"]'), function (el) { add('image', el, String(el.getAttribute('src') || '').slice(0, 120)); });
    } catch (e) { out.push('error: ' + e.message); }
    return out.join('\n') || 'none';
  }
  if (!/\/characters\/\d+/.test(location.pathname)) {
    // Other D&D Beyond pages (like Homebrew): only a small report button.
    var rb = document.createElement('button'); rb.textContent = '🐞 Forge report'; rb.title = 'Copy what the Grand Forge extension recorded';
    rb.style.cssText = 'position:fixed;right:10px;bottom:10px;z-index:2147483000;background:#b91c1c;color:#fff;border:0;border-radius:8px;padding:8px 12px;font:600 12px system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.4)';
    // On a modifier page: try every modifier type and list what each one offers, so the forge can use D&D Beyond's exact names.
    function scanModifiers(cb) {
      var t = document.querySelector('[name="spell-modifier-type"]'); if (!t) return cb('');
      var out = {}, re = /\{"id":(\d+),"name":"((?:[^"\\]|\\.)*)","type":(\d+)\}/g, m;
      Array.prototype.forEach.call(document.scripts, function (sc) { var x = sc.textContent || ''; re.lastIndex = 0; while ((m = re.exec(x))) (out[m[3]] = out[m[3]] || []).push(m[1] + ':' + m[2]); });
      cb(Array.prototype.slice.call(t.options).filter(function (o) { return o.value; }).map(function (o) { var L = out[o.value] || []; return o.value + ' ' + o.textContent.trim() + ' (' + L.length + ') => ' + (L.length > 140 ? L.slice(0, 140).join(', ') + ', …' : L.join(', ')); }).join('\n'));
    }
    rb.onclick = function () { rb.textContent = '🐞 Working…'; scanModifiers(function (mods) { rb.textContent = '🐞 Forge report'; fullLog(function (L) { showBox(['Grand Forge D&D Beyond report', 'Page: ' + location.pathname, 'Extension ' + chrome.runtime.getManifest().version, '', 'This page\'s forms:', pageForms() || 'none', '', 'Picture fields:', picInfo(), '', mods ? 'Modifier types and their choices:\n' + mods + '\n' : '', 'Recorded (oldest first):', L || 'nothing yet'].join('\n')); }); }); };
    try { chrome.storage.local.get('gfDebug', function (o) { if ((!o || !o.gfDebug) && !/\/homebrew\/|\/magic-items\//.test(location.pathname)) return; (document.body ? document.body.appendChild(rb) : addEventListener('DOMContentLoaded', function () { document.body.appendChild(rb); })); }); } catch (e) {}
    return;
  }

  var tab = document.createElement('button'); tab.id = 'gfTab'; tab.title = 'Grand Forge';
  tab.innerHTML = '<i></i>🔨 Forge';
  var panel = document.createElement('div'); panel.id = 'gfPanel';
  panel.innerHTML = '<div class="gfh"><span>🔨 Grand Forge</span><button id="gfDbg" title="Copy a report to send" style="display:none">🐞</button><button id="gfWide" title="Wider or narrower">↔</button><button id="gfClose">✕ Hide</button></div>';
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
  // Report buttons are for fixing problems: hidden until "Report a problem" in the panel turns them on.
  var dbgOn = false;
  function setDbg(on) { dbgOn = !!on; panel.querySelector('#gfDbg').style.display = dbgOn ? '' : 'none'; try { chrome.storage.local.set({ gfDebug: dbgOn }); } catch (e) {} send({ gfddb: 'debugstate', on: dbgOn }); }
  try { chrome.storage.local.get('gfDebug', function (o) { dbgOn = !!(o && o.gfDebug); panel.querySelector('#gfDbg').style.display = dbgOn ? '' : 'none'; }); } catch (e) {}
  // What the extension is doing with a forged item, shown in the panel while it works.
  window.addEventListener('message', function (e) { if (e.source === window && e.data && e.data.__gfddb === 'net' && e.data.rec && /^Grand Forge magic item: /.test(e.data.rec.to || '')) send({ gfddb: 'step', t: String(e.data.rec.to).replace(/^Grand Forge magic item: /, '').slice(0, 200) }); });
  var recentRolls = [];
  function emitRoll(r) {
    var now = Date.now(); recentRolls = recentRolls.filter(function (x) { return now - x.at < 2500; });
    if (recentRolls.some(function (x) { return x.total === r.total && x.die === r.die && x.mod === r.mod; })) return false;
    recentRolls.push({ total: r.total, die: r.die, mod: r.mod, at: now }); send(r); return true;
  }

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
    if (m.gfddb === 'ready') { pushName(true); send({ gfddb: 'debugstate', on: dbgOn }); }
    if (m.gfddb === 'report') { setDbg(true); askDebug(); }
    if (m.gfddb === 'debug' ) setDbg(!!m.on);
    if (m.gfddb === 'log' && typeof m.t === 'string') logAdd({ at: Date.now(), page: location.pathname, kind: 'net', to: 'Forge panel: ' + m.t.slice(0, 220), fields: [] });
    if (m.gfddb === 'linked') { tab.classList.toggle('on', !!m.on); }
    if (m.gfddb === 'homebrew' && m.q && typeof m.q.name === 'string') { window.postMessage({ __gfddb: 'homebrew', q: m.q }, '*'); }
    if (m.gfddb === 'charinfo?') { window.postMessage({ __gfddb: 'charinfo?' }, '*'); }
    if (m.gfddb === 'pay' && +m.gp > 0) { window.postMessage({ __gfddb: 'pay', gp: Math.round(+m.gp), why: String(m.why || '').slice(0, 80) }, '*'); }
    if (m.gfddb === 'additem' && typeof m.name === 'string') { window.postMessage({ __gfddb: 'additem', id: String(m.id || ''), name: m.name.slice(0, 60), description: String(m.description || '').slice(0, 6000), notes: String(m.notes || '').slice(0, 200) }, '*'); }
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
      if (/damage/i.test(String(r.rollType || ''))) send({ gfddb: 'hitdmg', action: String(data.action || '').slice(0, 90), rtype: 'damage' });
      var label = [data.action, r.rollType].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim() || ('d' + die);
      if (kind) label += ' (' + (/dis/.test(kind) ? 'dis' : /adv/.test(kind) ? 'adv' : kind) + ')';
      emitRoll({ gfddb: 'roll', die: die, total: total, mod: total - nat, nat: nat, label: label.slice(0, 40), action: String(data.action || '').slice(0, 90), rtype: String(r.rollType || '').toLowerCase() }); ok = true;
    });
    if (ok) { done[key] = /fulfilled/i.test(t) ? 'f' : 'p'; popupOff = Date.now(); }
  }
  window.addEventListener('message', function (e) {
    if (e.source !== window || !e.data) return;
    if (e.data.__gfddb === 'roll') { lastMsg.push(e.data.t + ' via ' + e.data.from); if (lastMsg.length > 10) lastMsg.shift(); fromLog(e.data.data, e.data.t); }
    if (e.data.__gfddb === 'debug') { debugOut(e.data); }
    if (e.data.__gfddb === 'homebrew-done') { send({ gfddb: 'added', id: e.data.id, ok: !!e.data.ok, err: String(e.data.err || ''), warn: e.data.warn || [], edit: String(e.data.edit || ''), hb: 1 }); }
    if (e.data.__gfddb === 'charinfo' && e.data.c) { var c = e.data.c; send({ gfddb: 'charinfo', name: String(c.name || '').slice(0, 32), lvl: +c.lvl || 1, cls: String(c.cls || '').slice(0, 80), ab: c.ab || {}, sk: c.sk || {}, prof: +c.prof || 2 }); }
    if (e.data.__gfddb === 'pay-done') { send({ gfddb: 'paid', ok: !!e.data.ok, gp: e.data.gp, err: String(e.data.err || ''), left: String(e.data.left || '') }); }
    if (e.data.__gfddb === 'additem-done') { send({ gfddb: 'added', id: e.data.id, ok: !!e.data.ok, err: String(e.data.err || '') }); }
  });

  // ---- Any roll result that pops up on top of the page, whatever D&D Beyond calls it ----
  // A roll result is something new, floating over the sheet, that holds dice like "1d20+5" and a total that fits them.
  var NOTE = /^\(?\s*(\d*)\s*d\s*(4|6|8|10|12|20|100)(\s*k[hl]\s*\d+)?((\s*[+-]\s*\d*\s*d?\s*\d+)*)\s*\)?$/i;
  function floating(el) {
    for (var n = el, i = 0; n && n !== document.body && i < 12; n = n.parentElement, i++) {
      var cs = getComputedStyle(n); if (cs.position === 'fixed' || cs.position === 'sticky') return true;
      var c = (typeof n.className === 'string' ? n.className : '') + ' ' + (n.id || '');
      if (/toast|notif|dice|roll|result|popover|tooltip/i.test(c)) return true;
    }
    return false;
  }
  function leaves(root) {
    var out = [], all = root.querySelectorAll ? root.querySelectorAll('*') : [];
    if (!root.children || !root.children.length) out.push(root);
    for (var i = 0; i < all.length && out.length < 80; i++) { var e = all[i]; if (!e.children.length || (e.childNodes.length && Array.prototype.every.call(e.childNodes, function (c) { return c.nodeType === 3 || /^(B|I|SPAN|STRONG|EM)$/.test(c.tagName); }) && e.textContent.length < 30)) out.push(e); }
    return out.map(function (e) { return { el: e, t: (e.textContent || '').replace(/\s+/g, ' ').trim() }; }).filter(function (x) { return x.t; });
  }
  function genericRoll(root) {
    if (!root || root.nodeType !== 1 || !root.isConnected || root.closest('#gfPanel,#gfTab')) return null;
    var whole = (root.textContent || '').replace(/\s+/g, ' ').trim(); if (!whole || whole.length > 220) return null;
    if (!floating(root)) return null;
    var L = leaves(root), note = null, ni = -1;
    L.forEach(function (x, i) { var t = x.t.replace(/\s/g, ''); if (!note && NOTE.test(t)) { note = t; ni = i; } });
    if (!note) { var m = /(\d*d(4|6|8|10|12|20|100)(k[hl]\d+)?([+-]\d+)*)/i.exec(whole.replace(/\s/g, '')); if (!m) return null; note = m[1]; }
    var mm = NOTE.exec(note); if (!mm) return null;
    var count = +(mm[1] || 1), die = +mm[2], keep = !!mm[3], c = 0;
    (mm[4] || '').replace(/([+-])\s*(\d+)(?!\s*d)/gi, function (_, sg, n) { c += (sg === '-' ? -1 : 1) * +n; });
    var lo = keep ? 1 : count, hi = keep ? die : count * die;
    var nums = L.filter(function (x, i) { return i !== ni && /^\d{1,3}$/.test(x.t); }).map(function (x) { return { v: +x.t, fs: parseFloat(getComputedStyle(x.el).fontSize) || 0 }; });
    var fits = nums.filter(function (x) { var nat = x.v - c; return nat >= lo && nat <= hi; });
    if (!fits.length) return null;
    fits.sort(function (a, b) { return b.fs - a.fs; }); var total = fits[0].v;
    var words = L.filter(function (x, i) { return i !== ni && /[a-z]/i.test(x.t) && !NOTE.test(x.t.replace(/\s/g, '')) && x.t.length < 40; }).map(function (x) { return x.t.replace(/:$/, ''); });
    var label = words.slice(0, 2).join(' ').replace(/\s+/g, ' ').trim() || ('d' + die);
    return { gfddb: 'roll', die: die, total: total, mod: c, nat: total - c, label: label.slice(0, 40) };
  }
  var gTimers = new WeakMap(), gSent = new WeakMap();
  function gCheck(root) {
    if (!root || root.nodeType !== 1) return; clearTimeout(gTimers.get(root));
    gTimers.set(root, setTimeout(function () {
      var r = genericRoll(root); if (!r) return; var sig = r.label + '|' + r.total + '|' + r.die;
      if (gSent.get(root) === sig) return; gSent.set(root, sig); if (Date.now() - popupOff < 4000) return; emitRoll(r);
    }, 900));
  }
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      if (m.type === 'characterData') { var p = m.target.parentElement; for (var i = 0; p && i < 4 && p !== document.body; i++, p = p.parentElement) gCheck(p); return; }
      m.addedNodes.forEach(function (n) { if (n.nodeType === 1 && n.id !== 'gfPanel' && n.id !== 'gfTab') gCheck(n); });
    });
  }).observe(document.body, { childList: true, subtree: true, characterData: true });

  // ---- D&D Beyond's roll notice: "<character> Rolled Acrobatics check 29" ----
  // It gives only the total, so the bonus is read from the sheet to work out the natural die.
  var ABIL = { strength: 'str', dexterity: 'dex', constitution: 'con', intelligence: 'int', wisdom: 'wis', charisma: 'cha' };
  function textOf(el) { var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), p = [], n; while ((n = w.nextNode())) { var t = n.nodeValue.trim(); if (t) p.push(t); } return p.join(' ').replace(/\s+/g, ' ').trim(); }
  function signedIn(el) {
    if (!el) return null; var all = [el].concat(Array.prototype.slice.call(el.querySelectorAll('*')));
    for (var j = 0; j < all.length; j++) { var t = (all[j].textContent || '').replace(/\s/g, ''); if (/^[+-−]\d{1,2}$/.test(t)) { var k = all[j].querySelectorAll('*'), inner = false; for (var q = 0; q < k.length; q++) if (/^[+-−]\d{1,2}$/.test((k[q].textContent || '').replace(/\s/g, ''))) { inner = true; break; } if (!inner) return parseInt(t.replace('−', '-'), 10); } }
    return null;
  }
  function rowFor(name) {
    var want = name.toLowerCase(), all = document.querySelectorAll('.ct-character-sheet-desktop *, .ct-character-sheet-mobile *, .ct-character-sheet-tablet *, body *'), hit = null;
    for (var i = 0; i < all.length; i++) { var e = all[i]; if (e.closest('#gfPanel,#gfTab') || e.children.length > 2) continue; if ((e.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase() === want) { hit = e; break; } }
    return hit;
  }
  function bonusFor(action, type) {
    var a = action.toLowerCase().trim(), ab = ABIL[a], el, v;
    if (ab && /save/i.test(type)) { el = document.querySelector('[class*="saving-throws-summary__ability--' + ab + '"]'); v = signedIn(el); if (v != null) return v; }
    if (ab && !/save/i.test(type)) { var qa = document.querySelectorAll('[class*="quick-info__ability"], [class*="ability-summary"]'); for (var i = 0; i < qa.length; i++) if (textOf(qa[i]).toLowerCase().indexOf(a) === 0 || textOf(qa[i]).toLowerCase().indexOf(' ' + ab + ' ') >= 0) { v = signedIn(qa[i]); if (v != null) return v; } }
    if (/initiative/i.test(a)) { el = document.querySelector('[class*="initiative"]'); v = signedIn(el); if (v != null) return v; }
    // Skills: the skills list row with exactly this name.
    var rows = document.querySelectorAll('[class*="skills__item"]');
    for (var r = 0; r < rows.length; r++) {
      var nm = rows[r].querySelector('[class*="skills__col--skill"]'); if (!nm || textOf(nm).toLowerCase() !== a) continue;
      v = signedIn(rows[r].querySelector('[class*="skills__col--modifier"]')); if (v == null) v = signedIn(rows[r]); if (v != null) return v;
    }
    // Attacks: the attack row with this name, its "to hit".
    if (/hit|attack/i.test(type)) {
      var at = document.querySelectorAll('[class*="combat-attack"], [class*="attack-table"] [class*="row"]');
      for (var q = 0; q < at.length; q++) {
        var an = at[q].querySelector('[class*="__name"], [class*="name"]'); if (!an || textOf(an).toLowerCase().indexOf(a) !== 0) continue;
        v = signedIn(at[q].querySelector('[class*="tohit"], [class*="to-hit"]')); if (v != null) return v;
      }
    }
    var cell = rowFor(action); if (!cell) return null;
    for (var n = cell.parentElement, k = 0; n && k < 5; n = n.parentElement, k++) { v = signedIn(n); if (v != null) return v; }
    return null;
  }
  function damageDie(action) { var cell = rowFor(action); for (var n = cell && cell.parentElement, k = 0; n && k < 5; n = n.parentElement, k++) { var m = /(\d*)d(4|6|8|10|12|20|100)\s*([+-]\s*\d+)?/i.exec(textOf(n)); if (m) return { die: +m[2], c: m[3] ? parseInt(m[3].replace(/\s/g, ''), 10) : 0 }; } return null; }
  function noticeRoll(root) {
    if (!root || root.nodeType !== 1 || !root.isConnected || root.closest('#gfPanel,#gfTab')) return null;
    var t = textOf(root); if (t.length > 200) return null;
    var m = /^(.*?)\s*\bRolled\s+(.+?)\s+(-?\d{1,3})\b(?!.*\d)/i.exec(t); if (!m) return null;
    var who = m[1].trim(), body = m[2].replace(/:/g, ' ').replace(/\s+/g, ' ').trim(), total = +m[3];
    var me = (charName() || '').toLowerCase(); if (who && me && who.toLowerCase().indexOf(me) < 0 && me.indexOf(who.toLowerCase().replace(/'s character$/, '')) < 0) return null;
    var tm = /\s(saving throw|save|check|to hit|attack|damage|healing|heal|roll)$/i.exec(' ' + body), type = tm ? tm[1].toLowerCase() : '', action = tm ? body.slice(0, body.length - tm[1].length).trim() : body;
    var label = (action + (type ? ' ' + type : '')).slice(0, 40);
    if (/damage/.test(type)) send({ gfddb: 'hitdmg', action: action.slice(0, 90), rtype: 'damage' });
    if (/damage|heal/.test(type)) { var dd = damageDie(action); if (!dd) return null; return { gfddb: 'roll', die: dd.die, total: total, mod: dd.c, nat: Math.max(1, total - dd.c), label: label }; }
    var b = bonusFor(action, type), nat;
    if (b == null) { nat = Math.max(2, Math.min(19, total)); b = total - nat; label += ' (bonus not found)'; }
    else nat = total - b;
    var unsure = /bonus not found/.test(label);
    // A total that the bonus can't explain means the bonus was read wrong: never turn that into a natural 1 or 20.
    if (nat < 1 || nat > 20) { nat = Math.max(2, Math.min(19, nat)); b = total - nat; unsure = true; label += ' (check the die)'; }
    return { gfddb: 'roll', die: 20, total: total, mod: b, nat: nat, label: label, unsure: unsure ? 1 : 0, bonus: b, action: action.slice(0, 90), rtype: type };
  }
  var nSent = new WeakMap();
  function nCheck(root) {
    if (!root || root.nodeType !== 1) return;
    setTimeout(function () { var r = noticeRoll(root); if (!r) return; var sig = r.label + '|' + r.total; if (nSent.get(root) === sig) return; nSent.set(root, sig); emitRoll(r); }, 250);
  }
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      if (m.type === 'characterData') { var p = m.target.parentElement; for (var i = 0; p && i < 5 && p !== document.body; i++, p = p.parentElement) if (/\bRolled\b/i.test(p.textContent || '')) { nCheck(p); break; } return; }
      m.addedNodes.forEach(function (n) { if (n.nodeType === 1 && /\bRolled\b/i.test(n.textContent || '')) nCheck(n); });
    });
  }).observe(document.body, { childList: true, subtree: true, characterData: true });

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
    fullLog(function (L) { rep += '\n\nRecorded (oldest first):\n' + (L || 'nothing yet'); showBox(rep); }); return;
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
      if (sent.get(root) === sig) return; sent.set(root, sig); if (Date.now() - popupOff < 4000) return; emitRoll(r);
    }, 1500));
  }
  function scan(node) {
    if (!node) return; check(rootOf(node));
    if (node.querySelectorAll) node.querySelectorAll('[class*="dice_result__total"]').forEach(function (t) { check(rootOf(t)); });
  }
  new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type === 'characterData') check(rootOf(m.target)); else { m.addedNodes.forEach(scan); check(rootOf(m.target)); } }); })
    .observe(document.body, { childList: true, subtree: true, characterData: true });
})();
