"use client";

import { motion } from "framer-motion";
import { Gift } from "lucide-react";
import { wedding } from "@/data/wedding";
import SectionHeading from "./SectionHeading";

export default function GiftNote() {
  return (
    <section id="gift" className="relative py-24 px-4">
      <SectionHeading eyebrow="With Love" title="A Note on Gifts" />

      <motion.div
        className="max-w-md mx-auto bg-ivory border border-gold/30 rounded-sm shadow-soft p-10 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Gift className="mx-auto text-caramel" size={36} aria-hidden="true" />
        <p className="font-body text-sm text-taupe mt-5 leading-relaxed">{wedding.gift.message}</p>
      </motion.div>
    </section>
  );
}
