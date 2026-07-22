"use client";

import { motion } from "framer-motion";
import { wedding } from "@/data/wedding";
import SectionHeading from "./SectionHeading";

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-24 px-4">
      <SectionHeading eyebrow="The Program" title="Wedding Day Timeline" />

      <div className="max-w-2xl mx-auto relative">
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gold/30 sm:-translate-x-1/2" />

        <ol className="space-y-10">
          {wedding.timeline.map((item, i) => (
            <motion.li
              key={item.title}
              className="relative pl-12 sm:pl-0 sm:grid sm:grid-cols-2 sm:gap-10 items-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
            >
              <span className="absolute left-2.5 sm:left-1/2 top-1 w-3 h-3 rounded-full bg-caramel sm:-translate-x-1/2 ring-4 ring-ivory" />

              <div className={i % 2 === 0 ? "sm:text-right sm:pr-2" : "sm:col-start-2 sm:pl-2"}>
                <p className="font-body text-xs tracking-[0.25em] uppercase text-caramel">
                  {item.time}
                </p>
                <h3 className="font-heading text-2xl text-mocha mt-1">{item.title}</h3>
                <p className="font-body text-sm text-taupe mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
              {i % 2 === 0 && <div className="hidden sm:block" />}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
