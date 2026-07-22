"use client";

import { cn } from "@/lib/utils";

interface MonogramProps {
  className?: string;
  goldFoil?: boolean;
}

export default function Monogram({ className, goldFoil = false }: MonogramProps) {
  return (
    <svg
      viewBox="0 0 160 160"
      className={cn("w-24 h-24", className)}
      role="img"
      aria-label="Caleb and Shaun monogram"
    >
      <defs>
        <linearGradient id="monogramGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a9763f" />
          <stop offset="50%" stopColor="#e8cf94" />
          <stop offset="100%" stopColor="#a9763f" />
        </linearGradient>
      </defs>
      <circle
        cx="80"
        cy="80"
        r="76"
        fill="none"
        stroke={goldFoil ? "url(#monogramGold)" : "currentColor"}
        strokeWidth="1"
        opacity="0.6"
      />
      <text
        x="50%"
        y="58%"
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="var(--font-great-vibes)"
        fontSize="64"
        fill={goldFoil ? "url(#monogramGold)" : "currentColor"}
      >
        C&amp;S
      </text>
    </svg>
  );
}
