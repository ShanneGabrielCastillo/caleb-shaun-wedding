"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      className="text-center max-w-xl mx-auto mb-12"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      {eyebrow && (
        <p className="font-body text-xs tracking-[0.35em] uppercase text-caramel mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-4xl sm:text-5xl text-mocha">{title}</h2>
      <div className="divider-flourish mt-4">
        <span className="w-1.5 h-1.5 rounded-full bg-gold" />
      </div>
      {subtitle && (
        <p className="font-body text-taupe mt-4 text-sm sm:text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
