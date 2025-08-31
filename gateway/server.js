const WebSocket = require('ws');
const minimax = require('./minimax');
const yandexASR = require('./yandex-asr');
const audio = require('./utils/audio');
require('dotenv').config();

const port = process.env.PORT || 8080;
const wss = new WebSocket.Server({ port });

wss.on('connection', (ws) => {
  console.log('Client connected');

  ws.on('message', async (message) => {
    try {
      const mulaw = audio.base64ToBuffer(message.toString());
      const pcm = audio.mulawToPCM(mulaw);

      const text = await yandexASR.stream(pcm);
      if (text) {
        const replyText = await minimax.chat(text);
        const ttsPcm = await minimax.tts(replyText);
        const ttsMulaw = audio.pcmToMulaw(ttsPcm);
        ws.send(audio.bufferToBase64(ttsMulaw));
      }
    } catch (err) {
      console.error('Processing error:', err);
    }
  });

  ws.on('close', () => console.log('Client disconnected'));
});

console.log(`Voice gateway listening on port ${port}`);
