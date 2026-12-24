// Runs inside the D&D Beyond page itself (not the extension's sandbox), before the page starts.
// D&D Beyond's dice roller sends each roll to its game log as a "dice/roll/..." message over a WebSocket
// (and sometimes over fetch). This listens to those messages and hands the rolls to content.js.
(function () {
  if (window.__gfMain) return; window.__gfMain = true;
  var types = [];
  function note(t) { types.push(t); if (types.length > 15) types.shift(); }
  function look(raw, how) {
    try {
      var m = typeof raw === 'string' ? JSON.parse(raw) : raw; if (!m || typeof m !== 'object') return;
      var list = Array.isArray(m) ? m : [m];
      list.forEach(function (x) {
        if (!x || typeof x !== 'object') return;
        var t = String(x.eventType || x.type || ''); if (t) note(how + ':' + t);
        if (/dice\/roll/i.test(t) && x.data) window.postMessage({ __gfddb: 'roll', t: t, data: x.data, from: how }, '*');
      });
    } catch (e) {}
  }
  // For the report: which connections the page opens (address only, never the query, which can hold sign-in tokens).
  var socks = [], posts = [], workers = [];
  function clean(u) { try { var x = new URL(String(u), location.href); return x.host + x.pathname; } catch (e) { return String(u).split('?')[0].slice(0, 80); } }
  function keys(raw) { try { var m = JSON.parse(raw); if (m && typeof m === 'object' && !Array.isArray(m)) return Object.keys(m).slice(0, 8).join(',') + (m.eventType ? ' [' + m.eventType + ']' : m.type ? ' [' + m.type + ']' : ''); } catch (e) {} return typeof raw === 'string' ? 'text ' + raw.length : 'binary'; }
  var SECRET = /token|csrf|password|captcha|secret|auth|cookie|session/i;
  function flat(raw) {
    var out = [];
    function walk(v, p, d) {
      if (out.length > 60 || d > 4) return;
      if (v && typeof v === 'object') { if (Array.isArray(v)) { out.push(p + ' [list of ' + v.length + ']'); if (v.length) walk(v[0], p + '[0]', d + 1); } else Object.keys(v).forEach(function (k) { walk(v[k], p ? p + '.' + k : k, d + 1); }); return; }
      if (SECRET.test(p)) { out.push(p + '=[hidden]'); return; }
      var s = String(v); out.push(p + (typeof v === 'string' && s.length > 40 ? ' [text, ' + s.length + ' chars]' : '=' + s));
    }
    try { walk(JSON.parse(raw), '', 0); return out; } catch (e) {}
    try { var q = new URLSearchParams(raw); q.forEach(function (v, k) { if (out.length < 60) out.push(SECRET.test(k) ? k + '=[hidden]' : k + (v.length > 40 ? ' [text, ' + v.length + ' chars]' : '=' + v)); }); return out; } catch (e) {}
    return ['(body not readable)'];
  }
  var netBuf = [];
  window.addEventListener('message', function (e) { if (e.source === window && e.data && e.data.__gfddb === 'net?') netBuf.forEach(function (r) { window.postMessage({ __gfddb: 'net', rec: r }, '*'); }); });
  function rec(method, url, body) {
    try { var u0 = new URL(String(url), location.href), m0 = /\/character\/v5\/inventory\/item(?:\/(equipped|attuned))?$/.exec(u0.pathname);
      if (m0 && u0.hostname === 'character-service.dndbeyond.com' && typeof body === 'string' && (method === 'PUT' && m0[1] || method === 'DELETE' && !m0[1])) { var b0 = JSON.parse(body); if (b0 && b0.id) onEquip(m0[1] || 'removed', +b0.characterId, +b0.id, b0.value === true || b0.value === 'true'); }
    } catch (e) {}
    try { var u = new URL(String(url), location.href); if (!/dndbeyond\.com$/.test(u.hostname) || /sail-track|clarity|analytics/.test(u.hostname)) return;
      var R0 = { to: method + ' ' + u.host + u.pathname + (/\/delete/.test(u.pathname) ? u.search.slice(0, 120) : ''), fields: typeof body === 'string' ? flat(body) : body instanceof FormData ? (function () { var a = []; body.forEach(function (v, k) { a.push(SECRET.test(k) ? k + '=[hidden]' : k + (typeof v === 'string' && v.length > 40 ? ' [text, ' + v.length + ' chars]' : '=' + v)); }); return a; })() : ['(no text body)'] }; netBuf.push(R0); if (netBuf.length > 30) netBuf.shift(); window.postMessage({ __gfddb: 'net', rec: R0 }, '*');
    } catch (e) {}
  }
  var WS = window.WebSocket;
  if (WS) {
    var P = function (url, prot) {
      var ws = prot === undefined ? new WS(url) : new WS(url, prot);
      var rec = { u: clean(url), n: 0, last: '' }; socks.push(rec); if (socks.length > 8) socks.shift();
      try { ws.addEventListener('message', function (e) { rec.n++; rec.last = keys(e.data); if (typeof e.data === 'string') look(e.data, 'ws-in'); }); } catch (e) {}
      try { var s = ws.send; ws.send = function (d) { rec.out = (rec.out || 0) + 1; rec.lastOut = keys(d); if (typeof d === 'string') look(d, 'ws-out'); return s.apply(ws, arguments); }; } catch (e) {}
      return ws;
    };
    P.prototype = WS.prototype; ['CONNECTING', 'OPEN', 'CLOSING', 'CLOSED'].forEach(function (k) { P[k] = WS[k]; });
    window.WebSocket = P;
  }
  var F = window.fetch;
  if (F) window.fetch = function (input, init) {
    try { var u = String(input && input.url || input), me = String(init && init.method || input && input.method || 'GET').toUpperCase(); if (me !== 'GET') { rec(me, u, init && init.body); posts.push(me + ' ' + clean(u) + (init && typeof init.body === 'string' ? ' (' + keys(init.body) + ')' : '')); if (posts.length > 15) posts.shift(); } if (init && typeof init.body === 'string') look(init.body, 'fetch'); } catch (e) {}
    return F.apply(this, arguments);
  };
  var XS = XMLHttpRequest.prototype.send, XO = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (m, u) { this.__gfu = String(u || ''); this.__gfm = String(m || 'GET').toUpperCase(); return XO.apply(this, arguments); };
  XMLHttpRequest.prototype.send = function (b) { try { if (this.__gfm !== 'GET') { rec(this.__gfm, this.__gfu, b); posts.push('xhr ' + this.__gfm + ' ' + clean(this.__gfu) + (typeof b === 'string' ? ' (' + keys(b) + ')' : '')); if (posts.length > 15) posts.shift(); } if (typeof b === 'string') look(b, 'xhr'); } catch (e) {} return XS.apply(this, arguments); };
  ['Worker', 'SharedWorker'].forEach(function (k) { var W = window[k]; if (!W) return; var N = function (u, o) { workers.push(k + ' ' + clean(u)); return o === undefined ? new W(u) : new W(u, o); }; N.prototype = W.prototype; window[k] = N; });
  var BC = window.BroadcastChannel; if (BC) { var NB = function (n) { var c = new BC(n); workers.push('BroadcastChannel ' + n); try { c.addEventListener('message', function (e) { look(e.data, 'bc'); }); } catch (x) {} return c; }; NB.prototype = BC.prototype; window.BroadcastChannel = NB; }
  // Add a custom item to this character, the same way the sheet's own "Add Custom Item" does:
  // get a short-lived sign-in pass from D&D Beyond, then send the item to its character service.
  function addItem(q) {
    var done = function (ok, err) { window.postMessage({ __gfddb: 'additem-done', id: q.id, ok: ok, err: err || '' }, '*'); };
    var cm = /\/characters\/(\d+)/.exec(location.pathname); if (!cm) return done(false, 'Open a character sheet first');
    var cid = +cm[1], fx = F || window.fetch;
    fx.call(window, 'https://auth-service.dndbeyond.com/v1/cobalt-token', { method: 'POST', credentials: 'include' })
      .then(function (r) { if (!r.ok) throw new Error('sign-in pass ' + r.status); return r.json(); })
      .then(function (t) {
        if (!t || !t.token) throw new Error('not signed in to D&D Beyond');
        return fx.call(window, 'https://character-service.dndbeyond.com/character/v5.1/custom/item', {
          method: 'POST', credentials: 'include',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + t.token },
          body: JSON.stringify({ characterId: cid, quantity: 1, description: q.description, cost: null, name: q.name, notes: q.notes || null, weight: null, containerEntityId: cid })
        });
      })
      .then(function (r) { return r.text().then(function (txt) { var j = null; try { j = JSON.parse(txt); } catch (e) {} if (!r.ok || (j && j.success === false)) throw new Error((j && (j.message || j.errorMessage)) || ('error ' + r.status)); done(true); }); })
      .catch(function (e) { done(false, String(e && e.message || e)); });
  }
  window.addEventListener('message', function (e) { if (e.source === window && e.data && e.data.__gfddb === 'additem' && typeof e.data.name === 'string') addItem(e.data); });

  // ---- A real homebrew magic item, made the way D&D Beyond's Homebrew pages make one ----
  // 1. Create Magic Item page  2. the item's edit page (name, rarity, base weapon or armor, attunement, description, charges)
  // 3. one Modifier page per bonus (Damage 1d6 Fire, Bonus Magic +1, ...)  4. add it to the character's inventory.
  // Each page is opened in the background as the signed-in player, and its own security tokens are used.
  var MAGIC_ITEM_TYPE = 112130694, CHAR_CONTAINER_TYPE = 1581111423;
  function norm(t) { var w = String(t || '').toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean); var ws = w.filter(function (x) { return x !== 'armor'; }); return (ws.length ? ws : w).sort().join(' '); }
  function getDoc(url) { return (F || fetch).call(window, url, { credentials: 'include' }).then(function (r) { if (!r.ok) throw new Error('could not open ' + url.replace(location.origin, '') + ' (' + r.status + ')'); return r.text().then(function (h) { return { doc: new DOMParser().parseFromString(h, 'text/html'), url: r.url }; }); }); }
  function pickForm(doc, re) { var fs = Array.prototype.slice.call(doc.forms); return fs.find(function (f) { return re.test(f.getAttribute('action') || ''); }) || null; }
  function optionFor(sel, text) {
    if (!sel) return null; var want = norm(text), os = Array.prototype.slice.call(sel.options);
    return os.find(function (o) { return norm(o.text) === want; }) || os.find(function (o) { return norm(o.text).indexOf(want) === 0 && want; }) || null;
  }
  function formData(form, set) {
    var fd = new FormData(), done = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      var n = el.name; if (!n) return; var t = (el.type || el.tagName || '').toLowerCase();
      if (Object.prototype.hasOwnProperty.call(set, n)) { if (done[n]) return; done[n] = 1; var v = set[n]; if (v === null || v === false) return; (Array.isArray(v) ? v : [v]).forEach(function (x) { fd.append(n, x); }); return; }
      if (t === 'file') { fd.append(n, new Blob([]), ''); return; }
      if ((t === 'checkbox' || t === 'radio') && !el.checked) return;
      if (t === 'select-multiple') { Array.prototype.forEach.call(el.options, function (o) { if (o.selected) fd.append(n, o.value); }); return; }
      if (t === 'submit' || t === 'button') return;
      fd.append(n, el.value);
    });
    Object.keys(set).forEach(function (n) { if (!done[n] && set[n] !== null && set[n] !== false) (Array.isArray(set[n]) ? set[n] : [set[n]]).forEach(function (x) { fd.append(n, x); }); });
    return fd;
  }
  function post(form, baseUrl, set) {
    var url = new URL(form.getAttribute('action') || baseUrl, baseUrl).href, fd = formData(form, set), body = fd;
    if (!/multipart/i.test(form.getAttribute('enctype') || '') && !form.querySelector('input[type=file]')) { body = new URLSearchParams(); fd.forEach(function (v, k) { if (typeof v === 'string') body.append(k, v); }); }
    return (F || fetch).call(window, url, { method: 'POST', body: body, credentials: 'include' }).then(function (r) { if (!r.ok) throw new Error('D&D Beyond refused the save (' + r.status + ')'); return r; });
  }
  // The item's picture from the forge (a PNG), put into the edit page's image upload fields.
  function imgFile(src) {
    var m = /^data:image\/(png|jpeg);base64,([A-Za-z0-9+\/=]+)$/.exec(String(src || '')); if (!m) return null;
    try { var b = atob(m[2]), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new File([u], 'grand-forge-item.' + (m[1] === 'png' ? 'png' : 'jpg'), { type: 'image/' + m[1] }); } catch (e) { return null; }
  }
  function labelOf(el, doc) {
    var t = ''; try { if (el.id) { var l = doc.querySelector('label[for="' + el.id.replace(/"/g, '') + '"]'); if (l) t += l.textContent; } var p = el.closest && el.closest('.form-field, .field, .form-group, li, p, div'); if (p) t += ' ' + p.textContent.slice(0, 200); } catch (e) {}
    return t + ' ' + (el.getAttribute('accept') || '');
  }
  function addImage(form, doc, set, file, which) {
    if (!file) return 0; var ins = Array.prototype.filter.call(form.elements, function (el) { return el.name && String(el.type).toLowerCase() === 'file'; });
    var pick = ins.filter(function (el) { return el.id === (which === 'large' ? 'field-large-avatar' : 'field-avatar'); });
    if (!pick.length && !ins.some(function (el) { return /^field-(large-)?avatar$/.test(el.id); })) { pick = ins.filter(function (el) { return /avatar|image|picture|portrait|icon/i.test(labelOf(el, doc)); }).slice(which === 'large' ? 1 : 0, which === 'large' ? 2 : 1); }
    pick.forEach(function (el) { set[el.name] = file; });
    hbStep('picture fields on the edit page: ' + (ins.length ? ins.map(function (el) { return el.name.slice(0, 10) + ' "' + labelOf(el, doc).replace(/\s+/g, ' ').trim().slice(0, 60) + '"' + (pick.indexOf(el) >= 0 ? ' (used)' : ''); }).join('; ') : 'none found'));
    return pick.length;
  }
  function hbStep(t) { var R0 = { to: 'Grand Forge magic item: ' + String(t).slice(0, 200), fields: [] }; netBuf.push(R0); if (netBuf.length > 40) netBuf.shift(); window.postMessage({ __gfddb: 'net', rec: R0 }, '*'); }
  // D&D Beyond's own ids for modifier types and sub-types, for when its page fills those lists in only after a click.
  // t: type name -> id; s: 'type|sub' (normalised) -> id. Filled in from a report of the modifier page.
  var MOD_IDS = { t: {}, s: {} };
  // The modifier page carries every sub-type as data: {"id":820,"name":"Lightning","type":25}; "type" is the modifier type's value.
  function subsOf(doc) {
    var out = {}, re = /\{"id":(\d+),"name":"((?:[^"\\]|\\.)*)","type":(\d+)\}/g, m;
    Array.prototype.forEach.call(doc.scripts || [], function (sc) { var t = sc.textContent || ''; if (t.indexOf('"type":') < 0) return; re.lastIndex = 0;
      while ((m = re.exec(t))) { var name; try { name = JSON.parse('"' + m[2] + '"'); } catch (e) { name = m[2]; } var L = (out[m[3]] = out[m[3]] || []); if (!L.some(function (x) { return x.id === +m[1]; })) L.push({ id: +m[1], name: name }); } });
    return out;
  }
  // Powers as the character's custom actions (Actions tab): POST makes one with a name, PUT fills it in, the same as the sheet does.
  var DMG_ID = { bludgeoning: 1, piercing: 2, slashing: 3, necrotic: 4, acid: 5, cold: 6, fire: 7, lightning: 8, thunder: 9, poison: 10, psychic: 11, radiant: 12, force: 13 };
  function addActions(acts, cid, itemName, gid) {
    if (!acts.length) return Promise.resolve([]);
    var tok = null, made = 0, ids = [], short = String(itemName || '').split(',')[0].slice(0, 30);
    var call = function (method, body) { return (F || fetch).call(window, 'https://character-service.dndbeyond.com/character/v5/custom/action', { method: method, credentials: 'include', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + tok }, body: JSON.stringify(body) }).then(function (r) { if (!r.ok) throw new Error('custom action refused (' + r.status + ')'); return r.json().catch(function () { return {}; }); }); };
    var findId = function (j, name) { var d = j && (j.data !== undefined ? j.data : j); if (d && d.id) return d.id; var arr = Array.isArray(d) ? d : d && (d.customActions || d.actions || d.items); if (Array.isArray(arr)) { var hit = arr.filter(function (x) { return x && x.name === name; }).pop(); if (hit) return hit.id; } return 0; };
    return (F || fetch).call(window, 'https://auth-service.dndbeyond.com/v1/cobalt-token', { method: 'POST', credentials: 'include' }).then(function (r) { return r.json(); }).then(function (t) {
      tok = t && t.token; if (!tok) throw new Error('could not sign in to add actions');
      var chain = Promise.resolve();
      acts.slice(0, 12).forEach(function (a) {
        chain = chain.then(function () {
          var uses = a.uses ? ' (' + a.uses + '/' + (a.reset === 'short' ? 'short rest' : a.reset === 'turn' ? 'turn' : 'long rest') + ')' : '';
          var name = String(a.name + uses).slice(0, 60), dm = /(\d+)d(\d+)/.exec(a.dice || '');
          var at = /bonus action/i.test(a.desc) ? 3 : /reaction/i.test(a.desc) ? 4 : (dm && !uses && !/\baction\b/i.test(a.desc)) ? 8 : 1;
          return call('POST', { characterId: cid, name: name, actionType: 3 }).then(function (j) {
            var id = findId(j, name); if (!id) throw new Error('no id for the new action'); ids.push(id);
            return call('PUT', { characterId: cid, id: id, actionType: 3, activationTime: 1, activationType: at, aoeSize: null, aoeType: null, attackSubtype: null, damageBonus: null,
              damageTypeId: dm && DMG_ID[a.dt] || null, description: String(a.desc || '') + '\n\nFrom ' + short + ' (Grand Forge' + (gid ? ' #' + gid : '') + ').', diceCount: dm ? +dm[1] : null, diceType: dm ? +dm[2] : null, fixedValue: null,
              displayAsAttack: false, fixedSaveDc: null, isMartialArts: false, isOffhand: false, isProficient: false, isSilvered: false, longRange: null, name: name, onMissDescription: null, range: null, rangeId: null,
              saveFailDescription: null, saveStatId: null, saveSuccessDescription: null, snippet: String(a.desc || '').slice(0, 300) + uses, spellRangeType: null, statId: null, toHitBonus: null });
          }).then(function () { made++; }).catch(function (e) { warn.push('action "' + a.name + '": ' + (e.message || e)); });
        });
      });
      return chain.then(function () { hbStep('added ' + made + ' of ' + acts.length + ' powers as actions'); return ids; });
    }).catch(function (e) { warn.push(String(e.message || e)); return ids; });
  }
  // The powers follow the item: they are added when it is equipped (and attuned, if it needs that) and taken off when it is not,
  // so equipping it again never stacks a second copy. Each forged item is remembered in this site's storage.
  var HBK = 'gfddb.hb';
  function hbAll() { try { return JSON.parse(localStorage.getItem(HBK) || '[]') || []; } catch (e) { return []; } }
  function hbSave(L) { try { localStorage.setItem(HBK, JSON.stringify(L.slice(-60))); } catch (e) {} }
  function cobalt() { return (F || fetch).call(window, 'https://auth-service.dndbeyond.com/v1/cobalt-token', { method: 'POST', credentials: 'include' }).then(function (r) { return r.json(); }).then(function (t) { if (!t || !t.token) throw new Error('could not sign in'); return t.token; }); }
  // Finds the character's inventory entry for each remembered item that does not know its own yet.
  function invIds(cid, L) {
    if (!L.some(function (h) { return h.cid === cid && !h.inv; })) return Promise.resolve();
    return cobalt().then(function (tok) { return (F || fetch).call(window, 'https://character-service.dndbeyond.com/character/v5/character/' + cid, { credentials: 'include', headers: { 'Authorization': 'Bearer ' + tok } }); })
      .then(function (r) { return r.json(); }).then(function (j) {
        var inv = (j && (j.data || j).inventory) || [];
        L.forEach(function (h) { if (h.cid !== cid || h.inv) return; var it = inv.find(function (x) { return x && x.definition && +x.definition.id === h.entity; }); if (it) { h.inv = +it.id; h.eq = !!it.equipped; h.at = !!it.isAttuned; } });
      }).catch(function () {});
  }
  function dropActions(h) {
    var ids = (h.ids || []).slice(); if (!ids.length) return Promise.resolve();
    return cobalt().then(function (tok) {
      var chain = Promise.resolve(), gone = 0;
      ids.forEach(function (id) { chain = chain.then(function () {
        return (F || fetch).call(window, 'https://character-service.dndbeyond.com/character/v5/custom/action', { method: 'DELETE', credentials: 'include', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + tok }, body: JSON.stringify({ characterId: h.cid, id: id }) })
          .then(function (r) { if (r.ok) { gone++; h.ids = h.ids.filter(function (x) { return x !== id; }); } else hbStep('could not take off action ' + id + ' (' + r.status + ')'); });
      }); });
      return chain.then(function () { hbStep('"' + h.short + '" is not in use: took off ' + gone + ' of ' + ids.length + ' of its actions'); });
    }).catch(function (e) { hbStep('could not take off the actions: ' + (e.message || e)); });
  }
  // The item's usable powers ride along inside its own D&D Beyond description (a hidden note), so any computer can add them back.
  function shortOf(n) { return String(n || '').split(',')[0].slice(0, 30); }
  function gfTag(q) { try { var acts = (q.acts || []).slice(0, 12); if (!acts.length && !(q.mv || []).length) return ''; return '<!--gfacts:' + btoa(unescape(encodeURIComponent(JSON.stringify({ s: shortOf(q.name), g: String(q.id || '').slice(0, 24), att: !!q.att, a: acts, m: (q.mv || []).slice(0, 3) })))) + '-->'; } catch (e) { return ''; } }
  function gfRead(html) { var m = /<!--\s*gfacts:([A-Za-z0-9+\/=]+)\s*-->/.exec(String(html || '')) || /gfacts:([A-Za-z0-9+\/=]{20,})/.exec(String(html || '')); if (!m) return null; try { return JSON.parse(decodeURIComponent(escape(atob(m[1])))); } catch (e) { return null; } }
  // An action belongs to an item by its forge id (new items) or, for items made before 1.16, by its short name.
  function isMine(desc, pay) { desc = String(desc || ''); return pay.g ? desc.indexOf('(Grand Forge #' + pay.g + ')') >= 0 : desc.indexOf('From ' + pay.s + ' (Grand Forge)') >= 0; }
  var MOVE_NAME = { 4: 'flying', 5: 'swimming', 3: 'climbing', 2: 'burrowing' };
  // Flying and swimming speeds D&D Beyond takes only on the character (Speeds), set while the item is in use and cleared when not.
  function setMove(cid, md, on, tok) {
    var u = 'https://character-service.dndbeyond.com/character/v5/custom/movement', nm = MOVE_NAME[md.move] || 'special';
    var call = function (method, body) { return (F || fetch).call(window, u, { method: method, credentials: 'include', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + tok }, body: JSON.stringify(body) }); };
    if (on) return call('POST', { characterId: cid, movementId: md.move, distance: md.fixed, source: null }).then(function (r) { hbStep(r.ok ? 'set the ' + nm + ' speed to ' + md.fixed + ' ft' : 'could not set the ' + nm + ' speed (' + r.status + ')'); return r.ok; }).catch(function () { return false; });
    return call('DELETE', { characterId: cid, movementId: md.move }).then(function (r) {
      if (r.ok) { hbStep('cleared the ' + nm + ' speed (delete)'); return true; }
      return call('POST', { characterId: cid, movementId: md.move, distance: null, source: null }).then(function (r2) { hbStep(r2.ok ? 'cleared the ' + nm + ' speed (set to none)' : 'could not clear the ' + nm + ' speed (' + r.status + '/' + r2.status + '): remove it under Speeds'); return r2.ok; });
    }).catch(function () { return false; });
  }
  function findArr(o, test, d) { if (!o || typeof o !== 'object' || d > 5) return null; if (Array.isArray(o) && o.length && o.every(function (x) { return x && typeof x === 'object'; }) && o.some(test)) return o; var ks = Object.keys(o); for (var i = 0; i < ks.length; i++) { var r = findArr(o[ks[i]], test, d + 1); if (r) return r; } return null; }
  var invCache = {};
  function charJson(cid, tok) { return (F || fetch).call(window, 'https://character-service.dndbeyond.com/character/v5/character/' + cid + '?v=' + Date.now(), { credentials: 'include', headers: { 'Authorization': 'Bearer ' + tok } }).then(function (r) { return r.json(); }).then(function (j) { return (j && j.data) || j || {}; }); }
  function sheetRefresh(why) {
    if (!/\/characters\/\d+/.test(location.pathname)) return;
    hbStep(why + ' · updating the sheet');
    try { var n = document.createElement('div'); n.textContent = '⚒ ' + why + ' · updating the sheet…'; n.style.cssText = 'position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:2147483647;background:#1b1b1b;color:#f3d27a;border:1px solid #f3d27a;border-radius:8px;padding:8px 14px;font:14px sans-serif;box-shadow:0 4px 14px #0008'; document.body.appendChild(n); } catch (e) {}
    if (window.__gfNoReload) { window.__gfReloads = (window.__gfReloads || 0) + 1; return; } clearTimeout(sheetRefresh.t); sheetRefresh.t = setTimeout(function () { eqChain.then(function () { (function go() { if (making) { setTimeout(go, 1000); return; } location.reload(); })(); }); }, 1200);
  }
  var eqChain = Promise.resolve();
  function onEquip(kind, cid, inv, value) {
    eqChain = eqChain.then(function () {
      var L = hbAll(), local = L.find(function (x) { return x.cid === cid && x.inv === inv; }) || null;
      return cobalt().then(function (tok) {
        return charJson(cid, tok).then(function (C) {
          var items = findArr(C, function (x) { return x.definition && 'equipped' in x; }, 0) || [], it = items.find(function (x) { return +x.id === inv; });
          if (it) invCache[inv] = { entity: +it.definition.id, desc: it.definition.description || '', att: !!it.definition.canAttune, eq: !!it.equipped, at: !!it.isAttuned };
          var c = invCache[inv];
          if (!local && c) local = L.find(function (x) { return x.cid === cid && x.entity === c.entity; }) || null;
          var pay = c && gfRead(c.desc);
          if (c && !pay && /Grand Forge/i.test(c.desc) && !local) hbStep('this item came from the forge but its description has no stored powers (made before 1.10, or D&D Beyond removed the note)');
          var src = pay ? 'its powers are stored in the item\'s description' : '';
          if (!pay && local) { pay = { s: local.short ? shortOf(local.short) : shortOf(local.name), g: local.g || '', att: local.att, a: local.acts || [], m: local.m || [] }; src = 'its powers came from this browser\'s memory (the description had none)'; }
          if (!pay) return;
          var eq = c ? c.eq : !!(local && local.eq), at = c ? c.at : !!(local && local.at), att = c ? (pay.att || c.att) : pay.att;
          if (kind === 'equipped') eq = value; else if (kind === 'attuned') at = value;
          if (c) { c.eq = eq; c.at = at; }
          var on = kind !== 'removed' && eq && (!att || at);
          var acts = findArr(C, function (x) { return 'fixedSaveDc' in x || 'activationType' in x && 'snippet' in x; }, 0) || [];
          var mine = acts.filter(function (x) { return isMine(x.description, pay); }).map(function (x) { return x.id; });
          var spd = findArr(C, function (x) { return 'movementId' in x && 'distance' in x; }, 0);
          var jobs = Promise.resolve(), msg = [];
          if (on && !mine.length && (pay.a || []).length) { warn = []; jobs = jobs.then(function () { return addActions(pay.a, cid, pay.s, pay.g).then(function (ids) { if (local) local.ids = ids; msg.push('added ' + ids.length + ' actions'); }); }); }
          if (!on && mine.length) jobs = jobs.then(function () { return dropActions({ cid: cid, short: pay.s, ids: mine }).then(function () { if (local) local.ids = []; msg.push('took off its actions'); }); });
          (pay.m || []).forEach(function (md) {
            var has = spd ? spd.some(function (x) { return +x.movementId === +md.move && +x.distance === +md.fixed; }) : null;
            if (on && has !== true) jobs = jobs.then(function () { return cobalt().then(function (t) { return setMove(cid, md, true, t); }).then(function (ok) { if (ok) msg.push((MOVE_NAME[md.move] || 'special') + ' speed ' + md.fixed + ' ft'); }); });
            if (!on && has !== false) jobs = jobs.then(function () { return cobalt().then(function (t) { return setMove(cid, md, false, t); }).then(function (ok) { if (ok) msg.push('no ' + (MOVE_NAME[md.move] || 'special') + ' speed'); }); });
          });
          return jobs.then(function () {
            if (local) { if (kind === 'removed') L = L.filter(function (x) { return x !== local; }); hbSave(L); }
            if (msg.length) { hbStep('"' + pay.s + '": ' + src); sheetRefresh('"' + pay.s + '" is ' + (on ? 'in use' : 'not in use') + ': ' + msg.join(', ')); }
          });
        });
      });
    }).catch(function (e) { hbStep('equip follow-up failed: ' + (e.message || e)); });
  }

  var warn = [], moves = [];
  var making = 0;
  // Leaving the page mid-way leaves a half-made item, so the browser asks first while one is being made.
  window.addEventListener('beforeunload', function (e) { if (making && window === window.top) { hbStep('the page tried to reload while the item was still being made'); e.preventDefault(); e.returnValue = 'Grand Forge is still adding the item. Leave anyway?'; return e.returnValue; } });
  // A reforged, levelled-up or Echo-awakened item is made again: the new copy takes the old one's place on the sheet
  // (same equipped and attuned state, its actions swapped), and the old copy is deleted from the homebrew list.
  function replaceOld(cid, oldEntity, newEntity, q) {
    var tok;
    var call = function (method, path, body) { return (F || fetch).call(window, 'https://character-service.dndbeyond.com/character/v5/' + path, { method: method, credentials: 'include', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + tok }, body: JSON.stringify(body) }); };
    return cobalt().then(function (t) { tok = t; return charJson(cid, tok); }).then(function (C) {
      var items = findArr(C, function (x) { return x.definition && 'equipped' in x; }, 0) || [];
      var old = items.find(function (x) { return +x.definition.id === oldEntity; }), nu = items.find(function (x) { return +x.definition.id === newEntity; });
      var acts = findArr(C, function (x) { return 'fixedSaveDc' in x || 'activationType' in x && 'snippet' in x; }, 0) || [];
      var pay = (old && gfRead(old.definition.description)) || { s: shortOf(old ? old.definition.name : q.name) };
      var mine = acts.filter(function (x) { return isMine(x.description, pay); }).map(function (x) { return x.id; });
      var eq = !!(old && old.equipped), at = !!(old && old.isAttuned), chain = Promise.resolve();
      if (old) chain = chain.then(function () { return call('DELETE', 'inventory/item', { characterId: cid, id: +old.id, removeContainerContents: false }); }).then(function () { hbStep('took the old copy off the character'); });
      if (mine.length) chain = chain.then(function () { return dropActions({ cid: cid, short: pay.s, ids: mine }); });
      if (nu && eq) chain = chain.then(function () { return call('PUT', 'inventory/item/equipped', { characterId: cid, id: +nu.id, value: true }); });
      if (nu && at) chain = chain.then(function () { return call('PUT', 'inventory/item/attuned', { characterId: cid, id: +nu.id, value: true }); });
      if (nu && eq && (!q.att || at)) chain = chain.then(function () { return addActions(q.acts || [], cid, q.name, q.id); }).then(function () { var mv = q.mv || []; return mv.length ? cobalt().then(function (t) { return mv.reduce(function (p, md) { return p.then(function () { return setMove(cid, md, true, t); }); }, Promise.resolve()); }) : null; });
      else if ((pay.m || []).length && eq) chain = chain.then(function () { return cobalt().then(function (t) { return pay.m.reduce(function (p, md) { return p.then(function () { return setMove(cid, md, false, t); }); }, Promise.resolve()); }); });
      return chain.then(function () { hbStep('updated in place' + (eq ? ' (still equipped' + (at ? ' and attuned' : '') + ')' : '')); hbSave(hbAll().filter(function (h) { return !(h.cid === cid && h.entity === oldEntity); })); return deleteHomebrew(oldEntity); });
    }).catch(function (e) { warn.push('could not swap out the old copy: ' + (e.message || e)); });
  }
  // Deletes an old homebrew copy the same way My Creations does, if its page offers a delete form.
  function deleteHomebrew(entity) {
    var get = function (u) { return (F || fetch).call(window, u, { credentials: 'include' }).then(function (r) { return r.text().then(function (t) { return { t: t, url: r.url }; }); }); };
    var findDel = function (p) { var doc = new DOMParser().parseFromString(p.t, 'text/html'); return Array.prototype.find.call(doc.forms, function (x) { return /delete/i.test(x.getAttribute('action') || ''); }); };
    return get(location.origin + '/homebrew/creations/magic-items/' + entity + '-x/edit').then(function (p) { var f0 = findDel(p); if (f0) return { p: p, f: f0 }; return get(location.origin + '/magic-items/' + entity + '-x').then(function (p2) { return { p: p2, f: findDel(p2) }; }); }).then(function (pf) {
      var p = pf.p, f = pf.f;
      if (!f) { hbStep('remove the old copy (item ' + entity + ') under My Creations: its page has no delete button I can use'); return; }
      return post(f, p.url, {}).then(function () { hbStep('deleted the old copy (item ' + entity + ') from your homebrew'); });
    }).catch(function (e) { hbStep('remove the old copy (item ' + entity + ') under My Creations (' + (e.message || e) + ')'); });
  }
  var hbLast = { name: '', t: 0 };
  function makeHomebrew(q) {
    // A second click on the same item while it is still being made would make a second copy.
    if (q.name === hbLast.name && Date.now() - hbLast.t < 90000) { hbStep('already making "' + q.name + '"; ignored the second click'); return; }
    hbLast = { name: q.name, t: Date.now() };
    making++;
    hbStep('started "' + q.name + '" (' + q.kind + (q.base ? ', ' + q.base : '') + ', ' + (q.mods || []).length + ' modifiers, ' + (q.acts || []).length + ' actions)');
    hbStep(q.img ? 'the forge sent a picture (' + Math.round(String(q.img).length * .75 / 1024) + ' KB)' : 'the forge sent no picture (reload the forge panel so it has the newest version)');
    var dm = (q.mods || []).filter(function (m) { return m.type === 'Damage'; }).map(function (m) { return m.dice + ' ' + [].concat(m.sub)[0] + (m.from ? ' (' + m.from + ')' : ''); });
    hbStep('weapon damage extras: ' + (dm.join(', ') || 'none') + ' · actions: ' + (q.acts || []).map(function (a) { return a.name + (a.dice ? ' ' + a.dice + ' ' + (a.dt || '') : '') + (a.uses ? ' ' + a.uses + '/' + a.reset : ''); }).join(', '));
    var done = function (ok, err, extra) { making = Math.max(0, making - 1); if (extra && extra.warn) extra.warn = extra.warn.filter(function (w, i, A) { return A.indexOf(w) === i; }); hbStep((ok ? 'done' : 'FAILED: ' + (err || '')) + (extra && extra.edit ? ' · item page ' + extra.edit : '') + (extra && extra.warn && extra.warn.length ? ' · notes: ' + extra.warn.join('; ') : '')); window.postMessage(Object.assign({ __gfddb: 'homebrew-done', id: q.id, ok: ok, err: err || '' }, extra || {}), '*'); };
    var cm = /\/characters\/(\d+)/.exec(location.pathname); if (!cm) return done(false, 'Open a character sheet first');
    var cid = +cm[1], O = location.origin, itemId = 0, editUrl = '', refreshAfter = false; warn = []; moves = [];
    var fill = function (f) {
      var set = { name: q.name, notes: q.notes || '' };
      var ro = optionFor(f.querySelector('[name="rarity"]'), q.rarity || 'Unknown Rarity'); if (ro) set.rarity = ro.value;
      var bt = f.querySelector('[name="item-base-type"]');
      set[q.kind === 'weapon' ? 'base-armor' : 'base-weapon'] = null; if (q.kind !== 'weapon' && q.kind !== 'armor') set['base-armor'] = null;
      if (q.kind === 'weapon' || q.kind === 'armor') {
        var bo = optionFor(bt, q.kind === 'weapon' ? 'Weapon' : 'Armor'); if (bo) set['item-base-type'] = bo.value;
        var sel = f.querySelector('[name="' + (q.kind === 'weapon' ? 'base-weapon' : 'base-armor') + '"]'), base = optionFor(sel, q.base);
        if (base) set[q.kind === 'weapon' ? 'base-weapon' : 'base-armor'] = base.value; else if (q.base) warn.push('no D&D Beyond ' + q.kind + ' called ' + q.base);
      } else { var io = optionFor(bt, 'Item'); if (io) set['item-base-type'] = io.value; var ts = f.querySelector('[name="type"]'), wo = optionFor(ts, q.base || 'Wondrous Item') || optionFor(ts, 'Wondrous Item'); if (wo) set.type = wo.value; if (q.base && !optionFor(ts, q.base)) warn.push('made it a Wondrous Item (no type ' + q.base + ')'); }
      set['requires-attunement'] = q.att ? 'y' : null;
      set['item-description'] = set['item-description-wysiwyg'] = q.html + gfTag(q);
      if (q.charges && q.charges.n > 0) {
        set['has-charges'] = 'y'; set['number-of-charges'] = String(q.charges.n);
        var co = optionFor(f.querySelector('[name="charge-reset-condition"]'), q.charges.reset === 'short' ? 'Short Rest' : q.charges.reset === 'dawn' ? 'Dawn' : 'Long Rest'); if (co) set['charge-reset-condition'] = co.value;
      } else set['has-charges'] = null;
      return set;
    };
    var errText = function (h) { try { var d = new DOMParser().parseFromString(h, 'text/html'), out = [];
        Array.prototype.forEach.call(d.querySelectorAll('.field-validation-error,.validation-summary-errors,.error,.errors,.alert,.notification,[class*="error"],[role="alert"]'), function (el) { var t = (el.textContent || '').replace(/\s+/g, ' ').trim(); if (t && t.length < 200 && out.indexOf(t) < 0) out.push(t); });
        return out.slice(0, 4).join(' / '); } catch (e) { return ''; } };
    // Looks at the item's edit page for a picture next to the Avatar fields.
    var picSaved1 = function (only) { return getDoc(editUrl).then(function (p) { var d = p.doc, hits = [];
      [only].forEach(function (sel) { var el = d.querySelector(sel); if (!el) return; var box = el.closest('.ddb-homebrew-create-form-fields-item') || el.parentElement; var im = box && box.querySelector('img[src], a[href*="attachments"], a[href*=".png"], a[href*=".jp"]'); if (im) hits.push(sel.slice(7) + ': ' + String(im.getAttribute('src') || im.getAttribute('href')).slice(0, 80)); else if (box) hbStep('around ' + sel.slice(7) + ': ' + box.innerHTML.replace(/\s+/g, ' ').slice(0, 300)); });
      return hits.join(', '); }).catch(function () { return ''; }); };
    var picSaved = function (only) { return picSaved1(only).then(function (ok) { return ok || new Promise(function (r) { setTimeout(r, 4000); }).then(function () { return picSaved1(only); }); }); };
    // One picture field per save, as a person does it: Avatar (the icon), then Large Avatar (the details page).
    // The way a person does it: the edit page in a hidden frame, the picture put in its upload box, then Save pressed there.
    // D&D Beyond drops pictures sent from the background, but keeps them from its own page.
    var savePicFrame = function (which, img) { var sel = which === 'large' ? '#field-large-avatar' : '#field-avatar', file = imgFile(img);
      if (!file) return Promise.resolve('');
      return new Promise(function (done) {
        var fr = document.createElement('iframe'), step = 0, end = function (v) { if (step < 0) return; step = -1; clearTimeout(tm); setTimeout(function () { fr.remove(); }, 500); done(v); };
        var tm = setTimeout(function () { hbStep('the edit page took too long to save the picture'); end(''); }, 45000);
        fr.style.cssText = 'position:fixed;left:-3000px;top:0;width:1000px;height:800px;opacity:0;pointer-events:none;border:0';
        fr.onload = function () {
          var w = fr.contentWindow, d; try { d = fr.contentDocument; } catch (e) { hbStep('could not open the edit page in a frame'); return end(''); }
          if (step === 0) { step = 1;
            var inp = d && d.querySelector(sel); if (!inp || !inp.form) { hbStep('the edit page in the frame has no ' + which + ' box'); return end(''); }
            try { var dt = new w.DataTransfer(); dt.items.add(new w.File([file], file.name, { type: file.type })); inp.files = dt.files; inp.dispatchEvent(new w.Event('input', { bubbles: true })); inp.dispatchEvent(new w.Event('change', { bubbles: true })); }
            catch (e) { hbStep('could not put the picture in the box: ' + (e.message || e)); return end(''); }
            setTimeout(function () { try { var form = inp.form, btn = form.querySelector('button[type=submit], input[type=submit]'); if (form.requestSubmit) form.requestSubmit(btn || undefined); else form.submit(); } catch (e) { hbStep('could not press Save: ' + (e.message || e)); end(''); } }, 800);
          } else if (step === 1) { step = 2;
            try { var said = errText(d.documentElement.outerHTML); if (said) hbStep('after the picture, D&D Beyond said: ' + said); } catch (e) {}
            picSaved(sel).then(end);
          }
        };
        fr.src = editUrl; document.body.appendChild(fr);
      });
    };
    var savePic = function (which, img) { var sel = which === 'large' ? '#field-large-avatar' : '#field-avatar';
      return getDoc(editUrl).then(function (p2) { var f2 = pickForm(p2.doc, /\/edit/); if (!f2) return ''; var set2 = fill(f2); if (!addImage(f2, p2.doc, set2, imgFile(img), which)) return '';
        return post(f2, p2.url, set2).then(function (r2) { return r2.text(); }).then(function (t2) { var s2 = errText(t2); if (s2) hbStep('after the picture, D&D Beyond said: ' + s2); return picSaved(sel); }); }); };
    var editFrom = function (r) {
      var m = /magic-items\/(\d+)[^/?#]*\/edit/.exec(r.url); if (m) return Promise.resolve({ id: +m[1], url: r.url });
      return r.text().then(function (t) { var l = /\/homebrew\/creations\/magic-items\/(\d+)[^"'\s<>?#]*\/edit/.exec(t); return l ? { id: +l[1], url: O + l[0] } : { err: errText(t) }; });
    };
    var create = function (copy) {
      return getDoc(O + '/homebrew/creations/create-magic-item').then(function (p) {
        var f = pickForm(p.doc, /create-magic-item/); if (!f) throw new Error('the Create Magic Item page has changed, or you are not signed in');
        var typeSel = f.querySelector('[name="magic-item-type"]'), want = q.kind === 'weapon' ? 'Weapon' : q.kind === 'armor' ? 'Armor' : (q.base || 'Wondrous Item');
        var o = optionFor(typeSel, want) || optionFor(typeSel, 'Wondrous Item') || (typeSel && typeSel.options[1]);
        var set = { 'magic-item': '' }; if (o) set['magic-item-type'] = o.value;
        if (copy) {
          var ms = f.querySelector('[name="magic-item"]'), os = ms ? Array.prototype.slice.call(ms.options).filter(function (x) { return x.value; }) : [];
          if (!os.length) return { err: 'there is no item to copy on the create page' };
          var b = norm(q.base), pick = os.find(function (x) { return b && norm(x.text).indexOf(b) >= 0 && !/\+\d/.test(x.text); }) || os.find(function (x) { return b && norm(x.text).indexOf(b) >= 0; }) || os.find(function (x) { return /^(weapon|armor|wondrous)/i.test(x.text) || !/\+\d/.test(x.text); }) || os[0];
          set['magic-item'] = pick.value; hbStep('copying "' + pick.text.trim().slice(0, 60) + '" as a starting point');
          warn.push('started from a copy of "' + pick.text.trim().slice(0, 40) + '": check its homebrew page for any leftover modifiers');
        }
        return post(f, p.url, set).then(editFrom);
      });
    };
    var createNew = function () {
      return getDoc(O + '/homebrew/creations/create-magic-item/create').then(function (p) {
        var f = pickForm(p.doc, /create-magic-item\/create/); if (!f) return { err: 'no new-item form' };
        var all = fill(f), set = {}; Object.keys(all).forEach(function (k) { if (f.querySelector('[name="' + k + '"]')) set[k] = all[k]; });
        if (!set['item-description']) set['item-description'] = set['item-description-wysiwyg'] = '<p>' + q.name + '</p>' + gfTag(q);
        return post(f, p.url, set).then(editFrom);
      }).catch(function (e) { return { err: String(e.message || e) }; });
    };
    createNew().then(function (c) {
      if (c.id) return c;
      hbStep('the new-item form did not work' + (c.err ? ' (' + c.err + ')' : '') + '; trying the other way');
      return create(false);
    }).then(function (c) {
      if (c.id) return c;
      hbStep('D&D Beyond would not make a blank item' + (c.err ? ' (it said: ' + c.err + ')' : '') + '; trying a copy');
      return create(true).then(function (c2) { if (c2.id) return c2; throw new Error('D&D Beyond did not open the new item' + (c2.err || c.err ? ' (it said: ' + (c2.err || c.err) + ')' : '')); });
    }).then(function (c) {
      itemId = c.id; editUrl = c.url; hbStep('created item ' + itemId); return getDoc(editUrl);
    }).then(function (p) {
      var f = pickForm(p.doc, /\/edit/); if (!f) throw new Error('the item edit page has changed');
      var set = fill(f);
      return post(f, p.url, set).then(function (r) { return r.text(); }).then(function () {
        if (!q.img) return;
        var tryOne = function (which) { return savePicFrame(which, q.img).then(function (ok) { if (ok || !q.imgJ) return ok; hbStep('the ' + which + ' picture did not stick from the edit page; trying a smaller JPEG'); return savePicFrame(which, q.imgJ); }); };
        return tryOne('avatar').then(function (ok) { hbStep(ok ? 'the item\'s icon picture is saved' : 'D&D Beyond did not keep the icon picture'); return tryOne('large'); })
          .then(function (ok) { hbStep(ok ? 'the item\'s large picture is saved' : 'D&D Beyond did not keep the large picture'); });
      });
    }).then(function () {
      // Modifiers, one page each.
      var chain = Promise.resolve();
      (q.mods || []).slice(0, 20).forEach(function (md) {
        chain = chain.then(function () {
          return getDoc(O + '/modifier/create/' + itemId + '-' + MAGIC_ITEM_TYPE + '/0').then(function (p) {
            var f = pickForm(p.doc, /modifier\/create/) || p.doc.forms[p.doc.forms.length - 1]; if (!f) { warn.push('modifier page not found'); return; }
            var TS = [].concat(md.type), SS = [].concat(md.sub), tv = '', sv = '', J = subsOf(p.doc), tname = '';
            var tsel = f.querySelector('[name="spell-modifier-type"]');
            TS.some(function (tn) {
              var o = optionFor(tsel, tn); if (!o) return false;
              var list = J[o.value] || [];
              var hit = null; SS.some(function (sn) { var w = norm(sn); hit = list.find(function (x) { return norm(x.name) === w; }) || list.find(function (x) { return w && norm(x.name).indexOf(w) === 0; }) || null; return !!hit; });
              if (!hit && !list.length) { var so = null; SS.some(function (sn) { so = optionFor(f.querySelector('[name="spell-modifier-sub-type"]'), sn); return !!so; }); if (so) hit = { id: so.value }; }
              tname = o.textContent.trim(); if (hit) { tv = o.value; sv = String(hit.id); return true; }
              if (list.length) hbStep('no "' + SS[0] + '" under ' + tname + '; it has: ' + list.slice(0, 80).map(function (x) { return x.name; }).join(', '));
              return false;
            });
            if (!tv || !sv) { if (md.move) { moves.push(md); return; } warn.push('could not add "' + TS[0] + ': ' + SS[0] + '"'); return; }
            var set = { 'spell-modifier-type': tv, 'spell-modifier-sub-type': sv };
            if (md.restr && f.querySelector('[name="restriction"]')) set.restriction = String(md.restr).slice(0, 120);
            if (md.dice) { var dm = /(\d+)d(\d+)/.exec(md.dice); set['dice-count'] = dm[1]; var dv = optionFor(f.querySelector('[name="dice-value"]'), 'd' + dm[2]); set['dice-value'] = dv ? dv.value : dm[2]; set['fixed-value'] = ''; }
            else if (md.fixed != null) { set['fixed-value'] = String(md.fixed); set['dice-count'] = ''; }
            return post(f, p.url, set).then(function () { hbStep('modifier: ' + tname + ' · ' + (SS[0]) + ' ' + (md.dice ? md.dice : md.fixed != null ? (md.fixed >= 0 ? '+' : '') + md.fixed : '') + (md.restr ? ' (' + md.restr + ')' : '')); });
          }).catch(function (e) { warn.push(String(e.message || e)); });
        });
      });
      return chain;
    }).then(function () {
      if (!moves.length) return;
      q.mv = moves.map(function (md) { return { move: md.move, fixed: md.fixed }; }).slice(0, 3);
      hbStep('D&D Beyond has no item modifier for ' + q.mv.map(function (md) { return (MOVE_NAME[md.move] || 'special') + ' speed'; }).join(' or ') + ': it is set on the character while the item is in use');
      return getDoc(editUrl).then(function (p) { var f = pickForm(p.doc, /\/edit/); if (f) { var set2 = fill(f); return post(f, p.url, set2); } });
    }).then(function () {
      return (F || fetch).call(window, 'https://auth-service.dndbeyond.com/v1/cobalt-token', { method: 'POST', credentials: 'include' }).then(function (r) { return r.json(); }).then(function (t) {
        if (!t || !t.token) throw new Error('made the item, but could not sign in to add it to the character');
        return (F || fetch).call(window, 'https://character-service.dndbeyond.com/character/v5/inventory/item', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + t.token },
          body: JSON.stringify({ characterId: cid, equipment: [{ containerEntityId: cid, containerEntityTypeId: CHAR_CONTAINER_TYPE, entityId: itemId, entityTypeId: MAGIC_ITEM_TYPE, quantity: 1 }] }) });
      }).then(function (r) { if (!r.ok) throw new Error('made the item, but D&D Beyond would not add it to the character (' + r.status + ')'); hbStep('added to the character');
        return r.json().catch(function () { return null; });
      }).then(function (j) {
        var inv = 0, seen = 0;
        (function walk(o, d) { if (!o || typeof o !== 'object' || d > 6 || inv || seen++ > 4000) return; if (o.definition && +o.definition.id === itemId && o.id) { inv = +o.id; return; } Object.keys(o).forEach(function (k) { walk(o[k], d + 1); }); })(j, 0);
        var L = hbAll().filter(function (h) { return !(h.cid === cid && h.entity === itemId); });
        L.push({ cid: cid, entity: itemId, inv: inv, name: q.name, short: String(q.name || '').split(',')[0].slice(0, 40), g: String(q.id || '').slice(0, 24), m: q.mv || [], acts: (q.acts || []).slice(0, 12), att: !!q.att, eq: false, at: false, ids: [] }); hbSave(L);
        if ((q.acts || []).length) hbStep('its ' + Math.min(12, q.acts.length) + ' powers go on the Actions tab when it is equipped' + (q.att ? ' and attuned' : '') + ', and come off when it is not');
        refreshAfter = true;
      });
    }).then(function () { if (q.replace) return replaceOld(cid, +q.replace, itemId, q); }).then(function () { done(true, '', { warn: warn.slice(0, 6), edit: editUrl.replace(O, '') }); if (refreshAfter) setTimeout(function () { sheetRefresh('added the item'); }, 2500); })
      .catch(function (e) { done(false, String(e && e.message || e), { warn: warn.slice(0, 6), edit: editUrl.replace(O, '') }); });
  }
  window.addEventListener('message', function (e) { if (e.source === window && e.data && e.data.__gfddb === 'homebrew' && e.data.q && typeof e.data.q.name === 'string') makeHomebrew(e.data.q); });
  // ---- Paying a forge fee from the character's coins ----
  // Values in copper: gold is taken first; if short, platinum, electrum, silver and copper are broken, with change given back.
  var COIN_V = { pp: 1000, gp: 100, ep: 50, sp: 10, cp: 1 };
  function coinsPay(have, gp) {
    var c = {}; ['pp', 'gp', 'ep', 'sp', 'cp'].forEach(function (k) { c[k] = Math.max(0, +(have && have[k]) || 0); });
    var need = Math.round(gp * 100), total = c.pp * 1000 + c.gp * 100 + c.ep * 50 + c.sp * 10 + c.cp;
    if (total < need) return { short: true, total: total };
    var t = Math.min(c.gp, Math.floor(need / 100)); c.gp -= t; var rem = need - t * 100;
    ['pp', 'gp', 'ep', 'sp', 'cp'].forEach(function (k) { if (rem <= 0 || !c[k]) return; var n = Math.min(c[k], Math.ceil(rem / COIN_V[k])); c[k] -= n; rem -= n * COIN_V[k]; });
    if (rem < 0) { var ch = -rem; c.gp += Math.floor(ch / 100); ch %= 100; c.sp += Math.floor(ch / 10); c.cp += ch % 10; }
    return c;
  }
  function coinsText(c) { return ['pp', 'gp', 'ep', 'sp', 'cp'].filter(function (k) { return c[k]; }).map(function (k) { return c[k] + ' ' + k; }).join(', ') || 'no coins'; }
  // How D&D Beyond's own sheet changes coins (filled in from a report of the sheet doing it).
  // The sheet sends one change per coin type, as an amount to add or take away:
  // PUT character/v5/inventory/currency/transaction {characterId, gp: -1, destinationEntityId: characterId, destinationEntityTypeId: 1581111423}.
  var CHAR_TYPE = 1581111423;
  var COIN_WRITE = function (cid, tok, before, after) {
    var ch = ['pp', 'gp', 'ep', 'sp', 'cp'].map(function (k) { return [k, after[k] - (Math.max(0, +before[k] || 0))]; }).filter(function (x) { return x[1]; });
    ch.sort(function (a, b) { return a[1] - b[1]; }); // take coins first, give change after
    var chain = Promise.resolve();
    ch.forEach(function (x) { chain = chain.then(function () { var body = { characterId: cid, destinationEntityId: cid, destinationEntityTypeId: CHAR_TYPE }; body[x[0]] = x[1];
      return (F || fetch).call(window, 'https://character-service.dndbeyond.com/character/v5/inventory/currency/transaction', { method: 'PUT', credentials: 'include', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + tok }, body: JSON.stringify(body) })
        .then(function (r) { if (!r.ok) throw new Error('D&D Beyond refused the coin change (' + r.status + ')'); }); }); });
    return chain;
  };
  function setCoins(cid, tok, before, after) {
    if (!COIN_WRITE) return Promise.reject(new Error('the extension does not know yet how D&D Beyond changes coins'));
    return COIN_WRITE(cid, tok, before, after);
  }
  var paying = false;
  function payGold(gp, why) {
    var done = function (ok, err, left) { paying = false; hbStep(ok ? 'paid ' + gp + ' gp (' + why + ') · left: ' + left : 'payment FAILED: ' + err); window.postMessage({ __gfddb: 'pay-done', ok: !!ok, gp: gp, err: String(err || ''), left: String(left || '') }, '*'); };
    if (paying) return; gp = Math.round(+gp || 0); if (!(gp > 0) || gp > 100000) return done(false, 'not a sensible amount');
    var cm = /\/characters\/(\d+)/.exec(location.pathname); if (!cm) return done(false, 'Open your character sheet first');
    paying = true; var cid = +cm[1], tok;
    cobalt().then(function (t) { tok = t; return charJson(cid, tok); }).then(function (C) {
      var have = C.currencies || {}, after = coinsPay(have, gp);
      if (after.short) throw new Error('not enough coin: ' + coinsText(have) + ' is worth ' + Math.floor(after.total / 100) + ' gp');
      hbStep('paying ' + gp + ' gp from ' + coinsText(have) + ' → ' + coinsText(after));
      return setCoins(cid, tok, have, after).then(function () { return charJson(cid, tok); }).then(function (C2) {
        var now = C2.currencies || {}, ok = ['pp', 'gp', 'ep', 'sp', 'cp'].every(function (k) { return (+now[k] || 0) === after[k]; });
        if (!ok) throw new Error('D&D Beyond shows ' + coinsText(now) + ' afterwards, not ' + coinsText(after) + '; check the coins on the sheet');
        done(true, '', coinsText(now)); setTimeout(function () { try { sheetRefresh('paid ' + gp + ' gp'); } catch (e) {} }, 4000);
      });
    }).catch(function (e) { done(false, e.message || String(e)); });
  }
  // Character link: level, class, ability scores and skill proficiencies for the forge's rolls.
  var SKILLS = ['acrobatics','animal-handling','arcana','athletics','deception','history','insight','intimidation','investigation','medicine','nature','perception','performance','persuasion','religion','sleight-of-hand','stealth','survival'];
  function charInfo() {
    var cm = /\/characters\/(\d+)/.exec(location.pathname); if (!cm) return; var cid = +cm[1];
    cobalt().then(function (tok) { return charJson(cid, tok); }).then(function (c) {
      var ids = ['str','dex','con','int','wis','cha'], full = ['strength','dexterity','constitution','intelligence','wisdom','charisma'], mods = [], ab = {}, sk = {};
      Object.keys(c.modifiers || {}).forEach(function (k) { (c.modifiers[k] || []).forEach(function (m) { if (m) mods.push(m); }); });
      ids.forEach(function (id, i) {
        var g = function (L) { var x = (L || []).find(function (y) { return y && y.id === i + 1; }); return x && x.value != null ? +x.value : null; };
        var base = g(c.stats) || 10, bon = g(c.bonusStats) || 0, ov = g(c.overrideStats), add = 0, set = 0;
        mods.forEach(function (m) { if (m.subType === full[i] + '-score') { if (m.type === 'bonus') add += (+m.value || 0); if (m.type === 'set') set = Math.max(set, +m.value || 0); } });
        ab[id] = ov != null ? ov : Math.max(base + bon + add, set);
      });
      mods.forEach(function (m) { if (SKILLS.indexOf(m.subType) < 0) return; if (m.type === 'expertise') sk[m.subType] = 2; else if (m.type === 'proficiency' && !sk[m.subType]) sk[m.subType] = 1; });
      var lvl = (c.classes || []).reduce(function (a, k) { return a + (+k.level || 0); }, 0) || 1;
      var cls = (c.classes || []).map(function (k) { return ((k.definition && k.definition.name) || '') + ' ' + k.level; }).join(' / ');
      window.postMessage({ __gfddb: 'charinfo', c: { name: c.name || '', lvl: lvl, cls: cls, ab: ab, sk: sk, prof: 2 + Math.floor((lvl - 1) / 4) } }, '*');
    }).catch(function () {});
  }
  window.addEventListener('message', function (e) { if (e.source === window && e.data && e.data.__gfddb === 'charinfo?') charInfo(); });
  window.addEventListener('message', function (e) { if (e.source === window && e.data && e.data.__gfddb === 'pay') payGold(e.data.gp, String(e.data.why || 'Grand Forge fee').slice(0, 80)); });

  window.addEventListener('message', function (e) { if (e.source === window && e.data && e.data.__gfddb === 'debug?') window.postMessage({ __gfddb: 'debug', types: types.slice(), ws: !!WS, socks: socks.map(function (r) { return r.u + ' in:' + r.n + ' (' + r.last + ') out:' + (r.out || 0) + ' (' + (r.lastOut || '') + ')'; }), posts: posts.slice(), workers: workers.slice() }, '*'); });
})();
