"use client";

import { motion } from "framer-motion";
import { Level } from "@/lib/levels";
import { getNoteKeyMapping } from "@/lib/keyMapping";

interface LevelDisplayProps {
  level: Level;
  progress: number;
  currentIndex?: number;
}

export default function LevelDisplay({
  level,
  progress,
  currentIndex = 0,
}: LevelDisplayProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed top-24 left-8 max-w-sm space-y-3 z-40"
    >
      {/* Level info */}
      <div className="bg-black/40 backdrop-blur-md rounded-lg p-4 border border-white/10">
        <div className="flex items-baseline justify-between mb-2">
          <h2 className="text-xl font-light text-white/90">Level {level.id}</h2>
          <span
            className={`text-xs px-2 py-1 rounded ${
              level.difficulty === "beginner"
                ? "bg-blue-500/20 text-blue-300"
                : level.difficulty === "intermediate"
                ? "bg-yellow-500/20 text-yellow-300"
                : level.difficulty === "advanced"
                ? "bg-orange-500/20 text-orange-300"
                : "bg-purple-500/20 text-purple-300"
            }`}
          >
            {level.difficulty}
          </span>
        </div>

        <h3 className="text-2xl font-thin text-white mb-2">{level.name}</h3>

        <p className="text-sm text-white/60 leading-relaxed">
          {level.description}
        </p>

        {/* Progress bar */}
        <div className="mt-4">
          <div className="flex justify-between text-xs text-white/50 mb-1">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>

      {/* Nostalgia text */}
      {level.nostalgia && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-black/30 backdrop-blur-sm rounded-lg p-4 border border-white/5"
        >
          <p className="text-xs text-white/70 italic leading-relaxed">
            {level.nostalgia}
          </p>
        </motion.div>
      )}

      {/* Sequence display */}
      <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3 border border-white/5">
        <p className="text-xs text-white/50 mb-2">Learn this sequence:</p>
        <div className="flex gap-2 flex-wrap">
          {level.sequence.map((note, index) => {
            const isCompleted = index < currentIndex;
            const isNext = index === currentIndex;
            const keyboardKey = getNoteKeyMapping(note);

            return (
              <motion.div
                key={index}
                animate={
                  isNext
                    ? {
                        scale: [1, 1.1, 1],
                        boxShadow: [
                          "0 0 0px #00ffaa",
                          "0 0 20px #00ffaa",
                          "0 0 0px #00ffaa",
                        ],
                      }
                    : {}
                }
                transition={{ duration: 1.5, repeat: isNext ? Infinity : 0 }}
                className={`relative px-3 py-2 rounded text-sm font-mono ${
                  isCompleted
                    ? "bg-cyan-500/30 text-cyan-200 border border-cyan-400/50"
                    : isNext
                    ? "bg-green-500/40 text-green-100 border-2 border-green-400 animate-pulse"
                    : "bg-white/10 text-white/40 border border-white/20"
                }`}
              >
                <div className="text-center">
                  <div className="font-bold">{note}</div>
                  <div
                    className={`text-[10px] mt-0.5 ${
                      isNext ? "text-green-200 font-bold" : "text-white/30"
                    }`}
                  >
                    Press: {keyboardKey}
                  </div>
                </div>
                {isNext && (
                  <motion.div
                    className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full"
                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Next key indicator */}
      {currentIndex < level.sequence.length && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-green-500/20 to-cyan-500/20 backdrop-blur-sm rounded-lg p-4 border border-green-400/30"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-white/50 mb-1">Next Note:</p>
              <p className="text-2xl font-bold text-green-300">
                {level.sequence[currentIndex]}
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs text-white/50 mb-1">Press Key:</p>
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="w-16 h-16 flex items-center justify-center bg-white/20 border-2 border-green-400 rounded-lg text-3xl font-bold text-green-200"
              >
                {getNoteKeyMapping(level.sequence[currentIndex])}
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
