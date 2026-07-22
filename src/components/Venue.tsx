"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import { wedding } from "@/data/wedding";
import { buildGoogleMapsEmbedUrl, buildGoogleMapsUrl } from "@/lib/utils";
import SectionHeading from "./SectionHeading";

function VenueCard({
  name,
  address,
  mapQuery,
  label,
  delay,
}: {
  name: string;
  address: string;
  mapQuery: string;
  label: string;
  delay: number;
}) {
  return (
    <motion.div
      className="bg-ivory border border-gold/30 rounded-sm shadow-soft overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay }}
    >
      <div className="aspect-video w-full">
        <iframe
          title={`Map showing ${name}`}
          src={buildGoogleMapsEmbedUrl(mapQuery)}
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="p-6 text-center">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-caramel">{label}</p>
        <h3 className="font-heading text-2xl text-mocha mt-2 flex items-center justify-center gap-2">
          <MapPin size={18} className="text-caramel" aria-hidden="true" />
          {name}
        </h3>
        <p className="font-body text-sm text-taupe mt-1">{address}</p>
        <a
          href={buildGoogleMapsUrl(mapQuery)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-5 px-6 py-2.5 rounded-full bg-mocha text-ivory text-xs tracking-[0.2em] uppercase hover:bg-mocha/90 transition-colors"
        >
          <Navigation size={14} aria-hidden="true" />
          Get Directions
        </a>
      </div>
    </motion.div>
  );
}

export default function Venue() {
  return (
    <section id="venue" className="relative py-24 px-4 bg-beige/30">
      <SectionHeading eyebrow="Locations" title="Ceremony & Reception" />

      <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-8">
        <VenueCard
          label="Ceremony"
          name={wedding.ceremony.name}
          address={wedding.ceremony.address}
          mapQuery={wedding.ceremony.mapQuery}
          delay={0}
        />
        <VenueCard
          label="Reception"
          name={wedding.reception.name}
          address={wedding.reception.address}
          mapQuery={wedding.reception.mapQuery}
          delay={0.15}
        />
      </div>
    </section>
  );
}
