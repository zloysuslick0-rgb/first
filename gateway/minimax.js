const fetch = require('node-fetch');

/**
 * Generate speech audio from text using MiniMax TTS.
 * @param {string} text
 * @returns {Promise<Buffer>} PCM audio buffer.
 */
async function tts(text) {
  const res = await fetch(process.env.MINIMAX_TTS_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.MINIMAX_TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ text })
  });

  if (!res.ok) {
    throw new Error(`MiniMax TTS request failed: ${res.status}`);
  }
  const data = await res.json();
  return Buffer.from(data.audio, 'base64');
}

/**
 * Request a chat completion from MiniMax LLM.
 * @param {string} prompt
 * @returns {Promise<string>} model response
 */
async function chat(prompt) {
  const res = await fetch(process.env.MINIMAX_CHAT_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.MINIMAX_TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ prompt })
  });

  if (!res.ok) {
    throw new Error(`MiniMax chat request failed: ${res.status}`);
  }
  const data = await res.json();
  return data.text;
}

module.exports = { tts, chat };
