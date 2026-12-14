// Synthesized Web Audio sound effects for the 2D Storymode Game and Sorting Sandbox

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.08,
  delay = 0
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const soundFx = {
  step(muted: boolean) {
    if (muted) return;
    playTone(260, 0.06, 'triangle', 0.04, 0);
  },

  inspect(muted: boolean) {
    if (muted) return;
    playTone(523.25, 0.1, 'sine', 0.06, 0);
    playTone(659.25, 0.12, 'sine', 0.05, 0.07);
  },

  goodChoice(muted: boolean) {
    if (muted) return;
    playTone(523.25, 0.14, 'sine', 0.07, 0);
    playTone(659.25, 0.14, 'sine', 0.07, 0.09);
    playTone(783.99, 0.24, 'triangle', 0.08, 0.18);
  },

  badChoice(muted: boolean) {
    if (muted) return;
    playTone(329.63, 0.16, 'triangle', 0.06, 0);
    playTone(261.63, 0.24, 'triangle', 0.06, 0.13);
  },

  victoryBadge(muted: boolean) {
    if (muted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      playTone(freq, 0.28, 'triangle', 0.08, idx * 0.11);
    });
  },

  cautionBadge(muted: boolean) {
    if (muted) return;
    const notes = [392.0, 349.23, 311.13, 261.63];
    notes.forEach((freq, idx) => {
      playTone(freq, 0.26, 'sine', 0.06, idx * 0.13);
    });
  },
};
