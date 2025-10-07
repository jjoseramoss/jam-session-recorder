// src/utils/audioUtils.js
/**
 * Estimates the duration of an audio blob in seconds.
 * Note: This is a simple estimation based on file size and bitrate.
 * The Web Audio API will provide the accurate duration later, but this works for now.
 * For now, let's use the AudioContext to get the precise duration, as the hacky blob/bitrate estimate is too unreliable.
 *
 * @param {Blob} audioBlob - The recorded audio Blob.
 * @returns {Promise<number>} - The audio duration in seconds.
 */
export async function getAudioDuration(audioBlob) {
    // We'll use the Web Audio API to accurately decode the audio and get its duration
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const arrayBuffer = await audioBlob.arrayBuffer();

    return new Promise((resolve, reject) => {
        audioContext.decodeAudioData(arrayBuffer, (buffer) => {
            resolve(buffer.duration);
        }, (error) => {
            console.error("Error decoding audio data for duration:", error);
            reject(0); // Resolve to 0 on failure for graceful error handling
        });
    });
}

// You can add more audio utilities here later