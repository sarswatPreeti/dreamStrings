export const NARRATOR_MESSAGES = {
  welcome: [
    "The dream awakens...",
    "Reality bends to your melody...",
    "Listen to the void...",
  ],
  harmony: [
    "You are weaving reality...",
    "The dream expands with you...",
    "Harmony flows through your fingers...",
    "The universe resonates...",
    "Beauty emerges from chaos...",
  ],
  dissonance: [
    "The dream distorts...",
    "Reality fractures...",
    "The void trembles...",
    "Chaos whispers...",
    "Something is watching...",
  ],
  streak: [
    "Flow state achieved...",
    "You and the dream are one...",
    "Time loses meaning...",
    "Perfect synchronization...",
  ],
  leaving: [
    "The dream fades...",
    "Until we meet again...",
    "Your essence remains...",
  ],
};

export const INSTRUMENT_DESCRIPTIONS = {
  piano: {
    name: "Piano",
    subtitle: "Ethereal",
    description:
      "Pure tones that shimmer through the void. Each note leaves trails of light.",
    color: "#64C8FF",
  },
  guitar: {
    name: "Guitar",
    subtitle: "Distorted",
    description:
      "Raw energy tears through reality. Your strings rewrite the world.",
    color: "#FF6B6B",
  },
  ambient: {
    name: "Ambient Synth",
    subtitle: "Fluid",
    description:
      "Waves of sound that morph and breathe. Time itself becomes melody.",
    color: "#A7F3D0",
  },
};

export const KEYBOARD_LAYOUT = {
  whiteKeys: ["A", "S", "D", "F", "G", "H", "J", "K"],
  blackKeys: ["W", "E", "T", "Y", "U"],
  extraNotes: ["Q", "Z", "X", "C", "V", "B", "N", "M"],
};

export const MOOD_THRESHOLDS = {
  critical: 20,
  struggling: 40,
  neutral: 60,
  confident: 80,
  transcendent: 95,
};

export const VISUAL_EFFECTS = {
  glitchIntensity: {
    min: 0,
    max: 1,
  },
  bloomRadius: {
    min: 0.5,
    max: 3,
  },
  colorShift: {
    cool: { r: 0.4, g: 0.7, b: 1.0 },
    warm: { r: 1.0, g: 0.5, b: 0.2 },
    transcendent: { r: 0.8, g: 0.4, b: 1.0 },
  },
};
