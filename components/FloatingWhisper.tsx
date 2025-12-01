"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface FloatingWhisperProps {
  text: string;
  x: number;
  y: number;
  onComplete?: () => void;
}

export default function FloatingWhisper({
  text,
  x,
  y,
  onComplete,
}: FloatingWhisperProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      if (onComplete) {
        setTimeout(onComplete, 500);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: x - 50, y: y - 20 }}
          animate={{
            opacity: [0, 1, 1, 0],
            scale: [0.8, 1, 1, 1.2],
            y: y - 80,
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
          style={{
            position: "fixed",
            pointerEvents: "none",
            zIndex: 9999,
          }}
          className="text-cyan-300 text-sm font-light tracking-widest"
        >
          {text}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
