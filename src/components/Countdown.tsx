"use client";

import { motion } from "framer-motion";
import { useCountdown } from "@/hooks/useCountdown";
import { wedding } from "@/data/wedding";
import { pad } from "@/lib/utils";
import SectionHeading from "./SectionHeading";
import UtilityActions from "./UtilityActions";

const units: Array<{ key: "days" | "hours" | "minutes" | "seconds"; label: string }> = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
];

export default function Countdown() {
  const countdown = useCountdown(wedding.weddingDate);

  return (
    <section id="countdown" className="relative py-24 px-4 bg-beige/30">
      <SectionHeading
        eyebrow="Save the Date"
        title="Counting Down"
        subtitle={countdown.isPast ? "We are married!" : `Until we say "I do"`}
      />

      <div className="flex flex-wrap justify-center gap-4 sm:gap-6 max-w-2xl mx-auto">
        {units.map((unit, i) => (
          <motion.div
            key={unit.key}
            className="flex flex-col items-center justify-center w-20 h-24 sm:w-28 sm:h-32 bg-ivory border border-gold/30 rounded-sm shadow-soft"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <span className="font-heading text-3xl sm:text-4xl text-mocha tabular-nums">
              {pad(countdown[unit.key])}
            </span>
            <span className="font-body text-[10px] sm:text-xs tracking-[0.2em] uppercase text-taupe mt-2">
              {unit.label}
            </span>
          </motion.div>
        ))}
      </div>

      <UtilityActions />
    </section>
  );
}
