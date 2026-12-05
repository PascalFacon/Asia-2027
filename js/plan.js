/* Bouwt het reisplan (index.html) uit de winnende keuzes.
   Elementen met data-slot="<categorie-id>" krijgen de winnende kaart;
   data-day-title="<id>,<id>" krijgt een titel uit de korte namen. */

(function () {
  const V = window.TripVotes, T = V.T, esc = V.esc;
  const catById = {}; T.categories.forEach(c => { catById[c.id] = c; });

  const OVERVIEW = [
    ['ma 5/7', 'Brussel &rarr; Seoul', 'Nachtvlucht via M&uuml;nchen', []],
    ['di 6/7', 'Seoul', 'Aankomst 09:55', ['s-di-avond'], 'seoul-hotel'],
    ['wo 7/7', 'Seoul', '', ['s-wo-ochtend', 's-wo-middag', 's-wo-avond'], 'seoul-hotel'],
    ['do 8/7', 'Seoul', '', ['s-do-ochtend', 's-do-middag', 's-do-avond'], 'seoul-hotel'],
    ['vr 9/7', 'Seoul &rarr; Zamami', 'Vlucht 09:20, boot van 16:00', [], 'zamami-hotel'],
    ['za 10/7', 'Zamami', '', ['z-za-dag', 'z-za-avond'], 'zamami-hotel'],
    ['zo 11/7', 'Zamami', '', ['z-zo'], 'zamami-hotel'],
    ['ma 12/7', 'Zamami', '', ['z-ma'], 'zamami-hotel'],
    ['di 13/7', 'Zamami &rarr; Naha', 'Boot 10:00', ['n-di-middag'], 'naha-hotel'],
    ['wo 14/7', 'Okinawa &rarr; Singapore', 'Vlucht 09:35', ['g-wo-avond'], 'singapore-hotel'],
    ['do 15/7', 'Singapore', '', ['g-do-ochtend', 'g-do-avond'], 'singapore-hotel'],
    ['vr 16/7', 'Singapore', '', ['g-vr-ochtend', 'g-vr-middag', 'g-vr-avond'], 'singapore-hotel'],
    ['za 17/7', 'Singapore &rarr; Brussel', '', ['g-za-ochtend'], null, 'Jewel, nachtvlucht 22:45'],
    ['zo 18/7', 'Thuis', 'Aankomst Brussel 07:55', []]
  ];

  const FIXED_BOOKINGS = [
    ['1', 'Scoot Naha &rarr; Singapore + ruimbagage', '14/7', 'Nu, al te koop'],
    ['2', 'Lufthansa BRU &rarr; ICN en SIN &rarr; BRU (multi-city)', '5/7 en 17/7', 'Samen met 1'],
    ['3', 'Korean Air Incheon &rarr; Naha, <strong>09:20</strong>', '9/7', 'Na 2'],
    ['4', 'Queen Zamami: heen 9/7 16:00, terug 13/7 10:00', '9/7 en 13/7', 'Vanaf 2 maanden vooraf (9 mei)']
  ];
  const HOTEL_DATES = { 'seoul-hotel': '6 tot 9/7', 'zamami-hotel': '9 tot 13/7', 'naha-hotel': '13 tot 14/7', 'singapore-hotel': '14 tot 17/7' };
  const ACT_DATE = { 2: '6/7', 3: '7/7', 4: '8/7', 6: '10/7', 7: '11/7', 8: '12/7', 9: '13/7', 10: '14/7', 11: '15/7', 12: '16/7', 13: '17/7' };

  function joinNice(parts) {
    parts = parts.filter(Boolean);
    if (!parts.length) return '';
    const s = parts.length === 1 ? parts[0] : parts.slice(0, -1).join(', ') + ' en ' + parts[parts.length - 1];
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function voteLine(t) {
    const w = t.winner;
    const link = ' &nbsp;&bull;&nbsp; <a class="vlink" href="stemmen.html#c-' + esc(t.cat.id) + '">stemmen &rarr;</a>';
    if (!t.voters) return '<div class="vote-line"><span class="badge-prop">voorstel</span>nog geen stemmen' + link + '</div>';
    const who = w.ranks.map(x => esc(V.nameOf(x.voter)) + ' ' + x.rank + 'e').join(', ');
    const second = t.sorted[1];
    return '<div class="vote-line"><span class="badge-won">gekozen</span><strong>' + w.score + ' punten</strong>' +
      (who ? ' (' + who + ')' : '') +
      (second ? ' &nbsp;&bull;&nbsp; daarna: ' + second.opt.short + ' (' + second.score + ')' : '') +
      ' &nbsp;&bull;&nbsp; ' + t.voters + ' van 6 gestemd' + link + '</div>';
  }

  function render(votes, mode) {
    const W = V.winners(votes);
    Object.keys(W).forEach(id => { W[id].cat = catById[id]; });
    const win = id => W[id].winner.opt;

    document.querySelectorAll('[data-slot]').forEach(el => {
      const id = el.dataset.slot, t = W[id], cat = catById[id];
      if (!t) return;
      const o = t.winner.opt;
      let html = V.cardHTML(o, { after: voteLine(t) });
      if (cat.kind === 'hotel' && o.map) {
        html += '<div class="map-container"><iframe src="https://www.google.com/maps?q=' + encodeURIComponent(o.map) +
          '&output=embed" loading="lazy" allowfullscreen=""></iframe></div>';
      }
      el.innerHTML = html;
    });

    document.querySelectorAll('[data-day-title]').forEach(el => {
      const ids = el.dataset.dayTitle.split(',');
      el.textContent = joinNice(ids.map(id => W[id] ? win(id).short : id));
    });
    document.querySelectorAll('[data-hotel-name]').forEach(el => {
      el.textContent = win(el.dataset.hotelName).name;
    });

    const ov = document.getElementById('overview-rows');
    if (ov) {
      ov.innerHTML = '<tr><th>Datum</th><th>Waar</th><th>Hoofdmoment</th></tr>' + OVERVIEW.map(r => {
        const parts = [];
        if (r[2]) parts.push(r[2]);
        r[3].forEach(id => parts.push(win(id).short));
        if (r[5]) parts.push(r[5]);
        const where = r[1] + (r[4] ? '<br><span style="color:var(--slate);font-size:0.9em;">' + win(r[4]).short + '</span>' : '');
        return '<tr><td>' + r[0] + '</td><td>' + where + '</td><td>' + joinNice(parts) + '</td></tr>';
      }).join('');
    }

    const bk = document.getElementById('booking-rows');
    if (bk) {
      let n = FIXED_BOOKINGS.length;
      let rows = FIXED_BOOKINGS.map(r => '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>6</td><td>' + r[3] + '</td><td class="code">open</td></tr>');
      T.categories.forEach(c => {
        const o = win(c.id);
        if (!o.book) return;
        const date = c.kind === 'hotel' ? HOTEL_DATES[c.id] : ACT_DATE[c.day] || '';
        rows.push('<tr><td>' + (++n) + '</td><td>' + o.book + '</td><td>' + date + '</td><td>6</td><td>' + (o.bookWhen || '') + '</td><td class="code">open</td></tr>');
      });
      bk.innerHTML = '<tr><th>#</th><th>Wat</th><th>Data</th><th>Voor</th><th>Wanneer boeken</th><th>Code</th></tr>' + rows.join('');
    }

    const ph = document.getElementById('hotel-phones');
    if (ph) {
      ph.innerHTML = ['seoul-hotel', 'zamami-hotel', 'naha-hotel', 'singapore-hotel'].map(id => {
        const o = win(id);
        return '<strong>' + o.name + ':</strong> ' + (o.phone || 'nummer op de boekingsbevestiging');
      }).join(' &nbsp;&bull;&nbsp; ');
    }

    const banner = document.getElementById('vote-banner-text');
    if (banner && mode === 'loading') { banner.innerHTML = '<strong>Dit reisplan volgt de stemmen.</strong> Stemmen laden&hellip;'; }
    else if (banner) {
      const who = V.votersWhoVoted(votes).map(V.nameOf);
      const note = mode === 'shared' ? '' : mode === 'offline'
        ? ' <em>(stemserver niet bereikbaar: dit is het oorspronkelijke voorstel)</em>'
        : ' <em>(stemserver nog niet ingesteld: alleen stemmen van dit toestel)</em>';
      banner.innerHTML = '<strong>Dit reisplan volgt de stemmen.</strong> ' +
        (who.length ? who.length + ' van 6 hebben gestemd (' + who.map(esc).join(', ') + ').' : 'Nog niemand heeft gestemd: je ziet het oorspronkelijke voorstel.') + note;
    }
  }

  async function load() {
    const res = await V.loadVotes();
    render(res.votes, res.mode);
  }
  render({}, V.API ? 'loading' : 'local');
  load();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); });
})();
