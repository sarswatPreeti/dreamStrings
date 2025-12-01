"use client";

import { useRef, useState } from "react";
import { useDreamStore } from "@/store/dreamStore";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Float } from "@react-three/drei";
import * as THREE from "three";
import { InstrumentType } from "@/store/dreamStore";
import { getRandomQuote } from "@/lib/responses";

interface InstrumentTotemProps {
  position: [number, number, number];
  instrument: InstrumentType;
  label: string;
  color: string;
  onSelect: (instrument: InstrumentType) => void;
  onHover: (message: string) => void;
}

function InstrumentTotem({
  position,
  instrument,
  label,
  color,
  onSelect,
  onHover,
}: InstrumentTotemProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.2;

      // Pulse effect when hovered
      if (hovered) {
        const pulse = 1 + Math.sin(state.clock.elapsedTime * 5) * 0.1;
        meshRef.current.scale.set(pulse, pulse, pulse);
      }
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group position={position}>
        <mesh
          ref={meshRef}
          onPointerOver={() => {
            setHovered(true);
            onHover(getRandomQuote("instrumentHover"));
          }}
          onPointerOut={() => setHovered(false)}
          onClick={() => {
            onHover(getRandomQuote("instrumentSelect"));
            setTimeout(() => onSelect(instrument), 800);
          }}
          scale={hovered ? 1.2 : 1}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered ? 0.8 : 0.3}
            wireframe={!hovered}
          />
        </mesh>

        <Text
          position={[0, -2, 0]}
          fontSize={0.3}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {label}
        </Text>
      </group>
    </Float>
  );
}

function Scene({ onHover }: { onHover: (message: string) => void }) {
  const { setInstrument, setStage } = useDreamStore();

  const handleSelect = (instrument: InstrumentType) => {
    setInstrument(instrument);
    setTimeout(() => {
      setStage("dreamstate");
    }, 500);
  };

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4444ff" />

      <InstrumentTotem
        position={[-3, 0, 0]}
        instrument="piano"
        label="Piano (Ethereal)"
        color="#64C8FF"
        onSelect={handleSelect}
        onHover={onHover}
      />

      <InstrumentTotem
        position={[0, 0, 0]}
        instrument="guitar"
        label="Guitar (Distorted)"
        color="#FF6B6B"
        onSelect={handleSelect}
        onHover={onHover}
      />

      <InstrumentTotem
        position={[3, 0, 0]}
        instrument="ambient"
        label="Ambient Synth (Fluid)"
        color="#A7F3D0"
        onSelect={handleSelect}
        onHover={onHover}
      />
    </>
  );
}

export default function TheGateway() {
  const { userName } = useDreamStore();
  const [hoverMessage, setHoverMessage] = useState("");

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-[#050505] to-[#0a0a1a]">
      <div className="absolute top-8 left-0 right-0 text-center z-10">
        <h1 className="text-3xl md:text-5xl font-thin text-white/80 tracking-widest">
          {userName}
        </h1>
        <p className="text-white/50 mt-4 text-lg">Choose your vessel...</p>

        {/* Hover message */}
        {hoverMessage && (
          <p className="text-cyan-300/80 mt-6 text-sm italic tracking-wider animate-pulse">
            {hoverMessage}
          </p>
        )}
      </div>

      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <Scene onHover={setHoverMessage} />
      </Canvas>

      <div className="absolute bottom-8 left-0 right-0 text-center">
        <p className="text-white/30 text-sm italic">
          Each instrument dreams differently...
        </p>
      </div>
    </div>
  );
}
