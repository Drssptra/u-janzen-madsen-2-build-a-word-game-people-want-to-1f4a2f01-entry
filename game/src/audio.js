// Tiny synthesized sounds (WebAudio, no files, no network): a blip for a good word, a
// low buzz for a rejected one, a little arpeggio for a level-up, a chime for game over.
export function createAudio() {
  let context = null;
  let muted = false;

  function ensure() {
    if (context === null) {
      try {
        const AudioContext = window.AudioContext ?? window.webkitAudioContext;
        context = new AudioContext();
      } catch {
        context = null;
      }
    }
    if (context !== null && context.state === 'suspended') void context.resume();
    return context;
  }

  function tone(frequency, seconds, type, gain, when = 0) {
    const ctx = ensure();
    if (ctx === null || muted) return;
    const oscillator = ctx.createOscillator();
    const envelope = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    envelope.gain.setValueAtTime(0, ctx.currentTime + when);
    envelope.gain.linearRampToValueAtTime(gain, ctx.currentTime + when + 0.01);
    envelope.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + when + seconds);
    oscillator.connect(envelope).connect(ctx.destination);
    oscillator.start(ctx.currentTime + when);
    oscillator.stop(ctx.currentTime + when + seconds + 0.05);
  }

  return {
    get muted() {
      return muted;
    },
    toggleMuted() {
      muted = !muted;
      return muted;
    },
    /** Unlock audio on the first user gesture (browsers block sound before one). */
    unlock() {
      ensure();
    },
    good() {
      tone(660, 0.12, 'sine', 0.15);
      tone(880, 0.16, 'sine', 0.15, 0.07);
    },
    gold() {
      tone(784, 0.12, 'triangle', 0.18);
      tone(988, 0.12, 'triangle', 0.18, 0.08);
      tone(1319, 0.22, 'triangle', 0.18, 0.16);
    },
    bad() {
      tone(160, 0.18, 'sawtooth', 0.08);
    },
    level() {
      tone(523, 0.1, 'triangle', 0.15);
      tone(659, 0.1, 'triangle', 0.15, 0.09);
      tone(784, 0.18, 'triangle', 0.15, 0.18);
    },
    over() {
      tone(392, 0.2, 'sine', 0.15);
      tone(311, 0.2, 'sine', 0.15, 0.18);
      tone(262, 0.35, 'sine', 0.15, 0.36);
    },
  };
}
