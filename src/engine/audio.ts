import type { SoundProfile } from '../types';

class SpatialAudioEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled = true;
  private unlocked = false;
  private listeners = new Set<() => void>();
  private lastPlayedAt = 0;

  isEnabled() {
    return this.enabled;
  }

  isUnlocked() {
    return this.unlocked;
  }

  setEnabled(val: boolean) {
    this.enabled = val;
    this.emit();
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) this.unlock();
    this.emit();
    return this.enabled;
  }

  subscribe(fn: () => void) {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private emit() {
    for (const fn of this.listeners) fn();
  }

  unlock(): boolean {
    if (typeof window === 'undefined') return false;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().then(() => {
        this.unlocked = true;
        this.emit();
      });
    } else if (this.ctx.state === 'running' && !this.unlocked) {
      this.unlocked = true;
      this.emit();
    }
    return this.unlocked;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const len = Math.floor(ctx.sampleRate * 0.5);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buf;
    return buf;
  }

  /**
   * Computes stereo pan (-0.85..+0.85) from an element's viewport horizontal center.
   */
  panFromElement(el: Element | null): number {
    if (!el || typeof window === 'undefined' || !window.innerWidth) return 0;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const norm = (cx / window.innerWidth) * 2 - 1;
    return Math.max(-0.85, Math.min(0.85, norm));
  }

  play(profile: SoundProfile, pan = 0, panSweep = 0, forceUnlock = false) {
    if (!this.enabled) return;
    if (forceUnlock) this.unlock();
    if (!this.ctx || this.ctx.state !== 'running') return;

    const nowMs = performance.now();
    if (nowMs - this.lastPlayedAt < 28) return;
    this.lastPlayedAt = nowMs;

    const ctx = this.ctx;
    const t = ctx.currentTime + 0.004;
    const jitter = 0.96 + Math.random() * 0.08;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.22, t);

    let dest: AudioNode = master;
    if (typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      const startPan = Math.max(-0.9, Math.min(0.9, pan));
      const endPan = Math.max(-0.9, Math.min(0.9, pan + panSweep));
      panner.pan.setValueAtTime(startPan, t);
      if (panSweep !== 0) {
        panner.pan.exponentialRampToValueAtTime(Math.abs(endPan) < 0.01 ? 0.01 : endPan, t + 0.14);
        panner.pan.linearRampToValueAtTime(startPan, t + 0.34);
      }
      master.connect(panner);
      panner.connect(ctx.destination);
    } else {
      master.connect(ctx.destination);
    }

    const tone = (
      type: OscillatorType,
      fStart: number,
      fEnd: number,
      delay: number,
      dur: number,
      peak: number
    ) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(fStart * jitter, t + delay);
      if (fEnd !== fStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, fEnd * jitter), t + delay + dur);
      }
      g.gain.setValueAtTime(0.0001, t + delay);
      g.gain.linearRampToValueAtTime(peak, t + delay + Math.min(0.012, dur * 0.25));
      g.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur);
      osc.connect(g);
      g.connect(dest);
      osc.start(t + delay);
      osc.stop(t + delay + dur + 0.02);
    };

    const noise = (
      filterType: BiquadFilterType,
      freqStart: number,
      freqEnd: number,
      q: number,
      delay: number,
      dur: number,
      peak: number
    ) => {
      const src = ctx.createBufferSource();
      src.buffer = this.getNoiseBuffer(ctx);
      const flt = ctx.createBiquadFilter();
      flt.type = filterType;
      flt.Q.setValueAtTime(q, t + delay);
      flt.frequency.setValueAtTime(freqStart * jitter, t + delay);
      if (freqEnd !== freqStart) {
        flt.frequency.exponentialRampToValueAtTime(Math.max(80, freqEnd * jitter), t + delay + dur);
      }
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t + delay);
      g.gain.linearRampToValueAtTime(peak, t + delay + Math.min(0.008, dur * 0.2));
      g.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur);
      src.connect(flt);
      flt.connect(g);
      g.connect(dest);
      src.start(t + delay);
      src.stop(t + delay + dur + 0.02);
    };

    switch (profile) {
      case 'brass-chime':
        tone('sine', 1320, 1312, 0, 0.42, 0.36);
        tone('sine', 2645, 2630, 0, 0.28, 0.16);
        tone('triangle', 3970, 3950, 0.01, 0.16, 0.08);
        tone('sine', 1320, 1315, 0.09, 0.24, 0.14);
        break;

      case 'double-thump':
        tone('sine', 135, 52, 0, 0.12, 0.85);
        tone('triangle', 92, 46, 0, 0.08, 0.35);
        tone('sine', 155, 58, 0.155, 0.14, 0.7);
        break;

      case 'lid-pop':
        tone('sine', 260, 740, 0, 0.075, 0.55);
        noise('bandpass', 1800, 900, 2.5, 0, 0.04, 0.22);
        tone('triangle', 340, 210, 0.14, 0.07, 0.28);
        break;

      case 'bubble-pop':
        tone('sine', 340, 980, 0, 0.085, 0.55);
        tone('sine', 680, 1320, 0.02, 0.06, 0.22);
        break;

      case 'shutter-click':
        noise('highpass', 2400, 3800, 1.5, 0, 0.028, 0.45);
        tone('triangle', 1200, 320, 0, 0.022, 0.3);
        noise('bandpass', 3200, 1800, 2.0, 0.055, 0.032, 0.35);
        break;

      case 'wood-tap':
        tone('sine', 520, 440, 0, 0.065, 0.6);
        tone('triangle', 1040, 860, 0, 0.035, 0.22);
        noise('bandpass', 1400, 900, 4.0, 0, 0.02, 0.25);
        break;

      case 'metal-clink':
        tone('sine', 2180, 2160, 0, 0.24, 0.3);
        tone('sine', 3410, 3390, 0, 0.19, 0.2);
        tone('triangle', 5120, 5080, 0, 0.11, 0.12);
        noise('highpass', 4200, 4200, 1.0, 0, 0.015, 0.18);
        break;

      case 'whoosh-launch':
        noise('bandpass', 380, 2600, 1.4, 0, 0.22, 0.42);
        tone('sine', 220, 680, 0.04, 0.13, 0.28);
        break;

      case 'sparkle-chime':
        tone('sine', 1568, 1568, 0, 0.22, 0.24);
        tone('sine', 2093, 2093, 0.045, 0.24, 0.22);
        tone('sine', 2637, 2637, 0.09, 0.28, 0.2);
        tone('sine', 3136, 3136, 0.135, 0.26, 0.14);
        break;

      case 'spring-boing':
        tone('sine', 210, 540, 0, 0.11, 0.5);
        tone('sine', 540, 320, 0.1, 0.12, 0.35);
        tone('sine', 320, 430, 0.2, 0.1, 0.2);
        break;

      case 'tick-mech':
        noise('bandpass', 3600, 2200, 4.5, 0, 0.016, 0.42);
        tone('square', 1650, 820, 0, 0.014, 0.14);
        noise('bandpass', 3100, 1900, 4.5, 0.09, 0.014, 0.28);
        break;

      case 'paper-rustle':
        noise('bandpass', 2200, 3600, 1.2, 0, 0.11, 0.3);
        noise('highpass', 3400, 2400, 1.0, 0.05, 0.08, 0.2);
        break;

      case 'water-drop':
        tone('sine', 420, 1180, 0, 0.095, 0.48);
        tone('sine', 960, 1460, 0.06, 0.065, 0.16);
        break;

      case 'electric-zap':
        tone('sawtooth', 780, 240, 0, 0.065, 0.18);
        tone('sine', 1760, 2200, 0.02, 0.12, 0.22);
        noise('highpass', 3200, 5000, 2.0, 0, 0.04, 0.2);
        break;

      case 'soft-thud':
        tone('sine', 160, 58, 0, 0.11, 0.72);
        noise('lowpass', 520, 180, 1.0, 0, 0.05, 0.26);
        break;

      case 'music-note':
        tone('triangle', 587.33, 586, 0, 0.3, 0.38);
        tone('sine', 1174.66, 1172, 0, 0.22, 0.18);
        tone('triangle', 880, 878, 0.06, 0.28, 0.28);
        break;
    }
  }
}

export const spatialAudio = new SpatialAudioEngine();

export const SOUND_LABELS: Record<SoundProfile, string> = {
  'brass-chime': 'Brass chime',
  'double-thump': 'Double thump',
  'lid-pop': 'Lid pop',
  'bubble-pop': 'Bubble pop',
  'shutter-click': 'Shutter click',
  'wood-tap': 'Wood tap',
  'metal-clink': 'Metal clink',
  'whoosh-launch': 'Whoosh',
  'sparkle-chime': 'Sparkle chime',
  'spring-boing': 'Spring boing',
  'tick-mech': 'Mechanical tick',
  'paper-rustle': 'Paper rustle',
  'water-drop': 'Water drop',
  'electric-zap': 'Electric zap',
  'soft-thud': 'Soft thud',
  'music-note': 'Plucked note'
};
