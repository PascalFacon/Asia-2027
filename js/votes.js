/* Stemlogica en weergave, gedeeld door stemmen.html en index.html.
   Punten: 1e keus = 3, 2e = 2, 3e = 1. Gelijke stand: meeste 1e keuzes,
   dan het oorspronkelijke voorstel, dan de volgorde in options.js. */

(function () {
  const T = window.TRIP;
  const CFG = window.TRIP_CONFIG || {};
  const API = (CFG.apiUrl || '').replace(/\/+$/, '');
  const POINTS = { 1: 3, 2: 2, 3: 1 };
  const LS = { me: 'asia27.me', pin: 'asia27.pin', local: 'asia27.localVotes' };
  const VOTER_IDS = T.travelers.map(t => t.id);

  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  function lsGet(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* privémodus */ } }
  function readLocal() { try { return JSON.parse(lsGet(LS.local, '{}')) || {}; } catch (e) { return {}; } }

  /* Alleen geldige stemmen houden: bekende categorie, bekende optie, rang 1 tot 3, elke rang één keer. */
  function cleanBallot(b) {
    const out = {};
    if (!b || typeof b !== 'object') return out;
    T.categories.forEach(cat => {
      const src = b[cat.id];
      if (!src || typeof src !== 'object') return;
      const used = {};
      const c = {};
      cat.options.forEach(o => {
        const r = Number(src[o.id]);
        if ((r === 1 || r === 2 || r === 3) && !used[r]) { used[r] = 1; c[o.id] = r; }
      });
      if (Object.keys(c).length) out[cat.id] = c;
    });
    return out;
  }
  function cleanVotes(v) {
    const out = {};
    VOTER_IDS.forEach(id => { if (v && v[id]) out[id] = cleanBallot(v[id]); });
    return out;
  }

  async function loadVotes() {
    if (!API) return { mode: 'local', votes: cleanVotes(readLocal()) };
    try {
      const r = await fetch(API + '/votes', { cache: 'no-store' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      return { mode: 'shared', votes: cleanVotes(j.votes || {}), updated: j.updated || {} };
    } catch (e) {
      return { mode: 'offline', votes: {}, error: String(e.message || e) };
    }
  }

  async function saveBallot(voter, ballot) {
    ballot = cleanBallot(ballot);
    if (!API) {
      const all = readLocal(); all[voter] = ballot; lsSet(LS.local, JSON.stringify(all));
      return { ok: true, mode: 'local' };
    }
    try {
      const r = await fetch(API + '/votes/' + encodeURIComponent(voter), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'X-Trip-Pin': lsGet(LS.pin, '') },
        body: JSON.stringify(ballot)
      });
      if (r.status === 401) return { ok: false, needPin: true };
      if (!r.ok) return { ok: false, error: 'HTTP ' + r.status };
      return { ok: true, mode: 'shared' };
    } catch (e) {
      return { ok: false, error: String(e.message || e) };
    }
  }

  function tally(cat, votes) {
    const rows = cat.options.map((o, i) => ({ opt: o, idx: i, score: 0, firsts: 0, ranks: [] }));
    const byId = {}; rows.forEach(r => { byId[r.opt.id] = r; });
    let voters = 0;
    VOTER_IDS.forEach(v => {
      const b = votes[v] && votes[v][cat.id];
      if (!b) return;
      voters++;
      Object.keys(b).forEach(oid => {
        const row = byId[oid]; const rank = b[oid];
        if (!row) return;
        row.score += POINTS[rank]; if (rank === 1) row.firsts++;
        row.ranks.push({ voter: v, rank });
      });
    });
    const sorted = rows.slice().sort((a, b) =>
      b.score - a.score || b.firsts - a.firsts ||
      (b.opt.default ? 1 : 0) - (a.opt.default ? 1 : 0) || a.idx - b.idx);
    sorted.forEach(r => r.ranks.sort((a, b) => a.rank - b.rank));
    return { rows, sorted, winner: sorted[0], voters, max: sorted[0].score };
  }

  function winners(votes) {
    const w = {};
    T.categories.forEach(c => { w[c.id] = tally(c, votes); });
    return w;
  }

  function nameOf(id) { const t = T.travelers.find(x => x.id === id); return t ? t.name : id; }
  function votersWhoVoted(votes) { return VOTER_IDS.filter(v => votes[v] && Object.keys(votes[v]).length); }

  function taTag(q) {
    const url = 'https://www.tripadvisor.com/Search?q=' + encodeURIComponent(q);
    return '<a class="ta-tag" href="' + esc(url) + '" target="_blank" rel="noopener" title="Zoeken op Tripadvisor">' +
      '<span class="ta-icon" aria-hidden="true">★</span>Tripadvisor</a>';
  }
  function mapsUrl(q) { return 'https://maps.google.com/?q=' + encodeURIComponent(q); }

  /* Een kaart in de stijl van de reispagina. Teksten komen uit options.js (vertrouwd). */
  function cardHTML(o, opts) {
    opts = opts || {};
    const p = o.photo ? '<figure class="photo"><img src="' + o.photo.src + '" alt="' + esc(o.photo.alt) + '" loading="lazy" onerror="this.parentNode.style.display=\'none\'">' +
      '<figcaption>' + (o.photo.caption ? esc(o.photo.caption) + ' &bull; ' : '') + 'Foto: <a href="' + o.photo.page + '" target="_blank" rel="noopener">' +
      esc(o.photo.author) + (o.photo.license ? ', ' + esc(o.photo.license) : '') + '</a></figcaption></figure>' : '';
    const name = o.url ? '<a href="' + o.url + '" target="_blank">' + o.name + '</a>' : o.name;
    const addr = o.addr ? '<div class="place-address">' + (o.map ? '<a href="' + mapsUrl(o.map) + '" target="_blank">' + o.addr + '</a>' : o.addr) +
      (o.phone ? ' &nbsp;&bull;&nbsp; ' + o.phone : '') + '</div>' : '';
    const pills = (o.pills || []).map(p => '<span class="pill' + (p[1] ? ' ' + p[1] : '') + '">' + p[0] + '</span>').join('');
    const links = o.ta ? '<div class="links-row">' + taTag(o.ta) + '</div>' : '';
    return '<div class="place ' + (opts.cls || '') + '"' + (opts.attr || '') + '>' + (opts.photo === false ? '' : p) +
      '<div class="place-type">' + (opts.typePrefix || '') + o.type + '</div>' +
      '<div class="place-name">' + name + '</div>' + addr +
      '<div class="place-desc">' + o.desc + '</div>' +
      (opts.more ? '<button type="button" class="more" data-more="1">meer lezen</button>' : '') +
      (pills ? '<div class="place-meta">' + pills + '</div>' : '') + links +
      (opts.after ? '<div class="opt-foot">' + opts.after + '</div>' : '') + '</div>';
  }

  window.TripVotes = {
    T, API, POINTS, LS, VOTER_IDS, esc, lsGet, lsSet,
    loadVotes, saveBallot, cleanBallot, tally, winners, nameOf, votersWhoVoted,
    taTag, mapsUrl, cardHTML
  };
})();
