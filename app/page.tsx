"use client";

import { useEffect } from "react";
import { useDreamStore } from "@/store/dreamStore";
import TheVoid from "@/components/TheVoid";
import TheGateway from "@/components/TheGateway";
import TheDreamState from "@/components/TheDreamState";

export default function Home() {
  const { currentStage } = useDreamStore();

  useEffect(() => {
    // Prevent scrolling
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <>
      {currentStage === "void" && <TheVoid />}
      {currentStage === "gateway" && <TheGateway />}
      {currentStage === "dreamstate" && <TheDreamState />}
    </>
  );
}
