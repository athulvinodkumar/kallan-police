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

type LeadInstrument = 'marimba' | 'pizzicato' | 'clarinet';

interface CartoonNote {
  freq: number;
  slideFrom?: number;
  staccato?: boolean;
}

type NoteCell = number | CartoonNote | null;

interface CartoonTrack {
  stepMs: number;
  swing: number; // 0 to 0.35 (delays odd 16th/8th steps for bouncy cartoon swing)
  leadInstrument: LeadInstrument;
  lead: NoteCell[];
  bass: (number | null)[];
  chords: (number[] | null)[];
  // 16-step cartoon rhythm loop
  kick: number[];
  snare: number[];
  woodblock: number[];
  hihat: number[];
}

const N = {
  F2: 87.31,
  G2: 98.0,
  Ab2: 103.83,
  A2: 110.0,
  Bb2: 116.54,
  B2: 123.47,
  C3: 130.81,
  Db3: 138.59,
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
  C6: 1046.5,
};

const s = (freq: number, slideFrom?: number): CartoonNote => ({
  freq,
  slideFrom,
  staccato: true,
});

const TRACKS: Record<BgmMood, CartoonTrack> = {
  // Sunny, bouncy cozy-village marimba + oom-pah tuba
  MENU: {
    stepMs: 210,
    swing: 0.16,
    leadInstrument: 'marimba',
    lead: [
      N.C5, null, N.E5, N.G5,
      N.E5, null, N.C5, N.D5,
      N.E5, N.G5, N.A5, N.G5,
      N.E5, null, N.D5, null,
      N.F5, null, N.D5, N.B4,
      N.C5, null, N.E5, N.G5,
      N.A5, N.G5, N.E5, N.D5,
      N.C5, null, null, null,
    ],
    bass: [
      N.C3, null, null, null,
      N.G2, null, null, null,
      N.C3, null, null, null,
      N.G2, null, N.B2, null,
      N.F3, null, null, null,
      N.C3, null, null, null,
      N.G2, null, N.B2, null,
      N.C3, null, N.G2, null,
    ],
    chords: [
      null, null, [N.E4, N.G4], null,
      null, null, [N.E4, N.G4], null,
      null, null, [N.E4, N.G4], null,
      null, null, [N.D4, N.G4], null,
      null, null, [N.F4, N.A4], null,
      null, null, [N.E4, N.G4], null,
      null, null, [N.D4, N.G4], null,
      null, null, [N.E4, N.G4], null,
    ],
    kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
    snare: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
    woodblock: [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0],
    hihat: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1],
  },

  // Cheeky cartoon tiptoeing pizzicato while passing the phone
  REVEAL: {
    stepMs: 255,
    swing: 0.22,
    leadInstrument: 'pizzicato',
    lead: [
      s(N.C4), null, s(N.Eb4), null,
      s(N.Fs4), null, s(N.G4), null,
      s(N.Ab4), null, s(N.G4), null,
      s(N.Fs4), null, s(N.Eb4), null,
      s(N.C4), null, s(N.D4), null,
      s(N.Eb4), null, s(N.G4), null,
      s(N.B4, N.Bb4), null, s(N.G4), null,
      s(N.C5), null, null, null,
    ],
    bass: [
      N.C3, null, null, null,
      N.G2, null, null, null,
      N.C3, null, null, null,
      N.G2, null, null, null,
      N.Ab2, null, null, null,
      N.G2, null, null, null,
      N.G2, null, N.B2, null,
      N.C3, null, null, null,
    ],
    chords: [
      null, null, null, null,
      null, null, null, null,
      null, null, null, null,
      null, null, null, null,
    ],
    kick: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
    snare: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    woodblock: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 1],
    hihat: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
  },

  // Playful cartoon detective mystery groove
  INVESTIGATION: {
    stepMs: 185,
    swing: 0.2,
    leadInstrument: 'clarinet',
    lead: [
      N.D4, null, s(N.F4), N.A4,
      s(N.Bb4, N.A4), null, s(N.A4), null,
      N.G4, null, s(N.F4), N.E4,
      N.D4, null, s(N.A3), null,
      N.D4, N.E4, N.F4, N.A4,
      N.C5, null, s(N.Bb4), N.A4,
      N.G4, N.F4, N.E4, s(N.Db4),
      N.D4, null, null, null,
    ],
    bass: [
      N.D3, null, N.F3, null,
      N.A3, null, N.F3, null,
      N.G3, null, N.Bb3, null,
      N.A3, null, N.E3, null,
      N.D3, null, N.F3, null,
      N.A3, null, N.G3, null,
      N.E3, null, N.A2, null,
      N.D3, null, N.A2, null,
    ],
    chords: [
      null, null, [N.F4, N.A4], null,
      null, null, [N.F4, N.A4], null,
      null, null, [N.G4, N.Bb4], null,
      null, null, [N.E4, N.A4], null,
      null, null, [N.F4, N.A4], null,
      null, null, [N.G4, N.Bb4], null,
      null, null, [N.E4, N.G4], null,
      null, null, [N.F4, N.A4], null,
    ],
    kick: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0],
    snare: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 1],
    woodblock: [0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0],
    hihat: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1],
  },

  // Frantic cartoon chase scramble when timer <= 10s
  INVESTIGATION_URGENT: {
    stepMs: 132,
    swing: 0.1,
    leadInstrument: 'clarinet',
    lead: [
      N.D5, N.Db5, N.D5, N.F5,
      N.E5, N.Eb5, N.E5, N.G5,
      N.F5, N.E5, N.D5, N.C5,
      N.Bb4, N.A4, N.G4, N.E4,
    ],
    bass: [
      N.D3, null, N.A2, null,
      N.D3, null, N.A2, null,
      N.G2, null, N.Bb2, null,
      N.A2, null, N.A2, N.Db3,
    ],
    chords: [
      [N.F4, N.A4], null, [N.F4, N.A4], null,
      [N.G4, N.Bb4], null, [N.G4, N.Bb4], null,
      [N.F4, N.A4], null, [N.F4, N.A4], null,
      [N.E4, N.G4], null, [N.E4, N.G4], null,
    ],
    kick: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0],
    snare: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 1],
    woodblock: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0],
    hihat: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  },

  // Goofy "Uh-Oh! Wrong Guy!" cartoon plot-twist groove
  TRANSFER: {
    stepMs: 215,
    swing: 0.18,
    leadInstrument: 'clarinet',
    lead: [
      { freq: N.G4, slideFrom: N.Ab4 }, null, s(N.E4), null,
      { freq: N.Eb4, slideFrom: N.E4 }, null, s(N.C4), null,
      N.D4, N.Eb4, N.E4, N.G4,
      { freq: N.C5, slideFrom: N.B4 }, null, null, null,
      { freq: N.Ab4, slideFrom: N.A4 }, null, N.G4, null,
      { freq: N.F4, slideFrom: N.Fs4 }, null, N.Eb4, null,
      N.D4, null, N.G4, null,
      N.C4, null, null, null,
    ],
    bass: [
      N.C3, null, null, null,
      N.G2, null, null, null,
      N.F2, null, N.G2, null,
      N.C3, null, null, null,
      N.Ab2, null, null, null,
      N.G2, null, null, null,
      N.G2, null, N.B2, null,
      N.C3, null, null, null,
    ],
    chords: [
      null, null, [N.E4, N.G4], null,
      null, null, [N.Eb4, N.G4], null,
      null, null, [N.F4, N.A4], null,
      null, null, [N.E4, N.G4], null,
    ],
    kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0],
    snare: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 1],
    woodblock: [0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0],
    hihat: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
  },

  // Upbeat celebratory cartoon hero fanfare
  POLICE_VICTORY: {
    stepMs: 170,
    swing: 0.14,
    leadInstrument: 'marimba',
    lead: [
      N.C5, N.E5, N.G5, null,
      N.C6, null, N.G5, null,
      N.A5, N.G5, N.F5, N.E5,
      N.D5, N.E5, N.G5, null,
      N.C5, N.E5, N.G5, N.A5,
      N.G5, null, N.E5, null,
      N.D5, N.E5, N.F5, N.G5,
      N.C5, null, null, null,
    ],
    bass: [
      N.C3, null, N.G2, null,
      N.C3, null, N.E3, null,
      N.F3, null, N.C3, null,
      N.G2, null, N.B2, null,
      N.C3, null, N.G2, null,
      N.C3, null, N.E3, null,
      N.G2, null, N.B2, null,
      N.C3, null, N.G2, null,
    ],
    chords: [
      [N.E4, N.G4], null, [N.E4, N.G4], null,
      [N.E4, N.G4], null, [N.E4, N.G4], null,
      [N.F4, N.A4], null, [N.E4, N.G4], null,
      [N.D4, N.G4], null, [N.D4, N.G4], null,
    ],
    kick: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 0, 0],
    snare: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 1],
    woodblock: [1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0],
    hihat: [1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1],
  },

  // Cheeky mischievous cartoon villain escape groove
  KALLAN_VICTORY: {
    stepMs: 195,
    swing: 0.2,
    leadInstrument: 'pizzicato',
    lead: [
      s(N.D4), null, s(N.F4), s(N.A4),
      s(N.C5, N.B4), null, s(N.A4), null,
      s(N.G4), s(N.F4), s(N.E4), s(N.D4),
      s(N.C4), null, s(N.A3), null,
      s(N.D4), s(N.F4), s(N.A4), s(N.C5),
      s(N.D5, N.Db5), null, s(N.A4), null,
      s(N.G4), s(N.E4), s(N.Db4), s(N.E4),
      s(N.D4), null, null, null,
    ],
    bass: [
      N.D3, null, null, N.A2,
      N.D3, null, N.C3, null,
      N.G2, null, N.Bb2, null,
      N.A2, null, N.E3, null,
      N.D3, null, N.F3, null,
      N.Bb2, null, N.A2, null,
      N.G2, null, N.A2, null,
      N.D3, null, null, null,
    ],
    chords: [
      null, null, [N.F4, N.A4], null,
      null, null, [N.E4, N.G4], null,
      null, null, [N.D4, N.G4], null,
      null, null, [N.E4, N.A4], null,
    ],
    kick: [1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0],
    snare: [0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 0],
    woodblock: [0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1],
    hihat: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
  },

  // Light, bouncy cozy scoreboard breather
  SCOREBOARD: {
    stepMs: 215,
    swing: 0.16,
    leadInstrument: 'marimba',
    lead: [
      N.G4, null, N.A4, N.C5,
      N.E5, null, N.D5, N.C5,
      N.A4, N.G4, N.E4, null,
      N.D4, N.E4, N.G4, null,
      N.C5, null, N.D5, N.E5,
      N.G5, null, N.E5, null,
      N.D5, N.C5, N.A4, N.G4,
      N.C5, null, null, null,
    ],
    bass: [
      N.C3, null, null, null,
      N.G2, null, null, null,
      N.F2, null, null, null,
      N.G2, null, null, null,
      N.C3, null, null, null,
      N.E3, null, null, null,
      N.F2, null, N.G2, null,
      N.C3, null, null, null,
    ],
    chords: [
      null, null, [N.E4, N.G4], null,
      null, null, [N.D4, N.G4], null,
      null, null, [N.F4, N.A4], null,
      null, null, [N.D4, N.G4], null,
    ],
    kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
    snare: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
    woodblock: [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0],
    hihat: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
  },
};

class SoundEngine {
  private ctx: AudioContext | null = null;
  private musicBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private schedulerTimer: number | null = null;
  private nextNoteTime = 0;
  private musicStep = 0;
  private currentMood: BgmMood = 'MENU';
  private unlocked = false;

  private settings: GameSettings = {
    musicEnabled: true,
    musicVolume: 75,
    sfxEnabled: true,
    sfxVolume: 90,
    animationsEnabled: true,
    malayalamLabels: true,
  };

  public unlock() {
    this.unlocked = true;
    this.ensureContext();
  }

  public setMood(mood: BgmMood) {
    if (this.currentMood === mood && this.schedulerTimer !== null) return;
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
      this.schedulerTimer === null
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

  private restartMusicLoop() {
    this.stopMusicLoop();
    if (!this.ctx || !this.settings.musicEnabled || this.settings.musicVolume <= 0) {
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
        const track = TRACKS[this.currentMood];
        const stepSec = track.stepMs / 1000;
        const isOddStep = this.musicStep % 2 === 1;
        const swingOffset = isOddStep ? stepSec * track.swing : 0;

        this.scheduleStep(track, this.musicStep, this.nextNoteTime + swingOffset);
        this.nextNoteTime += stepSec;
        this.musicStep++;
      }
    };

    scheduler();
    this.schedulerTimer = window.setInterval(scheduler, lookaheadMs);
  }

  private scheduleStep(track: CartoonTrack, step: number, time: number) {
    const stepSec = track.stepMs / 1000;
    const leadCell = track.lead[step % track.lead.length];
    const bassNote = track.bass[step % track.bass.length];
    const chordNotes = track.chords[step % track.chords.length];
    const percIdx = step % 16;

    if (leadCell) {
      const note: CartoonNote =
        typeof leadCell === 'number' ? { freq: leadCell } : leadCell;
      const dur = note.staccato ? stepSec * 0.65 : stepSec * 1.25;

      if (track.leadInstrument === 'marimba') {
        this.playMarimba(note.freq, dur, 0.11, time);
      } else if (track.leadInstrument === 'pizzicato') {
        this.playPizzicato(note.freq, note.slideFrom, dur, 0.115, time);
      } else {
        this.playClarinet(note.freq, note.slideFrom, dur, 0.075, time);
      }
    }

    if (bassNote) {
      this.playCartoonTuba(bassNote, stepSec * 1.5, 0.125, time);
    }

    if (chordNotes) {
      chordNotes.forEach((f) => {
        this.playUkeChord(f, stepSec * 0.6, 0.032, time);
      });
    }

    if (track.kick[percIdx]) {
      this.playCartoonKick(0.13, time);
    }
    if (track.snare[percIdx]) {
      this.playBrushSnare(0.055, time);
    }
    if (track.woodblock[percIdx]) {
      this.playWoodblock(percIdx % 4 === 3 ? 980 : 760, 0.055, time);
    }
    if (track.hihat[percIdx]) {
      this.playHiHat(0.024, time);
    }
  }

  private stopMusicLoop() {
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
  }

  // --- Cartoony Indie Instruments ---

  /** Bouncy wooden Marimba / Xylophone */
  private playMarimba(freq: number, duration: number, level: number, time: number) {
    if (!this.ctx || !this.musicBus) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);

    // Bright wooden mallet knock (4th harmonic transient)
    const knock = this.ctx.createOscillator();
    knock.type = 'triangle';
    knock.frequency.setValueAtTime(freq * 4, time);
    const knockGain = this.ctx.createGain();
    knockGain.gain.setValueAtTime(0.0001, time);
    knockGain.gain.exponentialRampToValueAtTime(level * 0.45, time + 0.004);
    knockGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.035);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(level, time + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration + 0.08);

    osc.connect(env);
    knock.connect(knockGain);
    knockGain.connect(this.musicBus);
    env.connect(this.musicBus);

    osc.start(time);
    knock.start(time);
    osc.stop(time + duration + 0.1);
    knock.stop(time + 0.045);
  }

  /** Cheeky cartoon Pizzicato string pluck */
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
    osc.frequency.setValueAtTime(slideFrom ?? freq * 0.96, time);
    osc.frequency.exponentialRampToValueAtTime(freq, time + 0.032);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 4.5, time);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.2, time + duration);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(level, time + 0.005);
    env.gain.exponentialRampToValueAtTime(0.0001, time + Math.min(0.18, duration));

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.musicBus);

    osc.start(time);
    osc.stop(time + 0.22);
  }

  /** Quirky cartoon Clarinet / Kazoo reed with playful slide */
  private playClarinet(
    freq: number,
    slideFrom: number | undefined,
    duration: number,
    level: number,
    time: number
  ) {
    if (!this.ctx || !this.musicBus) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(slideFrom ?? freq * 0.97, time);
    osc.frequency.exponentialRampToValueAtTime(freq, time + 0.04);

    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.setValueAtTime(6.0, time);
    lfoGain.gain.setValueAtTime(freq * 0.01, time);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(Math.min(2000, freq * 2.2), time);
    filter.Q.setValueAtTime(1.8, time);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(level, time + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.musicBus);

    osc.start(time);
    lfo.start(time);
    osc.stop(time + duration + 0.03);
    lfo.stop(time + duration + 0.03);
  }

  /** Bouncy cartoon Tuba / Upright Bass */
  private playCartoonTuba(freq: number, duration: number, level: number, time: number) {
    if (!this.ctx || !this.musicBus) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq * 1.08, time);
    osc.frequency.exponentialRampToValueAtTime(freq, time + 0.035);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(level, time + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(env);
    env.connect(this.musicBus);
    osc.start(time);
    osc.stop(time + duration + 0.03);
  }

  /** Light off-beat ukulele/banjo chord chop */
  private playUkeChord(freq: number, duration: number, level: number, time: number) {
    if (!this.ctx || !this.musicBus) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(level, time + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(env);
    env.connect(this.musicBus);
    osc.start(time);
    osc.stop(time + duration + 0.02);
  }

  private playCartoonKick(level: number, time: number) {
    if (!this.ctx || !this.musicBus) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, time);
    osc.frequency.exponentialRampToValueAtTime(52, time + 0.11);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(level, time + 0.005);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.14);

    osc.connect(env);
    env.connect(this.musicBus);
    osc.start(time);
    osc.stop(time + 0.16);
  }

  private playBrushSnare(level: number, time: number) {
    if (!this.ctx || !this.musicBus || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const hp = this.ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(2200, time);
    hp.Q.setValueAtTime(1.2, time);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(level, time + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.08);

    src.connect(hp);
    hp.connect(env);
    env.connect(this.musicBus);
    src.start(time);
    src.stop(time + 0.09);
  }

  private playWoodblock(freq: number, level: number, time: number) {
    if (!this.ctx || !this.musicBus) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.88, time + 0.04);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(level, time + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.055);

    osc.connect(env);
    env.connect(this.musicBus);
    osc.start(time);
    osc.stop(time + 0.065);
  }

  private playHiHat(level: number, time: number) {
    if (!this.ctx || !this.musicBus || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(6000, time);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(level, time + 0.002);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.035);

    src.connect(hp);
    hp.connect(env);
    env.connect(this.musicBus);
    src.start(time);
    src.stop(time + 0.045);
  }

  // --- Cartoony Sound Effects (SFX Bus) ---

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

  /** Juicy cartoon bubble-pop tap */
  public playTap() {
    this.unlocked = true;
    this.playSfxTone(380, 0.055, 'sine', 0.14, 0, 620);
  }

  /** Playful sparkle chime on card peek */
  public playCardPeek() {
    this.unlocked = true;
    this.playSfxTone(523.25, 0.08, 'sine', 0.12, 0);
    this.playSfxTone(659.25, 0.08, 'sine', 0.12, 0.045);
    this.playSfxTone(783.99, 0.13, 'triangle', 0.13, 0.09);
  }

  /** Snappy cartoon card-flick rustle */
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
    bp.frequency.setValueAtTime(2100, now);
    bp.Q.setValueAtTime(1.5, now);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.075, now + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

    src.connect(bp);
    bp.connect(env);
    env.connect(this.sfxBus);
    src.start(now);
    src.stop(now + 0.13);
  }

  /** Crisp cartoon woodblock timer tick */
  public playTick(urgent = false) {
    if (urgent) {
      this.playSfxTone(920, 0.06, 'triangle', 0.11, 0, 1180);
    } else {
      this.playSfxTone(660, 0.04, 'sine', 0.05);
    }
  }

  /** Classic cartoon "wah-wah / boing-slide" on wrong guess */
  public playWrongGuess() {
    this.unlocked = true;
    this.playSfxTone(392, 0.14, 'triangle', 0.16, 0, 349);
    this.playSfxTone(349, 0.14, 'triangle', 0.16, 0.15, 311);
    this.playSfxTone(311, 0.28, 'sawtooth', 0.09, 0.3, 185);
  }

  /** Bright cartoon hero fanfare */
  public playPoliceVictory() {
    this.unlocked = true;
    this.playSfxTone(523.25, 0.11, 'triangle', 0.15, 0);
    this.playSfxTone(659.25, 0.11, 'triangle', 0.15, 0.09);
    this.playSfxTone(783.99, 0.12, 'triangle', 0.16, 0.18);
    this.playSfxTone(1046.5, 0.34, 'triangle', 0.19, 0.27);
  }

  /** Cheeky cartoon getaway cadence */
  public playKallanVictory() {
    this.unlocked = true;
    this.playSfxTone(440, 0.11, 'triangle', 0.15, 0);
    this.playSfxTone(523.25, 0.11, 'triangle', 0.15, 0.1);
    this.playSfxTone(493.88, 0.11, 'triangle', 0.15, 0.2);
    this.playSfxTone(587.33, 0.32, 'sine', 0.17, 0.31, 659.25);
  }
}

export const soundEngine = new SoundEngine();
