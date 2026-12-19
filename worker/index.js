// Cloudflare Workers entry. Static files (public/: zt.js, index.html) are served as
// assets before this runs; everything else is routed to the same handlers Vercel uses.
import collect from '../api/collect.js';
import stats from '../api/stats.js';

const routes = { '/c': collect, '/api/collect': collect, '/api/stats': stats };

export default {
  async fetch(req, env, ctx) {
    const handler = routes[new URL(req.url).pathname];
    const res = handler
      ? await handler(req, ctx)
      : new Response('Not found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    const out = new Response(res.body, res);
    if (!out.headers.has('Cache-Control')) out.headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
    out.headers.set('Strict-Transport-Security', 'max-age=63072000');
    return out;
  }
};
