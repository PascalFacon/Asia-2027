# Vote server (Cloudflare Worker)

`stemmen.html` and `index.html` read and write votes through this Worker. Until it is deployed and `js/config.js` points to it, every phone keeps its votes locally and the trip page shows the original proposals.

Free tier is plenty: 6 voters, a few hundred writes in total (KV free tier allows 1,000 writes and 100,000 reads per day).

## Deploy from the Cloudflare dashboard (about 5 minutes)

1. **KV namespace.** Storage & Databases > KV > Create. Name: `asia2027-votes`.
2. **Worker.** Workers & Pages > Create > Worker. Name: `asia2027-votes`. Deploy the hello-world, then Edit code, replace everything with `votes-worker.js`, Deploy.
3. **Binding.** Worker > Settings > Bindings > Add > KV namespace. Variable name `VOTES`, namespace `asia2027-votes`.
4. **Settings.** Worker > Settings > Variables and Secrets:
   - Secret `TRIP_PIN`: the family code (for example 4 to 6 digits). Share it with the five others.
   - Text variable `ALLOWED_ORIGINS`: `https://pascalfacon.github.io`
5. **Connect the page.** Copy the Worker URL (`https://asia2027-votes.<subdomain>.workers.dev`) into `js/config.js` as `apiUrl` and commit.
6. **Test.** Open `https://<worker-url>/votes`: it should return `{"votes":{},"updated":{}}`. Then vote once on the live `stemmen.html`; the page asks for the family code the first time.

## Deploy with Wrangler (alternative)

```
cd worker
npx wrangler kv namespace create asia2027-votes   # paste the id into wrangler.toml
npx wrangler secret put TRIP_PIN
npx wrangler deploy
```

## API

| Method | Path | Body | Notes |
|---|---|---|---|
| GET | `/votes` | | All ballots: `{votes: {traveler: {category: {option: 1/2/3}}}, updated}` |
| PUT | `/votes/<traveler>` | ballot JSON | Header `X-Trip-Pin` required; replaces that traveler's ballot |

Travelers: `pascal`, `anneleen`, `mathieu`, `louise`, `aurelie`, `roan`. Each ballot is stored under its own KV key, so two people voting at the same time never overwrite each other.

## Security, honestly

- Reading votes is open to anyone with the URL; votes are not sensitive.
- Writing needs the family code. The code is stored only on each phone (localStorage) and in the Worker secret, not in the repository.
- Inside the family anyone with the code could vote under another name. Fine for a holiday vote.
- CORS only allows the GitHub Pages origin. That stops other websites, not someone using curl with the code.
- KV is eventually consistent: a vote can take up to a minute to show on another phone.

## Reset

Delete the keys `ballot:<traveler>` in the KV namespace (dashboard > KV > asia2027-votes), or the whole namespace.
