"use client";

import { useRef, useEffect, useState } from "react";
import { useDreamStore } from "@/store/dreamStore";
import { Canvas, useFrame } from "@react-three/fiber";
import { getAudioEngine } from "@/lib/audioEngine";
import { getLevelsForInstrument } from "@/lib/levels";
import MovieReference from "./MovieReference";
import LevelDisplay from "./LevelDisplay";
import LevelComplete from "./LevelComplete";
import FloatingWhisper from "./FloatingWhisper";
import KeyPressRipple from "./KeyPressRipple";
import AmbientWhispers from "./AmbientWhispers";
import { getRandomResponse, getRandomQuote } from "@/lib/responses";
import * as THREE from "three";

// Custom shader material for reactive background
const dreamShaderMaterial = {
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vPosition;
    
    void main() {
      vUv = uv;
      vPosition = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform float uMood;
    uniform float uDistortion;
    varying vec2 vUv;
    varying vec3 vPosition;
    
    void main() {
      vec2 uv = vUv;
      
      // Flowing patterns based on mood
      float pattern = sin(uv.x * 10.0 + uTime) * cos(uv.y * 10.0 + uTime);
      pattern += sin(uv.x * 20.0 - uTime * 2.0) * 0.5;
      
      // Color shifts with mood (blue = calm, orange = intense)
      vec3 colorCool = vec3(0.4, 0.7, 1.0);
      vec3 colorWarm = vec3(1.0, 0.5, 0.2);
      vec3 baseColor = mix(colorCool, colorWarm, uMood);
      
      // Apply distortion
      float distortionEffect = sin(pattern * 5.0 + uTime) * uDistortion;
      vec3 finalColor = baseColor * (0.5 + pattern * 0.5) + distortionEffect;
      
      gl_FragColor = vec4(finalColor, 0.8);
    }
  `,
};

interface DreamBackgroundProps {
  moodScore: number;
  visualDistortion: number;
}

function DreamBackground({
  moodScore,
  visualDistortion,
}: DreamBackgroundProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      materialRef.current.uniforms.uMood.value = moodScore / 100;
      materialRef.current.uniforms.uDistortion.value = visualDistortion;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -5]}>
      <planeGeometry args={[20, 20, 32, 32]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={dreamShaderMaterial.vertexShader}
        fragmentShader={dreamShaderMaterial.fragmentShader}
        uniforms={{
          uTime: { value: 0 },
          uMood: { value: moodScore / 100 },
          uDistortion: { value: visualDistortion },
        }}
        transparent
      />
    </mesh>
  );
}

function FloatingNotes({ activeKeys }: { activeKeys: Set<string> }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from(activeKeys).map((key, index) => (
        <mesh
          key={key}
          position={[Math.cos(index) * 3, Math.sin(index) * 3, 0]}
        >
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}

function Scene() {
  const { moodScore, visualDistortion } = useDreamStore();
  const [activeKeys, setActiveKeys] = useState<Set<string>>(new Set());

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <DreamBackground
        moodScore={moodScore}
        visualDistortion={visualDistortion}
      />
      <FloatingNotes activeKeys={activeKeys} />
    </>
  );
}

export default function TheDreamState() {
  const {
    activeInstrument,
    moodScore,
    visualDistortion,
    setVisualDistortion,
    updateMoodScore,
    consecutiveCorrect,
    incrementCorrect,
    resetCorrect,
    narratorMessage,
    setNarratorMessage,
    saveEmotionalMemory,
    currentLevel,
    completeLevel,
    currentSequence,
    setCurrentSequence,
    currentSequenceIndex,
    incrementSequenceIndex,
    resetSequenceIndex,
  } = useDreamStore();

  const [audioEngine] = useState(() => getAudioEngine());
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [levels, setLevels] = useState<any[]>([]);
  const [currentLevelData, setCurrentLevelData] = useState<any>(null);
  const [showLevelComplete, setShowLevelComplete] = useState(false);

  // Interactive feedback states
  const [whispers, setWhispers] = useState<
    Array<{ id: number; text: string; x: number; y: number }>
  >([]);
  const [ripples, setRipples] = useState<
    Array<{ id: number; x: number; y: number; color: string }>
  >([]);
  const [whisperId, setWhisperId] = useState(0);
  const [rippleId, setRippleId] = useState(0);
  const [streak, setStreak] = useState(0);
  const [firstNote, setFirstNote] = useState(true);

  useEffect(() => {
    if (activeInstrument) {
      const instrumentLevels = getLevelsForInstrument(activeInstrument);
      setLevels(instrumentLevels);
      const levelData = instrumentLevels[currentLevel - 1];
      setCurrentLevelData(levelData);
      setCurrentSequence(levelData.sequence);
      resetSequenceIndex();
      audioEngine.initialize(activeInstrument);

      // Show level start message
      setTimeout(() => {
        const message = getRandomQuote("levelStart");
        setNarratorMessage(message);
        setTimeout(() => setNarratorMessage(""), 2500);
      }, 500);
    }

    return () => {
      audioEngine.cleanup();
      saveEmotionalMemory();
    };
  }, [
    activeInstrument,
    currentLevel,
    audioEngine,
    saveEmotionalMemory,
    setCurrentSequence,
    resetSequenceIndex,
  ]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (pressedKeys.has(e.key)) return;

      const newKeys = new Set(pressedKeys);
      newKeys.add(e.key);
      setPressedKeys(newKeys);

      const note = audioEngine.playKey(e.key);

      // Add ripple effect on every key press
      const x =
        window.innerWidth * 0.3 + Math.random() * window.innerWidth * 0.4;
      const y =
        window.innerHeight * 0.3 + Math.random() * window.innerHeight * 0.4;

      if (note) {
        // Show first note whisper
        if (firstNote) {
          const whisperText = getRandomQuote("firstNote");
          setWhispers((prev) => [
            ...prev,
            { id: whisperId, text: whisperText, x, y },
          ]);
          setWhisperId((prev) => prev + 1);
          setFirstNote(false);
        }

        // Add colored ripple based on note correctness
        const isCorrect =
          currentSequence.length > 0 &&
          note === currentSequence[currentSequenceIndex];
        const rippleColor = isCorrect ? "#00ffaa" : "#ff6b9d";
        setRipples((prev) => [
          ...prev,
          { id: rippleId, x, y, color: rippleColor },
        ]);
        setRippleId((prev) => prev + 1);

        // Random whisper on key press
        if (Math.random() > 0.7) {
          const whisperText = getRandomResponse("keyPress");
          setWhispers((prev) => [
            ...prev,
            { id: whisperId, text: whisperText, x, y },
          ]);
          setWhisperId((prev) => prev + 1);
        }
      }

      if (note && currentSequence.length > 0) {
        // Check if the played note matches the current sequence
        const expectedNote = currentSequence[currentSequenceIndex];

        if (note === expectedNote) {
          // Correct note!
          incrementCorrect();
          incrementSequenceIndex();
          updateMoodScore(2);
          setStreak((prev) => prev + 1);

          // Show encouraging whisper
          const correctWhisper = getRandomResponse("correctNote");
          setWhispers((prev) => [
            ...prev,
            { id: whisperId, text: correctWhisper, x, y },
          ]);
          setWhisperId((prev) => prev + 1);

          // Check if sequence is complete
          if (currentSequenceIndex + 1 >= currentSequence.length) {
            // Level complete!
            audioEngine.triggerHarmony();
            setShowLevelComplete(true);
            setNarratorMessage(
              currentLevelData?.unlockMessage || "Level complete!"
            );

            // Show completion whisper
            const completeWhisper = getRandomQuote("levelComplete");
            setWhispers((prev) => [
              ...prev,
              {
                id: whisperId,
                text: completeWhisper,
                x: window.innerWidth / 2,
                y: window.innerHeight / 2,
              },
            ]);
            setWhisperId((prev) => prev + 1);
            setStreak(0);
          } else if (consecutiveCorrect > 3 && streak > 0 && streak % 3 === 0) {
            const streakMessage = getRandomResponse("streak");
            setNarratorMessage(streakMessage);
            setTimeout(() => setNarratorMessage(""), 1500);
          }

          // Update effects
          const newDistortion = Math.max(0, visualDistortion - 0.05);
          setVisualDistortion(newDistortion);
        } else {
          // Wrong note
          resetCorrect();
          resetSequenceIndex();
          updateMoodScore(-3);
          audioEngine.triggerDissonance();
          setStreak(0);

          // Show error whisper
          const wrongWhisper = getRandomResponse("wrongNote");
          setNarratorMessage(wrongWhisper);
          setWhispers((prev) => [
            ...prev,
            { id: whisperId, text: wrongWhisper, x, y },
          ]);
          setWhisperId((prev) => prev + 1);
          setTimeout(() => setNarratorMessage(""), 2000);

          const newDistortion = Math.min(1, visualDistortion + 0.15);
          setVisualDistortion(newDistortion);
        }
      } else if (!note) {
        // Invalid key pressed
        resetCorrect();
        updateMoodScore(-1);
        setStreak(0);
        const invalidMessage = "Wrong key...";
        setNarratorMessage(invalidMessage);
        setWhispers((prev) => [
          ...prev,
          { id: whisperId, text: invalidMessage, x, y },
        ]);
        setWhisperId((prev) => prev + 1);
        setTimeout(() => setNarratorMessage(""), 1000);
      }

      audioEngine.updateMood(moodScore, visualDistortion);
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const newKeys = new Set(pressedKeys);
      newKeys.delete(e.key);
      setPressedKeys(newKeys);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [
    audioEngine,
    pressedKeys,
    consecutiveCorrect,
    moodScore,
    visualDistortion,
    incrementCorrect,
    resetCorrect,
    updateMoodScore,
    setVisualDistortion,
    setNarratorMessage,
    currentSequence,
    currentSequenceIndex,
    incrementSequenceIndex,
    resetSequenceIndex,
    completeLevel,
    currentLevelData,
  ]);

  const progress =
    currentSequence.length > 0
      ? (currentSequenceIndex / currentSequence.length) * 100
      : 0;

  return (
    <div className="fixed inset-0 bg-[#050505]">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <Scene />
      </Canvas>

      {/* Ambient whispers floating across screen */}
      <AmbientWhispers />

      {/* Interactive whispers from key presses */}
      {whispers.map((whisper) => (
        <FloatingWhisper
          key={whisper.id}
          text={whisper.text}
          x={whisper.x}
          y={whisper.y}
          onComplete={() => {
            setWhispers((prev) => prev.filter((w) => w.id !== whisper.id));
          }}
        />
      ))}

      {/* Ripple effects from key presses */}
      {ripples.map((ripple) => (
        <KeyPressRipple
          key={ripple.id}
          x={ripple.x}
          y={ripple.y}
          color={ripple.color}
          onComplete={() => {
            setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
          }}
        />
      ))}

      {/* Movie Reference at top */}
      {currentLevelData?.movieReference && (
        <MovieReference
          title={currentLevelData.movieReference.title}
          scene={currentLevelData.movieReference.scene}
          year={currentLevelData.movieReference.year}
          quote={currentLevelData.movieReference.quote}
        />
      )}

      {/* Level Display */}
      {currentLevelData && (
        <LevelDisplay
          level={currentLevelData}
          progress={progress}
          currentIndex={currentSequenceIndex}
        />
      )}

      {/* UI Overlay - Right side stats */}
      <div className="absolute top-8 right-8 text-white/70 space-y-2 text-right">
        <div className="text-sm">Mood: {moodScore}%</div>
        <div className="text-sm">Streak: {consecutiveCorrect}</div>
        <div className="text-sm">Progress: {Math.round(progress)}%</div>
      </div>

      {/* Narrator */}
      {narratorMessage && (
        <div className="absolute bottom-1/3 left-0 right-0 text-center">
          <p className="text-white/90 text-2xl md:text-3xl font-thin italic text-pulse">
            {narratorMessage}
          </p>
        </div>
      )}

      {/* Keyboard Guide */}
      <div className="absolute bottom-8 left-0 right-0 px-8 animate-float">
        <div className="max-w-4xl mx-auto bg-black/30 backdrop-blur-sm rounded-lg p-6 animate-breathe">
          <p className="text-white/50 text-center text-sm mb-4 text-pulse">
            Play with your keyboard
          </p>
          <div className="flex justify-center gap-2 flex-wrap">
            {["Q", "W", "E", "A", "S", "D", "F", "G", "H", "J", "K"].map(
              (key) => (
                <div
                  key={key}
                  className={`w-12 h-12 flex items-center justify-center border-2 rounded 
                  transition-all duration-150 ${
                    pressedKeys.has(key.toLowerCase())
                      ? "bg-white text-black border-white scale-95 animate-glow"
                      : "bg-transparent text-white/70 border-white/30 hover:border-white/50 hover:text-white/90"
                  }`}
                >
                  {key}
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* Level Complete Overlay */}
      {showLevelComplete && currentLevelData && (
        <LevelComplete
          levelName={currentLevelData.name}
          unlockMessage={currentLevelData.unlockMessage}
          onContinue={() => {
            setShowLevelComplete(false);
            completeLevel();
            setNarratorMessage("");
          }}
        />
      )}
    </div>
  );
}
