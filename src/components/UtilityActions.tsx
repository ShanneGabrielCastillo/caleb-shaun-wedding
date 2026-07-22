"use client";

import { motion } from "framer-motion";
import { CalendarPlus } from "lucide-react";
import { wedding } from "@/data/wedding";
import { buildGoogleCalendarUrl } from "@/lib/utils";

export default function UtilityActions() {
  const calendarUrl = buildGoogleCalendarUrl({
    title: `${wedding.groom.firstName} & ${wedding.bride.firstName}'s Wedding`,
    details: `Ceremony at ${wedding.ceremony.name}. Reception to follow at ${wedding.reception.name}.`,
    location: wedding.ceremony.address,
    start: wedding.weddingDate,
    end: new Date(new Date(wedding.weddingDate).getTime() + 8 * 60 * 60 * 1000).toISOString(),
  });

  return (
    <motion.div
      className="flex flex-wrap justify-center gap-3 mt-10"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <a
        href={calendarUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-taupe/40 text-mocha font-body text-xs tracking-[0.2em] uppercase hover:bg-mocha hover:text-ivory transition-colors"
      >
        <CalendarPlus size={14} aria-hidden="true" />
        Add to Calendar
      </a>
    </motion.div>
  );
}
