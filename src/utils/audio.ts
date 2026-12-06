import { GameSettings } from '../types/game';

export type BgmMood =
  | 'MENU'
  | 'REVEAL'
  | 'INVESTIGATION'
  | 'INVESTIGATION_URGENT'
  | 'TRANSFER'
  | 'POLICE_VICTORY'
  | 'KALLAN_VICTORY'
  | 'SCOREBOARD';

interface MoodArrangement {
  stepMs: number;
  droneRoot: number;
  droneFifth: number;
  droneGain: number;
  melodyInstrument: 'venu' | 'veena' | 'nadaswaram';
  melody: (number | null)[];
  harmony: (number | null)[];
  chendaBass: number[];
  chendaCrack: number[];
  elathalam: number[];
}

// Carnatic / Kerala Folk Frequencies (Sa = C4 = 261.63 Hz, C3 = 130.81 Hz)
const N = {
  C3: 130.81,
  D3: 146.83,
  Eb3: 155.56,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  Ab3: 207.65,
  A3: 220.0,
  Bb3: 233.08,
  B3: 246.94,
  C4: 261.63,
  Db4: 277.18,
  D4: 293.66,
  Eb4: 311.13,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  Ab4: 415.3,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  Eb5: 622.25,
  E5: 659.25,
  G5: 783.99,
};

const MOOD_ARRANGEMENTS: Record<BgmMood, MoodArrangement> = {
  // Welcoming Kerala village morning in Mohanam Raga (Sa Ri2 Ga3 Pa Da2)
  MENU: {
    stepMs: 285,
    droneRoot: N.C3,
    droneFifth: N.G3,
    droneGain: 0.045,
    melodyInstrument: 'venu',
    melody: [
      N.C4, null, N.D4, N.E4,
      N.G4, null, N.E4, N.D4,
      N.E4, null, N.G4, N.A4,
      N.C5, null, N.A4, N.G4,
      N.A4, null, N.G4, N.E4,
      N.D4, null, N.E4, N.G4,
      N.E4, null, N.D4, N.C4,
      N.D4, null, N.C4, null,
    ],
    harmony: [
      N.C3, null, null, null,
      N.G3, null, null, null,
      N.E3, null, null, null,
      N.G3, null, null, null,
      N.A3, null, null, null,
      N.G3, null, null, null,
      N.E3, null, N.D3, null,
      N.C3, null, N.G3, null,
    ],
    chendaBass: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0],
    chendaCrack: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
    elathalam: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
  },

  // Hushed, secretive night-watch in Shivaranjani Raga (Sa Ri2 Ga2 Pa Da2)
  REVEAL: {
    stepMs: 360,
    droneRoot: N.C3,
    droneFifth: N.G3,
    droneGain: 0.05,
    melodyInstrument: 'veena',
    melody: [
      N.C4, null, null, N.Eb4,
      N.G4, null, null, null,
      N.A4, null, N.G4, null,
      N.Eb4, null, N.D4, null,
      N.C4, null, null, N.D4,
      N.Eb4, null, N.G4, null,
      N.Eb4, null, N.D4, null,
      N.C4, null, null, null,
    ],
    harmony: [
      N.C3, null, null, null,
      null, null, null, null,
      N.G3, null, null, null,
      null, null, null, null,
      N.C3, null, null, null,
      null, null, N.G3, null,
      null, null, null, null,
      N.C3, null, null, null,
    ],
    chendaBass: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    chendaCrack: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    elathalam: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  },

  // Tense investigative Chenda Melam groove in Charukesi / folk minor chase
  INVESTIGATION: {
    stepMs: 220,
    droneRoot: N.D3,
    droneFifth: N.A3,
    droneGain: 0.04,
    melodyInstrument: 'veena',
    melody: [
      N.D4, null, N.F4, N.G4,
      N.A4, null, N.G4, N.F4,
      N.Bb4, null, N.A4, N.G4,
      N.F4, null, N.E4, N.D4,
      N.D4, N.F4, N.A4, null,
      N.Bb4, N.A4, N.G4, N.F4,
      N.G4, null, N.F4, N.E4,
      N.D4, null, N.A3, null,
    ],
    harmony: [
      N.D3, null, null, N.A3,
      N.D3, null, null, N.A3,
      N.Bb3, null, null, N.A3,
      N.G3, null, N.A3, null,
      N.D3, null, null, N.A3,
      N.Bb3, null, N.A3, null,
      N.G3, null, N.F3, null,
      N.D3, null, N.A3, null,
    ],
    chendaBass: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 0],
    chendaCrack: [0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 1, 1, 0, 1, 0],
    elathalam: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
  },

  // Fast Kalaasam Chenda climax when timer <= 10s
  INVESTIGATION_URGENT: {
    stepMs: 155,
    droneRoot: N.D3,
    droneFifth: N.A3,
    droneGain: 0.045,
    melodyInstrument: 'nadaswaram',
    melody: [
      N.D4, N.F4, N.A4, N.Bb4,
      N.A4, N.G4, N.F4, N.A4,
      N.D5, null, N.Bb4, N.A4,
      N.G4, N.F4, N.E4, N.D4,
    ],
    harmony: [
      N.D3, null, N.A3, null,
      N.D3, null, N.A3, null,
      N.Bb3, null, N.A3, null,
      N.G3, null, N.A3, null,
    ],
    chendaBass: [1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0],
    chendaCrack: [0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1],
    elathalam: [1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1],
  },

  // Dramatic Kathakali suspense interlude on Wrong Guess / Badge Transfer
  TRANSFER: {
    stepMs: 250,
    droneRoot: N.C3,
    droneFifth: N.G3,
    droneGain: 0.05,
    melodyInstrument: 'nadaswaram',
    melody: [
      N.G4, null, N.Ab4, N.G4,
      N.F4, null, N.Eb4, null,
      N.Db4, null, N.Eb4, N.F4,
      N.G4, null, null, null,
      N.Ab4, null, N.G4, N.F4,
      N.Eb4, null, N.Db4, null,
      N.C4, null, N.Db4, N.Eb4,
      N.C4, null, null, null,
    ],
    harmony: [
      N.C3, null, null, null,
      N.G3, null, null, null,
      N.Ab3, null, null, null,
      N.G3, null, null, null,
      N.F3, null, null, null,
      N.G3, null, null, null,
      N.C3, null, N.G3, null,
      N.C3, null, null, null,
    ],
    chendaBass: [1, 1, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0],
    chendaCrack: [0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 1, 0, 1],
    elathalam: [1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0],
  },

  // Joyful temple Pooram fanfare in Hamsadhwani Raga (Sa Ri2 Ga3 Pa Ni3)
  POLICE_VICTORY: {
    stepMs: 205,
    droneRoot: N.C3,
    droneFifth: N.G3,
    droneGain: 0.05,
    melodyInstrument: 'nadaswaram',
    melody: [
      N.C4, N.D4, N.E4, N.G4,
      N.B4, null, N.C5, null,
      N.D5, N.C5, N.B4, N.G4,
      N.E4, N.G4, N.C5, null,
      N.E5, null, N.D5, N.C5,
      N.B4, N.G4, N.E4, N.D4,
      N.C4, N.E4, N.G4, N.B4,
      N.C5, null, N.G4, null,
    ],
    harmony: [
      N.C3, null, N.G3, null,
      N.C3, null, N.G3, null,
      N.G3, null, N.B3, null,
      N.C3, null, N.G3, null,
      N.E3, null, N.G3, null,
      N.G3, null, N.D3, null,
      N.C3, null, N.G3, null,
      N.C3, null, N.G3, null,
    ],
    chendaBass: [1, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0],
    chendaCrack: [0, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1],
    elathalam: [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1],
  },

  // Playful, mischievous moonlit Nadan Pattu groove for Kallan's escape
  KALLAN_VICTORY: {
    stepMs: 230,
    droneRoot: N.D3,
    droneFifth: N.A3,
    droneGain: 0.045,
    melodyInstrument: 'venu',
    melody: [
      N.D4, null, N.F4, N.G4,
      N.A4, N.C5, N.A4, null,
      N.G4, N.F4, N.E4, N.D4,
      N.C4, null, N.D4, null,
      N.A4, null, N.C5, N.D5,
      N.C5, N.A4, N.G4, null,
      N.F4, N.G4, N.A4, N.F4,
      N.D4, null, null, null,
    ],
    harmony: [
      N.D3, null, null, N.A3,
      N.D3, null, N.C3, null,
      N.G3, null, N.F3, null,
      N.C3, null, N.D3, null,
      N.A3, null, N.G3, null,
      N.F3, null, N.E3, null,
      N.D3, null, N.A3, null,
      N.D3, null, null, null,
    ],
    chendaBass: [1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0],
    chendaCrack: [0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 0],
    elathalam: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0],
  },

  // Upbeat courtyard tally breather in Mohanam / festive folk bounce
  SCOREBOARD: {
    stepMs: 255,
    droneRoot: N.C3,
    droneFifth: N.G3,
    droneGain: 0.04,
    melodyInstrument: 'veena',
    melody: [
      N.G4, null, N.A4, N.C5,
      N.A4, null, N.G4, N.E4,
      N.D4, N.E4, N.G4, null,
      N.E4, null, N.D4, N.C4,
      N.C4, N.D4, N.E4, N.G4,
      N.A4, null, N.C5, null,
      N.G4, null, N.E4, N.D4,
      N.C4, null, null, null,
    ],
    harmony: [
      N.C3, null, null, null,
      N.G3, null, null, null,
      N.D3, null, N.G3, null,
      N.C3, null, null, null,
      N.C3, null, N.E3, null,
      N.A3, null, N.G3, null,
      N.E3, null, N.G3, null,
      N.C3, null, null, null,
    ],
    chendaBass: [1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0],
    chendaCrack: [0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0],
    elathalam: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0],
  },
};

class SoundEngine {
  private ctx: AudioContext | null = null;
  private musicBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private droneGainNode: GainNode | null = null;

  private musicInterval: number | null = null;
  private musicStep = 0;
  private currentMood: BgmMood = 'MENU';
  private unlocked = false;

  private settings: GameSettings = {
    musicEnabled: true,
    musicVolume: 75,
    sfxEnabled: true,
    sfxVolume: 90,
    animationsEnabled: true,
  };

  public unlock() {
    this.unlocked = true;
    this.ensureContext();
  }

  public setMood(mood: BgmMood) {
    if (this.currentMood === mood && this.musicInterval !== null) return;
    this.currentMood = mood;
    this.musicStep = 0;

    if (this.ctx && this.settings.musicEnabled && this.settings.musicVolume > 0) {
      this.restartMusicLoop();
    }
  }

  public updateSettings(next: GameSettings) {
    const prevMusicActive = this.settings.musicEnabled && this.settings.musicVolume > 0;
    this.settings = { ...next };
    const shouldPlayMusic = this.settings.musicEnabled && this.settings.musicVolume > 0;

    this.syncBusVolumes();

    if (!shouldPlayMusic) {
      this.stopMusicLoop();
    } else if (this.ctx && (!prevMusicActive || this.musicInterval === null)) {
      this.restartMusicLoop();
    }
  }

  private syncBusVolumes() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (this.musicBus) {
      const mVol = this.settings.musicEnabled ? this.settings.musicVolume / 100 : 0;
      this.musicBus.gain.setTargetAtTime(mVol, now, 0.06);
    }
    if (this.sfxBus) {
      const sVol = this.settings.sfxEnabled ? this.settings.sfxVolume / 100 : 0;
      this.sfxBus.gain.setTargetAtTime(sVol, now, 0.03);
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.musicBus = this.ctx.createGain();
      this.musicBus.connect(this.ctx.destination);

      this.sfxBus = this.ctx.createGain();
      this.sfxBus.connect(this.ctx.destination);

      this.createNoiseBuffer();
      this.syncBusVolumes();
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    if (
      this.unlocked &&
      this.settings.musicEnabled &&
      this.settings.musicVolume > 0 &&
      this.musicInterval === null
    ) {
      this.restartMusicLoop();
    }

    return this.ctx;
  }

  private createNoiseBuffer() {
    if (!this.ctx) return;
    const sampleRate = this.ctx.sampleRate;
    const length = Math.floor(sampleRate * 0.25);
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
  }

  private startOrUpdateDrone(arr: MoodArrangement) {
    if (!this.ctx || !this.musicBus) return;
    const now = this.ctx.currentTime;

    if (!this.droneGainNode) {
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(340, now);

      this.droneGainNode = this.ctx.createGain();
      this.droneGainNode.gain.setValueAtTime(0.0001, now);
      this.droneGainNode.connect(filter);
      filter.connect(this.musicBus);

      this.droneOsc1 = this.ctx.createOscillator();
      this.droneOsc1.type = 'sawtooth';
      this.droneOsc1.frequency.setValueAtTime(arr.droneRoot, now);
      this.droneOsc1.connect(this.droneGainNode);
      this.droneOsc1.start(now);

      this.droneOsc2 = this.ctx.createOscillator();
      this.droneOsc2.type = 'triangle';
      this.droneOsc2.frequency.setValueAtTime(arr.droneFifth, now);
      this.droneOsc2.connect(this.droneGainNode);
      this.droneOsc2.start(now);
    }

    this.droneOsc1?.frequency.setTargetAtTime(arr.droneRoot, now, 0.25);
    this.droneOsc2?.frequency.setTargetAtTime(arr.droneFifth, now, 0.25);
    this.droneGainNode.gain.setTargetAtTime(arr.droneGain, now, 0.3);
  }

  private stopDrone() {
    if (!this.ctx || !this.droneGainNode) return;
    this.droneGainNode.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.15);
  }

  private restartMusicLoop() {
    this.stopMusicLoop(false);
    if (!this.ctx || !this.settings.musicEnabled || this.settings.musicVolume <= 0) {
      return;
    }

    const arr = MOOD_ARRANGEMENTS[this.currentMood];
    this.startOrUpdateDrone(arr);

    const tick = () => {
      if (
        !this.ctx ||
        this.ctx.state !== 'running' ||
        !this.settings.musicEnabled ||
        this.settings.musicVolume <= 0
      ) {
        return;
      }

      const active = MOOD_ARRANGEMENTS[this.currentMood];
      const step = this.musicStep;
      const melNote = active.melody[step % active.melody.length];
      const harmNote = active.harmony[step % active.harmony.length];
      const percIdx = step % 16;

      if (melNote) {
        const dur = (active.stepMs / 1000) * 1.45;
        if (active.melodyInstrument === 'venu') {
          this.playVenuFlute(melNote, dur, 0.085);
        } else if (active.melodyInstrument === 'nadaswaram') {
          this.playNadaswaram(melNote, dur * 0.9, 0.055);
        } else {
          this.playVeenaPluck(melNote, dur * 1.15, 0.09);
        }
      }

      if (harmNote) {
        this.playVeenaPluck(harmNote, (active.stepMs / 1000) * 1.9, 0.055);
      }

      if (active.chendaBass[percIdx]) {
        this.playChendaBass(0.11);
      }
      if (active.chendaCrack[percIdx]) {
        this.playChendaCrack(0.065);
      }
      if (active.elathalam[percIdx]) {
        this.playElathalam(0.032);
      }

      this.musicStep++;
    };

    tick();
    this.musicInterval = window.setInterval(tick, arr.stepMs);
  }

  private stopMusicLoop(fadeDrone = true) {
    if (this.musicInterval !== null) {
      window.clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
    if (fadeDrone) {
      this.stopDrone();
    }
  }

  // --- Traditional Kerala Instrument Synthesizers (Music Bus) ---

  private playVenuFlute(freq: number, duration: number, level: number) {
    if (!this.ctx || !this.musicBus) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 0.992, now);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.045);

    // Subtle flute vibrato (gamaka)
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.setValueAtTime(5.2, now);
    lfoGain.gain.setValueAtTime(freq * 0.008, now);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    // Soft 2nd harmonic warmth
    const overtone = this.ctx.createOscillator();
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);
    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.12, now);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(level, now + 0.055);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(this.musicBus);

    osc.start(now);
    overtone.start(now);
    lfo.start(now);
    osc.stop(now + duration + 0.03);
    overtone.stop(now + duration + 0.03);
    lfo.stop(now + duration + 0.03);
  }

  private playVeenaPluck(freq: number, duration: number, level: number) {
    if (!this.ctx || !this.musicBus) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 4.5, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(220, freq * 1.15), now + duration);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(level, now + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.musicBus);

    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  private playNadaswaram(freq: number, duration: number, level: number) {
    if (!this.ctx || !this.musicBus) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq * 0.985, now);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.035);

    const formant = this.ctx.createBiquadFilter();
    formant.type = 'bandpass';
    formant.frequency.setValueAtTime(Math.min(2400, freq * 2.4), now);
    formant.Q.setValueAtTime(2.6, now);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(level, now + 0.03);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(formant);
    formant.connect(env);
    env.connect(this.musicBus);

    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  private playChendaBass(level: number) {
    if (!this.ctx || !this.musicBus) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(195, now);
    osc.frequency.exponentialRampToValueAtTime(78, now + 0.14);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(level, now + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);

    osc.connect(env);
    env.connect(this.musicBus);
    osc.start(now);
    osc.stop(now + 0.21);
  }

  private playChendaCrack(level: number) {
    if (!this.ctx || !this.musicBus || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1450, now);
    bp.Q.setValueAtTime(2.2, now);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(level, now + 0.005);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

    src.connect(bp);
    bp.connect(env);
    env.connect(this.musicBus);
    src.start(now);
    src.stop(now + 0.095);
  }

  private playElathalam(level: number) {
    if (!this.ctx || !this.musicBus) return;
    const now = this.ctx.currentTime;

    // Two bright metallic bell-cymbal partials
    const freqs = [2480, 3710];
    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.musicBus) return;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(level * (idx === 0 ? 1 : 0.6), now + 0.004);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

      osc.connect(env);
      env.connect(this.musicBus);
      osc.start(now);
      osc.stop(now + 0.16);
    });
  }

  // --- Sound Effects (SFX Bus) ---

  private playSfxTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'triangle',
    gainLevel = 0.15,
    delay = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxBus) return;
    if (!this.settings.sfxEnabled || this.settings.sfxVolume <= 0) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.001, gainLevel), now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.sfxBus);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public stopMusic() {
    this.stopMusicLoop(true);
  }

  public playTap() {
    this.unlocked = true;
    this.playSfxTone(480, 0.06, 'triangle', 0.12);
  }

  public playCardPeek() {
    this.unlocked = true;
    this.playSfxTone(340, 0.09, 'sine', 0.12, 0);
    this.playSfxTone(510, 0.12, 'sine', 0.12, 0.05);
  }

  public playTick(urgent = false) {
    if (urgent) {
      this.playSfxTone(760, 0.07, 'square', 0.08);
    } else {
      this.playSfxTone(440, 0.04, 'triangle', 0.05);
    }
  }

  public playWrongGuess() {
    this.unlocked = true;
    this.playSfxTone(240, 0.16, 'sawtooth', 0.12, 0);
    this.playSfxTone(175, 0.28, 'sawtooth', 0.14, 0.14);
  }

  public playPoliceVictory() {
    this.unlocked = true;
    this.playSfxTone(392.0, 0.14, 'triangle', 0.16, 0);
    this.playSfxTone(493.88, 0.14, 'triangle', 0.16, 0.11);
    this.playSfxTone(587.33, 0.16, 'triangle', 0.18, 0.22);
    this.playSfxTone(783.99, 0.36, 'triangle', 0.2, 0.34);
  }

  public playKallanVictory() {
    this.unlocked = true;
    this.playSfxTone(329.63, 0.14, 'triangle', 0.16, 0);
    this.playSfxTone(293.66, 0.14, 'triangle', 0.16, 0.12);
    this.playSfxTone(392.0, 0.18, 'triangle', 0.17, 0.24);
    this.playSfxTone(440.0, 0.36, 'sine', 0.18, 0.38);
  }
}

export const soundEngine = new SoundEngine();
