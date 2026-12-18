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
  var WS = window.WebSocket;
  if (WS) {
    var P = function (url, prot) {
      var ws = prot === undefined ? new WS(url) : new WS(url, prot);
      try { ws.addEventListener('message', function (e) { if (typeof e.data === 'string') look(e.data, 'ws-in'); }); } catch (e) {}
      try { var s = ws.send; ws.send = function (d) { if (typeof d === 'string') look(d, 'ws-out'); return s.apply(ws, arguments); }; } catch (e) {}
      return ws;
    };
    P.prototype = WS.prototype; ['CONNECTING', 'OPEN', 'CLOSING', 'CLOSED'].forEach(function (k) { P[k] = WS[k]; });
    window.WebSocket = P;
  }
  var F = window.fetch;
  if (F) window.fetch = function (input, init) {
    try { var u = String(input && input.url || input); if (/game-?log|dice|roll/i.test(u) && init && typeof init.body === 'string') look(init.body, 'fetch'); } catch (e) {}
    return F.apply(this, arguments);
  };
  var XS = XMLHttpRequest.prototype.send, XO = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (m, u) { this.__gfu = String(u || ''); return XO.apply(this, arguments); };
  XMLHttpRequest.prototype.send = function (b) { try { if (/game-?log|dice|roll/i.test(this.__gfu || '') && typeof b === 'string') look(b, 'xhr'); } catch (e) {} return XS.apply(this, arguments); };
  window.addEventListener('message', function (e) { if (e.source === window && e.data && e.data.__gfddb === 'debug?') window.postMessage({ __gfddb: 'debug', types: types.slice(), ws: !!WS }, '*'); });
})();
