/* Asia 2027: budgetramingen per post en per optie (admin.html).
   Ramingen, geen boekingen. Boekingen en betalingen staan op de stemserver, achter de admincode.
   Velden: c = valuta, a = bedrag, u = basis ('pp' = per persoon, 'nacht' = per nacht voor de hele groep,
   'groep' = eenmalig voor de hele groep), q = aantal (standaard 6 pp of het aantal nachten),
   n = toelichting, s = bron, r = betrouwbaarheid (hoog / middel / laag).
   Bij activiteiten: alleen tickets, huur en vervoer ter plaatse. Gewone maaltijden zitten in de post "Eten". */

(function () {
  const BUDGET = {
    base: 'EUR',
    travelers: 6,
    checked: '5 december 2026',
    nights: { 'seoul-hotel': 3, 'zamami-hotel': 4, 'naha-hotel': 1, 'singapore-hotel': 3 },
    currencies: ['KRW', 'JPY', 'SGD', 'USD'],
    /* Terugval als de koersdienst niet bereikbaar is (Frankfurter, 5/12/2026). */
    fallbackRates: { date: '2026-12-05', rates: { KRW: 1429.84, JPY: 174.1, SGD: 1.4018, USD: 1.0826 } },

    fixed: [
      /* ---------- Vluchten ---------- */
      { id: 'f-bru-icn', group: 'Vluchten', name: 'Brussel → Seoul (Lufthansa via München)', when: 'ma 5/7', c: 'EUR', a: 879, u: 'pp',
        n: 'Alternatief Finnair via Helsinki ca. €579 pp', s: 'Google Flights, 30/11/2026', r: 'middel' },
      { id: 'f-icn-oka', group: 'Vluchten', name: 'Seoul → Naha (Korean Air 09:20)', when: 'vr 9/7', c: 'EUR', a: 240, u: 'pp',
        s: 'Google Flights, 30/11/2026', r: 'middel' },
      { id: 'f-oka-sin', group: 'Vluchten', name: 'Naha → Singapore (Scoot 09:35)', when: 'wo 14/7', c: 'EUR', a: 140, u: 'pp',
        n: 'Zonder ruimbagage', s: 'Google Flights, 30/11/2026', r: 'middel' },
      { id: 'f-oka-sin-bag', group: 'Vluchten', name: 'Scoot ruimbagage 20 kg', when: 'wo 14/7', c: 'SGD', a: 50, u: 'pp',
        n: 'Schatting bij vooraf boeken; aan de balie ca. S$100', s: 'Scoot publiceert geen vaste prijs; hellowings.com (balieprijs)', r: 'laag' },
      { id: 'f-sin-bru', group: 'Vluchten', name: 'Singapore → Brussel (Lufthansa via München)', when: 'za 17/7', c: 'EUR', a: 740, u: 'pp',
        n: 'Alternatief Singapore Airlines naar Amsterdam ca. €499 pp + trein', s: 'Google Flights, 30/11/2026', r: 'middel' },

      /* ---------- Vervoer ---------- */
      { id: 't-arex', group: 'Vervoer', name: 'AREX Incheon ↔ Seoul (heen en terug)', when: 'di 6/7, vr 9/7', c: 'KRW', a: 9600, u: 'pp',
        n: '2 ritten all-stop trein', s: 'Schatting', r: 'laag' },
      { id: 't-tmoney', group: 'Vervoer', name: 'T-money: kaart + metro Seoul', when: '6–9/7', c: 'KRW', a: 20000, u: 'pp',
        n: 'Kaart ca. ₩4.000 + ca. 10 ritten', s: 'Schatting', r: 'laag' },
      { id: 't-taxi-tomari', group: 'Vervoer', name: 'Twee taxi’s luchthaven Naha → Tomari', when: 'vr 9/7', c: 'JPY', a: 3000, u: 'groep',
        s: 'Reisplan (ca. ¥1.500 per taxi)', r: 'middel' },
      { id: 't-queen', group: 'Vervoer', name: 'Queen Zamami retour', when: '9/7 en 13/7', c: 'JPY', a: 7510, u: 'pp',
        s: 'Tarief 2026 (Zamami Tourist Info, Okinawa Bookmark)', r: 'middel' },
      { id: 't-zamami-bus', group: 'Vervoer', name: 'Dorpsbusje Zamami (los van activiteiten)', when: '9–13/7', c: 'JPY', a: 600, u: 'pp',
        n: '2 ritten à ¥300', s: 'Wikivoyage, Zamami English Guide', r: 'middel' },
      { id: 't-taxi-naha', group: 'Vervoer', name: 'Twee taxi’s Tomari → hotel Naha', when: 'di 13/7', c: 'JPY', a: 3000, u: 'groep',
        s: 'Schatting', r: 'laag' },
      { id: 't-yuirail', group: 'Vervoer', name: 'Monorail Naha (luchthaven + stad)', when: '13–14/7', c: 'JPY', a: 900, u: 'pp',
        s: 'Schatting', r: 'laag' },
      { id: 't-grab', group: 'Vervoer', name: 'Grab Changi ↔ hotel (2 wagens, heen en terug)', when: '14/7, 17/7', c: 'SGD', a: 120, u: 'groep',
        n: '4 ritten à ca. S$30', s: 'Schatting', r: 'laag' },
      { id: 't-mrt', group: 'Vervoer', name: 'MRT en bus Singapore', when: '14–17/7', c: 'SGD', a: 15, u: 'pp',
        s: 'Schatting', r: 'laag' },

      /* ---------- Eten ---------- */
      { id: 'e-seoul', group: 'Eten', name: 'Eten en drinken Seoul (3,5 dag)', when: '6–9/7', c: 'KRW', a: 200000, u: 'pp',
        n: 'Ca. ₩55.000 pp per dag', s: 'Schatting', r: 'laag' },
      { id: 'e-zamami', group: 'Eten', name: 'Eten en drinken Zamami (4 dagen)', when: '9–13/7', c: 'JPY', a: 26000, u: 'pp',
        n: 'Ca. ¥6.500 pp per dag; weinig keuze op het eiland', s: 'Schatting', r: 'laag' },
      { id: 'e-naha', group: 'Eten', name: 'Eten en drinken Naha (1 dag)', when: '13–14/7', c: 'JPY', a: 6000, u: 'pp',
        s: 'Schatting', r: 'laag' },
      { id: 'e-sin', group: 'Eten', name: 'Eten en drinken Singapore (3,5 dag)', when: '14–17/7', c: 'SGD', a: 200, u: 'pp',
        n: 'Hawker centres ca. S$8 per gerecht; ca. S$57 pp per dag', s: 'Schatting', r: 'laag' },

      /* ---------- Papieren en extra ---------- */
      { id: 'x-keta', group: 'Papieren en extra', name: 'K-ETA Zuid-Korea (alleen als de vrijstelling niet verlengd wordt)', when: 'voorjaar 2027', c: 'KRW', a: 10000, u: 'pp',
        n: 'Vrijstelling voor Belgen loopt tot 31/12/2026', s: 'Koreaanse ambassade in België', r: 'middel' },
      { id: 'x-buffer', group: 'Papieren en extra', name: 'Buffer onvoorzien (5% van de rest)', when: '', c: 'EUR', a: 0, u: 'groep', pct: 5,
        n: 'Rekent zichzelf uit', s: '', r: '' }
    ],

    /* Per optie, op id uit js/options.js. */
    options: {
      /* Hotels: u 'nacht' = per nacht voor de hele groep (alle kamers samen) */
      'somerset':        { c: 'USD', a: 530, u: 'nacht', n: '2-Bedroom Executive (ca. $330) + Deluxe Twin (ca. $200)', s: 'Expedia "vanaf $188 voor 2" (dec. 2026) + schatting grotere unit', r: 'laag' },
      'orakai':          { c: 'USD', a: 520, u: 'nacht', n: 'Appartement 4 slaapkamers; 3-slaapkamer vanaf $389', s: 'Bookme (3-slaapkamer $389), Hotels.com', r: 'laag' },
      'marriott-yeouido':{ c: 'USD', a: 700, u: 'nacht', n: 'Suite 3 slaapkamers; kamer voor 2 vanaf $363', s: 'Expedia (vanaf $363, nov. 2026) + schatting suite', r: 'laag' },
      'oceana':          { c: 'USD', a: 615, u: 'nacht', n: '3 kamers à ca. $205 (gemiddelde in juli)', s: 'Kayak, gemiddelde julinacht', r: 'middel' },
      'yenns':           { c: 'JPY', a: 60000, u: 'nacht', n: '2 condo’s à ca. ¥30.000 in het hoogseizoen', s: 'LIVE JAPAN (vanaf ¥18.000 voor 2) + schatting', r: 'laag' },
      'stmaire':         { c: 'USD', a: 960, u: 'nacht', n: '3 kamers à ca. $320; buiten het seizoen al ca. $283–311 per kamer', s: 'Hotels.com, Expedia', r: 'laag' },
      'mercure-naha':    { c: 'USD', a: 390, u: 'nacht', n: '3 kamers à ca. $130', s: 'Kayak, HotelsCombined (gemiddelden)', r: 'middel' },
      'hyatt-naha':      { c: 'USD', a: 690, u: 'nacht', n: '3 kamers à ca. $230; juli is hoogseizoen', s: 'Kayak (juli hoogseizoen, gemiddeld $223–229)', r: 'middel' },
      'rihga':           { c: 'USD', a: 630, u: 'nacht', n: '3 kamers à ca. $210', s: 'Kayak (gemiddeld ca. $200)', r: 'middel' },
      'mercure-bugis':   { c: 'USD', a: 510, u: 'nacht', n: '3 kamers à ca. $170; nov. vanaf $138', s: 'Expedia (nov. 2026) + schatting juli', r: 'laag' },
      'grand-hyatt':     { c: 'SGD', a: 1260, u: 'nacht', n: '3 kamers à ca. S$420', s: 'HotelsCombined (gemiddeld S$393)', r: 'middel' },
      'rasa-sentosa':    { c: 'USD', a: 780, u: 'nacht', n: '2 familiekamers à ca. $390', s: 'Shangri-La, familie-aanbiedingen 2026 ($373–386)', r: 'middel' },

      /* Seoul */
      'gwangjang':     { c: 'KRW', a: 0, u: 'pp', n: 'Maaltijd valt onder "Eten"' },
      'myeongdong':    { c: 'KRW', a: 0, u: 'pp', n: 'Maaltijd valt onder "Eten"' },
      'nseoultower':   { c: 'KRW', a: 29000, u: 'pp', n: 'Bronnen noemen ₩21.000 tot ₩29.000', s: 'seoultourism.org (okt. 2026); WOWPASS', r: 'middel' },
      'gyeongbokgung': { c: 'KRW', a: 3000, u: 'pp', s: 'Reisplan', r: 'hoog' },
      'hanbok':        { c: 'KRW', a: 20000, u: 'pp', n: 'Huur 2–4 uur; paleis gratis in hanbok', s: 'Schatting', r: 'laag' },
      'museum-korea':  { c: 'KRW', a: 0, u: 'pp' },
      'secret-garden': { c: 'KRW', a: 8000, u: 'pp', n: 'Paleis ₩3.000 + tuin ₩5.000', s: 'Reisplan (2026)', r: 'middel' },
      'lotteworld':    { c: 'KRW', a: 55000, u: 'pp', n: 'After4, volle prijs; online goedkoper', s: 'Reisblogs 2026', r: 'middel' },
      'coex':          { c: 'KRW', a: 0, u: 'pp' },
      'hongdae':       { c: 'KRW', a: 0, u: 'pp', n: 'BBQ valt onder "Eten"' },
      'ddp':           { c: 'KRW', a: 0, u: 'pp' },
      'banpo':         { c: 'KRW', a: 0, u: 'pp' },
      'inwangsan':     { c: 'KRW', a: 0, u: 'pp' },
      'seoullo':       { c: 'KRW', a: 0, u: 'pp' },
      'hanbike':       { c: 'KRW', a: 3000, u: 'pp', n: 'Deelfiets of huurfiets, 2 uur', s: 'Schatting', r: 'laag' },
      'seongsu':       { c: 'KRW', a: 0, u: 'pp' },
      'jjimjilbang':   { c: 'KRW', a: 15000, u: 'pp', s: 'Reisplan', r: 'middel' },
      'ikseon':        { c: 'KRW', a: 0, u: 'pp' },
      'chimaek':       { c: 'KRW', a: 0, u: 'pp', n: 'Valt onder "Eten"' },
      'noryangjin':    { c: 'KRW', a: 30000, u: 'pp', n: 'Meerkost t.o.v. een gewone maaltijd', s: 'Schatting', r: 'laag' },
      'seoulsky':      { c: 'KRW', a: 33000, u: 'pp', n: 'Algemeen ticket; sept. 2026 nog ₩31.000', s: 'seoultourism.org (okt. 2026)', r: 'middel' },

      /* Zamami en Naha */
      'furuzamami':    { c: 'JPY', a: 600, u: 'pp', n: 'Busje heen en terug', s: 'Reisplan', r: 'middel' },
      'viewpoints':    { c: 'JPY', a: 4000, u: 'pp', n: 'Elektrische fiets, een dag', s: 'Schatting', r: 'laag' },
      'trialdive':     { c: 'JPY', a: 15000, u: 'pp', n: 'Prijs per duikschool; nakijken', s: 'KKday, Veltra (aanbod Zamami)', r: 'laag' },
      'takatsuki':     { c: 'JPY', a: 0, u: 'pp' },
      'marilyn':       { c: 'JPY', a: 0, u: 'pp' },
      'kaminohama':    { c: 'JPY', a: 0, u: 'pp' },
      'kayak':         { c: 'JPY', a: 8500, u: 'pp', n: '¥8.000–9.000', s: 'Activity Japan, KKday (2026)', r: 'middel' },
      'boatsnorkel':   { c: 'JPY', a: 6500, u: 'pp', n: 'Kleine groep, 3 uur', s: 'Veltra (vanaf ¥6.500)', r: 'middel' },
      'sup':           { c: 'JPY', a: 8000, u: 'pp', s: 'Schatting', r: 'laag' },
      'aka':           { c: 'JPY', a: 600, u: 'pp', n: 'Dorpsbootje heen en terug', s: 'Reisplan', r: 'middel' },
      'islet':         { c: 'JPY', a: 3000, u: 'pp', n: 'Watertaxi heen en terug', s: 'Schatting', r: 'laag' },
      'freeday':       { c: 'JPY', a: 0, u: 'pp' },
      'shuri':         { c: 'JPY', a: 1000, u: 'pp', n: 'Sinds 23/11/2026 (voorheen ¥400)', s: 'Shurijo Castle Park, via japan-travel-kit en Travelers Today', r: 'hoog' },
      'tsuboya':       { c: 'JPY', a: 0, u: 'pp' },
      'kariyushi':     { c: 'JPY', a: 3250, u: 'pp', n: 'Gewone dag; ¥3.100–3.500 volgens kalender', s: 'DMM Kariyushi, nagekeken 28/11/2026', r: 'hoog' },
      'naminoue':      { c: 'JPY', a: 0, u: 'pp' },

      /* Singapore */
      'supertrees':    { c: 'SGD', a: 0, u: 'pp' },
      'nightsafari':   { c: 'SGD', a: 56, u: 'pp', n: 'Toerist, met tram; piekdagen duurder', s: 'Mandai (officieel)', r: 'hoog' },
      'bumboat':       { c: 'SGD', a: 25, u: 'pp', n: '40 minuten vanaf Clarke Quay', s: 'Trip.com (S$24,22)', r: 'middel' },
      'ubin':          { c: 'SGD', a: 20, u: 'pp', n: 'Boot 2 × S$4 + fiets ca. S$12', s: 'Reisplan, NParks', r: 'middel' },
      'treetop':       { c: 'SGD', a: 0, u: 'pp' },
      'uss':           { c: 'SGD', a: 83, u: 'pp', n: 'Daluren; weekend S$86', s: 'HoneyKids, The Better Vacation (2026)', r: 'middel' },
      'kampongglam':   { c: 'SGD', a: 0, u: 'pp' },
      'littleindia':   { c: 'SGD', a: 0, u: 'pp' },
      'skypark':       { c: 'SGD', a: 36, u: 'pp', n: 'Avondticket duurder dan overdag', s: 'Expedia, Trip.com (2026)', r: 'laag' },
      'ridges':        { c: 'SGD', a: 0, u: 'pp' },
      'sentosa-beach': { c: 'SGD', a: 4, u: 'pp', n: 'Sentosa Express', s: 'Schatting', r: 'laag' },
      'fortcanning':   { c: 'SGD', a: 15, u: 'pp', n: 'National Museum', s: 'Schatting', r: 'laag' },
      'tiongbahru':    { c: 'SGD', a: 0, u: 'pp', n: 'Lunch valt onder "Eten"' },
      'domes':         { c: 'SGD', a: 46, u: 'pp', n: 'Beide serres, niet-ingezetene', s: 'Gardens by the Bay (2026)', r: 'hoog' },
      'artscience':    { c: 'SGD', a: 30, u: 'pp', n: 'Per tentoonstelling S$18–39', s: 'Marina Bay Sands, The Better Vacation', r: 'laag' },
      'spectra':       { c: 'SGD', a: 0, u: 'pp' },
      'newton':        { c: 'SGD', a: 0, u: 'pp' },
      'wingsoftime':   { c: 'SGD', a: 19, u: 'pp', s: 'Schatting (reisplan: vanaf ca. S$15)', r: 'laag' },
      'botanic':       { c: 'SGD', a: 15, u: 'pp', n: 'Orchideeëntuin', s: 'Reisplan', r: 'middel' },
      'eastcoast':     { c: 'SGD', a: 12, u: 'pp', n: 'Fietshuur', s: 'Schatting', r: 'laag' },
      'hawparvilla':   { c: 'SGD', a: 0, u: 'pp' }
    }
  };
  window.BUDGET = BUDGET;
})();
