import { create } from "zustand";

export type InstrumentType = "piano" | "guitar" | "ambient" | null;
export type GameStage = "void" | "gateway" | "dreamstate";

interface EmotionalMemory {
  lastMoodScore: number;
  lastSession: number;
  totalPlayTime: number;
  levelsCompleted: { [instrument: string]: number };
}

interface DreamState {
  // User Identity
  userName: string;
  setUserName: (name: string) => void;

  // Game Flow
  currentStage: GameStage;
  setStage: (stage: GameStage) => void;

  // Instrument Selection
  activeInstrument: InstrumentType;
  setInstrument: (instrument: InstrumentType) => void;

  // Level System
  currentLevel: number;
  setCurrentLevel: (level: number) => void;
  completeLevel: () => void;
  currentSequence: string[];
  setCurrentSequence: (sequence: string[]) => void;
  currentSequenceIndex: number;
  incrementSequenceIndex: () => void;
  resetSequenceIndex: () => void;

  // Emotional State (0-100)
  moodScore: number;
  updateMoodScore: (delta: number) => void;

  // Visual Distortion (0-1)
  visualDistortion: number;
  setVisualDistortion: (value: number) => void;

  // Performance Metrics
  accuracyPercent: number;
  setAccuracy: (value: number) => void;
  consecutiveCorrect: number;
  incrementCorrect: () => void;
  resetCorrect: () => void;

  // Emotional Memory
  emotionalMemory: EmotionalMemory;
  loadEmotionalMemory: () => void;
  saveEmotionalMemory: () => void;

  // Narrator Messages
  narratorMessage: string;
  setNarratorMessage: (message: string) => void;
}

export const useDreamStore = create<DreamState>((set, get) => ({
  // Initial State
  userName: "",
  currentStage: "void",
  activeInstrument: null,
  currentLevel: 1,
  currentSequence: [],
  currentSequenceIndex: 0,
  moodScore: 50,
  visualDistortion: 0,
  accuracyPercent: 100,
  consecutiveCorrect: 0,
  narratorMessage: "",
  emotionalMemory: {
    lastMoodScore: 50,
    lastSession: Date.now(),
    totalPlayTime: 0,
    levelsCompleted: {},
  },

  // Actions
  setUserName: (name) => set({ userName: name }),

  setStage: (stage) => set({ currentStage: stage }),

  setInstrument: (instrument) => set({ activeInstrument: instrument }),

  setCurrentLevel: (level) => set({ currentLevel: level }),

  completeLevel: () =>
    set((state) => {
      const newLevel = state.currentLevel + 1;
      const instrument = state.activeInstrument || "piano";
      const updatedLevels = { ...state.emotionalMemory.levelsCompleted };
      updatedLevels[instrument] = newLevel;
      return {
        currentLevel: newLevel,
        emotionalMemory: {
          ...state.emotionalMemory,
          levelsCompleted: updatedLevels,
        },
      };
    }),

  setCurrentSequence: (sequence) => set({ currentSequence: sequence }),

  incrementSequenceIndex: () =>
    set((state) => ({ currentSequenceIndex: state.currentSequenceIndex + 1 })),

  resetSequenceIndex: () => set({ currentSequenceIndex: 0 }),

  updateMoodScore: (delta) =>
    set((state) => ({
      moodScore: Math.max(0, Math.min(100, state.moodScore + delta)),
    })),

  setVisualDistortion: (value) =>
    set({ visualDistortion: Math.max(0, Math.min(1, value)) }),

  setAccuracy: (value) => set({ accuracyPercent: value }),

  incrementCorrect: () =>
    set((state) => ({ consecutiveCorrect: state.consecutiveCorrect + 1 })),

  resetCorrect: () => set({ consecutiveCorrect: 0 }),

  setNarratorMessage: (message) => set({ narratorMessage: message }),

  loadEmotionalMemory: () => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("dreamstrings_memory");
      if (stored) {
        const memory = JSON.parse(stored) as EmotionalMemory;
        set({
          emotionalMemory: memory,
          moodScore: memory.lastMoodScore,
        });
      }
    }
  },

  saveEmotionalMemory: () => {
    if (typeof window !== "undefined") {
      const { moodScore, emotionalMemory } = get();
      const updatedMemory: EmotionalMemory = {
        lastMoodScore: moodScore,
        lastSession: Date.now(),
        totalPlayTime: emotionalMemory.totalPlayTime,
        levelsCompleted: emotionalMemory.levelsCompleted,
      };
      localStorage.setItem(
        "dreamstrings_memory",
        JSON.stringify(updatedMemory)
      );
    }
  },
}));
