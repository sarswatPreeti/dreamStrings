import * as Tone from "tone";
import { InstrumentType } from "@/store/dreamStore";

export class AudioEngine {
  private synth: Tone.PolySynth | null = null;
  private reverb: Tone.Reverb | null = null;
  private distortion: Tone.Distortion | null = null;
  private delay: Tone.FeedbackDelay | null = null;
  private filter: Tone.Filter | null = null;
  private initialized = false;

  // Note mapping for keyboard
  private keyboardMap: { [key: string]: string } = {
    a: "C4",
    s: "D4",
    d: "E4",
    f: "F4",
    g: "G4",
    h: "A4",
    j: "B4",
    k: "C5",
    w: "C#4",
    e: "D#4",
    t: "F#4",
    y: "G#4",
    u: "A#4",
    q: "C3",
    z: "D3",
    x: "E3",
    c: "F3",
    v: "G3",
    b: "A3",
    n: "B3",
    m: "C4",
  };

  async initialize(instrument: InstrumentType) {
    if (this.initialized) {
      this.cleanup();
    }

    await Tone.start();

    // Create effects chain
    this.reverb = new Tone.Reverb({
      decay: 3,
      wet: 0.3,
    }).toDestination();

    this.distortion = new Tone.Distortion({
      distortion: 0,
      wet: 0,
    }).connect(this.reverb);

    this.delay = new Tone.FeedbackDelay({
      delayTime: 0.25,
      feedback: 0.3,
      wet: 0.2,
    }).connect(this.distortion);

    this.filter = new Tone.Filter({
      frequency: 2000,
      type: "lowpass",
    }).connect(this.delay);

    // Create instrument-specific synth
    switch (instrument) {
      case "piano":
        this.synth = new Tone.PolySynth(Tone.Synth, {
          oscillator: { type: "sine" },
          envelope: {
            attack: 0.005,
            decay: 0.3,
            sustain: 0.1,
            release: 1,
          },
        }).connect(this.filter);
        break;

      case "guitar":
        this.synth = new Tone.PolySynth(Tone.Synth, {
          oscillator: { type: "sawtooth" },
          envelope: {
            attack: 0.01,
            decay: 0.2,
            sustain: 0.4,
            release: 0.8,
          },
        }).connect(this.filter);
        if (this.distortion) {
          this.distortion.distortion = 0.4;
          this.distortion.wet.value = 0.5;
        }
        break;

      case "ambient":
        this.synth = new Tone.PolySynth(Tone.Synth, {
          oscillator: { type: "triangle" },
          envelope: {
            attack: 0.5,
            decay: 0.3,
            sustain: 0.7,
            release: 2,
          },
        }).connect(this.filter);
        if (this.reverb) {
          this.reverb.decay = 8;
          this.reverb.wet.value = 0.6;
        }
        break;
    }

    this.initialized = true;
  }

  playNote(note: string, duration: string = "8n") {
    if (!this.synth || !this.initialized) return;
    this.synth.triggerAttackRelease(note, duration);
  }

  playKey(key: string, duration: string = "8n") {
    const note = this.keyboardMap[key.toLowerCase()];
    if (note) {
      this.playNote(note, duration);
      return note;
    }
    return null;
  }

  // Modify effects based on mood/performance
  updateMood(moodScore: number, visualDistortion: number) {
    if (!this.initialized) return;

    // Mood affects reverb and filter
    if (this.reverb) {
      this.reverb.wet.value = 0.3 + (moodScore / 100) * 0.4;
    }

    if (this.filter) {
      this.filter.frequency.value = 500 + (moodScore / 100) * 3500;
    }

    // Distortion affects delay and overall tone
    if (this.delay) {
      this.delay.wet.value = 0.1 + visualDistortion * 0.4;
    }
  }

  // Create harmonic resonance for correct play
  triggerHarmony() {
    if (!this.synth) return;
    this.synth.triggerAttackRelease(["C4", "E4", "G4"], "4n");
  }

  // Create dissonant hum for mistakes
  triggerDissonance() {
    if (!this.synth) return;
    this.synth.triggerAttackRelease(["C4", "C#4", "D4"], "16n");
  }

  cleanup() {
    this.synth?.dispose();
    this.reverb?.dispose();
    this.distortion?.dispose();
    this.delay?.dispose();
    this.filter?.dispose();
    this.initialized = false;
  }

  getKeyboardMap() {
    return { ...this.keyboardMap };
  }
}

// Singleton instance
let audioEngineInstance: AudioEngine | null = null;

export function getAudioEngine(): AudioEngine {
  if (!audioEngineInstance) {
    audioEngineInstance = new AudioEngine();
  }
  return audioEngineInstance;
}
