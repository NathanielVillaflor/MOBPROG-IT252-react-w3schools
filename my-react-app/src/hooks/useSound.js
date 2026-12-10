// Personal research: retro sound effects made with the Web Audio API (no sound files needed)
// Each sound is a short list of notes: [frequency in Hz, length in seconds, delay in seconds]
import { useCallback, useRef } from 'react';

const SOUNDS = {
  move: [[440, 0.03, 0]],
  rotate: [[620, 0.05, 0]],
  drop: [[180, 0.08, 0]],
  clear: [[523, 0.1, 0], [659, 0.1, 0.07], [784, 0.1, 0.14], [1047, 0.14, 0.21]],
  start: [[523, 0.1, 0], [784, 0.1, 0.08], [1047, 0.14, 0.16]],
  over: [[392, 0.18, 0], [330, 0.18, 0.15], [262, 0.18, 0.3], [196, 0.3, 0.45]],
  // Cat Chase
  chomp: [[520, 0.03, 0]],
  power: [[262, 0.1, 0], [392, 0.1, 0.08], [523, 0.12, 0.16]],
  eat: [[880, 0.06, 0], [1320, 0.08, 0.05]],
  death: [[440, 0.12, 0], [349, 0.12, 0.12], [262, 0.22, 0.24]],
};

const useSound = (muted) => {
  const ctxRef = useRef(null);

  return useCallback(
    (name) => {
      if (muted || !SOUNDS[name]) return;
      try {
        // Browsers only allow audio after the visitor clicks or presses a key
        if (!ctxRef.current) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          ctxRef.current = new AudioCtx();
        }
        const ctx = ctxRef.current;
        SOUNDS[name].forEach(([freq, length, delay]) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const start = ctx.currentTime + delay;
          osc.type = 'square';
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0.06, start);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
          osc.connect(gain).connect(ctx.destination);
          osc.start(start);
          osc.stop(start + length);
        });
      } catch {
        // No audio support: the game still works silently
      }
    },
    [muted]
  );
};

export default useSound;
