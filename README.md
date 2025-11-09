# Text-to-Speech (Multilingual) — Self-hosted Assignment

## What this project contains
- `docker-compose.yml` — brings up OpenTTS, backend API, and frontend dev server.
- `backend/` — Node.js Express proxy that calls OpenTTS.
- `frontend/` — Minimal React + Vite app that takes mixed-language text and plays audio.
- `LICENSE` — MIT

## Quick start (local machine with Docker & Docker Compose)
1. Ensure Docker and docker-compose are installed.
2. In the project root, run:
   ```bash
   docker-compose up --build
   ```
3. Open the frontend at `http://localhost:5173` (Vite default).
4. Type multilingual text (Hindi + English) and click *Speak*.

## Notes
- This project uses **OpenTTS** (self-hosted) for TTS. The docker-compose file pulls `synesthesiam/opentts`.
- For better Hindi pronunciation for Romanized Hindi (Hinglish), add a transliteration step before sending text to OpenTTS (not implemented here).
- You can change the TTS engine in `docker-compose.yml` (e.g., Coqui).

## Files created
See the ZIP contents or explore files under `backend/` and `frontend/`.

## Quick start — run everything locally (Docker)
Prerequisites: Docker & Docker Compose (or `docker compose`) installed.

1. From the project root:
   ```bash
   docker-compose up --build
   ```
   This builds & starts:
   - OpenTTS at http://localhost:5500
   - Backend at http://localhost:4000
   - Frontend dev server at http://localhost:5173

2. Open the frontend in your browser:
   http://localhost:5173

3. Type multilingual text (Hindi, English, or Hinglish) and click **Speak**.
   - If you have Romanized Hindi (Hinglish) and want the server to transliterate some common words, check the "translit" option (frontend supports sending `translit: true` — to enable it you'll need to adjust the UI or send it via API).

## Deploy frontend to Cloudflare Pages + Worker proxy
1. Deploy the frontend to Cloudflare Pages (or any static host).
2. Configure and deploy the `cloudflare_worker`:
   - Install Wrangler: `npm install -g wrangler`
   - Edit `cloudflare_worker/wrangler.toml` and fill `account_id`.
   - Set a `BACKEND_URL` secret or binding pointing to your backend (e.g., https://your-vm.example.com).
   - Deploy: `wrangler publish`
3. Update the frontend `VITE_API_URL` to point to the Worker URL.

## Notes / Next improvements
- The included transliteration is a minimal placeholder. For robust Hinglish→Devanagari, integrate a proven transliteration library or service (I can add this).
- Replace eSpeakNG with Coqui/other models in OpenTTS for better natural voices.
- Secure API with an API key and HTTPS when deploying publicly.
