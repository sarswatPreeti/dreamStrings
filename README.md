# DreamStrings 🎵✨

> **A dream-simulator disguised as a music tutor.** Every key press spawns poetry. The interface breathes, mutates, and remembers you.

## 🌌 What Is This?

DreamStrings is a surreal web experience where you learn music through emotion, not instruction. The interface behaves like a living organism—responding to your playing with floating whispers, visual ripples, and reality-bending effects. Traditional music apps teach technique. DreamStrings teaches *feeling*.

**Core Philosophy**: User actions alter reality. Mistakes reshape the environment. Sound carries intention.

## ✨ Experience Highlights

### 🎭 Three Dream Stages

**The Void** → Enter your name in a particle-filled consciousness  
**The Gateway** → Choose your sonic vessel (Piano/Guitar/Synth) from floating 3D totems  
**The Dream State** → Play through 30 progressive levels with living visual feedback

### 🌊 Reactive Reality

- **Floating whispers** spawn on every key press with poetic encouragement
- **Visual ripples** expand from your touch (green = correct, pink = try again)
- **Breathing UI** elements pulse, glow, and drift constantly
- **Mood-responsive shaders** mutate based on your performance
- **Emotional memory** persists between sessions

### 🎬 Cultural Nostalgia

Each level integrates iconic film moments:

- **Piano**: "The Piano" → "Interstellar" → "Amélie"
- **Guitar**: "Back to the Future" → "Purple Rain" → "School of Rock"
- **Ambient**: "Blade Runner" → "Dune" → "Drive"

Movie quotes and nostalgic reflections accompany every sequence.

### 🎹 Beginner-Friendly Design

- Visual keyboard shows exactly which keys to press
- Next note pulses green with large key indicator
- Start with 2-3 notes, progress to mastery across 30 levels
- Progress auto-saves—pick up where you left off

**See `BEGINNER_GUIDE.md` for key indicator system details**

## 🛠️ Tech Stack

- **Next.js 16** (App Router) + **TypeScript** + **React 19**
- **Tone.js** for audio synthesis & Web Audio API
- **React-Three-Fiber** for WebGL 3D graphics
- **Zustand** for state management
- **GSAP** + **Framer Motion** for animations
- **Tailwind CSS** + custom GLSL shaders

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3000` and enter the dream.

### Keyboard Layout

```text
Black Keys (Sharps):  W   E       T   Y   U
White Keys:          A   S   D   F   G   H   J   K
Extra Notes:         Q   Z   X   C   V   B   N   M
```

## 🎮 How It Works

1. **The Void**: Enter name → load emotional history from LocalStorage
2. **The Gateway**: Select instrument → each has unique synth configuration
3. **The Dream State**:
   - Watch the note sequence in the level panel
   - Play notes using keyboard keys
   - Correct notes advance, wrong notes reset
   - Visual whispers + ripples provide instant feedback
   - Complete sequences to unlock next level
4. **Build Streak**: Consecutive correct notes trigger harmonic resonance

### Harmony vs Dissonance States

**Harmony** (playing well):  
✓ Bloom effects + gold/teal colors  
✓ Geometry expands and breathes  
✓ Green ripples + encouraging whispers  
✓ Harmonic audio resonance

**Dissonance** (struggling):  
✗ Chromatic aberration + glitch effects  
✗ Red/grey desaturation  
✗ Field of view narrows  
✗ Visual distortion increases

## 📁 Architecture

```text
app/
  ├── layout.tsx          # Root layout
  ├── page.tsx            # Main orchestration
  └── globals.css         # Global styles + breathing animations
components/
  ├── TheVoid.tsx         # Name entry + ambient whispers
  ├── TheGateway.tsx      # 3D instrument selection
  ├── TheDreamState.tsx   # Main gameplay loop
  ├── LevelDisplay.tsx    # Sequence + movie references
  ├── FloatingWhisper.tsx # Poetic feedback system
  ├── KeyPressRipple.tsx  # Visual ripple effects
  └── MovieReference.tsx  # Film nostalgia integration
lib/
  ├── audioEngine.ts      # Tone.js synthesis + effects
  ├── levels.ts           # 30-level progression data
  ├── responses.ts        # 250+ poetic whisper phrases
  └── keyMapping.ts       # QWERTY → musical notes
store/
  └── dreamStore.ts       # Zustand global state
```

## 🔮 Design Principles

### Dreamware Philosophy

- Emotional interaction over mechanical instruction
- Nonlinear UX that feels alive and unpredictable
- Interface reacts like a dream environment
- Presence of subconscious logic

### Visual Language

- **Style**: Surrealism + Sci-Fi + Biomechanical
- **Motion**: Nothing is static—ripples, pulses, drifts, morphs
- **Colors**: Deep void black (`#050505`) with mood-based accents
  - Bioluminescent blue (calm)
  - Burning orange (intense)
  - Ethereal purple (flow state)

## 📚 Documentation

- **`BEGINNER_GUIDE.md`** – Key indicator system & getting started
- **`QUICKSTART.md`** – Installation & basic controls
- **`IMPLEMENTATION.md`** – Technical deep dive & architecture
- **`ENHANCEMENTS.md`** – Living feedback system details
- **`INTERACTIVE_FEATURES.md`** – Complete feature breakdown

## 🌟 Advanced Features

- **Time Dilation**: High accuracy accelerates BPM/visuals (Flow State)
- **Metamorphic Visuals**: Background evolves with skill improvement
- **Narrator System**: Cryptic messages respond to your emotional state
- **Memory Persistence**: Mood scores and progress saved to LocalStorage

---

**This is not about playing correctly. It's about feeling deeply.**

*The dream is waiting...*
