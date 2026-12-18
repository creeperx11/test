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
    try { var u = new URL(String(url), location.href); if (!/dndbeyond\.com$/.test(u.hostname) || /sail-track|clarity|analytics/.test(u.hostname)) return;
      var R0 = { to: method + ' ' + u.host + u.pathname, fields: typeof body === 'string' ? flat(body) : body instanceof FormData ? (function () { var a = []; body.forEach(function (v, k) { a.push(SECRET.test(k) ? k + '=[hidden]' : k + (typeof v === 'string' && v.length > 40 ? ' [text, ' + v.length + ' chars]' : '=' + v)); }); return a; })() : ['(no text body)'] }; netBuf.push(R0); if (netBuf.length > 30) netBuf.shift(); window.postMessage({ __gfddb: 'net', rec: R0 }, '*');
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
  window.addEventListener('message', function (e) { if (e.source === window && e.data && e.data.__gfddb === 'debug?') window.postMessage({ __gfddb: 'debug', types: types.slice(), ws: !!WS, socks: socks.map(function (r) { return r.u + ' in:' + r.n + ' (' + r.last + ') out:' + (r.out || 0) + ' (' + (r.lastOut || '') + ')'; }), posts: posts.slice(), workers: workers.slice() }, '*'); });
})();
