export const TOUCH_RESPONSES = {
  keyPress: [
    "Each note is a heartbeat...",
    "The void listens...",
    "Sound ripples through time...",
    "A frequency awakens...",
    "The dream shifts...",
    "Reality bends to your touch...",
    "Vibrations echo...",
    "The universe notices...",
    "A spark ignites...",
    "Energy flows...",
  ],
  hover: [
    "Something stirs...",
    "The air trembles...",
    "Potential energy...",
    "Almost there...",
    "Ready...",
  ],
  correctNote: [
    "Yes...",
    "Perfect...",
    "Beautiful...",
    "Keep going...",
    "The dream smiles...",
    "Harmony...",
    "You understand...",
    "The frequency aligns...",
    "Truth...",
    "Connection...",
  ],
  wrongNote: [
    "Not quite...",
    "Try again...",
    "Almost...",
    "Feel it...",
    "Listen deeper...",
    "The dream wavers...",
    "Search for it...",
    "Another way...",
  ],
  streak: [
    "You're finding the rhythm...",
    "The pattern reveals itself...",
    "Flow state approaching...",
    "You and the dream synchronize...",
    "Time slows down...",
    "Everything connects...",
    "You've entered the flow...",
    "Transcendence...",
  ],
};

export const AMBIENT_WHISPERS = [
  "...listening...",
  "...breathing...",
  "...waiting...",
  "...remembering...",
  "...dreaming...",
  "...becoming...",
  "...existing...",
  "...fading...",
  "...returning...",
];

export const INTERACTION_QUOTES = {
  nameEntry: [
    "Your name echoes in the void...",
    "Identity crystallizes...",
    "The dream knows you now...",
  ],
  instrumentHover: [
    "This one calls to you...",
    "Feel its energy...",
    "It recognizes your soul...",
  ],
  instrumentSelect: [
    "The bond is formed...",
    "You and the instrument are one...",
    "A new journey begins...",
  ],
  firstNote: ["First contact...", "The silence breaks...", "Sound is born..."],
  levelStart: [
    "A new chapter opens...",
    "The path reveals itself...",
    "Listen carefully...",
  ],
  levelComplete: [
    "You've transcended...",
    "The lesson is learned...",
    "Wisdom gained...",
  ],
};

export function getRandomResponse(
  category: keyof typeof TOUCH_RESPONSES
): string {
  const responses = TOUCH_RESPONSES[category];
  return responses[Math.floor(Math.random() * responses.length)];
}

export function getRandomWhisper(): string {
  return AMBIENT_WHISPERS[Math.floor(Math.random() * AMBIENT_WHISPERS.length)];
}

export function getRandomQuote(
  category: keyof typeof INTERACTION_QUOTES
): string {
  const quotes = INTERACTION_QUOTES[category];
  return quotes[Math.floor(Math.random() * quotes.length)];
}
