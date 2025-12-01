"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface KeyPressRippleProps {
  x: number;
  y: number;
  color: string;
  onComplete?: () => void;
}

export default function KeyPressRipple({
  x,
  y,
  color,
  onComplete,
}: KeyPressRippleProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      if (onComplete) {
        setTimeout(onComplete, 300);
      }
    }, 800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ scale: 0, opacity: 1 }}
      animate={{ scale: 3, opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{
        position: "fixed",
        left: x,
        top: y,
        width: 100,
        height: 100,
        marginLeft: -50,
        marginTop: -50,
        borderRadius: "50%",
        border: `2px solid ${color}`,
        pointerEvents: "none",
        zIndex: 9998,
      }}
    />
  );
}
