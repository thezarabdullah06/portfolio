// Lightweight Web Audio API 8-bit chiptune sound effect synthesizer (zero external audio files).
export function createRetroAudio() {
  let ctx = null;
  let enabled = false;

  function ensureCtx() {
    if (!ctx && typeof window !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freqStart, freqEnd, dur, type = 'square', gainPeak = 0.08, delay = 0) {
    if (!enabled) return;
    const ac = ensureCtx();
    if (!ac) return;
    const t0 = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, t0);
    if (freqEnd && freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + dur);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gainPeak, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  return {
    isEnabled: () => enabled,
    setEnabled(val) {
      enabled = Boolean(val);
      if (enabled) ensureCtx();
      return enabled;
    },
    toggle() {
      enabled = !enabled;
      if (enabled) {
        ensureCtx();
        tone(523, 784, 0.09, 'square', 0.06);
      }
      return enabled;
    },
    jump() {
      tone(210, 560, 0.14, 'square', 0.06);
    },
    coin() {
      tone(988, 988, 0.07, 'square', 0.07, 0);
      tone(1319, 1319, 0.16, 'square', 0.07, 0.065);
    },
    bump() {
      tone(190, 95, 0.1, 'triangle', 0.11, 0);
      tone(440, 660, 0.08, 'square', 0.05, 0.04);
    },
    open() {
      tone(392, 523, 0.08, 'square', 0.06, 0);
      tone(523, 784, 0.12, 'square', 0.06, 0.07);
    },
    warp() {
      tone(620, 180, 0.18, 'square', 0.06, 0);
      tone(520, 150, 0.18, 'square', 0.05, 0.08);
    },
    fanfare() {
      const notes = [523, 659, 784, 1046];
      notes.forEach((n, i) => tone(n, n, i === 3 ? 0.28 : 0.1, 'square', 0.07, i * 0.09));
    },
  };
}
