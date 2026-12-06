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

type LeadVoice = 'flute' | 'pizzicato' | 'trombone' | 'bassOnly';

interface NoteStep {
  freq: number;
  slideFrom?: number;
  staccato?: boolean;
}

type MelodyCell = number | NoteStep | null;

interface SituationTheme {
  stepMs: number;
  swing: number;
  leadVoice: LeadVoice;
  melody: MelodyCell[];
  bass: (number | null)[];
  pluckedStrings: (number | null)[];
  // 16-step percussion patterns
  chendaSoft: number[];
  chendaMuted: number[];
  chendaCrack: number[];
  woodPerc: number[];
  cymbal: number[];
  subtleTick: number[];
  birdAmbience: boolean;
}

const N = {
  E2: 82.41,
  F2: 87.31,
  G2: 98.0,
  Ab2: 103.83,
  A2: 110.0,
  Bb2: 116.54,
  B2: 123.47,
  C3: 130.81,
  D3: 146.83,
  Eb3: 155.56,
  E3: 164.81,
  F3: 174.61,
  Fs3: 185.0,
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
  Fs4: 369.99,
  G4: 392.0,
  Ab4: 415.3,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  Db5: 554.37,
  D5: 587.33,
  Eb5: 622.25,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
};

const st = (freq: number, slideFrom?: number): NoteStep => ({
  freq,
  slideFrom,
  staccato: true,
});

const THEMES: Record<BgmMood, SituationTheme> = {
  // 1. Main Menu – Village Life (Most important theme)
  // Cheerful flute melody, soft chenda & light percussion, gentle birds & village ambience
  MENU: {
    stepMs: 245,
    swing: 0.12,
    leadVoice: 'flute',
    melody: [
      N.G4, null, { freq: N.A4, slideFrom: N.G4 }, N.C5,
      N.A4, null, N.G4, N.E4,
      N.D4, N.E4, N.G4, null,
      N.E4, null, N.D4, null,
      N.G4, null, { freq: N.A4, slideFrom: N.G4 }, N.C5,
      N.D5, null, N.C5, N.A4,
      N.G4, N.E4, N.D4, N.E4,
      N.C4, null, null, null,
    ],
    bass: [
      N.C3, null, null, null,
      N.G2, null, null, null,
      N.C3, null, null, null,
      N.G2, null, null, null,
      N.F2, null, null, null,
      N.C3, null, null, null,
      N.G2, null, null, null,
      N.C3, null, N.G2, null,
    ],
    pluckedStrings: [
      null, null, N.E4, null,
      null, null, N.G4, null,
      null, null, N.E4, null,
      null, null, N.D4, null,
      null, null, N.A3, null,
      null, null, N.G4, null,
      null, null, N.E4, null,
      null, null, N.G3, null,
    ],
    chendaSoft: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0],
    chendaMuted: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    chendaCrack: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    woodPerc: [0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1],
    cymbal: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
    subtleTick: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    birdAmbience: true,
  },

  // 2. Role Reveal – Sneaky Mystery
  // Plucked strings, soft pizzicato, small wooden percussion, curious mischievous melody
  REVEAL: {
    stepMs: 265,
    swing: 0.18,
    leadVoice: 'pizzicato',
    melody: [
      st(N.C4), null, st(N.Eb4), null,
      st(N.Fs4), null, st(N.G4), null,
      st(N.Ab4), null, st(N.G4), null,
      st(N.Eb4), null, st(N.D4), null,
      st(N.C4), null, st(N.D4), st(N.Eb4),
      st(N.G4), null, st(N.Fs4), null,
      st(N.G4), null, st(N.B4, N.Bb4), null,
      st(N.C5), null, null, null,
    ],
    bass: [
      N.C3, null, null, null,
      N.G2, null, null, null,
      N.Ab2, null, null, null,
      N.G2, null, null, null,
      N.C3, null, null, null,
      N.G2, null, null, null,
      N.G2, null, N.B2, null,
      N.C3, null, null, null,
    ],
    pluckedStrings: [
      N.G3, null, null, N.Eb4,
      null, null, N.C4, null,
      N.Eb4, null, null, N.D4,
      null, null, N.B3, null,
    ],
    chendaSoft: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    chendaMuted: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
    chendaCrack: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    woodPerc: [0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1],
    cymbal: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    subtleTick: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    birdAmbience: false,
  },

  // 3. Police Investigation – Suspense
  // Low rhythmic percussion, muted chenda beats, repeating bass pattern, subtle ticking sounds
  INVESTIGATION: {
    stepMs: 210,
    swing: 0,
    leadVoice: 'pizzicato',
    melody: [
      st(N.D4), null, null, null,
      st(N.F4), null, null, null,
      st(N.E4), null, null, st(N.Eb4),
      st(N.D4), null, null, null,
      st(N.D4), null, null, null,
      st(N.A4), null, null, null,
      st(N.G4), null, st(N.F4), null,
      st(N.E4), null, null, null,
    ],
    bass: [
      N.D3, null, N.D3, null,
      N.F3, null, N.D3, null,
      N.G3, null, N.F3, null,
      N.E3, null, N.A2, null,
      N.D3, null, N.D3, null,
      N.F3, null, N.D3, null,
      N.Bb2, null, N.A2, null,
      N.D3, null, N.A2, null,
    ],
    pluckedStrings: [
      null, null, null, null,
      null, null, null, null,
    ],
    chendaSoft: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    chendaMuted: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0],
    chendaCrack: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    woodPerc: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    cymbal: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    subtleTick: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
    birdAmbience: false,
  },

  // Urgent Investigation (<= 10s) — tighter suspense & faster ticking
  INVESTIGATION_URGENT: {
    stepMs: 145,
    swing: 0,
    leadVoice: 'pizzicato',
    melody: [
      st(N.D4), null, st(N.F4), null,
      st(N.A4), null, st(N.Bb4), null,
      st(N.A4), null, st(N.G4), null,
      st(N.F4), null, st(N.E4), null,
    ],
    bass: [
      N.D3, null, N.A2, null,
      N.D3, null, N.A2, null,
      N.Bb2, null, N.A2, null,
      N.G2, null, N.A2, null,
    ],
    pluckedStrings: [null, null, null, null],
    chendaSoft: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    chendaMuted: [1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0],
    chendaCrack: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    woodPerc: [0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0],
    cymbal: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    subtleTick: [1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1],
    birdAmbience: false,
  },

  // 4. Wrong Guess – Comedy
  // Short funny trombone, comic percussion, playful descending flute
  TRANSFER: {
    stepMs: 225,
    swing: 0.16,
    leadVoice: 'trombone',
    melody: [
      { freq: N.G3, slideFrom: N.Ab3 }, null, { freq: N.Fs3, slideFrom: N.G3 }, null,
      { freq: N.F3, slideFrom: N.Fs3 }, null, { freq: N.E3, slideFrom: N.F3 }, null,
      // Playful descending flute answer handled via pluckedStrings/flute layer
      null, null, null, null,
      null, null, null, null,
      { freq: N.Bb3, slideFrom: N.B3 }, null, { freq: N.A3, slideFrom: N.Bb3 }, null,
      { freq: N.Ab3, slideFrom: N.A3 }, null, { freq: N.G3, slideFrom: N.Ab3 }, null,
      null, null, null, null,
      null, null, null, null,
    ],
    bass: [
      N.C3, null, null, null,
      N.G2, null, null, null,
      N.C3, null, null, null,
      N.G2, null, null, null,
    ],
    // Playful descending flute phrases in the alternating bars
    pluckedStrings: [
      null, null, null, null,
      null, null, null, null,
      N.G5, N.F5, N.E5, N.D5,
      N.C5, null, null, null,
      null, null, null, null,
      null, null, null, null,
      N.E5, N.D5, N.C5, N.A4,
      N.G4, null, null, null,
    ],
    chendaSoft: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
    chendaMuted: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    chendaCrack: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    woodPerc: [0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 1, 0, 0, 1, 0, 1],
    cymbal: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    subtleTick: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    birdAmbience: false,
  },

  // 5. Victory – Celebration (Police Victory)
  // Energetic chenda-inspired rhythm, flute melody, cymbal accents, village festival!
  POLICE_VICTORY: {
    stepMs: 175,
    swing: 0.1,
    leadVoice: 'flute',
    melody: [
      N.C5, N.D5, N.E5, N.G5,
      N.A5, null, N.G5, null,
      N.E5, N.G5, N.A5, N.G5,
      N.E5, N.D5, N.C5, null,
      N.D5, N.E5, N.G5, N.A5,
      N.G5, null, N.E5, null,
      N.G5, N.E5, N.D5, N.E5,
      N.C5, null, null, null,
    ],
    bass: [
      N.C3, null, N.G2, null,
      N.C3, null, N.G2, null,
      N.F2, null, N.C3, null,
      N.G2, null, N.C3, null,
      N.G2, null, N.B2, null,
      N.C3, null, N.E3, null,
      N.G2, null, N.B2, null,
      N.C3, null, N.G2, null,
    ],
    pluckedStrings: [
      N.E4, null, N.G4, null,
      N.C5, null, N.G4, null,
    ],
    chendaSoft: [1, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0],
    chendaMuted: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    chendaCrack: [0, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1],
    woodPerc: [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
    cymbal: [1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 1],
    subtleTick: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    birdAmbience: false,
  },

  // 5b. Victory – Celebration (Kallan Escape Festival)
  // Energetic chenda-inspired rhythm, playful flute melody, cymbal accents
  KALLAN_VICTORY: {
    stepMs: 185,
    swing: 0.14,
    leadVoice: 'flute',
    melody: [
      N.D5, null, N.F5, N.G5,
      N.A5, N.G5, N.F5, N.D5,
      N.C5, N.D5, N.F5, null,
      N.G5, N.F5, N.D5, null,
      N.A4, N.C5, N.D5, N.F5,
      N.G5, null, N.F5, N.D5,
      N.C5, N.D5, N.E5, N.C5,
      N.D5, null, null, null,
    ],
    bass: [
      N.D3, null, N.A2, null,
      N.D3, null, N.C3, null,
      N.G2, null, N.A2, null,
      N.D3, null, N.A2, null,
    ],
    pluckedStrings: [
      N.F4, null, N.A4, null,
      N.D5, null, N.A4, null,
    ],
    chendaSoft: [1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 1, 0, 0],
    chendaMuted: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    chendaCrack: [0, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 1],
    woodPerc: [0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0],
    cymbal: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1, 1],
    subtleTick: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    birdAmbience: false,
  },

  // Scoreboard breather — warm village afternoon reprise
  SCOREBOARD: {
    stepMs: 245,
    swing: 0.12,
    leadVoice: 'flute',
    melody: [
      N.E5, null, N.D5, N.C5,
      N.A4, null, N.G4, null,
      N.C5, N.D5, N.E5, null,
      N.D5, null, N.C5, null,
    ],
    bass: [
      N.C3, null, null, null,
      N.G2, null, null, null,
      N.F2, null, null, null,
      N.G2, null, N.C3, null,
    ],
    pluckedStrings: [
      null, null, N.G4, null,
      null, null, N.E4, null,
    ],
    chendaSoft: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0],
    chendaMuted: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    chendaCrack: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    woodPerc: [0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0],
    cymbal: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
    subtleTick: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    birdAmbience: true,
  },
};

class SoundEngine {
  private ctx: AudioContext | null = null;
  private musicBus: GainNode | null = null;
  private reverbSend: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private schedulerTimer: number | null = null;
  private birdTimer: number | null = null;
  private nextNoteTime = 0;
  private musicStep = 0;
  private currentMood: BgmMood = 'MENU';
  private unlocked = false;
  private musicAllowed = false;
  private introAborted = false;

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

  public isSuspended(): boolean {
    return !this.ctx || this.ctx.state === 'suspended';
  }

  public setMusicAllowed(allowed: boolean) {
    this.musicAllowed = allowed;
    if (!allowed) {
      this.stopMusicLoop();
    } else if (
      this.ctx &&
      this.unlocked &&
      this.settings.musicEnabled &&
      this.settings.musicVolume > 0 &&
      this.schedulerTimer === null
    ) {
      this.restartMusicLoop();
    }
  }

  public setMood(mood: BgmMood) {
    if (this.currentMood === mood && this.schedulerTimer !== null) return;
    this.currentMood = mood;
    this.musicStep = 0;

    if (
      this.musicAllowed &&
      this.ctx &&
      this.settings.musicEnabled &&
      this.settings.musicVolume > 0
    ) {
      this.restartMusicLoop();
    }
  }

  public updateSettings(next: GameSettings) {
    const prevMusicActive = this.settings.musicEnabled && this.settings.musicVolume > 0;
    this.settings = { ...next };
    const shouldPlayMusic = this.settings.musicEnabled && this.settings.musicVolume > 0;

    this.syncBusVolumes();

    if (!shouldPlayMusic || !this.musicAllowed) {
      this.stopMusicLoop();
    } else if (this.ctx && (!prevMusicActive || this.schedulerTimer === null)) {
      this.restartMusicLoop();
    }
  }

  private syncBusVolumes() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (this.musicBus) {
      const mVol = this.settings.musicEnabled ? this.settings.musicVolume / 100 : 0;
      this.musicBus.gain.setTargetAtTime(mVol, now, 0.05);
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

      this.reverbSend = this.createVillageAmbience(this.ctx, this.musicBus);

      this.sfxBus = this.ctx.createGain();
      this.sfxBus.connect(this.ctx.destination);

      this.createNoiseBuffer();
      this.syncBusVolumes();
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    if (
      this.musicAllowed &&
      this.unlocked &&
      this.settings.musicEnabled &&
      this.settings.musicVolume > 0 &&
      this.schedulerTimer === null
    ) {
      this.restartMusicLoop();
    }

    return this.ctx;
  }

  private createVillageAmbience(ctx: AudioContext, dest: AudioNode): GainNode {
    const send = ctx.createGain();
    send.gain.value = 0.22;

    const d1 = ctx.createDelay(0.5);
    d1.delayTime.value = 0.072;
    const d2 = ctx.createDelay(0.5);
    d2.delayTime.value = 0.118;

    const fb1 = ctx.createGain();
    fb1.gain.value = 0.24;
    const fb2 = ctx.createGain();
    fb2.gain.value = 0.2;

    const damp = ctx.createBiquadFilter();
    damp.type = 'lowpass';
    damp.frequency.value = 1750;

    send.connect(d1);
    send.connect(d2);
    d1.connect(fb1);
    fb1.connect(d2);
    d2.connect(fb2);
    fb2.connect(d1);

    d1.connect(damp);
    d2.connect(damp);
    damp.connect(dest);

    return send;
  }

  private createNoiseBuffer() {
    if (!this.ctx) return;
    const sampleRate = this.ctx.sampleRate;
    const length = Math.floor(sampleRate * 0.3);
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
  }

  private routeMusic(node: AudioNode, wet = true) {
    if (!this.musicBus) return;
    node.connect(this.musicBus);
    if (wet && this.reverbSend) {
      node.connect(this.reverbSend);
    }
  }

  private restartMusicLoop() {
    this.stopMusicLoop();
    if (
      !this.musicAllowed ||
      !this.ctx ||
      !this.settings.musicEnabled ||
      this.settings.musicVolume <= 0
    ) {
      return;
    }

    this.nextNoteTime = this.ctx.currentTime + 0.04;
    const scheduleAheadTime = 0.14;
    const lookaheadMs = 30;

    const scheduler = () => {
      if (
        !this.ctx ||
        this.ctx.state !== 'running' ||
        !this.settings.musicEnabled ||
        this.settings.musicVolume <= 0
      ) {
        return;
      }

      while (this.nextNoteTime < this.ctx.currentTime + scheduleAheadTime) {
        const theme = THEMES[this.currentMood];
        const stepSec = theme.stepMs / 1000;
        const swingOffset = this.musicStep % 2 === 1 ? stepSec * theme.swing : 0;
        this.scheduleStep(theme, this.musicStep, this.nextNoteTime + swingOffset);
        this.nextNoteTime += stepSec;
        this.musicStep++;
      }
    };

    scheduler();
    this.schedulerTimer = window.setInterval(scheduler, lookaheadMs);

    // Gentle bird chirps for Main Menu / Scoreboard village ambience
    if (THEMES[this.currentMood].birdAmbience) {
      this.birdTimer = window.setInterval(() => {
        if (
          this.ctx &&
          this.ctx.state === 'running' &&
          this.settings.musicEnabled &&
          this.settings.musicVolume > 0 &&
          THEMES[this.currentMood].birdAmbience
        ) {
          this.playVillageBirdChirp();
        }
      }, 2600);
    }
  }

  private scheduleStep(theme: SituationTheme, step: number, time: number) {
    const stepSec = theme.stepMs / 1000;
    const melCell = theme.melody[step % theme.melody.length];
    const bassNote = theme.bass[step % theme.bass.length];
    const pluckNote = theme.pluckedStrings[step % theme.pluckedStrings.length];
    const percIdx = step % 16;

    if (melCell) {
      const note: NoteStep = typeof melCell === 'number' ? { freq: melCell } : melCell;
      const dur = note.staccato ? stepSec * 0.65 : stepSec * 1.45;
      if (theme.leadVoice === 'flute') {
        this.playCheerfulFlute(note.freq, note.slideFrom, dur, 0.095, time);
      } else if (theme.leadVoice === 'pizzicato') {
        this.playPizzicato(note.freq, note.slideFrom, dur, 0.1, time);
      } else if (theme.leadVoice === 'trombone') {
        this.playFunnyTrombone(note.freq, note.slideFrom, dur * 1.15, 0.085, time);
      }
    }

    if (bassNote) {
      this.playRepeatingBass(bassNote, stepSec * 1.5, 0.11, time);
    }

    if (pluckNote) {
      // In TRANSFER comedy mode, play the playful descending flute on the alternating bars
      if (this.currentMood === 'TRANSFER') {
        this.playCheerfulFlute(pluckNote, pluckNote * 1.06, stepSec * 0.9, 0.075, time);
      } else {
        this.playPizzicato(pluckNote, undefined, stepSec * 0.9, 0.045, time);
      }
    }

    if (theme.chendaSoft[percIdx]) {
      this.playSoftChenda(0.095, time);
    }
    if (theme.chendaMuted[percIdx]) {
      this.playMutedChenda(0.11, time);
    }
    if (theme.chendaCrack[percIdx]) {
      this.playChendaCrack(0.06, time);
    }
    if (theme.woodPerc[percIdx]) {
      this.playWoodPerc(percIdx % 4 === 3 ? 920 : 720, 0.05, time);
    }
    if (theme.cymbal[percIdx]) {
      this.playCymbalAccent(0.032, time);
    }
    if (theme.subtleTick[percIdx]) {
      this.playSubtleTick(0.025, time);
    }
  }

  private stopMusicLoop() {
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.birdTimer !== null) {
      window.clearInterval(this.birdTimer);
      this.birdTimer = null;
    }
  }

  // --- Instruments & Ambience ---

  /** Cheerful bamboo/village flute with warm breath & gentle vibrato */
  private playCheerfulFlute(
    freq: number,
    slideFrom: number | undefined,
    duration: number,
    level: number,
    time: number
  ) {
    if (!this.ctx || !this.musicBus) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(slideFrom ?? freq * 0.985, time);
    osc.frequency.exponentialRampToValueAtTime(freq, time + 0.04);

    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.setValueAtTime(5.0, time);
    lfoGain.gain.setValueAtTime(freq * 0.007, time);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    const overtone = this.ctx.createOscillator();
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, time);
    const oGain = this.ctx.createGain();
    oGain.gain.setValueAtTime(0.1, time);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(level, time + 0.045);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(env);
    overtone.connect(oGain);
    oGain.connect(env);
    this.routeMusic(env, true);

    osc.start(time);
    overtone.start(time);
    lfo.start(time);
    osc.stop(time + duration + 0.04);
    overtone.stop(time + duration + 0.04);
    lfo.stop(time + duration + 0.04);
  }

  /** Soft plucked strings / pizzicato for Sneaky Mystery */
  private playPizzicato(
    freq: number,
    slideFrom: number | undefined,
    duration: number,
    level: number,
    time: number
  ) {
    if (!this.ctx || !this.musicBus) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(slideFrom ?? freq, time);
    if (slideFrom) {
      osc.frequency.exponentialRampToValueAtTime(freq, time + 0.04);
    }

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 4.2, time);
    filter.frequency.exponentialRampToValueAtTime(Math.max(240, freq * 1.15), time + duration);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(level, time + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, time + Math.min(0.22, duration));

    osc.connect(filter);
    filter.connect(env);
    this.routeMusic(env, true);

    osc.start(time);
    osc.stop(time + 0.25);
  }

  /** Short funny brass trombone slide for Wrong Guess comedy */
  private playFunnyTrombone(
    freq: number,
    slideFrom: number | undefined,
    duration: number,
    level: number,
    time: number
  ) {
    if (!this.ctx || !this.musicBus) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(slideFrom ?? freq * 1.07, time);
    osc.frequency.exponentialRampToValueAtTime(freq, time + duration * 0.65);

    const brassFilter = this.ctx.createBiquadFilter();
    brassFilter.type = 'lowpass';
    brassFilter.Q.setValueAtTime(2.8, time);
    brassFilter.frequency.setValueAtTime(850, time);
    brassFilter.frequency.exponentialRampToValueAtTime(320, time + duration);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(level, time + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(brassFilter);
    brassFilter.connect(env);
    this.routeMusic(env, true);

    osc.start(time);
    osc.stop(time + duration + 0.03);
  }

  /** Repeating low bass pattern */
  private playRepeatingBass(freq: number, duration: number, level: number, time: number) {
    if (!this.ctx || !this.musicBus) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(level, time + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(env);
    this.routeMusic(env, false);

    osc.start(time);
    osc.stop(time + duration + 0.03);
  }

  /** Soft Chenda beat for Village Life & Celebration */
  private playSoftChenda(level: number, time: number) {
    if (!this.ctx || !this.musicBus) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(160, time);
    osc.frequency.exponentialRampToValueAtTime(66, time + 0.13);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(level, time + 0.007);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.18);

    osc.connect(env);
    this.routeMusic(env, false);
    osc.start(time);
    osc.stop(time + 0.2);
  }

  /** Muted low Chenda beat for Suspense */
  private playMutedChenda(level: number, time: number) {
    if (!this.ctx || !this.musicBus) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, time);
    osc.frequency.exponentialRampToValueAtTime(54, time + 0.09);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(240, time);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(level, time + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.13);

    osc.connect(lp);
    lp.connect(env);
    this.routeMusic(env, false);
    osc.start(time);
    osc.stop(time + 0.15);
  }

  /** Energetic Chenda crack for Celebration */
  private playChendaCrack(level: number, time: number) {
    if (!this.ctx || !this.musicBus || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1500, time);
    bp.Q.setValueAtTime(2.0, time);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(level, time + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.08);

    src.connect(bp);
    bp.connect(env);
    this.routeMusic(env, true);
    src.start(time);
    src.stop(time + 0.09);
  }

  /** Small wooden percussion */
  private playWoodPerc(freq: number, level: number, time: number) {
    if (!this.ctx || !this.musicBus) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.85, time + 0.038);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(level, time + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);

    osc.connect(env);
    this.routeMusic(env, true);
    osc.start(time);
    osc.stop(time + 0.06);
  }

  /** Cymbal / Elathalam accents for Festival Celebration */
  private playCymbalAccent(level: number, time: number) {
    if (!this.ctx || !this.musicBus) return;
    [2480, 3710].forEach((f, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, time);
      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, time);
      env.gain.exponentialRampToValueAtTime(level * (i === 0 ? 1 : 0.55), time + 0.004);
      env.gain.exponentialRampToValueAtTime(0.0001, time + 0.16);
      osc.connect(env);
      this.routeMusic(env, true);
      osc.start(time);
      osc.stop(time + 0.18);
    });
  }

  /** Subtle ticking sound for Police Investigation Suspense */
  private playSubtleTick(level: number, time: number) {
    if (!this.ctx || !this.musicBus) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1250, time);
    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(level, time + 0.002);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.025);
    osc.connect(env);
    this.routeMusic(env, false);
    osc.start(time);
    osc.stop(time + 0.035);
  }

  /** Gentle village bird chirps for Main Menu ambience */
  private playVillageBirdChirp() {
    if (!this.ctx || !this.musicBus) return;
    const now = this.ctx.currentTime + 0.05;
    const chirps = Math.random() > 0.4 ? 2 : 1;
    for (let i = 0; i < chirps; i++) {
      const t = now + i * 0.14;
      const base = 2200 + Math.random() * 500;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base, t);
      osc.frequency.exponentialRampToValueAtTime(base * 1.28, t + 0.045);
      osc.frequency.exponentialRampToValueAtTime(base * 0.92, t + 0.09);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, t);
      env.gain.exponentialRampToValueAtTime(0.018, t + 0.018);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);

      osc.connect(env);
      this.routeMusic(env, true);
      osc.start(t);
      osc.stop(t + 0.11);
    }
  }

  // --- Sound Effects (SFX Bus) ---

  private playSfxTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'triangle',
    gainLevel = 0.15,
    delay = 0,
    endFreq?: number
  ) {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxBus) return;
    if (!this.settings.sfxEnabled || this.settings.sfxVolume <= 0) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.001, gainLevel), now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.sfxBus);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public stopMusic() {
    this.stopMusicLoop();
  }

  public cancelIntro() {
    this.introAborted = true;
  }

  /** Apple-style cinematic studio intro (Shimmer Swell + Maj9 Pad + Resolution Hit) */
  public async playCinematicIntro(): Promise<boolean> {
    this.introAborted = false;
    const ctx = this.ensureContext();
    if (!ctx || !this.musicBus) return false;
    if (!this.settings.musicEnabled || this.settings.musicVolume <= 0) return true;

    if (ctx.state === 'suspended') {
      try {
        await Promise.race([
          ctx.resume(),
          new Promise<void>((resolve) => window.setTimeout(resolve, 120)),
        ]);
      } catch {
        return false;
      }
    }
    if (this.introAborted || ctx.state !== 'running') return false;

    const now = ctx.currentTime;

    // 1. Airy Shimmer Swell (bandpass noise sweep 800Hz -> 3800Hz)
    if (this.noiseBuffer) {
      const shimmer = ctx.createBufferSource();
      shimmer.buffer = this.noiseBuffer;
      shimmer.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(800, now);
      bp.frequency.exponentialRampToValueAtTime(3800, now + 1.6);
      bp.Q.setValueAtTime(3.8, now);

      const sEnv = ctx.createGain();
      sEnv.gain.setValueAtTime(0.0001, now);
      sEnv.gain.linearRampToValueAtTime(0.045, now + 1.1);
      sEnv.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);

      shimmer.connect(bp);
      bp.connect(sEnv);
      this.routeMusic(sEnv, true);
      shimmer.start(now);
      shimmer.stop(now + 2.2);
    }

    // 2. Lush Maj9 Warm Pad Swell (C#m9 / Emaj9 voicing)
    const chordFreqs = [138.59, 277.18, 415.3, 493.88, 622.25];
    chordFreqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1200, now);
      lp.frequency.exponentialRampToValueAtTime(4200, now + 1.6);

      const start = now + 0.15 + idx * 0.06;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, start);
      env.gain.linearRampToValueAtTime(idx === 0 ? 0.08 : 0.052, start + 0.85);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 3.15);

      osc.connect(lp);
      lp.connect(env);
      this.routeMusic(env, true);
      osc.start(start);
      osc.stop(now + 3.25);
    });

    // 3. Clean Resolution Sub-Drop & Crystal Bell at 1.45s
    const hitOsc = ctx.createOscillator();
    hitOsc.type = 'triangle';
    hitOsc.frequency.setValueAtTime(138.59, now + 1.45);
    hitOsc.frequency.exponentialRampToValueAtTime(69.3, now + 2.35);

    const hitEnv = ctx.createGain();
    hitEnv.gain.setValueAtTime(0.0001, now + 1.45);
    hitEnv.gain.linearRampToValueAtTime(0.16, now + 1.48);
    hitEnv.gain.exponentialRampToValueAtTime(0.0001, now + 2.75);

    hitOsc.connect(hitEnv);
    this.routeMusic(hitEnv, true);
    hitOsc.start(now + 1.45);
    hitOsc.stop(now + 2.85);

    const bell = ctx.createOscillator();
    bell.type = 'sine';
    bell.frequency.setValueAtTime(1244.51, now + 1.48);
    const bellEnv = ctx.createGain();
    bellEnv.gain.setValueAtTime(0.0001, now + 1.48);
    bellEnv.gain.linearRampToValueAtTime(0.04, now + 1.5);
    bellEnv.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
    bell.connect(bellEnv);
    this.routeMusic(bellEnv, true);
    bell.start(now + 1.48);
    bell.stop(now + 2.9);
    return true;
  }

  private vibrate(pattern: number | number[]) {
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(pattern);
      }
    } catch {
      // Ignore on unsupported browsers
    }
  }

  /** Button press: Soft wooden click */
  public playTap() {
    this.unlocked = true;
    this.vibrate(10);
    this.playSfxTone(520, 0.042, 'sine', 0.11, 0, 290);
  }

  /** Add player: Pop */
  public playAddPlayer() {
    this.unlocked = true;
    this.vibrate(14);
    this.playSfxTone(320, 0.075, 'sine', 0.15, 0, 740);
  }

  /** Remove player: Quick wooden tap */
  public playRemovePlayer() {
    this.unlocked = true;
    this.vibrate(12);
    this.playSfxTone(440, 0.05, 'triangle', 0.13, 0, 220);
  }

  /** Card swipe: Paper sliding */
  public playPaperRustle() {
    this.unlocked = true;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxBus || !this.noiseBuffer) return;
    if (!this.settings.sfxEnabled || this.settings.sfxVolume <= 0) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1400, now);
    bp.frequency.exponentialRampToValueAtTime(2400, now + 0.13);
    bp.Q.setValueAtTime(1.3, now);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.075, now + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);

    src.connect(bp);
    bp.connect(env);
    env.connect(this.sfxBus);
    src.start(now);
    src.stop(now + 0.17);
  }

  /** Reveal role: Dramatic short sting */
  public playCardPeek() {
    this.unlocked = true;
    this.vibrate([18, 25, 24]);
    this.playSfxTone(261.63, 0.22, 'triangle', 0.13, 0);
    this.playSfxTone(392.0, 0.22, 'triangle', 0.12, 0.02);
    this.playSfxTone(523.25, 0.26, 'sawtooth', 0.06, 0.04);
  }

  /** Next player: Card flip */
  public playNextPlayer() {
    this.unlocked = true;
    this.vibrate(12);
    this.playPaperRustle();
    this.playSfxTone(680, 0.045, 'triangle', 0.11, 0.06, 420);
  }

  /** Player selection: Cartoon pop */
  public playPlayerSelect() {
    this.unlocked = true;
    this.vibrate(18);
    this.playSfxTone(390, 0.06, 'sine', 0.14, 0, 780);
    this.playSfxTone(780, 0.05, 'triangle', 0.1, 0.05, 920);
  }

  /** Wrong guess: Comical boing */
  public playWrongGuess() {
    this.unlocked = true;
    this.vibrate([45, 35, 70]);
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxBus) return;
    if (!this.settings.sfxEnabled || this.settings.sfxVolume <= 0) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(165, now + 0.22);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.34);

    // Rubber spring wobble
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(18, now);
    lfoGain.gain.setValueAtTime(28, now);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.18, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

    osc.connect(env);
    env.connect(this.sfxBus);
    osc.start(now);
    lfo.start(now);
    osc.stop(now + 0.44);
    lfo.stop(now + 0.44);
  }

  /** Timer warning: Clock ticking */
  public playTick(urgent = false) {
    if (urgent) {
      this.vibrate(12);
      this.playSfxTone(1180, 0.045, 'triangle', 0.11, 0, 820);
    } else {
      this.playSfxTone(880, 0.03, 'sine', 0.045, 0, 640);
    }
  }

  /** Police transfer: Short drum roll */
  public playPoliceTransfer() {
    this.unlocked = true;
    this.vibrate([20, 25, 20, 25, 45]);
    const hits = [0, 0.065, 0.125, 0.18, 0.23, 0.28];
    hits.forEach((delay, idx) => {
      const isLast = idx === hits.length - 1;
      this.playSfxTone(
        isLast ? 185 : 150 + idx * 8,
        isLast ? 0.16 : 0.06,
        'triangle',
        isLast ? 0.18 : 0.11,
        delay,
        isLast ? 78 : 95
      );
    });
  }

  /** Kallan caught: Dramatic chenda hit */
  public playPoliceVictory() {
    this.unlocked = true;
    this.vibrate([50, 30, 85]);
    this.playSfxTone(195, 0.28, 'triangle', 0.22, 0, 62);
    this.playSfxTone(1450, 0.09, 'square', 0.06, 0.01, 680);
    this.playSfxTone(523.25, 0.22, 'triangle', 0.14, 0.12);
    this.playSfxTone(783.99, 0.34, 'triangle', 0.15, 0.22);
  }

  /** Kallan escapes: Sneaky laughter */
  public playKallanVictory() {
    this.unlocked = true;
    this.vibrate([25, 40, 25, 40, 40]);
    const notes = [
      { f: 523.25, e: 440, d: 0 },
      { f: 493.88, e: 415, d: 0.11 },
      { f: 440.0, e: 370, d: 0.22 },
      { f: 392.0, e: 330, d: 0.33 },
      { f: 587.33, e: 494, d: 0.45 },
    ];
    notes.forEach((n) => {
      this.playSfxTone(n.f, 0.095, 'triangle', 0.14, n.d, n.e);
    });
  }

  /** Final victory: Festival percussion */
  public playFinalVictory() {
    this.unlocked = true;
    this.vibrate([40, 30, 40, 30, 95]);
    this.playSfxTone(185, 0.22, 'triangle', 0.2, 0, 65);
    this.playSfxTone(185, 0.18, 'triangle', 0.18, 0.14, 65);
    this.playSfxTone(210, 0.24, 'triangle', 0.21, 0.28, 70);
    this.playSfxTone(2480, 0.25, 'sine', 0.09, 0.28);
    this.playSfxTone(3710, 0.25, 'sine', 0.06, 0.28);
    this.playSfxTone(523.25, 0.14, 'triangle', 0.15, 0.42);
    this.playSfxTone(659.25, 0.14, 'triangle', 0.15, 0.52);
    this.playSfxTone(1046.5, 0.38, 'triangle', 0.18, 0.62);
  }
}

export const soundEngine = new SoundEngine();
