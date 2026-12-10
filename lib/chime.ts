/**
 * Synthesizes a serene auspicious temple bell / harmonic chime (~1.1s) on user gesture
 * using the browser Web Audio API without requiring external audio downloads.
 */
export function playSacredTempleChime(): void {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.exponentialRampToValueAtTime(0.14, now + 0.025);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.25);
    masterGain.connect(ctx.destination);

    // Sacred temple bell partials (528 Hz root + octave + twelfth)
    const harmonics = [
      { freq: 528, gain: 0.6 },
      { freq: 1056, gain: 0.28 },
      { freq: 1584, gain: 0.12 },
    ];

    for (const h of harmonics) {
      const osc = ctx.createOscillator();
      const partialGain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(h.freq, now);
      partialGain.gain.setValueAtTime(h.gain, now);
      osc.connect(partialGain);
      partialGain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 1.3);
    }

    window.setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 1450);
  } catch {
    // Graceful no-op on restricted audio contexts
  }
}
