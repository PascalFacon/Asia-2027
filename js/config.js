/* Instellingen voor de stemserver (Cloudflare Worker, zie worker/README.md).
   Zolang apiUrl leeg is, bewaart elke telefoon de stemmen alleen lokaal. */
window.TRIP_CONFIG = {
  apiUrl: ''   // bv. 'https://asia2027-votes.<jouw-subdomein>.workers.dev'
};
