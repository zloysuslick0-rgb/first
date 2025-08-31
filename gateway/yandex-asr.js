const grpc = require('@grpc/grpc-js');

// Placeholder client for Yandex SpeechKit streaming ASR.
// Actual protobuf definitions are omitted for brevity.
// The function below demonstrates how audio chunks could be sent.

/**
 * Send PCM audio to Yandex SpeechKit and receive text transcription.
 * @param {Buffer} audioBuffer 16-bit PCM mono audio.
 * @returns {Promise<string>} recognized text
 */
async function stream(audioBuffer) {
  // TODO: implement real streaming using Yandex gRPC API.
  // This placeholder returns an empty string.
  return '';
}

module.exports = { stream };
