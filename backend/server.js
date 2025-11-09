// backend/server.js - CommonJS version
const express = require('express');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '2mb' }));

const OPENTTS_URL = process.env.OPENTTS_URL || 'http://opentts:5500';

// Simple transliteration placeholder: if translit=true, we attempt a naive mapping for common Hindi words.
function naiveTransliterateHinglish(text) {
  // This is very limited. For production, integrate a proper transliteration library.
  const map = {
    'namaste':'नमस्ते', 'aap':'आप', 'kaise':'कैसे', 'ho':'हो', 'mein':'मैं',
    'tum':'तुम', 'dhanyavaad':'धन्यवाद', 'shukriya':'शुक्रिया', 'hai':'है'
  };
  const words = text.split(/(\s+)/);
  return words.map(w => {
    const lower = w.toLowerCase().replace(/[^a-z]/g,'');
    return map[lower] ? map[lower] : w;
  }).join('');
}

app.post('/synthesize', async (req, res) => {
  try {
    let { text, voice='alloy', format='wav', translit=false } = req.body || {};
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'text is required' });
    }
    let processedText = text;
    if (translit) {
      processedText = naiveTransliterateHinglish(text);
    }

    const ttsUrl = `${OPENTTS_URL}/api/tts`;
    const ttsResp = await fetch(ttsUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: processedText, voice, format })
    });

    if (!ttsResp.ok) {
      const errText = await ttsResp.text();
      return res.status(502).json({ error: 'OpenTTS error', details: errText });
    }

    const arrayBuffer = await ttsResp.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const b64 = buffer.toString('base64');
    const mime = format === 'mp3' ? 'audio/mpeg' : 'audio/wav';
    res.json({ audio: `data:${mime};base64,${b64}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server_error', details: String(err) });
  }
});

const port = process.env.PORT || 4000;
app.listen(port, '0.0.0.0', ()=> console.log('Backend listening on', port));
