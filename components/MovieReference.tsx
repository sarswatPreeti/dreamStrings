"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface MovieReferenceProps {
  title: string;
  scene: string;
  year: number;
  quote: string;
}

export default function MovieReference({
  title,
  scene,
  year,
  quote,
}: MovieReferenceProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show after a brief delay
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, [title]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="fixed top-0 left-0 right-0 z-50 pointer-events-none"
        >
          <div className="bg-gradient-to-b from-black/80 via-black/60 to-transparent backdrop-blur-sm px-8 py-6">
            <div className="max-w-4xl mx-auto">
              {/* Film strip decoration */}
              <div className="flex items-center gap-2 mb-2">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-1 h-3 bg-white/20" />
                  ))}
                </div>
                <div className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
              </div>

              {/* Movie info */}
              <div className="text-white/90 space-y-1">
                <div className="flex items-baseline gap-3">
                  <h3 className="text-lg md:text-xl font-light tracking-wide">
                    {title}
                  </h3>
                  <span className="text-sm text-white/50">({year})</span>
                </div>

                <p className="text-sm text-white/60 italic">{scene}</p>

                <blockquote className="text-sm text-white/70 border-l-2 border-white/30 pl-3 mt-2">
                  "{quote}"
                </blockquote>
              </div>

              {/* Film strip decoration bottom */}
              <div className="flex items-center gap-2 mt-2">
                <div className="h-px flex-1 bg-gradient-to-l from-white/20 to-transparent" />
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-1 h-3 bg-white/20" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
