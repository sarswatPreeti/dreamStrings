"use client";

import { useState, useEffect, useRef } from "react";
import { useDreamStore } from "@/store/dreamStore";
import { gsap } from "gsap";
import { getRandomQuote } from "@/lib/responses";

export default function TheVoid() {
  const [inputName, setInputName] = useState("");
  const [whisper, setWhisper] = useState("The void awaits...");
  const { setUserName, setStage, loadEmotionalMemory, moodScore } =
    useDreamStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const particlesRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    loadEmotionalMemory();

    // Cycle through whispers
    const whisperInterval = setInterval(() => {
      const whispers = [
        "Who are you?",
        "The void listens...",
        "Names have power...",
        "Identity shapes reality...",
        "The dream awaits your name...",
      ];
      setWhisper(whispers[Math.floor(Math.random() * whispers.length)]);
    }, 3000);

    // Particle background animation
    const canvas = particlesRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
    }

    const particles: Particle[] = [];
    const particleCount = moodScore > 40 ? 80 : 40; // More particles if positive memory

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }

    let animationId: number;

    const animate = () => {
      ctx.fillStyle = "rgba(5, 5, 5, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle =
          moodScore > 40
            ? `rgba(100, 200, 255, ${p.opacity})`
            : `rgba(150, 150, 150, ${p.opacity})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      clearInterval(whisperInterval);
    };
  }, [loadEmotionalMemory, moodScore]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputName.trim().length === 0) return;

    setUserName(inputName);

    // Show name entry whisper
    const nameWhisper = getRandomQuote("nameEntry");
    setWhisper(nameWhisper);

    // Dissolve animation
    const letters = inputRef.current?.value.split("");
    if (containerRef.current && letters) {
      gsap.to(inputRef.current, {
        opacity: 0,
        duration: 1,
        ease: "power2.inOut",
      });

      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 1.5,
        delay: 0.5,
        ease: "power2.inOut",
        onComplete: () => {
          setStage("gateway");
        },
      });
    }
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-[#050505] flex items-center justify-center overflow-hidden"
    >
      <canvas
        ref={particlesRef}
        className="absolute inset-0 pointer-events-none"
      />

      <div className="relative z-10 text-center px-4">
        {/* Cycling whisper */}
        <p className="text-white/40 text-sm tracking-[0.3em] mb-4 text-pulse">
          {whisper}
        </p>

        <h1
          className="text-4xl md:text-6xl font-thin mb-8 text-white/80 tracking-widest animate-breathe"
          style={{ fontFamily: "system-ui, sans-serif" }}
        >
          {moodScore > 40 ? "Welcome back..." : "The dream awaits..."}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            ref={inputRef}
            type="text"
            value={inputName}
            onChange={(e) => {
              setInputName(e.target.value);
              // Show whisper on typing
              if (e.target.value.length > 0) {
                setWhisper("Your identity crystallizes...");
              }
            }}
            placeholder="Enter your name"
            className="bg-transparent border-b-2 border-white/30 text-white text-2xl md:text-3xl text-center 
                     outline-none px-8 py-4 w-full max-w-md transition-all duration-300
                     focus:border-white/70 focus:animate-glow placeholder-white/20"
            autoFocus
          />

          <button
            type="submit"
            className="text-white/50 hover:text-white/90 text-sm tracking-widest uppercase 
                     transition-all duration-300 px-8 py-2 border border-white/20 hover:border-white/60
                     hover:animate-shimmer"
          >
            Enter
          </button>
        </form>

        <p className="mt-12 text-white/30 text-sm italic">
          {moodScore < 30 && "The void remembers your struggle..."}
          {moodScore >= 30 && moodScore < 60 && "A familiar presence stirs..."}
          {moodScore >= 60 && "The dream world brightens at your return..."}
        </p>
      </div>
    </div>
  );
}
