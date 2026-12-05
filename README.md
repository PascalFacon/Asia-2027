# Asia 2027: Seoul, Okinawa, Singapore (5 to 18 July 2027)

Family holiday for six: Pascal, Anneleen, Mathieu, Louise, Aurélie and Roan.

**Live page:** https://pascalfacon.github.io/Asia-2027/
**Voting:** https://pascalfacon.github.io/Asia-2027/stemmen.html

## How this works

Static site in Dutch, served via GitHub Pages from `main` (root). Same layout as the Paris 2026 page.

Flights, dates and the Zamami island base are fixed. For every hotel and every activity slot there are at least three options. Each traveler ranks a 1st, 2nd and 3rd choice per slot (3, 2 and 1 points). The trip page (`index.html`) shows the highest-scoring option in every slot, and builds the day titles, overview table, booking list and hotel phone numbers from the winners. Ties: most 1st choices, then the original proposal.

| File | What |
|---|---|
| `index.html` | Trip page; fixed parts (flights, boats, practical info, sources) plus slots filled from the votes |
| `stemmen.html` | Voting page |
| `js/options.js` | All categories and options (texts, Tripadvisor search terms, booking lines). Edit here to add or change options |
| `js/votes.js` | Scoring, loading and saving votes, card rendering, Tripadvisor tags |
| `js/plan.js` | Builds the trip page from the winners |
| `js/config.js` | URL of the vote server |
| `admin.html` | Pascal's budget page: every option priced, winners totalled, bookings and payments (not linked, noindex, admin code) |
| `js/budget.js` | Cost estimates per fixed item and per option, with source and reliability |
| `css/style.css` | Shared styles |
| `worker/` | Cloudflare Worker + KV that stores the votes; setup in `worker/README.md` |

Votes are shared through the Worker at https://asia2027-votes.pascal-6e2.workers.dev (set in `js/config.js`). Saving asks once for the family code; reading is open. If `apiUrl` is ever emptied, votes stay on each phone and the trip page shows the original proposals.

Tripadvisor tags link to a Tripadvisor search for each place (no listing IDs were guessed).

Status: draft, nothing booked yet. Book a slot only once its vote is settled.

## Shape of the trip

| Dates | Stop | Nights | Base |
|---|---|---|---|
| Mon 5/7 | Depart BRU | 0 | Overnight flight via Munich |
| Tue 6/7 to Fri 9/7 | Seoul | 3 | By vote: Somerset Palace (proposal), Orakai Insadong Suites, Marriott Executive Apartments |
| Fri 9/7 to Tue 13/7 | Zamami (Kerama Islands) | 4 | By vote: Oceana Portvillage (proposal), Yenn's Marina Inn, St.maire Zamami; no car |
| Tue 13/7 to Wed 14/7 | Naha | 1 | By vote: Mercure (proposal), Hyatt Regency, Rihga Royal Gran |
| Wed 14/7 to Sat 17/7 | Singapore | 3 | By vote: Mercure Bugis (proposal), Grand Hyatt, Shangri-La Rasa Sentosa |
| Sun 18/7 | Home | | 07:55 BRU |

## Booking list

The live booking list on the page follows the vote. Fixed items:

| # | Item | Dates | Covers | Confirmation |
|---|---|---|---|---|
| 1 | Scoot OKA > SIN + checked bags | 14/7 | 6 | |
| 2 | Lufthansa BRU > ICN and SIN > BRU (multi-city) | 5/7, 17/7 | 6 | |
| 3 | Korean Air ICN > OKA, 09:20 | 9/7 | 6 | |
| 4 | Queen Zamami: out 9/7 16:00, back 13/7 10:00 | 9/7, 13/7 | 6 | |

## Key constraints found

- Okinawa is a beach and snorkelling stop: base on Zamami, no car. The first boat from Zamami reaches Naha at 11:10, too late for the 09:35 Scoot flight, so 13/7 is one night in Naha (agreed exception to the 3-night rule).
- The 14:45 Seoul > Okinawa flight lands after the last boat to Zamami (16:00), so it is the 09:20 flight.
- Singapore serviced apartments have a 6-night legal minimum, so Singapore is a hotel.
- K-ETA exemption for Belgians runs to 31 Dec 2026; check for 2027.

## Change log

- 2026-11-30: repository created, first draft of the itinerary page published.
- 2026-11-30: Okinawa changed from Chatan (city, car) to Zamami island (4 nights) + Naha (1 night); Seoul > Okinawa flight moved to 09:20.
- 2026-11-30: photos added (Wikimedia Commons, hotlinked via Special:FilePath, credits on the page).
- 2026-12-05: voting added. At least 3 options per hotel (4) and per activity slot (19); `stemmen.html` for ranked voting by the six travelers; `index.html` now builds hotels, activities, day titles, overview, booking list and hotel phones from the winners. Tripadvisor search tags on every option. Styles moved to `css/style.css`, data and logic to `js/`.
- 2026-12-05: **infrastructure:** new Cloudflare Worker + KV namespace `asia2027-votes` to store votes (code in `worker/`, setup in `worker/README.md`). Family code as Worker secret `TRIP_PIN`; CORS limited to pascalfacon.github.io. Not deployed yet; `js/config.js` `apiUrl` is empty until it is.
- 2026-12-05: photos for 69 of 70 options (Wikimedia Commons, each checked by eye; author and licence in every caption, also for the older photos). Where a hotel has no free photo, the caption says what is shown instead (street, harbour, station). Photos load directly from thumb.wikimedia.org and hide themselves if they fail.
- 2026-12-05: layout: one-line scrollable nav on phones; on the voting page the options of each choice sit side by side (swipe on phones, grid on desktop), long texts fold open with "meer lezen", a jump bar marks the choices you already voted on, stop banners with photos.
- 2026-12-05: **infrastructure:** vote server deployed on Cloudflare (account pascal@facon.be). KV namespace `asia2027-votes` (id `b58ab9b242ff4025bb758db90332b110`); Worker `asia2027-votes` at https://asia2027-votes.pascal-6e2.workers.dev with the code from `worker/votes-worker.js`; binding `VOTES` to that namespace; variable `ALLOWED_ORIGINS` = `https://pascalfacon.github.io`; secret `TRIP_PIN` set by Pascal (not in the repo). `js/config.js` `apiUrl` now points to the Worker and the KV id is filled in `worker/wrangler.toml`. Checked: `GET /votes` returns an empty result, a save with a wrong code is refused (401).
- 2026-12-05: admin page `admin.html` with cost estimates in `js/budget.js` (flights, transport, food, all 70 options; source and reliability per line). Spreadsheet view per option with the vote winners totalled, own price overrides, a bookings and payments tab, and live exchange rates from Frankfurter (ECB fallback, then fixed rates of 5/12/2026). Not linked from the public pages, noindex.
- 2026-12-05: **infrastructure:** Worker `asia2027-votes` extended with `GET/PUT /admin` (bookings, payments, own prices) in KV key `admin`, previous version kept as `admin:prev`, optimistic locking with `rev`. New Worker secret `ADMIN_PIN` (at least 8 characters, set by Pascal, not in the repo). Header `X-Admin-Pin` added to CORS.
