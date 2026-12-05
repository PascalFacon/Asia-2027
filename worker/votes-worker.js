/* Asia 2027 stemserver: Cloudflare Worker + KV.
 *
 * GET  /votes          -> { votes: { <reiziger>: { <categorie>: { <optie>: 1|2|3 } } }, updated: { <reiziger>: ISO } }
 * PUT  /votes/<reiziger> (header X-Trip-Pin) -> vervangt de stemmen van die reiziger
 * GET  /admin          (header X-Admin-Pin) -> { data: { bookings: [...], overrides: {...} }, rev, updated }
 * PUT  /admin          (header X-Admin-Pin) body { data, rev } -> bewaart; 409 als rev niet meer klopt
 *
 * Bindings (Cloudflare dashboard > Worker > Settings):
 *   VOTES            KV namespace
 *   TRIP_PIN         secret: familiecode die de pagina meestuurt bij opslaan
 *   ADMIN_PIN        secret: admincode voor budget en boekingen (minstens 8 tekens), alleen voor Pascal
 *   ALLOWED_ORIGINS  variabele, komma-gescheiden, bv. "https://pascalfacon.github.io"
 */

const TRAVELERS = ['pascal', 'anneleen', 'mathieu', 'louise', 'aurelie', 'roan'];
const ID = /^[a-z0-9-]{1,40}$/;
const MAX_BODY = 16 * 1024;
const MAX_CATEGORIES = 80;
const MAX_ADMIN_BODY = 128 * 1024;
const MAX_BOOKINGS = 300;
const MAX_FIELDS = 40;
const MAX_STRING = 1000;

function corsHeaders(req, env) {
  const origin = req.headers.get('Origin') || '';
  const allowed = String(env.ALLOWED_ORIGINS || 'https://pascalfacon.github.io')
    .split(',').map(s => s.trim()).filter(Boolean);
  const h = {
    'Access-Control-Allow-Methods': 'GET, PUT, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Trip-Pin, X-Admin-Pin',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
  if (allowed.includes(origin)) h['Access-Control-Allow-Origin'] = origin;
  return h;
}

function json(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status: status || 200,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, headers || {})
  });
}

/* Alleen { categorie: { optie: 1|2|3 } }, elke rang hoogstens één keer per categorie. */
function validBallot(b) {
  if (!b || typeof b !== 'object' || Array.isArray(b)) return null;
  const keys = Object.keys(b);
  if (keys.length > MAX_CATEGORIES) return null;
  const out = {};
  for (const cat of keys) {
    if (!ID.test(cat)) return null;
    const c = b[cat];
    if (!c || typeof c !== 'object' || Array.isArray(c)) return null;
    const used = {};
    const clean = {};
    for (const opt of Object.keys(c)) {
      const r = c[opt];
      if (!ID.test(opt) || ![1, 2, 3].includes(r) || used[r]) return null;
      used[r] = true;
      clean[opt] = r;
    }
    if (Object.keys(clean).length) out[cat] = clean;
  }
  return out;
}

/* Een vlak object met alleen tekst, getallen, true/false of null. */
function flatRecord(o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) return null;
  const keys = Object.keys(o);
  if (keys.length > MAX_FIELDS) return null;
  const out = {};
  for (const k of keys) {
    if (!/^[A-Za-z0-9_-]{1,40}$/.test(k)) return null;
    const v = o[k];
    if (v === null || typeof v === 'boolean') out[k] = v;
    else if (typeof v === 'number') { if (!isFinite(v)) return null; out[k] = v; }
    else if (typeof v === 'string') { if (v.length > MAX_STRING) return null; out[k] = v; }
    else return null;
  }
  return out;
}

/* Admindata: { bookings: [vlak object], overrides: { sleutel: vlak object } } */
function validAdmin(d) {
  if (!d || typeof d !== 'object' || Array.isArray(d)) return null;
  const bookings = Array.isArray(d.bookings) ? d.bookings : [];
  if (bookings.length > MAX_BOOKINGS) return null;
  const outB = [];
  for (const b of bookings) { const r = flatRecord(b); if (!r) return null; outB.push(r); }
  const ov = d.overrides && typeof d.overrides === 'object' && !Array.isArray(d.overrides) ? d.overrides : {};
  const keys = Object.keys(ov);
  if (keys.length > 200) return null;
  const outO = {};
  for (const k of keys) {
    if (!/^[A-Za-z0-9_-]{1,60}$/.test(k)) return null;
    const r = flatRecord(ov[k]); if (!r) return null;
    outO[k] = r;
  }
  return { bookings: outB, overrides: outO };
}

function adminAllowed(req, env) {
  const pin = String(env.ADMIN_PIN || '');
  if (pin.length < 8) return 'notset';
  return safeEqual(req.headers.get('X-Admin-Pin'), pin) ? 'ok' : 'denied';
}

function safeEqual(a, b) {
  a = String(a || ''); b = String(b || '');
  if (!a || !b || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export default {
  async fetch(req, env) {
    const cors = corsHeaders(req, env);
    const url = new URL(req.url);
    const path = url.pathname.replace(/\/+$/, '');

    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    if (req.method === 'GET' && (path === '/votes' || path === '')) {
      const votes = {}, updated = {};
      const vals = await Promise.all(TRAVELERS.map(t => env.VOTES.get('ballot:' + t, 'json')));
      TRAVELERS.forEach((t, i) => {
        if (vals[i]) { votes[t] = vals[i].ballot || {}; updated[t] = vals[i].ts; }
      });
      return json({ votes, updated }, 200, cors);
    }

    const m = path.match(/^\/votes\/([a-z]+)$/);
    if (req.method === 'PUT' && m) {
      const who = m[1];
      if (!TRAVELERS.includes(who)) return json({ error: 'unknown traveler' }, 404, cors);
      if (!env.TRIP_PIN || !safeEqual(req.headers.get('X-Trip-Pin'), env.TRIP_PIN)) {
        return json({ error: 'pin' }, 401, cors);
      }
      const text = await req.text();
      if (text.length > MAX_BODY) return json({ error: 'too large' }, 413, cors);
      let body;
      try { body = JSON.parse(text); } catch (e) { return json({ error: 'bad json' }, 400, cors); }
      const ballot = validBallot(body);
      if (!ballot) return json({ error: 'bad ballot' }, 400, cors);
      await env.VOTES.put('ballot:' + who, JSON.stringify({ ballot, ts: new Date().toISOString() }));
      return json({ ok: true }, 200, cors);
    }

    if (path === '/admin' && (req.method === 'GET' || req.method === 'PUT')) {
      const ok = adminAllowed(req, env);
      if (ok === 'notset') return json({ error: 'admin not configured' }, 503, cors);
      if (ok !== 'ok') return json({ error: 'pin' }, 401, cors);
      const cur = (await env.VOTES.get('admin', 'json')) || { data: { bookings: [], overrides: {} }, rev: 0, updated: null };
      if (req.method === 'GET') return json(cur, 200, cors);

      const text = await req.text();
      if (text.length > MAX_ADMIN_BODY) return json({ error: 'too large' }, 413, cors);
      let body;
      try { body = JSON.parse(text); } catch (e) { return json({ error: 'bad json' }, 400, cors); }
      if (!body || body.rev !== cur.rev) return json({ error: 'conflict', rev: cur.rev, updated: cur.updated }, 409, cors);
      const data = validAdmin(body.data);
      if (!data) return json({ error: 'bad data' }, 400, cors);
      const next = { data, rev: cur.rev + 1, updated: new Date().toISOString() };
      if (cur.rev > 0) await env.VOTES.put('admin:prev', JSON.stringify(cur)); // vorige versie als vangnet
      await env.VOTES.put('admin', JSON.stringify(next));
      return json({ ok: true, rev: next.rev, updated: next.updated }, 200, cors);
    }

    return json({ error: 'not found' }, 404, cors);
  }
};
