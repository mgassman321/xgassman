// xgassman.com visitor counter — Cloudflare Worker
//
// Setup: bind a KV namespace to this Worker with the variable name COUNTER.
//
//   GET /hit  → adds one visit, returns {"count": 30217}
//   GET /get  → returns the current count without adding
//
// The page decides who counts as a new visit (once per visitor per day, using
// the visitor's own browser storage). This Worker stores only the one number:
// no IP addresses, cookies or anything else about visitors.

const ALLOWED = ['https://xgassman.com', 'https://www.xgassman.com'];
const KEY = 'visits';

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': ALLOWED.includes(origin) ? origin : ALLOWED[0],
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Vary': 'Origin',
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });

    const path = new URL(request.url).pathname;
    let count = parseInt((await env.COUNTER.get(KEY)) || '0', 10);

    if (path === '/hit') {
      // only count visits coming from the real site
      if (!ALLOWED.includes(origin)) {
        return new Response(JSON.stringify({ count }), { headers: cors });
      }
      count += 1;
      await env.COUNTER.put(KEY, String(count));
    } else if (path !== '/get') {
      return new Response(JSON.stringify({ error: 'try /get or /hit' }), { status: 404, headers: cors });
    }
    return new Response(JSON.stringify({ count }), { headers: cors });
  },
};
