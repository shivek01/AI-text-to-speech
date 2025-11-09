/**
 * Cloudflare Worker to proxy /synthesize requests from the frontend to the backend
 * This keeps the backend URL hidden and allows deploying frontend on Cloudflare Pages.
 *
 * Deploy with: `wrangler publish`
 *
 * NOTE: Set BACKEND_URL in the Worker environment or replace with a public URL.
 */
const BACKEND_URL = BINDING_BACKEND_URL || "https://your-backend.example.com"; // replace or bind

addEventListener('fetch', event => {
  event.respondWith(handle(event.request));
});

async function handle(request) {
  const url = new URL(request.url);
  if (request.method === 'POST' && url.pathname === '/synthesize') {
    try {
      const body = await request.text();
      const resp = await fetch(BACKEND_URL + '/synthesize', {
        method: 'POST',
        headers: { 'Content-Type': request.headers.get('Content-Type') || 'application/json' },
        body
      });
      // Forward status and body
      const arrayBuffer = await resp.arrayBuffer();
      const headers = new Headers(resp.headers);
      headers.set('access-control-allow-origin', '*');
      return new Response(arrayBuffer, { status: resp.status, headers });
    } catch (err) {
      return new Response(JSON.stringify({ error: 'worker_error', details: String(err) }), {
        status: 500,
        headers: { 'Content-Type': 'application/json', 'access-control-allow-origin': '*' }
      });
    }
  }
  // Fallback - simple info
  return new Response('TTS Proxy Worker: POST /synthesize', { status: 200 });
}
