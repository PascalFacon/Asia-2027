/* Asia 2027 stemserver: Cloudflare Worker + KV.
 *
 * GET  /votes          -> { votes: { <reiziger>: { <categorie>: { <optie>: 1|2|3 } } }, updated: { <reiziger>: ISO } }
 * PUT  /votes/<reiziger> (header X-Trip-Pin) -> vervangt de stemmen van die reiziger
 *
 * Bindings (Cloudflare dashboard > Worker > Settings):
 *   VOTES            KV namespace
 *   TRIP_PIN         secret: familiecode die de pagina meestuurt bij opslaan
 *   ALLOWED_ORIGINS  variabele, komma-gescheiden, bv. "https://pascalfacon.github.io"
 */

const TRAVELERS = ['pascal', 'anneleen', 'mathieu', 'louise', 'aurelie', 'roan'];
const ID = /^[a-z0-9-]{1,40}$/;
const MAX_BODY = 16 * 1024;
const MAX_CATEGORIES = 80;

function corsHeaders(req, env) {
  const origin = req.headers.get('Origin') || '';
  const allowed = String(env.ALLOWED_ORIGINS || 'https://pascalfacon.github.io')
    .split(',').map(s => s.trim()).filter(Boolean);
  const h = {
    'Access-Control-Allow-Methods': 'GET, PUT, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Trip-Pin',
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

    return json({ error: 'not found' }, 404, cors);
  }
};
