## Cloudflare Worker proxy (optional)

This project includes an optional Cloudflare Worker that proxies `/synthesize` requests from the frontend
to your backend (so you can host the frontend on Cloudflare Pages and keep your backend URL private).

Files:
- `cloudflare_worker/wrangler.toml` — worker config (fill account_id)
- `cloudflare_worker/index.js` — worker script

Steps:
1. Install Wrangler CLI: `npm install -g wrangler`
2. Edit `wrangler.toml` with your account ID and, if not using bindings, replace `BINDING_BACKEND_URL` in `index.js`.
3. Publish: `wrangler publish`

The worker will forward POST /synthesize to your backend's /synthesize endpoint and return the audio response.
