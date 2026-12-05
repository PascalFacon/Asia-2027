/* Instellingen voor de stemserver (Cloudflare Worker, zie worker/README.md).
   Zolang apiUrl leeg is, bewaart elke telefoon de stemmen alleen lokaal. */
window.TRIP_CONFIG = {
  apiUrl: 'https://asia2027-votes.pascal-6e2.workers.dev'
};
