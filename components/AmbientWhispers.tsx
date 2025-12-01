"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { getRandomWhisper } from "@/lib/responses";

export default function AmbientWhispers() {
  const [whispers, setWhispers] = useState<
    Array<{ id: number; text: string; x: number; y: number }>
  >([]);
  const [nextId, setNextId] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      const text = getRandomWhisper();

      setWhispers((prev) => [...prev, { id: nextId, text, x, y }]);
      setNextId((prev) => prev + 1);

      // Remove after 4 seconds
      setTimeout(() => {
        setWhispers((prev) => prev.filter((w) => w.id !== nextId));
      }, 4000);
    }, 8000); // New whisper every 8 seconds

    return () => clearInterval(interval);
  }, [nextId]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      <AnimatePresence>
        {whispers.map((whisper) => (
          <motion.div
            key={whisper.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 0.3, 0.3, 0], scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 4 }}
            style={{
              position: "absolute",
              left: whisper.x,
              top: whisper.y,
            }}
            className="text-purple-400/30 text-xs font-extralight tracking-[0.3em]"
          >
            {whisper.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
