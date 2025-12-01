export interface Level {
  id: number;
  name: string;
  description: string;
  sequence: string[];
  tempo: number;
  difficulty: "beginner" | "intermediate" | "advanced" | "transcendent";
  requiredAccuracy: number;
  movieReference?: {
    title: string;
    scene: string;
    year: number;
    quote: string;
  };
  nostalgia?: string;
  unlockMessage: string;
}

export const PIANO_LEVELS: Level[] = [
  {
    id: 1,
    name: "First Breath",
    description: "Just three notes. The beginning of everything.",
    sequence: ["C4", "D4", "E4"],
    tempo: 60,
    difficulty: "beginner",
    requiredAccuracy: 70,
    movieReference: {
      title: "The Piano",
      scene: "Ada plays on the beach",
      year: 1993,
      quote:
        "The voice you hear is not my speaking voice, but my mind's voice.",
    },
    nostalgia:
      "Remember the first time you pressed a piano key as a child? That pure, singular note that seemed to hold infinite possibility...",
    unlockMessage: "The first notes echo through time...",
  },
  {
    id: 2,
    name: "Simple Steps",
    description: "Four notes climbing upward. You're learning to walk.",
    sequence: ["C4", "D4", "E4", "F4"],
    tempo: 65,
    difficulty: "beginner",
    requiredAccuracy: 72,
    movieReference: {
      title: "Amélie",
      scene: "Yann Tiersen's delicate piano melodies",
      year: 2001,
      quote: "Times are hard for dreamers.",
    },
    nostalgia: "Like counting stairs as a child, each step a small victory...",
    unlockMessage: "The stairs continue upward...",
  },
  {
    id: 3,
    name: "Up and Down",
    description: "Climb to the top, then return home.",
    sequence: ["C4", "D4", "E4", "F4", "G4", "F4", "E4", "D4", "C4"],
    tempo: 70,
    difficulty: "beginner",
    requiredAccuracy: 75,
    movieReference: {
      title: "Big",
      scene: "Tom Hanks dances on the giant floor piano",
      year: 1988,
      quote: "I want to be big!",
    },
    nostalgia:
      "Every journey has a return. This pattern is etched in muscle memory across generations...",
    unlockMessage: "You've learned the ancient pattern...",
  },
  {
    id: 4,
    name: "Moonlight Whisper",
    description: "A simple chord. Feel harmony for the first time.",
    sequence: ["C4", "E4", "G4", "E4", "C4"],
    tempo: 75,
    difficulty: "beginner",
    requiredAccuracy: 78,
    movieReference: {
      title: "The Truman Show",
      scene: "Truman begins to question his reality",
      year: 1998,
      quote:
        "Good morning! And in case I don't see you, good afternoon, good evening, and good night!",
    },
    nostalgia:
      "Like finding an old music box in your grandmother's attic, its mechanism still perfect after decades of silence...",
    unlockMessage: "Harmony awakens...",
  },
  {
    id: 5,
    name: "Chopsticks Redux",
    description: "The most famous beginner duet. Your childhood, revisited.",
    sequence: ["G4", "E4", "D4", "C4", "D4", "E4", "G4"],
    tempo: 80,
    difficulty: "beginner",
    requiredAccuracy: 80,
    movieReference: {
      title: "Big",
      scene: "Tom Hanks plays giant floor piano at FAO Schwarz",
      year: 1988,
      quote: "I want to be big!",
    },
    nostalgia:
      "Playing with siblings. Four hands on one keyboard. The simplest joy. The purest competition...",
    unlockMessage: "Childhood memories crystallize...",
  },
  {
    id: 6,
    name: "Twinkle Variation",
    description: "A childhood song, slightly elevated.",
    sequence: ["C4", "C4", "G4", "G4", "A4", "A4", "G4"],
    tempo: 80,
    difficulty: "intermediate",
    requiredAccuracy: 82,
    movieReference: {
      title: "Close Encounters of the Third Kind",
      scene: "The five-note sequence makes contact",
      year: 1977,
      quote: "This means something. This is important.",
    },
    nostalgia:
      "Nursery rhymes. Bedtime stories. The songs that shaped your first understanding of music...",
    unlockMessage: "The stars remember your voice...",
  },
  {
    id: 7,
    name: "Für Elise Fragment",
    description: "The most famous fragment. Every pianist's rite of passage.",
    sequence: ["E4", "D#4", "E4", "D#4", "E4", "B4", "D4", "C4"],
    tempo: 85,
    difficulty: "intermediate",
    requiredAccuracy: 85,
    movieReference: {
      title: "Groundhog Day",
      scene: "Phil learns piano across infinite days",
      year: 1993,
      quote: "What if there is no tomorrow? There wasn't one today.",
    },
    nostalgia:
      "The song every beginner attempts. The tune that echoes in piano showrooms. A rite of passage across generations...",
    unlockMessage: "The classics remember you...",
  },
  {
    id: 8,
    name: "River Flows In You",
    description: "Yiruma's meditation. Let the current guide you.",
    sequence: ["E4", "G4", "A4", "C5", "B4", "A4", "G4", "E4"],
    tempo: 75,
    difficulty: "advanced",
    requiredAccuracy: 88,
    movieReference: {
      title: "Amélie",
      scene: "Amélie orchestrates tiny moments of joy",
      year: 2001,
      quote:
        "She dislikes water-filled tissues, sticky fingers, and being touched by strangers.",
    },
    nostalgia:
      "Parisian cafés you've never visited. Languages you don't speak. A life imagined through cinema...",
    unlockMessage: "The imagined becomes real...",
  },
  {
    id: 9,
    name: "Gymnopédie No. 1",
    description: "Satie's minimalism. The space between notes matters most.",
    sequence: ["D4", "F4", "G4", "A4", "B4", "A4", "G4"],
    tempo: 55,
    difficulty: "transcendent",
    requiredAccuracy: 95,
    movieReference: {
      title: "The Royal Tenenbaums",
      scene: "Margot exits the bus in slow motion",
      year: 2001,
      quote:
        "I think we're just going to have to be secretly in love with each other and leave it at that.",
    },
    nostalgia:
      "Museums on empty afternoons. Art you didn't understand but felt deeply. The silence that speaks...",
    unlockMessage: "Silence becomes music...",
  },
  {
    id: 10,
    name: "The Eternal Dream",
    description: "Beyond technique. You and the piano are one consciousness.",
    sequence: ["C4", "E4", "G4", "C5", "G4", "E4", "C4"],
    tempo: 60,
    difficulty: "transcendent",
    requiredAccuracy: 98,
    movieReference: {
      title: "The Pianist",
      scene: "Szpilman plays in the ruins",
      year: 2002,
      quote: "I am still alive.",
    },
    nostalgia:
      "Every piano you've ever touched. Every melody you've carried. Every silence between the notes. It all led here.",
    unlockMessage: "You have become the dream itself...",
  },
];

export const GUITAR_LEVELS: Level[] = [
  {
    id: 1,
    name: "First String",
    description: "Just three notes on a single string.",
    sequence: ["E4", "G4", "A4"],
    tempo: 70,
    difficulty: "beginner",
    requiredAccuracy: 70,
    movieReference: {
      title: "School of Rock",
      scene: 'Dewey teaches "Smoke on the Water"',
      year: 2003,
      quote: "One great rock show can change the world.",
    },
    nostalgia:
      "Air guitar in your bedroom mirror. The fantasy of being on stage. The first time you held a real guitar and felt its weight...",
    unlockMessage: "The strings recognize your touch...",
  },
  {
    id: 2,
    name: "Power Chord Intro",
    description: "The foundation of rock. Simple but earth-shaking.",
    sequence: ["E4", "E4", "G4", "A4"],
    tempo: 80,
    difficulty: "beginner",
    requiredAccuracy: 72,
    movieReference: {
      title: "Wayne's World",
      scene: "Wayne plays Stairway to Heaven in guitar shop",
      year: 1992,
      quote: "No Stairway. Denied!",
    },
    nostalgia:
      "The forbidden song in every guitar store. The joke everyone knows...",
    unlockMessage: "Power flows through your fingers...",
  },
  {
    id: 3,
    name: "Easy Riff",
    description: "A simple pattern repeated. The hypnosis of rhythm.",
    sequence: ["E4", "G4", "A4", "G4", "E4"],
    tempo: 85,
    difficulty: "beginner",
    requiredAccuracy: 75,
    movieReference: {
      title: "Back to the Future",
      scene: "Marty plays Johnny B. Goode at the dance",
      year: 1985,
      quote:
        "I guess you guys aren't ready for that yet... but your kids are gonna love it.",
    },
    nostalgia:
      "Guitar Center on a Saturday. Picking up guitars you can't afford. Playing simple riffs...",
    unlockMessage: "Rock history flows through your fingers...",
  },
  {
    id: 4,
    name: "Smoke on the Water",
    description: "The riff that launched a thousand guitar players.",
    sequence: ["G4", "B4", "C5", "G4", "B4", "C5", "B4"],
    tempo: 90,
    difficulty: "beginner",
    requiredAccuracy: 78,
    movieReference: {
      title: "The Social Network",
      scene: "Mark codes through the night",
      year: 2010,
      quote:
        "A million dollars isn't cool. You know what's cool? A billion dollars.",
    },
    nostalgia:
      "Sports stadiums. Crowds chanting the riff. A bass line that became a cultural phenomenon...",
    unlockMessage: "Armies march to your rhythm...",
  },
  {
    id: 4,
    name: "Wonderwall Opening",
    description: "The campfire classic. Every party, someone plays this.",
    sequence: ["A4", "B4", "D4", "E4", "A4", "G4"],
    tempo: 85,
    difficulty: "intermediate",
    requiredAccuracy: 82,
    movieReference: {
      title: "Almost Famous",
      scene: "Tiny Dancer sing-along on the tour bus",
      year: 2000,
      quote: "It's all happening!",
    },
    nostalgia:
      "Beach bonfires. Someone bringing out an acoustic. Everyone groaning but secretly loving it...",
    unlockMessage: "Today is gonna be the day...",
  },
  {
    id: 5,
    name: "Hotel California Solo",
    description:
      "The solo that defined a generation. Check out any time you like...",
    sequence: ["B4", "C5", "B4", "A4", "G4", "A4", "B4"],
    tempo: 95,
    difficulty: "advanced",
    requiredAccuracy: 88,
    movieReference: {
      title: "The Big Lebowski",
      scene: "The Dude abides",
      year: 1998,
      quote: "That rug really tied the room together.",
    },
    nostalgia:
      "Long car rides. Windows down. The solo comes on. Everyone shuts up. Everyone air guitars...",
    unlockMessage: "You can check out but you can never leave...",
  },
  {
    id: 6,
    name: "Purple Rain",
    description: "Prince's transcendence. Guitar becomes emotion made audible.",
    sequence: ["G4", "B4", "C5", "B4", "A4", "G4"],
    tempo: 70,
    difficulty: "advanced",
    requiredAccuracy: 90,
    movieReference: {
      title: "Purple Rain",
      scene: "The final performance",
      year: 1984,
      quote: "This is what it sounds like when doves cry.",
    },
    nostalgia:
      "Purple everything. The 80s you wish you lived through. Guitar virtuosity as spiritual experience...",
    unlockMessage: "The dove cries through you...",
  },
  {
    id: 7,
    name: "Stairway to Heaven",
    description: "The forbidden riff. The journey every guitarist must take.",
    sequence: ["A4", "G#4", "C5", "B4", "G#4", "A4"],
    tempo: 75,
    difficulty: "transcendent",
    requiredAccuracy: 92,
    movieReference: {
      title: "Wayne's World",
      scene: "No Stairway to Heaven!",
      year: 1992,
      quote: "Denied!",
    },
    nostalgia:
      "The guitar store sign. The joke everyone knows. The song you learned anyway...",
    unlockMessage: "The stairway materializes...",
  },
  {
    id: 8,
    name: "Comfortably Numb Solo",
    description: "Gilmour's gift. Four notes that contain infinity.",
    sequence: ["B4", "C5", "B4", "A4", "G4", "F4"],
    tempo: 80,
    difficulty: "transcendent",
    requiredAccuracy: 95,
    movieReference: {
      title: "The Departed",
      scene: "Gimme Shelter plays",
      year: 2006,
      quote:
        "I don't want to be a product of my environment. I want my environment to be a product of me.",
    },
    nostalgia:
      "Headphones at midnight. Eyes closed. Gilmour's sustain feels like flying...",
    unlockMessage: "There is no pain, you are receding...",
  },
  {
    id: 9,
    name: "Eruption Fragment",
    description:
      "Van Halen's revolution. Two-handed tapping entered the lexicon.",
    sequence: ["C5", "B4", "A4", "G4", "F4", "E4", "D4", "C4"],
    tempo: 120,
    difficulty: "transcendent",
    requiredAccuracy: 97,
    movieReference: {
      title: "Bill & Ted's Excellent Adventure",
      scene: "Be excellent to each other",
      year: 1989,
      quote: "Strange things are afoot at the Circle K.",
    },
    nostalgia:
      "MTV in its golden age. Guitar heroes were actual heroes. The sound that made you want to play...",
    unlockMessage: "Your fingers become lightning...",
  },
  {
    id: 10,
    name: "The Ultimate Shred",
    description: "Beyond human. Guitar becomes an extension of consciousness.",
    sequence: ["C5", "B4", "A4", "G4", "A4", "B4", "C5"],
    tempo: 140,
    difficulty: "transcendent",
    requiredAccuracy: 98,
    movieReference: {
      title: "Crossroads",
      scene: "Guitar duel with the devil",
      year: 1986,
      quote: "Let the guitar do the talking.",
    },
    nostalgia:
      "Every guitarist's dream. To play so fast, so clean, that physics bends. You've arrived.",
    unlockMessage: "The devil himself is impressed...",
  },
];

export const AMBIENT_LEVELS: Level[] = [
  {
    id: 1,
    name: "First Vibration",
    description: "Two notes. The simplest drone.",
    sequence: ["C4", "G4"],
    tempo: 50,
    difficulty: "beginner",
    requiredAccuracy: 70,
    movieReference: {
      title: "Blade Runner",
      scene: "Vangelis synthesizers define the future",
      year: 1982,
      quote: "I've seen things you people wouldn't believe.",
    },
    nostalgia:
      "The hum of electronics. The sound of the future imagined in the 80s. Neon and rain...",
    unlockMessage: "The frequency awakens...",
  },
  {
    id: 2,
    name: "Simple Pad",
    description: "Three notes create atmosphere.",
    sequence: ["C4", "E4", "G4"],
    tempo: 45,
    difficulty: "beginner",
    requiredAccuracy: 72,
    movieReference: {
      title: "Tron: Legacy",
      scene: "Daft Punk's digital symphony",
      year: 2010,
      quote: "I fight for the users.",
    },
    nostalgia:
      "Video game loading screens. The ambient sound of waiting, of anticipation...",
    unlockMessage: "Digital space opens...",
  },
  {
    id: 3,
    name: "Ambient Breath",
    description: "Inhale. Exhale. The rhythm of life.",
    sequence: ["D4", "F4", "A4", "F4", "D4"],
    tempo: 40,
    difficulty: "beginner",
    requiredAccuracy: 75,
    movieReference: {
      title: "2001: A Space Odyssey",
      scene: "Floating through the cosmos",
      year: 1968,
      quote: "I'm sorry, Dave. I'm afraid I can't do that.",
    },
    nostalgia:
      "Airport terminals. Waiting rooms. Music designed not to be noticed but to be felt...",
    unlockMessage: "Space expands around you...",
  },
  {
    id: 4,
    name: "Meditation",
    description: "Brian Eno's vision. Sound as environment.",
    sequence: ["A3", "C4", "E4", "C4", "A3"],
    tempo: 50,
    difficulty: "beginner",
    requiredAccuracy: 78,
    movieReference: {
      title: "Inception",
      scene: "Dream within a dream within a dream",
      year: 2010,
      quote: "You're waiting for a train...",
    },
    nostalgia:
      "Movie trailers. The sound that launched a thousand imitators. Every blockbuster used it...",
    unlockMessage: "Dreams fold into themselves...",
  },
  {
    id: 4,
    name: "Stranger Things Synth",
    description: "Retro future. Synthesizers meet nostalgia.",
    sequence: ["C4", "D4", "E4", "G4", "E4", "D4"],
    tempo: 70,
    difficulty: "intermediate",
    requiredAccuracy: 82,
    movieReference: {
      title: "Stranger Things",
      scene: "Title sequence synths",
      year: 2016,
      quote: "Friends don't lie.",
    },
    nostalgia:
      "The 80s that never were. Neon-lit basements. Walkie-talkies. Summer that lasts forever...",
    unlockMessage: "The Upside Down opens...",
  },
  {
    id: 5,
    name: "Arrival Language",
    description: "Jóhann Jóhannsson's meditation. Sound becomes language.",
    sequence: ["A3", "C4", "E4", "A4", "E4", "C4"],
    tempo: 55,
    difficulty: "advanced",
    requiredAccuracy: 88,
    movieReference: {
      title: "Arrival",
      scene: "Understanding the heptapod language",
      year: 2016,
      quote: "Despite knowing the journey and where it leads, I embrace it.",
    },
    nostalgia:
      "The weight of time. Knowing the ending doesn't diminish the journey. Every moment is precious...",
    unlockMessage: "Time becomes non-linear...",
  },
  {
    id: 6,
    name: "Annihilation Shimmer",
    description: "Refraction. Reality splits into prismatic sound.",
    sequence: ["E4", "F4", "F#4", "G4", "G#4", "A4"],
    tempo: 65,
    difficulty: "advanced",
    requiredAccuracy: 90,
    movieReference: {
      title: "Annihilation",
      scene: "The Shimmer mutates everything",
      year: 2018,
      quote: "It's not destroying. It's making something new.",
    },
    nostalgia:
      "Beautiful horror. The sublime terror of transformation. Nature reclaiming everything...",
    unlockMessage: "You are being refracted...",
  },
  {
    id: 7,
    name: "Dune Desert",
    description: "Zimmer's spice. Sound becomes sand becomes prophecy.",
    sequence: ["D3", "D3", "A3", "A3", "D4", "D4"],
    tempo: 50,
    difficulty: "transcendent",
    requiredAccuracy: 92,
    movieReference: {
      title: "Dune",
      scene: "Walking without rhythm",
      year: 2021,
      quote:
        "The mystery of life isn't a problem to solve, but a reality to experience.",
    },
    nostalgia:
      "Desert planets. Epic scale. The future as ancient history. Pipes that sound like storms...",
    unlockMessage: "The spice must flow...",
  },
  {
    id: 8,
    name: "Under the Skin Void",
    description: "Mica Levi's alien perspective. Sound from outside humanity.",
    sequence: ["C3", "E3", "G3", "B3", "D4", "F#4"],
    tempo: 40,
    difficulty: "transcendent",
    requiredAccuracy: 95,
    movieReference: {
      title: "Under the Skin",
      scene: "The black void that consumes",
      year: 2013,
      quote: "What is this?",
    },
    nostalgia:
      "Discomfort as art. Beauty as horror. The uncanny valley of sound itself...",
    unlockMessage: "You see through alien eyes...",
  },
  {
    id: 9,
    name: "Solaris Ocean",
    description: "The planet that thinks. Consciousness as sound.",
    sequence: ["G3", "A3", "B3", "D4", "E4", "G4"],
    tempo: 35,
    difficulty: "transcendent",
    requiredAccuracy: 97,
    movieReference: {
      title: "Solaris",
      scene: "The thinking ocean",
      year: 1972,
      quote:
        "We don't want to conquer space. We want to expand Earth endlessly.",
    },
    nostalgia:
      "Soviet sci-fi. Philosophical instead of spectacular. The loneliness of space...",
    unlockMessage: "The ocean thinks through you...",
  },
  {
    id: 10,
    name: "The Eternal Drone",
    description: "Beyond music. You have become pure vibration.",
    sequence: ["C3", "C4", "G4", "C5", "G4", "C4", "C3"],
    tempo: 30,
    difficulty: "transcendent",
    requiredAccuracy: 98,
    movieReference: {
      title: "The Fountain",
      scene: "Clint Mansell's meditation on eternity",
      year: 2006,
      quote: "Death is the road to awe.",
    },
    nostalgia:
      "Every sound you've ever heard. Every silence. Every vibration. They all harmonize here, at the end.",
    unlockMessage: "You are the eternal vibration...",
  },
];

export function getLevelsForInstrument(instrument: string): Level[] {
  switch (instrument) {
    case "piano":
      return PIANO_LEVELS;
    case "guitar":
      return GUITAR_LEVELS;
    case "ambient":
      return AMBIENT_LEVELS;
    default:
      return PIANO_LEVELS;
  }
}
