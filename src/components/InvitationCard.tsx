"use client";

import { motion } from "framer-motion";
import Monogram from "./Monogram";
import { wedding } from "@/data/wedding";

export default function InvitationCard() {
  return (
    <section
      id="invitation"
      className="relative min-h-screen flex items-center justify-center px-4 py-24 paper-texture overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-beige/40 via-ivory to-ivory" />

      <motion.div
        className="relative w-full max-w-lg bg-ivory border border-gold/40 rounded-sm shadow-soft px-8 py-14 sm:px-14 sm:py-16 text-center"
        initial={{ opacity: 0, scale: 0.92, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Floral corner accents */}
        <CornerFlourish className="top-3 left-3" />
        <CornerFlourish className="top-3 right-3 -scale-x-100" />
        <CornerFlourish className="bottom-3 left-3 -scale-y-100" />
        <CornerFlourish className="bottom-3 right-3 -scale-x-100 -scale-y-100" />

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          <Monogram className="w-14 h-14 mx-auto text-caramel" goldFoil />
        </motion.div>

        <motion.p
          className="font-body text-xs tracking-[0.35em] uppercase text-caramel mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Together with their families
        </motion.p>

        <motion.h1
          className="font-script text-5xl sm:text-6xl text-mocha mt-6 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          {wedding.groom.firstName}
          <span className="mx-3 font-heading text-3xl text-gold align-middle">&amp;</span>
          {wedding.bride.firstName}
        </motion.h1>

        <motion.p
          className="font-heading text-lg text-taupe mt-4 tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {wedding.groom.fullName} &amp; {wedding.bride.fullName}
        </motion.p>

        <div className="divider-flourish my-8">
          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
        </div>

        <motion.p
          className="font-body text-sm tracking-[0.15em] uppercase text-mocha"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          request the honor of your presence
        </motion.p>

        <motion.div
          className="mt-8 space-y-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <p className="font-heading text-2xl text-mocha">{wedding.displayDay}, {wedding.displayDate}</p>
          <p className="font-body text-taupe text-sm">
            Ceremony at {wedding.ceremonyTime} &middot; Reception at {wedding.receptionTime}
          </p>
        </motion.div>

        <motion.div
          className="mt-8 space-y-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <p className="font-heading text-lg text-mocha">{wedding.ceremony.name}</p>
          <p className="font-body text-taupe text-xs">{wedding.ceremony.address}</p>
        </motion.div>

        <motion.a
          href="#countdown"
          className="inline-block mt-10 font-body text-xs tracking-[0.3em] uppercase text-mocha border-b border-gold pb-1 hover:text-caramel transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          Discover the details
        </motion.a>
      </motion.div>
    </section>
  );
}

function CornerFlourish({ className }: { className: string }) {
  return (
    <svg
      className={`absolute w-10 h-10 text-gold/70 ${className}`}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 2C2 2 4 14 14 18C24 22 2 24 2 2Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="2" cy="2" r="2" fill="currentColor" />
    </svg>
  );
}
