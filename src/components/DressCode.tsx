"use client";

import { motion } from "framer-motion";
import { wedding } from "@/data/wedding";
import SectionHeading from "./SectionHeading";

export default function DressCode() {
  const { dressCode } = wedding;

  return (
    <section id="dress-code" className="relative py-24 px-4">
      <SectionHeading eyebrow="Attire" title={dressCode.title} subtitle={dressCode.description} />

      <div className="max-w-2xl mx-auto flex flex-wrap justify-center gap-6 mb-10">
        {dressCode.palette.map((color, i) => (
          <motion.div
            key={color.hex}
            className="flex flex-col items-center gap-2"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <span
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-mocha/10 shadow-soft"
              style={{ backgroundColor: color.hex }}
              aria-hidden="true"
            />
            <span className="font-body text-[10px] tracking-[0.15em] uppercase text-taupe">
              {color.name}
            </span>
          </motion.div>
        ))}
      </div>

      <motion.ul
        className="max-w-md mx-auto space-y-2 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {dressCode.notes.map((note) => (
          <li key={note} className="font-body text-xs text-taupe italic">
            {note}
          </li>
        ))}
      </motion.ul>
    </section>
  );
}
