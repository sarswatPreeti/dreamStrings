// Map notes to keyboard keys based on the audio engine's keyboard mapping
export const NOTE_TO_KEY_MAP: { [note: string]: string } = {
  // White keys (main row)
  C4: "A",
  D4: "S",
  E4: "D",
  F4: "F",
  G4: "G",
  A4: "H",
  B4: "J",
  C5: "K",

  // Black keys (top row)
  "C#4": "W",
  "D#4": "E",
  "F#4": "T",
  "G#4": "Y",
  "A#4": "U",

  // Lower octave
  C3: "Q",
  D3: "Z",
  E3: "X",
  F3: "C",
  G3: "V",
  A3: "B",
  B3: "N",

  // Alternative C4 mapping
  M: "M",
};

export function getNoteKeyMapping(note: string): string {
  return NOTE_TO_KEY_MAP[note] || "?";
}

export function getKeyColor(note: string): string {
  // Black keys (sharps/flats)
  if (note.includes("#") || note.includes("b")) {
    return "bg-gray-800 text-white border-gray-600";
  }
  // White keys
  return "bg-white text-black border-gray-300";
}
