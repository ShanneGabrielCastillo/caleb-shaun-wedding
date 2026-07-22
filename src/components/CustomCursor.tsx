"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isDesktop, setIsDesktop] = useState(false);
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 769px) and (hover: hover) and (pointer: fine)");
    setIsDesktop(mq.matches);

    const handleMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setIsPointer(!!target.closest("a, button, [role='button'], input, textarea"));
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  if (!isDesktop) return null;

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[70] rounded-full border border-mocha/40 mix-blend-difference"
      style={{ backgroundColor: isPointer ? "rgba(201,162,75,0.5)" : "transparent" }}
      animate={{
        x: position.x - (isPointer ? 18 : 8),
        y: position.y - (isPointer ? 18 : 8),
        width: isPointer ? 36 : 16,
        height: isPointer ? 36 : 16,
      }}
      transition={{ type: "spring", stiffness: 500, damping: 40, mass: 0.3 }}
      aria-hidden="true"
    />
  );
}
