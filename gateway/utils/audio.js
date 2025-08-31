const { spawn } = require('child_process');

function base64ToBuffer(str) {
  return Buffer.from(str, 'base64');
}

function bufferToBase64(buf) {
  return buf.toString('base64');
}

// μ-law to PCM16 conversion.
function mulawToPCM(mulawBuf) {
  const out = new Int16Array(mulawBuf.length);
  for (let i = 0; i < mulawBuf.length; i++) {
    let u = ~mulawBuf[i];
    let sign = (u & 0x80) ? -1 : 1;
    let exponent = (u >> 4) & 0x07;
    let mantissa = u & 0x0f;
    let sample = ((mantissa << 3) + 0x84) << (exponent + 3);
    out[i] = sign * (sample - 0x84);
  }
  return Buffer.from(out.buffer);
}

// PCM16 to μ-law conversion.
function pcmToMulaw(pcmBuf) {
  const view = new Int16Array(pcmBuf.buffer, pcmBuf.byteOffset, pcmBuf.length / 2);
  const out = Buffer.alloc(view.length);
  for (let i = 0; i < view.length; i++) {
    let sample = view[i];
    let sign = (sample >> 8) & 0x80;
    if (sign) sample = -sample;
    if (sample > 32635) sample = 32635;
    sample = sample + 0x84;
    let exponent = 7;
    for (let expMask = 0x4000; (sample & expMask) === 0 && exponent > 0; exponent--, expMask >>= 1) {}
    let mantissa = (sample >> (exponent + 3)) & 0x0f;
    out[i] = ~(sign | (exponent << 4) | mantissa);
  }
  return out;
}

// Resample 16-bit PCM audio using ffmpeg.
function resample(buffer, fromRate, toRate) {
  return new Promise((resolve, reject) => {
    const ff = spawn('ffmpeg', [
      '-f', 's16le', '-ar', String(fromRate), '-ac', '1', '-i', 'pipe:0',
      '-f', 's16le', '-ar', String(toRate), '-ac', '1', 'pipe:1'
    ]);
    const chunks = [];
    ff.stdout.on('data', (d) => chunks.push(d));
    ff.on('close', (code) => {
      if (code === 0) resolve(Buffer.concat(chunks));
      else reject(new Error(`ffmpeg exited with code ${code}`));
    });
    ff.stdin.end(buffer);
  });
}

module.exports = {
  base64ToBuffer,
  bufferToBase64,
  mulawToPCM,
  pcmToMulaw,
  resample
};
