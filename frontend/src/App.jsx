import React, { useState } from 'react'

export default function App(){
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [audioSrc, setAudioSrc] = useState(null);
  const [voice, setVoice] = useState('alloy');
  const [format, setFormat] = useState('wav');

  async function speak(){
    setLoading(true);
    setAudioSrc(null);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:4000';
              const resp = await fetch(apiUrl + '/synthesize', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ text, voice, format })
      });
      const j = await resp.json();
      if (j.error) {
        alert('TTS error: ' + (j.details || j.error));
      } else {
        setAudioSrc(j.audio);
      }
    } catch(e){
      alert('Request failed: '+e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 700, margin: '40px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Text → Speech (Multilingual)</h1>
      <p>Type mixed-language text (Hindi + English) and press <b>Speak</b>.</p>
      <textarea rows={6} value={text} onChange={e=>setText(e.target.value)}
        placeholder="Type Hindi, English or Hinglish (Roman Hindi)..." style={{ width: '100%', fontSize:16 }} />
      <div style={{ marginTop: 10, display:'flex', gap:10 }}>
        <select value={voice} onChange={e=>setVoice(e.target.value)}>
          <option value="alloy">Alloy (default)</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <select value={format} onChange={e=>setFormat(e.target.value)}>
          <option value="wav">WAV</option>
          <option value="mp3">MP3</option>
        </select>
        <button onClick={speak} disabled={loading || !text.trim()}>
          {loading ? 'Thinking...' : 'Speak'}
        </button>
      </div>
      {audioSrc && (
        <div style={{ marginTop: 16 }}>
          <audio controls src={audioSrc} />
        </div>
      )}
    </div>
  );
}
