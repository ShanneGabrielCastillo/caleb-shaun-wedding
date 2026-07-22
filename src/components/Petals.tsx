"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

interface PetalsProps {
  count?: number;
  className?: string;
}

function Petal({ delay, left, duration, scale }: { delay: number; left: number; duration: number; scale: number }) {
  return (
    <motion.div
      className="absolute top-[-5%]"
      style={{ left: `${left}%` }}
      initial={{ y: "-10vh", opacity: 0, rotate: 0 }}
      animate={{ y: "110vh", opacity: [0, 1, 1, 0], rotate: 360 }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
      aria-hidden="true"
    >
      <svg width={14 * scale} height={14 * scale} viewBox="0 0 14 14" fill="none">
        <path
          d="M7 0C9 3 14 5 14 8C14 11 10.8 14 7 14C3.2 14 0 11 0 8C0 5 5 3 7 0Z"
          fill="#B77B46"
          opacity="0.35"
        />
      </svg>
    </motion.div>
  );
}

export default function Petals({ count = 14, className }: PetalsProps) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 10,
        duration: 12 + Math.random() * 10,
        scale: 0.7 + Math.random() * 1,
      })),
    [count]
  );

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}>
      {petals.map((p) => (
        <Petal key={p.id} delay={p.delay} left={p.left} duration={p.duration} scale={p.scale} />
      ))}
    </div>
  );
}
