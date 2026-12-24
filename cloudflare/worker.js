/*
 * Grand Forge on Cloudflare Workers.
 *
 * The forge itself is static files (served from the assets folder). This small
 * Worker adds four things on the same address:
 *
 *   /api/health          what this server offers (the pages check it before using it)
 *   /mqtt/<room>         the table's own relay: a tiny MQTT 3.1.1 broker over WebSocket.
 *                        The pages already seal everything with the table code
 *                        (AES-GCM), so the relay only ever sees scrambled bytes.
 *   /api/cloud/<s>/<d>   cloud saves: encrypted pieces stored per "space". The space id
 *                        and the key both come from the player's private cloud code in
 *                        the browser; the server never sees the code or the contents.
 *   /api/report          error reports: POST from the "Send report" button; filed as an issue in a
 *                        private GitHub repo. Off until REPORT_REPO (owner/name) and the secret
 *                        GH_REPORT_TOKEN are set on this Worker.
 *   /api/license         license keys for the sellable edition: POST {key} is checked with the store
 *                        (LICENSE_PROVIDER = gumroad or lemonsqueezy, LICENSE_PRODUCT = the store's
 *                        product id). Off until LICENSE_PROVIDER is set.
 *   /GrandForge.html     optional DM password: set a secret DM_PASSWORD (and optionally
 *                        a variable DM_USER, default "dm") on this Worker in Cloudflare.
 */

const SEC_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
  'Cross-Origin-Opener-Policy': 'same-origin'
};

function json(obj, status = 200, extra = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...SEC_HEADERS, ...extra }
  });
}

/* ------------------------------------------------------------------ */
/* DM password                                                         */
/* ------------------------------------------------------------------ */
const enc = new TextEncoder();
function sameText(a, b) {
  const x = enc.encode(a), y = enc.encode(b);
  if (x.length !== y.length) { crypto.subtle.timingSafeEqual(x, x); return false; }
  return crypto.subtle.timingSafeEqual(x, y);
}
function dmAllowed(request, env) {
  const pw = env.DM_PASSWORD;
  if (!pw) return true;
  const h = request.headers.get('Authorization') || '';
  if (!h.startsWith('Basic ')) return false;
  let dec = '';
  try { dec = atob(h.slice(6).trim()); } catch (e) { return false; }
  const i = dec.indexOf(':');
  if (i < 0) return false;
  const userOk = sameText(dec.slice(0, i), env.DM_USER || 'dm');
  const passOk = sameText(dec.slice(i + 1), pw);
  return userOk && passOk;
}

/* ------------------------------------------------------------------ */
/* Router                                                              */
/* ------------------------------------------------------------------ */
const ROOM_RE = /^[0-9a-f]{32}$/;
const SPACE_RE = /^[0-9a-f]{64}$/;
const DOC_RE = /^[A-Za-z0-9._~:@+-]{1,160}$/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const p = url.pathname;

    if (p === '/api/health') {
      return json({ forge: 1, relay: 1, cloud: 1, dmLock: !!env.DM_PASSWORD, report: !!(env.REPORT_REPO && env.GH_REPORT_TOKEN), license: !!env.LICENSE_PROVIDER });
    }

    let m = p.match(/^\/mqtt\/([^/]+)$/);
    if (m) {
      if (!ROOM_RE.test(m[1])) return json({ error: 'bad room' }, 400);
      if ((request.headers.get('Upgrade') || '').toLowerCase() !== 'websocket') return json({ error: 'websocket only' }, 426);
      return env.RELAY.get(env.RELAY.idFromName(m[1])).fetch(request);
    }

    m = p.match(/^\/api\/cloud\/([^/]+)\/([^/]+)$/);
    if (m) {
      if (!SPACE_RE.test(m[1]) || !DOC_RE.test(m[2])) return json({ error: 'bad name' }, 400);
      if (request.method !== 'GET' && request.method !== 'PUT') return json({ error: 'method' }, 405, { Allow: 'GET, PUT' });
      return env.VAULT.get(env.VAULT.idFromName(m[1])).fetch(request);
    }

    if (/^\/GrandForge(\.html)?\/?$/i.test(p)) {
      if (!dmAllowed(request, env)) {
        return new Response('The DM page needs the DM password.\n', {
          status: 401,
          headers: { 'WWW-Authenticate': 'Basic realm="Grand Forge DM", charset="UTF-8"', 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', ...SEC_HEADERS }
        });
      }
      const res = await env.ASSETS.fetch(request);
      const out = new Response(res.body, res);
      if (env.DM_PASSWORD) out.headers.set('Cache-Control', 'private, no-cache');
      return out;
    }

/*@EB{*/    // Google Search Console ownership check for this site (served as-is, no .html redirect).
    if (p === '/google5438a2f6a18b5e85.html') {
      return new Response('google-site-verification: google5438a2f6a18b5e85.html', { headers: { 'Content-Type': 'text/html; charset=utf-8', ...SEC_HEADERS } });
    }

/*}@EB*/    if (p === '/api/report') return handleReport(request, env, url);
    if (p === '/api/license') return handleLicense(request, env, url);

    if (p.startsWith('/api/')) return json({ error: 'not found' }, 404);
    return env.ASSETS.fetch(request);
  }
};

/* ------------------------------------------------------------------ */
/* Error reports -> GitHub issues                                      */
/* Only what the page sends: the error text, the page, the version and */
/* the browser. Never the campaign. Throttled per visitor and deduped. */
/* ------------------------------------------------------------------ */
const REP = { seen: new Map(), ip: new Map() };
function sameSite(request, url) { const o = request.headers.get('Origin'); return !o || o === url.origin; }
async function handleReport(request, env, url) {
  if (request.method === 'GET') return json({ on: !!(env.REPORT_REPO && env.GH_REPORT_TOKEN) });
  if (request.method !== 'POST') return json({ error: 'method' }, 405, { Allow: 'GET, POST' });
  if (!env.REPORT_REPO || !env.GH_REPORT_TOKEN) return json({ ok: false, off: true });
  if (!sameSite(request, url)) return json({ error: 'origin' }, 403);
  let b; try { b = await request.json(); } catch (e) { return json({ error: 'bad body' }, 400); }
  const clip = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f]+/g, ' ').slice(0, n);
  const msg = clip(b.m, 600), page = clip(b.page, 40), ver = clip(b.v, 24), ua = clip(b.ua, 160), ed = clip(b.ed, 10), note = clip(b.note, 400);
  if (!msg) return json({ error: 'empty' }, 400);
  const now = Date.now(), ip = request.headers.get('CF-Connecting-IP') || 'x';
  const ipl = (REP.ip.get(ip) || []).filter(t => now - t < 3600e3); if (ipl.length >= 5) return json({ ok: false, limited: true }, 429);
  const key = page + '|' + msg.slice(0, 160); const last = REP.seen.get(key); if (last && now - last < 6 * 3600e3) return json({ ok: true, dup: true });
  ipl.push(now); REP.ip.set(ip, ipl); REP.seen.set(key, now); if (REP.seen.size > 500) REP.seen.clear();
  const body = '**Page:** ' + page + ' (' + (ed || 'full') + ' edition, build ' + ver + ')\n**Browser:** ' + ua + '\n\n```\n' + msg + '\n```\n' + (note ? '\n**What they were doing:** ' + note + '\n' : '') + '\n_Sent from the forge\'s "Send report" button._';
  const r = await fetch('https://api.github.com/repos/' + env.REPORT_REPO + '/issues', { method: 'POST', headers: { Authorization: 'Bearer ' + env.GH_REPORT_TOKEN, Accept: 'application/vnd.github+json', 'User-Agent': 'grand-forge-worker', 'Content-Type': 'application/json' }, body: JSON.stringify({ title: 'Forge error: ' + msg.slice(0, 80), body, labels: ['forge-error'] }) });
  return json({ ok: r.ok }, r.ok ? 200 : 502);
}

/* ------------------------------------------------------------------ */
/* License keys for the sellable edition                               */
/* ------------------------------------------------------------------ */
async function handleLicense(request, env, url) {
  const prov = (env.LICENSE_PROVIDER || '').toLowerCase();
  if (request.method === 'GET') return json({ on: !!prov });
  if (request.method !== 'POST') return json({ error: 'method' }, 405, { Allow: 'GET, POST' });
  if (!prov) return json({ ok: true, off: true });
  if (!sameSite(request, url)) return json({ error: 'origin' }, 403);
  let b; try { b = await request.json(); } catch (e) { return json({ error: 'bad body' }, 400); }
  const key = String(b.key || '').trim().slice(0, 100);
  if (!/^[A-Za-z0-9-]{8,100}$/.test(key)) return json({ ok: false, why: 'That does not look like a license key.' });
  let ok = false, why = 'The store does not know this key.';
  try {
    if (prov === 'gumroad') {
      const f = new URLSearchParams({ product_id: env.LICENSE_PRODUCT || '', license_key: key, increment_uses_count: 'false' });
      const r = await fetch('https://api.gumroad.com/v2/licenses/verify', { method: 'POST', body: f });
      const d = await r.json(); const pu = d.purchase || {};
      ok = !!d.success && !pu.refunded && !pu.chargebacked && !pu.disputed; if (d.success && !ok) why = 'This purchase was refunded or disputed.';
    } else if (prov === 'lemonsqueezy') {
      const r = await fetch('https://api.lemonsqueezy.com/v1/licenses/validate', { method: 'POST', headers: { Accept: 'application/json' }, body: new URLSearchParams({ license_key: key }) });
      const d = await r.json(); const pid = d.meta && String(d.meta.product_id || '');
      ok = !!d.valid && (!env.LICENSE_PRODUCT || pid === String(env.LICENSE_PRODUCT)); if (d.valid && !ok) why = 'This key is for a different product.';
    } else why = 'Licensing is set to an unknown store.';
  } catch (e) { return json({ ok: false, retry: true, why: 'The store could not be reached. Try again in a minute.' }, 502); }
  return json(ok ? { ok: true, exp: Date.now() + 30 * 864e5 } : { ok: false, why });
}

/* ------------------------------------------------------------------ */
/* Relay: a minimal MQTT 3.1.1 broker for one table (QoS 0, retained   */
/* messages, last will). One Durable Object per table room.            */
/* ------------------------------------------------------------------ */
const MAX_PACKET = 20000;      // the pages send at most ~16 kB per message
const MAX_RETAINED = 120;      // presence of up to ~100 people per table
const MAX_SOCKETS = 64;
const IDLE_CLEANUP_MS = 24 * 3600 * 1000;

function vlen(n) { const a = []; do { let b = n % 128; n = Math.floor(n / 128); if (n > 0) b |= 128; a.push(b); } while (n > 0); return a; }
function pkt(head, body) { const v = vlen(body.length), out = new Uint8Array(1 + v.length + body.length); out[0] = head; out.set(v, 1); out.set(body, 1 + v.length); return out; }
function str16(s) { const b = enc.encode(s), o = new Uint8Array(2 + b.length); o[0] = b.length >> 8; o[1] = b.length & 255; o.set(b, 2); return o; }
function concat(a, b) { const o = new Uint8Array(a.length + b.length); o.set(a); o.set(b, a.length); return o; }
function publishPacket(topic, payload, retain) { return pkt(0x30 | (retain ? 1 : 0), concat(str16(topic), payload)); }
function b64(u8) { let s = ''; for (const x of u8) s += String.fromCharCode(x); return btoa(s); }
function unb64(s) { const t = atob(s), o = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) o[i] = t.charCodeAt(i); return o; }
function matches(filter, topic) {
  if (filter.endsWith('/#')) { const base = filter.slice(0, -2); return topic === base || topic.startsWith(base + '/'); }
  return filter === topic;
}

export class Relay {
  constructor(ctx) { this.ctx = ctx; this.rate = new Map(); }

  async fetch(request) {
    const room = new URL(request.url).pathname.split('/').pop();
    if (this.ctx.getWebSockets().length >= MAX_SOCKETS) return new Response('table full', { status: 503 });
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ room, ok: false, subs: [], will: null });
    await this.ctx.storage.deleteAlarm();
    const proto = (request.headers.get('Sec-WebSocket-Protocol') || '').split(',').map(s => s.trim());
    return new Response(null, { status: 101, webSocket: client, headers: proto.includes('mqtt') ? { 'Sec-WebSocket-Protocol': 'mqtt' } : {} });
  }

  prefix(att) { return 'dndforge/v1/' + att.room; }

  async deliver(topic, payload, from) {
    const live = publishPacket(topic, payload, false);
    for (const ws of this.ctx.getWebSockets()) {
      const a = ws.deserializeAttachment();
      if (!a || !a.ok || !a.subs.some(f => matches(f, topic))) continue;
      try { ws.send(live); } catch (e) { /* closed */ }
    }
  }

  async retain(topic, payload) {
    const key = 'r:' + topic;
    if (!payload.length) { await this.ctx.storage.delete(key); return; }
    const have = await this.ctx.storage.get(key);
    if (!have) {
      const all = await this.ctx.storage.list({ prefix: 'r:', limit: MAX_RETAINED + 1 });
      if (all.size >= MAX_RETAINED) return;
    }
    await this.ctx.storage.put(key, payload);
  }

  allowed(ws) {
    const now = Date.now(), r = this.rate.get(ws) || { t: now, n: 0 };
    if (now - r.t > 1000) { r.t = now; r.n = 0; }
    r.n++; this.rate.set(ws, r);
    return r.n <= 40;
  }

  async webSocketMessage(ws, msg) {
    if (typeof msg === 'string' || msg.byteLength > MAX_PACKET || !this.allowed(ws)) { ws.close(1008, 'bad message'); return; }
    const buf = new Uint8Array(msg);
    let i = 1, mul = 1, len = 0, b;
    do { if (i >= buf.length) return ws.close(1002, 'bad packet'); b = buf[i++]; len += (b & 127) * mul; mul *= 128; } while ((b & 128) && i < 5);
    if (buf.length < i + len) return ws.close(1002, 'bad packet');
    const type = buf[0] >> 4, fl = buf[0] & 15, body = buf.subarray(i, i + len);
    const a = ws.deserializeAttachment();
    const rd = (o) => { const n = (body[o] << 8) | body[o + 1]; return [new TextDecoder().decode(body.subarray(o + 2, o + 2 + n)), o + 2 + n]; };

    if (type === 1) { // CONNECT
      let o; [, o] = rd(0); // protocol name
      const flags = body[o + 1]; o += 4;
      [, o] = rd(o); // client id
      let will = null;
      if (flags & 0x04) {
        let wt; [wt, o] = rd(o);
        const wl = (body[o] << 8) | body[o + 1], wp = body.subarray(o + 2, o + 2 + wl);
        if (wt.startsWith(this.prefix(a) + '/') && wl <= 256) will = { t: wt, p: b64(wp), r: !!(flags & 0x20) };
      }
      ws.serializeAttachment({ ...a, ok: true, will });
      ws.send(new Uint8Array([0x20, 2, 0, 0]));
      return;
    }
    if (!a.ok) return ws.close(1002, 'connect first');

    if (type === 3) { // PUBLISH
      const [topic, o] = rd(0);
      const payload = body.slice(o + (((fl >> 1) & 3) ? 2 : 0));
      if (!topic.startsWith(this.prefix(a) + '/') || topic.includes('#') || topic.includes('+')) return;
      if (fl & 1) await this.retain(topic, payload);
      await this.deliver(topic, payload, ws);
      return;
    }
    if (type === 8) { // SUBSCRIBE
      const pid = [body[0], body[1]];
      let o = 2; const granted = [], subs = a.subs.slice();
      while (o < body.length) {
        let f; [f, o] = rd(o); o += 1;
        const ok = (f === this.prefix(a) || f.startsWith(this.prefix(a) + '/')) && !f.includes('+') && (!f.includes('#') || f.endsWith('/#')) && subs.length < 4;
        if (ok) subs.push(f);
        granted.push(ok ? 0 : 0x80);
      }
      ws.serializeAttachment({ ...a, subs });
      ws.send(pkt(0x90, new Uint8Array(pid.concat(granted))));
      const stored = await this.ctx.storage.list({ prefix: 'r:' });
      for (const [key, val] of stored) {
        const topic = key.slice(2);
        if (subs.some(f => matches(f, topic))) { try { ws.send(publishPacket(topic, new Uint8Array(val), true)); } catch (e) { /* closed */ } }
      }
      return;
    }
    if (type === 12) { ws.send(new Uint8Array([0xD0, 0])); return; } // PINGREQ
    if (type === 14) { ws.serializeAttachment({ ...a, will: null }); ws.close(1000, 'bye'); return; } // DISCONNECT
  }

  async gone(ws) {
    this.rate.delete(ws);
    const a = ws.deserializeAttachment();
    if (a && a.will) {
      const p = unb64(a.will.p);
      if (a.will.r) await this.retain(a.will.t, p);
      await this.deliver(a.will.t, p, ws);
      ws.serializeAttachment({ ...a, will: null });
    }
    if (this.ctx.getWebSockets().filter(w => w !== ws).length === 0) await this.ctx.storage.setAlarm(Date.now() + IDLE_CLEANUP_MS);
  }
  async webSocketClose(ws) { await this.gone(ws); }
  async webSocketError(ws) { await this.gone(ws); }
  async alarm() { if (this.ctx.getWebSockets().length === 0) await this.ctx.storage.deleteAll(); }
}

/* ------------------------------------------------------------------ */
/* Vault: encrypted cloud-save pieces for one space.                   */
/* ------------------------------------------------------------------ */
const MAX_DOC = 300 * 1024;
const MAX_DOCS = 4000;
const MAX_SPACE = 60 * 1024 * 1024;

export class Vault {
  constructor(ctx) { this.ctx = ctx; }

  async fetch(request) {
    const doc = decodeURIComponent(new URL(request.url).pathname.split('/').pop());
    const key = 'd:' + doc;
    if (request.method === 'GET') {
      const v = await this.ctx.storage.get(key);
      if (!v) return new Response('', { status: 404, headers: { 'Cache-Control': 'no-store', ...SEC_HEADERS } });
      return new Response(v, { headers: { 'Content-Type': 'application/octet-stream', 'Cache-Control': 'no-store', ...SEC_HEADERS } });
    }
    const len = +(request.headers.get('Content-Length') || 0);
    if (len > MAX_DOC) return json({ error: 'too big' }, 413);
    const body = new Uint8Array(await request.arrayBuffer());
    if (body.length > MAX_DOC || body.length < 29) return json({ error: 'bad size' }, 413);
    const meta = (await this.ctx.storage.get('meta')) || { n: 0, bytes: 0 };
    const old = await this.ctx.storage.get(key);
    const n = meta.n + (old ? 0 : 1), bytes = meta.bytes - (old ? old.byteLength : 0) + body.length;
    if (n > MAX_DOCS || bytes > MAX_SPACE) return json({ error: 'space full' }, 507);
    await this.ctx.storage.put({ [key]: body, meta: { n, bytes, at: Date.now() } });
    return json({ ok: 1 });
  }
}
